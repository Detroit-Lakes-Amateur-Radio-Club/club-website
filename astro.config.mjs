import cloudflare from "@astrojs/cloudflare";
import { cacheCloudflare } from "@astrojs/cloudflare/cache";
import react from "@astrojs/react";
import { d1, r2 } from "@emdash-cms/cloudflare";
import { defineConfig } from "astro/config";
import emdash from "emdash/astro";

export default defineConfig({
  output: "server",
  adapter: cloudflare(),
  integrations: [
    react(), // EmDash's editor needs React. Public pages don't load it.
    emdash({
      database: d1({ binding: "DB", session: "auto", coalesce: true }),
      storage: r2({ binding: "MEDIA" }),
      toolbar: "client", // keeps the edit toolbar working on cached pages
    }),
  ],
  // Visitors get a saved copy of each page. EmDash clears it when an officer publishes.
  cache: { provider: cacheCloudflare() },
  routeRules: { "/": { maxAge: 3600, swr: 86400, tags: ["all"] } },
  devToolbar: { enabled: false },
});
