/* Navigation bar, mobile menu, current section and "back to top" */

export function initNavigation() {
  initScrollState();
  initMenu();
  initCurrentSection();
}

function initScrollState() {
  const navbar = document.getElementById("navbar");
  const backToTop = document.getElementById("back-to-top");

  function update() {
    navbar.classList.toggle("scrolled", window.scrollY > 10);
    backToTop.classList.toggle("show", window.scrollY > 500);
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
}

function initMenu() {
  const toggle = document.getElementById("menu-toggle");
  const links = document.getElementById("nav-links");

  function setOpen(open) {
    links.classList.toggle("open", open);
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => setOpen(!links.classList.contains("open")));
  links.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && links.classList.contains("open")) {
      setOpen(false);
      toggle.focus();
    }
  });
}

function initCurrentSection() {
  const links = document.querySelectorAll("#nav-links a");

  const observer = new IntersectionObserver(
    (entries) => {
      const current = entries.find((entry) => entry.isIntersecting);
      if (!current) return;
      links.forEach((link) => link.classList.toggle("active", link.hash === `#${current.target.id}`));
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
}
