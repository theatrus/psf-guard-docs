const chapters = [
  ["guide.html", "First picture"],
  ["walkthroughs.html", "Walkthroughs"],
  ["stretches.html", "Stretches"],
  ["workspace.html", "Workspace"],
  ["processing.html", "Processing"],
  ["pixel-math.html", "Pixel math"],
];

export const studioPages = ["index.html", ...chapters.map(([file]) => file)];

export function renderStudioPage(file, html) {
  const home = file === "index.html";
  const navigation = home ? [
    ["#live-stretch", "Live edit"],
    ["#examples-title", "Gallery"],
    ["guide.html", "Guide"],
    ["#download", "Download"],
  ] : chapters;
  const links = navigation.map(([href, label]) =>
    `      <a href="${href}"${href === file ? ' aria-current="page"' : ""}>${label}</a>`,
  ).join("\n");
  const header = `<!-- studio-header:start -->
<a class="skip" href="#main">Skip to content</a>
<header class="bar"><div class="bar-inner">
  <a class="wordmark" href="index.html"><img src="assets/studio.svg" width="34" height="34" alt=""> PSF Studio</a>
  <nav aria-label="${home ? "Primary navigation" : "Studio manual"}">
${links}
  </nav>
</div></header>
<!-- studio-header:end -->`;
  const footer = `<!-- studio-footer:start -->
<footer><div class="foot"><span>PSF Studio 0.15</span>
  <nav aria-label="More from PSF Studio">
    <a href="psf-studio-manual.pdf">Download manual (PDF)</a>
    <a href="https://psf-guard.com/studio/">PSF Guard</a>
    <a href="https://github.com/theatrus/psf-guard">Source on GitHub</a>
  </nav>
</div></footer>
<!-- studio-footer:end -->`;
  let page = html.replace(/<!-- studio-header:start -->[\s\S]*?<!-- studio-header:end -->/, header)
    .replace(/<!-- studio-footer:start -->[\s\S]*?<!-- studio-footer:end -->/, footer);
  if (file !== "index.html") {
    const headings = [...html.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)];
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
