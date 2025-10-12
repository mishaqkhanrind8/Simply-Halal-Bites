// Elements
const menuToggle = document.querySelector('.menu-toggle');
const homeBtn = document.querySelector('.home-btn');
const sideMenu = document.querySelector('nav.hidden');

// Open sidebar
menuToggle.addEventListener('click', () => {
  sideMenu.classList.add('show');
  menuToggle.style.display = 'none';
  homeBtn.style.display = 'inline-block';
});

// Close sidebar
homeBtn.addEventListener('click', () => {
  sideMenu.classList.remove('show');
  homeBtn.style.display = 'none';
  menuToggle.style.display = 'inline-block';
});

window.addEventListener("load", updateWrapper);
window.addEventListener("resize", updateWrapper);

function updateWrapper() {
  const navbar = document.querySelector(".navbar");
  const wrapper = document.querySelector(".wrapper");
  wrapper.style.marginTop = navbar.offsetHeight + "px";
}
