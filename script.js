/* ============================================================
   Pierre Emmel — Portfolio
   ============================================================ */

/* ---- Roles cycled by the typing effect (edit them in content.js) ---- */
const ROLES = SITE.roles;

/* ---- Typing effect settings (milliseconds) ---- */
const TYPING_SPEED = 90;   // speed while typing a role
const ERASING_SPEED = 50;  // speed while deleting a role
const PAUSE_FULL = 1600;   // pause after a role is fully typed
const PAUSE_EMPTY = 400;   // pause after a role is fully erased

document.addEventListener("DOMContentLoaded", () => {
  /* ============ Typing effect ============ */
  const typedEl = document.getElementById("typed-text");

  function typeRoles() {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const currentRole = ROLES[roleIndex];

      if (!deleting) {
        typedEl.textContent = currentRole.slice(0, ++charIndex);
        if (charIndex === currentRole.length) {
          deleting = true;
          setTimeout(tick, PAUSE_FULL);
          return;
        }
        setTimeout(tick, TYPING_SPEED);
      } else {
        typedEl.textContent = currentRole.slice(0, --charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % ROLES.length;
          setTimeout(tick, PAUSE_EMPTY);
          return;
        }
        setTimeout(tick, ERASING_SPEED);
      }
    }

    tick();
  }

  if (typedEl && ROLES.length > 0) {
    typeRoles();
  }

  /* ============ Navbar: scrolled state ============ */
  const navbar = document.getElementById("navbar");

  function onScrollNavbar() {
    navbar.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScrollNavbar, { passive: true });
  onScrollNavbar();

  /* ============ Mobile menu ============ */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close the menu after tapping a link
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  /* ============ Active nav link on scroll ============ */
  const sections = document.querySelectorAll("main section[id]");
  const navAnchors = navLinks.querySelectorAll("a");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navAnchors.forEach((a) => {
            a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  /* ============ Scroll reveal on sections ============ */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    // Not a percentage: a very tall section would never reach it and stay invisible
    { rootMargin: "0px 0px -15% 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ============ Staggered pop-in for skill chips ============ */
  const chipsObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll(".skill-chip").forEach((chip, i) => {
            chip.style.transitionDelay = `${i * 70}ms`;
            chip.classList.add("pop-in");
          });
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  document.querySelectorAll(".skills-list").forEach((list) => chipsObserver.observe(list));

  /* ============ Back to top button ============ */
  const backToTop = document.getElementById("back-to-top");

  function onScrollBackToTop() {
    backToTop.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", onScrollBackToTop, { passive: true });
  onScrollBackToTop();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ============ Footer year ============ */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
