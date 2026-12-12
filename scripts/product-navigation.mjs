// Both domains serve these shared assets from the Studio directory.
export function navigationStylesheet(html, assets) {
  if (html.includes(`href="${assets}navigation.css`)) return html;
  return html.replace("</head>", `  <link rel="stylesheet" href="${assets}navigation.css">\n</head>`);
}

export function navigationLink(href, label, attributes = "") {
  return `<a href="${href}"${attributes}>${label}</a>`;
}

function dropdown(label, links) {
  return `<details class="nav-group" name="primary-menu">
      <summary>${label}</summary>
      <div class="nav-list">
        ${links.join("\n        ")}
      </div>
    </details>`;
}

export function productNavigation({ studio = false, home, assets, explore, guides, download }) {
  const products = [
    ["PSF Guard", studio ? "https://psf-guard.com/" : home, "guard.svg", !studio],
    ["PSF Studio", studio ? home : "https://psf.studio/", "studio.svg", studio],
    ["Seiza", "https://seiza.fyi/", "seiza.png", false],
  ];
  const links = products.map(([name, href, icon, current]) =>
    `<a href="${href}"${current ? ' aria-current="true"' : ""}><img src="${assets}assets/${icon}" width="24" height="24" alt="">${name}</a>`
  ).join("\n      ");
  return `<nav class="product-nav" aria-label="Primary navigation">
    <div class="product-links" role="group" aria-label="Products">
      ${links}
    </div>
    <div class="nav-groups">
      ${dropdown("Explore", explore)}
      ${dropdown("Docs", guides)}
    </div>
    <div class="nav-kofi">
      <a href="https://ko-fi.com/M5X02C9VDK" target="_blank" rel="noopener" aria-label="Support me on Ko-fi">Ko-fi</a>
    </div>
    <a class="nav-download" href="${download}">Download</a>
  </nav>
  <script defer src="${assets}navigation-menus.js"></script>
  <script defer src="${assets}kofi-button.js"></script>`;
}
