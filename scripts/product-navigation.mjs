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

export function productNavigation({ studio = false, home, logo, assets, explore, guides, download }) {
  const current = studio ? "PSF Studio" : "PSF Guard";
  const products = [
    ["PSF Guard", studio ? "https://psf-guard.com/" : home, "Plan observations, grade frames, and build stacks."],
    ["PSF Studio", studio ? home : "https://psf.studio/", "Stretch, blend, and export your stacks."],
  ];
  const choices = products.map(([name, url, description]) => `<a href="${url}"${name === current ? ' aria-current="true"' : ""}>
        <strong>${name}</strong>${name === current ? '<small>Current site</small>' : ""}
        <span>${description}</span>
      </a>`).join("\n      ");
  return `<nav class="product-nav" aria-label="Primary navigation">
    <div class="product-brand">
      <a href="${home}"><img src="${logo}" width="32" height="32" alt="">${current}</a>
      <button type="button" class="switch-product" aria-label="Switch product" title="Switch product" aria-haspopup="dialog" aria-controls="product-picker" hidden><span aria-hidden="true">⇅</span> Switch</button>
    </div>
    <div class="nav-groups">
      ${dropdown("Explore", explore)}
      ${dropdown("Docs", guides)}
    </div>
    <a class="nav-download" href="${download}">Download</a>
  </nav>
  <dialog class="product-picker" id="product-picker" aria-labelledby="picker-title">
    <div class="picker-heading"><h2 id="picker-title">Switch product</h2>
      <form method="dialog"><button aria-label="Close" autofocus>×</button></form>
    </div>
    <div class="product-choices">
      ${choices}
    </div>
  </dialog>
  <script defer src="${assets}navigation.js"></script>`;
}
