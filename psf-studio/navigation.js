(() => {
  const nav = document.querySelector(".product-nav");
  const trigger = nav.querySelector(".switch-product");
  const picker = document.getElementById("product-picker");
  trigger.hidden = false;

  trigger.addEventListener("click", () => picker.showModal());
  picker.addEventListener("click", event => {
    if (event.target !== picker) return;
    const box = picker.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) picker.close();
  });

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
