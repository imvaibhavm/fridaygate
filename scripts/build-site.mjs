import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { origin, publicPages } from "../src/site-pages.mjs";

const dist = resolve("dist");
// Keep the server entry out of the published site's artifact.
const ssr = await mkdtemp(join(tmpdir(), "fridaygate-ssr-"));

function escape(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function pageHead({ path, title, description }) {
  const url = escape(origin + path);
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="FridayGate" />',
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
  ].join("\n    ");
}

try {
  await build();
  await build({
    build: {
      ssr: "src/entry-server.jsx",
      outDir: ssr,
      copyPublicDir: false,
      emptyOutDir: false,
    },
    ssr: {
      // The renderer is loaded from a temporary directory outside node_modules.
      noExternal: true,
    },
  });

  const { render } = await import(pathToFileURL(join(ssr, "entry-server.js")));
  const template = await readFile(join(dist, "index.html"), "utf8");
  const headMarker = /<!--fridaygate-page-head-->[\s\S]*?<!--\/fridaygate-page-head-->/;
  const bodyMarker = '<div id="root"></div>';
  if (!headMarker.test(template) || !template.includes(bodyMarker)) {
    throw new Error("Missing FridayGate HTML template markers.");
  }

  for (const page of publicPages) {
    const html = template.replace(headMarker, () => pageHead(page))
      .replace(bodyMarker, () => `<div id="root">${render(page.path)}</div>`);
    const dir = join(dist, page.path);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "index.html"), html);
  }

  const urls = publicPages.map(({ path }) => `  <url><loc>${escape(origin + path)}</loc></url>`);
  await writeFile(join(dist, "sitemap.xml"), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n"));
  await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);
} finally {
  await rm(ssr, { recursive: true, force: true });
}
