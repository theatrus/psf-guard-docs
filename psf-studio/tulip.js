for (const comparison of document.querySelectorAll(".tulip")) {
  const control = comparison.querySelector(".tulip-control");
  const slider = control.querySelector("input");
  const amount = control.querySelector("span");
  const left = comparison.querySelector(".tulip-left");
  const right = comparison.querySelector(".tulip-right");

  function update() {
    const split = slider.valueAsNumber;
    comparison.style.setProperty("--split", split + "%");
    amount.textContent = split + "%";
    slider.setAttribute("aria-valuetext", (100 - split) + "% original, " + split + "% sharpened");
    left.hidden = split < 38;
    right.hidden = split > 62;
  }

  slider.addEventListener("input", update);
  update();
  control.hidden = false;
}
