// Print the published chapters as one offline manual, with working bookmarks.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { studioPages } from "./studio-site.mjs";

const root = fileURLToPath(new URL("../psf-studio/", import.meta.url));
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "psf-studio-manual-"));
const browser = process.env.CHROME_BIN || (process.platform === "darwin"
  ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" : "chromium");

try {
  const chapters = studioPages.filter((file) => file !== "index.html").map((file) => {
    const page = fs.readFileSync(path.join(root, file), "utf8");
    const slug = path.basename(file, ".html");
    const article = page.match(/<article>[\s\S]*?<\/article>/)[0]
      .replace(/<nav class="next"[\s\S]*?<\/nav>/, "")
      .replace(/<details class="function-index">[\s\S]*?<\/details>/, "")
      .replace(/ id="([^"]+)"/g, ` id="${slug}-$1"`)
      .replace(/href="#([^"]+)"/g, `href="#${slug}-$1"`)
      .replace(/href="index\.html(?:#([^"]+))?"/g, (_, section) =>
        `href="https://psf.studio/${section ? "#" + section : ""}"`)
      .replace(/href="([a-z-]+)\.html(?:#([^"]+))?"/g, (href, chapter, section) =>
        studioPages.includes(chapter + ".html") ? `href="#${chapter}${section ? "-" + section : ""}"` : href)
      .replace(/href="(assets\/[^"]+)"/g, 'href="https://psf.studio/$1"')
      .replace(/src="(assets\/[^"]+)"/g, (_, asset) => `src="${pathToFileURL(path.join(root, asset))}"`)
      .replaceAll(' loading="lazy"', "");
    return article.replace("<article>", `<article id="${slug}">`);
  });

  const style = fs.readFileSync(new URL("studio-manual.css", import.meta.url), "utf8");
  const coverImage = pathToFileURL(path.join(root, "assets/nebula.webp"));
  const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
    <title>PSF Studio 0.15 · User manual</title><style>${style}</style></head><body>
    <section class="cover">
      <p class="edition">PSF Studio 0.15</p><h1>User manual</h1>
      <p class="lead">Open channel stacks as inputs. Combine them in layers and watch the GPU-accelerated canvas update as you edit.</p>
      <img src="${coverImage}" alt="The Gulf of Mexico region in narrowband color with RGB stars.">
      <p class="caption">Gulf of Mexico region · Narrowband with RGB stars</p>
      <h2>Contents</h2>
      <ol><li><a href="#guide">Process your first picture</a></li>
      <li><a href="#how-to">I want to… (task and idea guide)</a></li>
      <li><a href="#tools">Complete guide to PSF Studio tools</a></li>
      <li><a href="#recipes">Recipes, palettes and luminance</a></li>
      <li><a href="#hdr">Edit in HDR, deliver in HDR or SDR</a></li>
      <li><a href="#walkthroughs">Broadband and narrowband walkthroughs</a></li>
      <li><a href="#stretches">Stretch a channel or a picture</a></li>
      <li><a href="#workspace">Workspace reference</a></li>
      <li><a href="#processing">Processing reference</a></li>
      <li><a href="#pixel-math">Pixel math reference</a></li></ol>
      <p class="web">Online manual · <a href="https://psf.studio/">psf.studio</a></p>
    </section>${chapters.join("\n")}</body></html>`;
  const source = path.join(temp, "manual.html");
  const output = path.join(temp, "psf-studio-manual.pdf");
  fs.writeFileSync(source, html);
  execFileSync(browser, [
    "--headless", "--disable-gpu", "--no-first-run", "--disable-extensions",
    `--user-data-dir=${path.join(temp, "profile")}`, "--no-pdf-header-footer",
    `--print-to-pdf=${output}`, pathToFileURL(source).href,
  ], { timeout: 60000, stdio: ["ignore", "ignore", "pipe"] });
  fs.copyFileSync(output, path.join(root, "psf-studio-manual.pdf"));
  console.log("Wrote psf-studio/psf-studio-manual.pdf");
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
