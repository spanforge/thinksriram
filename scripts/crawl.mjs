import fs from "node:fs";
import assert from "node:assert/strict";
import { sections, topics } from "../edition/model.ts";
const origin = process.env.TEST_ORIGIN || "http://127.0.0.1:3421";
const get = (path) => fetch(origin + path, { redirect: "manual" });
const xml = await (await get("/sitemap.xml")).text();
const urls = [
  ...xml.matchAll(/<loc>https:\/\/www\.thinksriram\.com([^<]+)<\/loc>/g),
].map((x) => x[1]);
assert.deepEqual(urls.sort(), ["/", "/editorial-standards", "/privacy"]);
assert.equal((await get("/think-sriram-share.png")).status, 200);
const icon = await get("/icon");
assert.equal(icon.status, 200);
assert.match(icon.headers.get("content-type"), /^image\/png/);
const hidden = [
  "/english", "/tamil", "/topics", "/search", "/subscribe", "/about", "/beyond-the-visible",
  ...sections.map(s => s.path), ...Object.keys(topics).map(k => "/topics/" + k),
];
for (const path of hidden) {
  const page = await get(path);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /name="robots" content="noindex/);
}
const previous = JSON.parse(fs.readFileSync("release/previous.json"));
const retired = previous.filter(
  (p) =>
    !urls.includes(p) && !hidden.includes(p) &&
    p !== "/icon" &&
    p !== "/world/sw.js" &&
    p !== "/api/publication-events",
);
const failures = [];
const queue = [...new Set([...urls, ...retired])];
await Promise.all(
  Array.from({ length: 5 }, async () => {
    while (queue.length) {
      const p = queue.shift(),
        res = await get(p),
        html = await res.text();
      if (retired.includes(p)) {
        if (![404, 410].includes(res.status)) failures.push([p, res.status]);
        continue;
      }
      if (
        res.status !== 200 ||
        !html.includes('rel="canonical"') ||
        !html.includes('property="og:title"')
      )
        failures.push([p, res.status]);
      for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"]*)"/g))
        if (!urls.includes(href.split("?")[0]) && !hidden.includes(href)) failures.push([p, href]);
    }
  }),
);
assert.equal((await get("/english/beyond-the-visible")).status, 308);
assert.match(await (await get("/world/sw.js")).text(), /unregister/);
assert.equal((await get("/api/publication-events")).status, 405);
assert.equal((await get("/media/unknown.jpg")).status, 404);
if (process.env.CHECK_EVENTS === "true") {
  const post = (source, event) =>
    fetch(origin + "/api/publication-events", {
      method: "POST",
      headers: { origin: source },
      body: JSON.stringify({ event, path: "/", campaign: "", channel: "" }),
    });
  assert.equal((await post(origin, "page_view")).status, 204);
  assert.equal((await post("https://example.org", "page_view")).status, 403);
  assert.equal(
    (await post(origin, "newsletter_subscription_confirmed")).status,
    400,
  );
}
console.log({ current: urls.length, retired: retired.length, failures });
assert.deepEqual(failures, []);
