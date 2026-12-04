// Leave the table of contents open on wide screens and available on narrow ones.
const contents = document.querySelector(".contents");
const smallScreen = window.matchMedia("(max-width: 48rem)");
const setInitialLayout = () => { contents.open = !smallScreen.matches; };
setInitialLayout();
smallScreen.addEventListener("change", setInitialLayout);
