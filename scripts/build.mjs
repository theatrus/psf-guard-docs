import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

import { navigationLink, navigationStylesheet, productNavigation } from "./product-navigation.mjs";
import { renderStudioPage, studioPages } from "./studio-site.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");
const siteUrl = "https://psf-guard.com";
const studioUrl = "https://psf.studio";

const docsPages = fs
  .readdirSync(path.join(root, "docs"))
  .filter((name) => name.endsWith(".html"))
  .sort();

const pages = ["index.html", "404.html", "studio/index.html", ...docsPages
  .filter((name) => name !== "web-grader.html")
  .map((name) => `docs/${name}`)];
const trackedPages = ["index.html", "404.html", "studio/index.html", ...docsPages.map((name) => `docs/${name}`)];

const docsNavigation = [
  {
    label: "Start",
    pages: [
      ["index.html", "Getting Started"],
      ["new-in-0.18.html", "New in 0.18"],
      ["release-notes-0.18.html", "0.18 Release Notes"],
      ["new-in-0.17.html", "New in 0.17"],
      ["release-notes-0.17.html", "0.17 Release Notes"],
      ["new-in-0.16.html", "New in 0.16"],
      ["release-notes-0.16.html", "0.16 Release Notes"],
      ["new-in-0.15.html", "New in 0.15"],
      ["release-notes-0.15.html", "0.15 Release Notes"],
      ["new-in-0.14.html", "New in 0.14"],
      ["release-notes-0.14.html", "0.14 Release Notes"],
      ["new-in-0.13.html", "New in 0.13"],
      ["release-notes-0.13.html", "0.13 Release Notes"],
      ["new-in-0.12.html", "New in 0.12"],
      ["release-notes-0.12.html", "0.12 Release Notes"],
      ["install.html", "Installation"],
      ["grader.html", "Library & Grader"],
      ["importing.html", "Import Images"],
    ],
  },
  {
    label: "Review",
    pages: [
      ["screening.html", "Quality Screening"],
      ["astrometry.html", "Sky Context & Solver"],
      ["astrometry-quality.html", "Astrometry Quality"],
      ["satellites.html", "Satellite Tracks"],
      ["sky.html", "Sky Coverage"],
    ],
  },
  {
    label: "Stack",
    pages: [
      ["stacking.html", "Stacks"],
      ["wbpp.html", "WBPP Runs"],
      ["calibration.html", "Calibration Libraries"],
      ["calibration-grading.html", "Calibration Grades & Coverage"],
      ["calibration-flats.html", "Flats & Dust Changes"],
      ["calibration-masters.html", "Calibration Masters & Settings"],
      ["exporting.html", "Export & AstroBin"],
    ],
  },
  {
    label: "Plan",
    pages: [
      ["planning.html", "Planning"],
      ["framing.html", "Framing"],
      ["activation.html", "Exposures & Activation"],
      ["rigs.html", "Rigs, Sites & Live"],
      ["collaboration.html", "Collaboration"],
    ],
  },
  {
    label: "Operate",
    pages: [
      ["storage.html", "Storage & Performance"],
      ["workers.html", "Workers"],
      ["backups.html", "Backups"],
    ],
  },
  {
    label: "Server",
    pages: [
      ["configuration.html", "Configuration & API"],
      ["authentication.html", "Server Accounts"],
      ["sync-plugin.html", "Connect N.I.N.A."],
      ["mcp.html", "MCP for Agents"],
    ],
  },
  {
    label: "Advanced workflows",
    pages: [
      ["workflows.html", "Rejects & Database Transfer"],
      ["cli.html", "CLI Reference"],
    ],
  },
  {
    label: "PixInsight",
    pages: [
      ["pixinsight.html", "PixInsight Scripts"],
    ],
  },
];

function guardHome(file) {
  if (file === "404.html") return "/";
  return file.includes("/") ? "../" : "./";
}

function header(file) {
  const home = guardHome(file);
  const docs = home + "docs/";
  const section = file === "index.html" ? "#" : home + "#";
  const navigation = productNavigation({
    home,
    assets: home + "psf-studio/",
    download: section + "install",
    explore: [
      navigationLink(section + "planning", "Plan observations"),
      navigationLink(section + "screening", "Grade frames"),
      navigationLink(section + "stacking", "Stack images"),
      navigationLink("https://demo.psf-guard.com/", "Live demo", ' target="_blank" rel="noopener" aria-label="Open the live PSF Guard demo in a new tab" onclick="gtag_report_demo()"'),
      navigationLink("https://github.com/theatrus/psf-guard", "Source on GitHub", ` onclick="return gtag_report_conversion('https://github.com/theatrus/psf-guard')"`),
    ],
    guides: [
      navigationLink(docs, "Guard getting started"),
      navigationLink(docs + "install.html", "Installation"),
      navigationLink(docs + "planning.html", "Planning"),
      navigationLink(docs + "grader.html", "Library &amp; Grader"),
      navigationLink(docs + "stacking.html", "Stacks"),
      navigationLink("https://psf.studio/guide.html", "Studio getting started"),
    ],
  });
  return `<!-- site-header:start -->
<header class="site-header">
  ${navigation}
</header>
<!-- site-header:end -->`;
}

