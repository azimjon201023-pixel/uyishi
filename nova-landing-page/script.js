/* ========================================
   Nova Landing Page interactions
======================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector("#nav-menu");
  const navLinks = document.querySelectorAll("#nav-menu a");
  const backToTopButton = document.querySelector("#back-to-top");
  const signupForm = document.querySelector("#signup-form");
  const formMessage = document.querySelector("#form-message");
  const currentYear = document.querySelector("#current-year");

  // Keep the copyright year up to date.
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Mobile navigation: open/close the menu and update accessibility state.
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      menuToggle.setAttribute(
        "aria-label",
        isExpanded ? "Menyuni ochish" : "Menyuni yopish"
      );
      navMenu.classList.toggle("is-open", !isExpanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Menyuni ochish");
      });
    });

    // Close the mobile menu when the Escape key is pressed.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Menyuni ochish");
      }
    });
  }

  // Show the back-to-top button after the visitor scrolls down.
  const toggleBackToTop = () => {
    if (!backToTopButton) return;

    const shouldShow = window.scrollY > 450;
    backToTopButton.classList.toggle("is-visible", shouldShow);
  };

  window.addEventListener("scroll", toggleBackToTop, { passive: true });
  toggleBackToTop();

  if (backToTopButton) {
    backToTopButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Front-end sign-up validation. Connect this form to a backend or
  // email-marketing service before collecting real user registrations.
  if (signupForm && formMessage) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = signupForm.elements.namedItem("name");
      const emailInput = signupForm.elements.namedItem("email");
      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      formMessage.classList.remove("success", "error");

      if (!name || !email) {
        formMessage.textContent = "Iltimos, barcha maydonlarni to‘ldiring.";
        formMessage.classList.add("error");
        return;
      }

      if (!emailPattern.test(email)) {
        formMessage.textContent = "Iltimos, to‘g‘ri elektron pochta manzilini kiriting.";
        formMessage.classList.add("error");
        emailInput.focus();
        return;
      }

      formMessage.textContent = `Rahmat, ${name}! Forma muvaffaqiyatli tekshirildi.`;
      formMessage.classList.add("success");
      signupForm.reset();
    });
  }
});
