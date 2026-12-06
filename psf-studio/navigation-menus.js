(() => {
  const nav = document.querySelector(".product-nav");

  function dismissMenus(event) {
    for (const menu of nav.querySelectorAll(".nav-group[open]")) {
      if (!menu.contains(event.target) || (event.type === "click" && event.target.closest("a"))) menu.open = false;
    }
  }
  document.addEventListener("click", dismissMenus);
  document.addEventListener("focusin", dismissMenus);
  nav.addEventListener("keydown", event => {
    const menu = event.target.closest(".nav-group[open]");
    if (event.key === "Escape" && menu) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
})();
