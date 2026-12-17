// Language toggle: remembers the choice between pages
const langButton = document.querySelector(".lang-toggle");
let currentLang = localStorage.getItem("lang") || "en";

function applyLang() {
  document.querySelectorAll("[data-en]").forEach((el) => {
    el.innerHTML = el.getAttribute("data-" + currentLang);
  });
  document.documentElement.lang = currentLang;
  langButton.textContent = currentLang === "en" ? "FR" : "EN";
}

langButton.addEventListener("click", () => {
  currentLang = currentLang === "en" ? "fr" : "en";
  localStorage.setItem("lang", currentLang);
  applyLang();
});

// Mobile menu: show or hide the links
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

applyLang();
