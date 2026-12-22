/* Sections appear when scrolled into view */

export function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    // A distance, not a percentage of the section: a very tall section
    // would never reach it and stay invisible.
    { rootMargin: "0px 0px -15% 0px" }
  );
  document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));

  // Only now does the CSS hide the sections (see styles/sections.css)
  document.documentElement.classList.add("js");
}
