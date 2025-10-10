window.addEventListener("load", updateWrapper);
window.addEventListener("resize", updateWrapper);

function updateWrapper() {
  const navbar = document.querySelector(".navbar");
  const wrapper = document.querySelector(".wrapper");
  wrapper.style.marginTop = navbar.offsetHeight + "px";
}
