import { bindings, defineConfig, triggers } from "cf/config";

// `--mode preview` uses the preview database and storage, so previews never touch live data.
export default defineConfig(({ mode }) => {
  const env = mode === "preview" ? "preview" : "prod";
  return {
    worker: {
      name: env === "prod" ? "w0emz" : "w0emz-preview",
      compatibilityDate: "2026-12-17",
      compatibilityFlags: ["nodejs_compat"],
      entrypoint: "./src/worker.ts",
      // EmDash publishes scheduled posts from this timer.
      triggers: [triggers.scheduled({ schedule: "* * * * *" })],
      env: {
        DB: bindings.d1({ name: `w0emz-${env}-db` }),
        MEDIA: bindings.r2({ name: `w0emz-${env}-media` }),
      },
    },
  };
});
