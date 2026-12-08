import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { test } from "node:test";

const base = new URL("../dist/", import.meta.url);
const read = (file) => readFile(new URL(file, base), "utf8");
const origin = "https://fridaygate.com";
const paths = ["/", "/ai-agent-tool-authorization/", "/pii-masking-before-llm-inference/"];
const getHtml = (path) => read("." + path + "index.html");

test("sitemap lists only the public canonical routes and robots points to it", async () => {
  const sitemap = await read("sitemap.xml");
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  assert.deepEqual(urls, paths.map((path) => origin + path));
  assert.match(await read("robots.txt"), /Sitemap: https:\/\/fridaygate\.com\/sitemap\.xml/);
});

test("every sitemap URL ships server-rendered body and unique canonical metadata", async () => {
  const titles = new Set();
  for (const path of paths) {
    const html = await getHtml(path);
    assert.ok(html.includes(`<link rel="canonical" href="${origin + path}"`));
    assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1);
    assert.match(html, /<meta name="description" content="[^"]+"/);
    assert.doesNotMatch(html, /<div id="root"><\/div>|fridaygate-page-head|name="robots"[^>]+noindex/);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title);
    titles.add(title);
  }
  assert.equal(titles.size, paths.length);
});

test("key copy, examples and crawlable links are present without running JS", async () => {
  const home = await getHtml("/");
  assert.match(home, /data-testid="hero-headline"[^>]*>Secure/);
  assert.doesNotMatch(home, /style="[^"]*opacity:0(?:;|")[^>]*(?:hero-headline|hero-subheadline)/);
  assert.match(home, /href="https:\/\/fridaygate\.mintlify\.app\/"/);
  for (const path of paths.slice(1)) {
    assert.ok(home.includes(`href="${path}"`));
  }
  const agent = await getHtml(paths[1]);
  assert.match(agent, /github\.mergePullRequest/);
  assert.match(agent, /REQUIRE_APPROVAL/);
  assert.match(agent, /GitHub code-change demo is simulated/);
  const pii = await getHtml(paths[2]);
  assert.match(pii, /192\.0\.2\.42/);
  assert.match(pii, /\[IP_ADDRESS_1\]/);
  assert.match(pii, /Masking and provider eligibility are separate/);
  assert.ok(!(await readdir(base)).some((entry) => entry.startsWith("entry-server")));
});

test("build includes the owner-notification form without indexing it or asking visitors to send email", async () => {
  const form = await read("waitlist-notification.html");
  assert.match(form, /name="fridaygate-waitlist"[^>]*data-netlify="true"[^>]*netlify-honeypot="bot-field"/);
  assert.match(form, /name="robots" content="noindex"/);
  assert.doesNotMatch(await read("sitemap.xml"), /waitlist-notification/);
  assert.doesNotMatch(await getHtml("/"), /opens an email draft|press Send/);
});
