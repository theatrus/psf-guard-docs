import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { studioPages } from "./studio-site.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const guard = "https://psf-guard.com";
const studio = "https://psf.studio";
const roots = new Map([[guard, root], [studio, path.join(root, "psf-studio")]]);
const guardPages = [
  "index.html",
  "404.html",
  "studio/index.html",
  ...fs.readdirSync(path.join(root, "docs")).filter((name) => name.endsWith(".html")).map((name) => `docs/${name}`),
];
const pages = [
  ...guardPages.map((file) => new URL(file, guard)),
  ...studioPages.map((file) => new URL(file, studio)),
];
const missing = [];
const anchors = new Map();

for (const page of pages) {
  const html = fs.readFileSync(path.join(roots.get(page.origin), page.pathname), "utf8")
    .replace(/<!--[\s\S]*?-->/g, "");
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const link = new URL(raw, page);
    const directory = roots.get(link.origin);
    if (!directory) continue;
    let target = path.join(directory, decodeURIComponent(link.pathname));
    if (link.pathname.endsWith("/")) target = path.join(target, "index.html");
    if (!fs.statSync(target, { throwIfNoEntry: false })?.isFile()) {
      missing.push(`${page.href}: ${raw}`);
    } else if (link.hash && target.endsWith(".html")) {
      if (!anchors.has(target)) {
        const text = fs.readFileSync(target, "utf8");
        anchors.set(target, new Set([...text.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id)));
      }
      if (!anchors.get(target).has(decodeURIComponent(link.hash.slice(1)))) {
        missing.push(`${page.href}: ${raw}`);
      }
    }
  }
}

if (missing.length > 0) {
  console.error(`Missing local links:\n${missing.join("\n")}`);
  process.exit(1);
}
console.log(`Checked local files and bookmarks across ${pages.length} HTML pages on both domains.`);