function googleTag() {
  return `<!-- google-tag:start -->
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GT-WPLWLB7B"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'AW-1059723840');
  gtag('config', 'GT-WPLWLB7B');
</script>
<!-- Event snippets for Outbound click conversions (call from a link's onclick). -->
<!-- gtag_report_conversion: Download + GitHub links (same-tab; navigates after the beacon). -->
<!-- gtag_report_demo: the Live demo link (target=_blank; fire-and-forget so the new tab still opens). -->
<script>
function gtag_report_conversion(url) {
  var done = false;
  var go = function () {
    if (done) return;
    done = true;
    if (typeof(url) !== 'undefined') { window.location = url; }
  };
  gtag('event', 'conversion', {
      'send_to': 'AW-18350447582/lLNaCJjDgdccEN63lq5E',
      'value': 1.0,
      'currency': 'USD',
      'event_callback': go
  });
  setTimeout(go, 1000);
  return false;
}
function gtag_report_demo() {
  gtag('event', 'conversion', {
      'send_to': 'AW-18350447582/haZMCIXZ6dYcEN63lq5E',
      'value': 1.0,
      'currency': 'USD'
  });
}
</script>
<!-- google-tag:end -->`;
}

function sidebar(file) {
  const activePage = path.basename(file);
  const groups = docsNavigation
    .map(({ label, pages }) => {
      const links = pages.map(([href, pageLabel]) => {
        const active = href === activePage ? ' class="active" aria-current="page"' : "";
        return `    <li><a href="${href === "index.html" ? "./" : href}"${active}>${pageLabel}</a></li>`;
      }).join("\n");
      return `  <h4>${label}</h4>\n  <ul>\n${links}\n  </ul>`;
    })
    .join("\n");

  return `<!-- docs-nav:start -->
<aside class="docs-nav">
<details class="docs-menu" open>
  <summary>Browse documentation</summary>
  <div class="docs-nav-sections">
${groups}
  <h4>Project</h4>
  <ul>
    <li><a href="https://github.com/theatrus/psf-guard" onclick="return gtag_report_conversion('https://github.com/theatrus/psf-guard')">GitHub</a></li>
    <li><a href="https://github.com/theatrus/psf-guard/releases" onclick="return gtag_report_conversion('https://github.com/theatrus/psf-guard/releases')">Releases</a></li>
    <li><a href="https://github.com/theatrus/psf-guard/issues" onclick="return gtag_report_conversion('https://github.com/theatrus/psf-guard/issues')">Report an issue</a></li>
    <li><a href="https://theatr.us/software">More at theatr.us</a></li>
  </ul>
  </div>
</details>
<script>
  (() => {
    const menu = document.currentScript.previousElementSibling;
    const narrow = window.matchMedia("(max-width: 900px)");
    const sync = () => { menu.open = !narrow.matches; };
    sync();
    narrow.addEventListener("change", sync);
    const nav = menu.parentElement;
    const active = menu.querySelector("a.active");
    if (active && nav.scrollHeight > nav.clientHeight) {
      nav.scrollTop = active.offsetTop - nav.clientHeight / 2;
    }
  })();
</script>
</aside>
<!-- docs-nav:end -->`;
}

// robots.txt + a generated sitemap.xml. The sitemap enumerates every indexable
// page (all of `pages` except 404.html), so adding/removing a page and rebuilding
// keeps it current — no hand-maintained URL list. lastmod comes from each file's
// last git commit (stable; changes only when the page changes).
function lastmod(file) {
  try {
    const d = execSync(`git log -1 --format=%cs -- "${file}"`, {
      cwd: root,
      stdio: ["ignore", "pipe", "ignore"],
    }).toString().trim();
    return d || null;
  } catch {
    return null;
  }
}

function sitemapXml(files, origin, sourceDirectory = "") {
  const urls = files
    .filter((f) => f !== "404.html")
    .map((file) => {
      const lm = lastmod(path.join(sourceDirectory, file));
      const url = origin + "/" + file.replace(/(^|\/)index\.html$/, "$1");
      return `  <url>\n    <loc>${url}</loc>\n` +
        (lm ? `    <lastmod>${lm}</lastmod>\n` : "") +
        `  </url>`;
    });
  return `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${urls.join("\n")}\n</urlset>\n`;
}

function robotsTxt(origin) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
}

function replaceGeneratedBlock(html, name, fallback, generated, file) {
  const marker = new RegExp(`<!-- ${name}:start -->[\\s\\S]*?<!-- ${name}:end -->`);
  if (marker.test(html)) return html.replace(marker, generated);
  if (fallback.test(html)) return html.replace(fallback, generated);
  throw new Error(`${file}: could not find ${name} block`);
}

function replaceOrInsertGeneratedBlock(html, name, generated, file) {
  const marker = new RegExp(`<!-- ${name}:start -->[\\s\\S]*?<!-- ${name}:end -->`);
  if (marker.test(html)) return html.replace(marker, generated);
  if (/<\/head>/.test(html)) return html.replace(/<\/head>/, `${generated}\n</head>`);
  throw new Error(`${file}: could not find </head> for ${name} block`);
}

