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
    <a class="nav-kofi" href="https://ko-fi.com/M5X02C9VDK" target="_blank" rel="noopener"
       aria-label="Donate to support development on Ko-fi" title="Donate to support development on Ko-fi">
      <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 21 3.5 12.6C-2 6.9 5.8-.9 11.3 4.8l.7.8.7-.8C18.2-.9 26 6.9 20.5 12.6Z"/>
      </svg>
      <span>Donate<span class="donation-purpose"> to support development</span></span>
    </a>
    <a class="nav-download" href="${download}">Download</a>
  </nav>
  <script defer src="${assets}navigation-menus.js"></script>`;
}
