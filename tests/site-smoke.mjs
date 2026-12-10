import assert from "node:assert/strict";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { resolve, extname, sep } from "node:path";
import { chromium } from "playwright-core";

const dist = resolve("src/.vuepress/dist");
const types = { ".html":"text/html; charset=utf-8", ".js":"text/javascript", ".css":"text/css",
  ".xml":"application/xml", ".json":"application/json", ".svg":"image/svg+xml" };
const server = createServer(async (req, res) => {
  try {
    let file = resolve(dist, "." + decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    if (file !== dist && !file.startsWith(dist + sep)) throw new Error("Invalid path");
    if ((await stat(file)).isDirectory()) file = resolve(file, "index.html");
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" }).end(body);
  } catch {
    res.writeHead(404, { "content-type": types[".html"] }).end(await readFile(resolve(dist, "404.html")));
  }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const localURL = "http://127.0.0.1:" + server.address().port;
const url = process.env.SITE_URL || localURL;
let browser;
try {
  browser = await chromium.launch({
    executablePath: process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
  for (const viewport of [{ width: 1280, height: 900 }, { width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport, colorScheme: "light" });
    page.setDefaultTimeout(7500);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(url, { waitUntil: "networkidle" });
    await page.locator(".water-note-list").first().waitFor();
    assert.equal(await page.locator(".water-note-list a").count(), 7);
    assert.equal(await page.locator(".journal-card").count(), 2);
    assert.equal(await page.locator(".vp-navbar").count(), 0);
    assert.equal(await page.locator(".journal-search .vp-search-button").count(), 1);
    const subscription = page.locator(".journal-rss");
    assert.equal(await subscription.count(), 1);
    assert.equal(await subscription.getAttribute("href"), "/rss.xml");
    assert.equal(await subscription.evaluate(el => !!el.closest("footer")), true);
    assert.equal(await page.locator("#note-1").count(), 1);
    assert.equal(await page.locator("#note-7").count(), 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
    const light = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--vp-c-bg").trim());
    assert.equal(light, "#edf7fc");

    await page.locator(".vp-search-button").click();
    const input = page.locator('input[type="search"], input[role="combobox"], input[placeholder*="搜索"]').filter({ visible: true }).first();
    await input.fill("静默");
    const result = page.locator('.vp-search-modal a[href*="transcript-check"]').filter({ hasText: '静默', visible: true }).first();
    await result.click();
    await page.waitForURL(/\/notes\/transcript-check\//);
    await page.getByRole("heading", { name: "AI 转录出来的字，先挑几处听一遍" }).waitFor();
    assert.ok((await page.locator("main").innerText()).includes("静默"));
    assert.deepEqual(errors, []);
    await page.goto(url, { waitUntil: "networkidle" });
    const feedNavigation = page.waitForResponse(r => new URL(r.url()).pathname === "/rss.xml" && r.request().isNavigationRequest());
    await page.locator(".journal-rss").click();
    assert.equal((await feedNavigation).status(), 200);
    await page.waitForURL("**/rss.xml");
    console.log(viewport.width + "px: 7 notes, no horizontal overflow, water-blue palette, Chinese body search → article.");
    await page.close();
  }

  const rss = await fetch(new URL("/rss.xml", url));
  assert.equal(rss.status, 200);
  assert.equal((await rss.text()).match(/<item>/g)?.length, 7);
  const sitemap = await fetch(new URL("/sitemap.xml", url));
  assert.equal(sitemap.status, 200);
  assert.equal((await sitemap.text()).match(/<loc>[^<]*\/notes\//g)?.length, 7);
  for (const missing of ["/reading/", "/live2d-widget/autoload.js"]) {
    assert.equal((await fetch(new URL(missing, url))).status, 404);
  }
  const llms = await fetch(new URL("/llms.txt", url));
  assert.equal(llms.status, 200);
  assert.equal((await llms.text()).match(/^[-] \[.*?\]\(https:\/\/bianzuilun.github.io\/notes\//gm)?.length, 7);
  console.log("Verified 7 RSS items, 7 sitemap note URLs, 7 article links in llms.txt, and removed pages and script.");
} finally {
  await browser?.close();
  await new Promise((ok) => server.close(ok));
}
