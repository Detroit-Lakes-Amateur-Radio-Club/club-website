// Runs the built site locally and checks its public pages. Run `npm run check` first.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { after, before, test } from "node:test";

const url = "http://localhost:4399";
const astro = (...args) => execFileSync("npx", ["astro", ...args], { stdio: "ignore" });

before(async () => {
  astro("preview", "--port", "4399");
  for (let tries = 0; tries < 30; tries++) {
    if (
      await fetch(url).then(
        (r) => r.ok,
        () => false,
      )
    )
      return;
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  assert.fail("The built site did not start");
});

after(() => astro("preview", "stop"));

test("the home page names the club and can be cached", async () => {
  const page = await fetch(url);
  assert.match(await page.text(), /Detroit Lakes Amateur Radio Club/);
  assert.match(page.headers.get("cloudflare-cdn-cache-control") ?? "", /max-age=3600/);
});

test("the admin asks strangers to sign in", async () => {
  const admin = await fetch(`${url}/_emdash/admin`, { redirect: "manual" });
  assert.equal(admin.status, 302);
  const api = await fetch(`${url}/_emdash/api/settings`);
  assert.ok([401, 403].includes(api.status), `got ${api.status}`);
});
