(() => {
  const slot = document.querySelector(".nav-kofi");
  const script = document.createElement("script");
  script.src = "https://storage.ko-fi.com/cdn/widget/Widget_2.js";
  script.onload = () => {
    const widget = window.kofiwidget2;
    if (!widget) return;
    widget.init("Support me on Ko-fi", "#72a4f2", "M5X02C9VDK");
    // draw() writes to the document stream, which is closed after the page loads.
    slot.innerHTML = widget.getHTML();
    slot.querySelector("a").setAttribute("aria-label", "Support me on Ko-fi");
  };
  document.head.append(script);
})();
