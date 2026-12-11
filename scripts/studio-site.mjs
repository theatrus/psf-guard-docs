import { navigationLink, navigationStylesheet, productNavigation } from "./product-navigation.mjs";

const chapters = [
  ["guide.html", "First picture"],
  ["how-to.html", "I want to…"],
  ["tools.html", "All tools"],
  ["recipes.html", "Recipes and palettes"],
  ["hdr.html", "HDR editing and export"],
  ["walkthroughs.html", "Walkthroughs"],
  ["stretches.html", "Stretches"],
  ["workspace.html", "Workspace"],
  ["processing.html", "Processing"],
  ["pixel-math.html", "Pixel math"],
];

export const studioPages = ["index.html", ...chapters.map(([file]) => file)];

export function renderStudioPage(file, html) {
  const section = file === "index.html" ? "#" : "index.html#";
  const navigation = productNavigation({
    studio: true,
    home: "./",
    assets: "",
    download: section + "download",
    explore: [
      navigationLink(section + "live-stretch", "Watch a live edit"),
      navigationLink(section + "examples-title", "Processing gallery"),
      navigationLink("hdr.html", "HDR editing and export"),
      navigationLink(section + "about", "About PSF Studio"),
      navigationLink("https://psf-guard.com/", "PSF Guard"),
    ],
    guides: [
      ...chapters.map(([href, label]) => navigationLink(href, label, href === file ? ' aria-current="page"' : "")),
      navigationLink("psf-studio-manual.pdf", "Download manual (PDF)"),
    ],
  });
  const docSubnav = file === "index.html" ? "" : `\n  <nav class="doc-subnav" aria-label="Documentation chapters">\n    <div class="doc-subnav-inner">\n      ${chapters.map(([href, label]) => navigationLink(href, label, href === file ? ' aria-current="page"' : "")).join("\n      ")}\n    </div>\n  </nav>`;
  const header = `<!-- studio-header:start -->
<a class="skip" href="#main">Skip to content</a>
<header class="bar">
  ${navigation}${docSubnav}
</header>
<!-- studio-header:end -->`;
  const footer = `<!-- studio-footer:start -->
<footer><div class="foot"><span>PSF Studio 0.15</span>
  <nav aria-label="More from PSF Studio">
    <a href="psf-studio-manual.pdf">Download manual (PDF)</a>
    <a href="https://psf-guard.com/">PSF Guard</a>
    <a href="https://github.com/theatrus/psf-guard">Source on GitHub</a>
  </nav>
</div></footer>
<!-- studio-footer:end -->`;
  let page = navigationStylesheet(html, "").replace(/<!-- studio-header:start -->[\s\S]*?<!-- studio-header:end -->/, header)
    .replace(/<!-- studio-footer:start -->[\s\S]*?<!-- studio-footer:end -->/, footer);
  if (file !== "index.html") {
    const article = html.match(/<article>[\s\S]*?<\/article>/)[0];
    const headings = [...article.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)];
    const sections = headings.map(([, id, heading]) =>
      `      <a href="#${id}">${heading}</a>`,
    ).join("\n");
    const contents = `<!-- contents:start -->
  <details class="contents" open>
    <summary>On this page</summary>
    <nav aria-label="On this page">
${sections}
    </nav>
  </details>
  <!-- contents:end -->`;
    page = page.replace(/<!-- contents:start -->[\s\S]*?<!-- contents:end -->/, contents);
  }
  return page;
}
