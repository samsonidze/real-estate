"use strict";

const $navbar = document.querySelector("[data-navbar");
const $navToggler = document.querySelector("[data-nav-toggler");

$navToggler.addEventListener("click", () => $navbar.classList.toggle("active"));

const $header = document.querySelector("[data-header]");

window.addEventListener("scroll", (e) => {
  $header.classList[window.scrollY > 50 ? "add" : "remove"]("active");
});

// favourite

const $toggleBtns = document.querySelectorAll("[data-toggle-btn");

$toggleBtns.forEach(($toggleBtn) => {
  $toggleBtn.addEventListener("click", () => {
    $toggleBtn.classList.toggle("active");
  });
});

document.querySelectorAll(".navbar-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault(); // prevent jumping to top if href="#"

    // remove active from all
    document
      .querySelectorAll(".navbar-link")
      .forEach((l) => l.classList.remove("active"));

    // add active to clicked one
    link.classList.add("active");
  });
});