function versionStylesheets(html, pageUrl, siteRoot) {
  return html.replace(/<link\b[^>]*>/gi, (tag) => {
    if (!/\srel=["']stylesheet["']/i.test(tag)) return tag;
    return tag.replace(/(\shref=)(["'])(.*?)\2/i, (attribute, prefix, quote, href) => {
      const url = new URL(href.replaceAll("&amp;", "&"), pageUrl);
      if (url.origin !== pageUrl.origin) return attribute;
      const css = fs.readFileSync(path.join(siteRoot, decodeURIComponent(url.pathname)));
      const version = createHash("sha256").update(css).digest("hex").slice(0, 16);
      url.searchParams.set("v", version);
      const pathname = href.split(/[?#]/, 1)[0];
      return prefix + quote + pathname + url.search.replaceAll("&", "&amp;") + url.hash + quote;
    });
  });
}

function tulipComparison(html, file) {
  const base = file === "psf-studio/index.html" ? "" : guardHome(file) + "psf-studio/";
  const block = `<!-- tulip:start -->
  <div class="tulip" role="group" aria-label="Tulip Nebula before and after Seiza Sharpen">
    <div class="tulip-view">
      <img src="${base}assets/tulip-hso-original.webp" alt="Tulip Nebula, original" width="1800" height="1200" loading="lazy">
      <div class="tulip-after">
        <img src="${base}assets/tulip-hso-sharpened.webp" alt="Tulip Nebula, sharpened" width="1800" height="1200" loading="lazy">
      </div>
      <span class="tulip-left" aria-hidden="true">Sharpened</span>
      <span class="tulip-right" aria-hidden="true">Original</span>
    </div>
    <div class="tulip-control" hidden>
      Sharpened <span>50%</span>
      <input type="range" min="0" max="100" value="50" aria-label="Compare original and sharpened views of Tulip Nebula">
    </div>
    <div class="tulip-copy">
      Compare the small stars beside the dark dust lanes in the Tulip Nebula (Sh2-101).
      Both views use the same stretch. <a href="https://seiza.fyi/models">See Seiza Sharpen, Denoise and Star Removal on more targets</a>.
    </div>
  </div>
  <script defer src="${base}tulip.js"></script>
  <!-- tulip:end -->`;
  return replaceGeneratedBlock(html, "tulip", /<!-- tulip -->/, block, file);
}

const stale = [];
const generatedPages = new Set(pages);
for (const file of trackedPages) {
  const fullPath = path.join(root, file);
  const original = fs.readFileSync(fullPath, "utf8");
  let generated = file === "index.html" || file === "studio/index.html"
    ? tulipComparison(original, file)
    : original;

  if (generatedPages.has(file)) {
    generated = navigationStylesheet(generated, guardHome(file) + "psf-studio/");
    generated = replaceGeneratedBlock(
      generated,
      "site-header",
      /<header class="site-header">[\s\S]*?<\/header>/,
      header(file),
      file,
    );
  }

  if (generatedPages.has(file) && file.startsWith("docs/")) {
    generated = replaceGeneratedBlock(
      generated,
      "docs-nav",
      /<aside class="docs-nav">[\s\S]*?<\/aside>/,
      sidebar(file),
      file,
    );
  }

  generated = replaceOrInsertGeneratedBlock(
    generated,
    "google-tag",
    googleTag(),
    file,
  );

  generated = versionStylesheets(generated, new URL(file, siteUrl), root);

  if (generated !== original) {
    stale.push(file);
    if (!checkOnly) fs.writeFileSync(fullPath, generated);
  }
}

for (const file of studioPages) {
  const name = `psf-studio/${file}`;
  const fullPath = path.join(root, name);
  const html = fs.readFileSync(fullPath, "utf8");
  const content = file === "index.html" ? tulipComparison(html, name) : html;
  const generated = versionStylesheets(renderStudioPage(file, content), new URL(file, studioUrl), path.join(root, "psf-studio"));
  if (html !== generated) {
    stale.push(name);
    if (!checkOnly) fs.writeFileSync(fullPath, generated);
  }
}

// Each domain has its own document root.
for (const [name, content] of [
  ["sitemap.xml", sitemapXml(pages, siteUrl)],
  ["robots.txt", robotsTxt(siteUrl)],
  ["psf-studio/sitemap.xml", sitemapXml(studioPages, studioUrl, "psf-studio")],
  ["psf-studio/robots.txt", robotsTxt(studioUrl)],
]) {
  const p = path.join(root, name);
  const current = fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
  if (current !== content) {
    stale.push(name);
    if (!checkOnly) fs.writeFileSync(p, content);
  }
}

if (checkOnly && stale.length > 0) {
  console.error(`Generated output is stale: ${stale.join(", ")}`);
  console.error("Run npm run build and commit the resulting files.");
  process.exit(1);
}

const count = trackedPages.length + studioPages.length;
console.log(`${checkOnly ? "Checked" : "Generated"} shared elements in ${count} pages and both sites' sitemaps and robots.txt.`);
