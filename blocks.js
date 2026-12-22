/* ============================================================
   BLOCKS — turns the data in content.js into HTML.

   To create a new block type, add a function to BLOCKS. It receives
   the section's data and returns the element(s) to put in it. The
   heading, subtitle, menu link and animation are handled for you.
   ============================================================ */

const ICONS = {
  github: '<path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>',
  linkedin: '<path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/>',
  email: '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>',
};

/* Create an element: h("p", { class: "intro" }, "Hello", otherElement)
   Empty children and attributes are skipped; text is always escaped. */
function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs || {})) {
    if (value !== undefined && value !== null && value !== false) el.setAttribute(name, value);
  }
  el.append(...children.flat().filter(Boolean));
  return el;
}

function icon(name) {
  if (!ICONS[name]) return null;
  const wrapper = document.createElement("span");
  wrapper.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">${ICONS[name]}</svg>`;
  return wrapper.firstElementChild;
}

/* Attributes for a link; external sites open in a new tab */
function linkAttrs(url) {
  return /^https?:/.test(url) ? { href: url, target: "_blank", rel: "noopener noreferrer" } : { href: url };
}

function projectCard(project) {
  const links = [
    project.code && h("a", { ...linkAttrs(project.code), class: "card-link", "aria-label": `${project.title} source code` }, "Code"),
    project.demo && h("a", { ...linkAttrs(project.demo), class: "card-link", "aria-label": `${project.title} live demo` }, "Live Demo"),
  ].filter(Boolean);
  const tags = project.tags || [];

  return h("article", { class: "project-card" },
    h("div", { class: "project-card-body" },
      project.image && h("img", { class: "project-image", src: project.image, alt: "", loading: "lazy" }),
      h("h3", null, project.title),
      project.description && h("p", null, project.description),
      tags.length > 0 && h("div", { class: "project-tags" }, tags.map((tag) => h("span", { class: "tag" }, tag)))
    ),
    links.length > 0 && h("div", { class: "project-card-links" }, links)
  );
}

const BLOCKS = {
  projects({ items = [], filter }) {
    const cards = items.map(projectCard);
    const grid = h("div", { class: "projects-grid" }, cards);
    const tags = [...new Set(items.flatMap((item) => item.tags || []))];
    if (!filter || tags.length < 2) return grid;

    const buttons = ["All", ...tags].map((label, index) => {
      const button = h("button", { type: "button", class: "filter-btn", "aria-pressed": String(index === 0) }, label);
      button.addEventListener("click", () => {
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
        cards.forEach((card, i) => {
          card.hidden = index !== 0 && !(items[i].tags || []).includes(label);
        });
      });
      return button;
    });
    return [h("div", { class: "filters", role: "group", "aria-label": "Filter projects by tag" }, buttons), grid];
  },

  text({ paragraphs = [], image, imageAlt }) {
    return h("div", { class: image ? "text-block with-image" : "text-block" },
      h("div", null, paragraphs.map((text) => h("p", null, text))),
      image && h("img", { src: image, alt: imageAlt || "", loading: "lazy" })
    );
  },

  chips({ items = [] }) {
    return h("ul", { class: "skills-list" }, items.map((item) => h("li", { class: "skill-chip" }, item)));
  },

  timeline({ items = [] }) {
    return h("ol", { class: "timeline" }, items.map((item) =>
      h("li", { class: "timeline-item" },
        item.date && h("p", { class: "timeline-date" }, item.date),
        h("h3", null, item.title),
        item.place && h("p", { class: "timeline-place" }, item.place),
        item.description && h("p", null, item.description)
      )
    ));
  },

  links({ items = [] }) {
    return h("div", { class: "contact-buttons" }, items.filter((item) => item.url).map((item) =>
      h("a", { ...linkAttrs(item.url), class: `btn ${item.primary ? "btn-primary" : "btn-outline"} contact-btn` },
        icon(item.icon), item.label)
    ));
  },
};

/* Build the page: one <section> and one menu link per visible entry */
(function renderSite() {
  const main = document.querySelector("main");
  const nav = document.getElementById("nav-links");

  SITE.sections.filter((section) => !section.hidden).forEach((section) => {
    const block = Object.hasOwn(BLOCKS, section.type) && BLOCKS[section.type];
    if (!block) {
      console.warn(`content.js: unknown block type "${section.type}" in section "${section.id}"`);
      return;
    }

    main.append(
      h("section", { id: section.id, class: "section reveal" },
        h("div", { class: "container" },
          h("h2", { class: "section-title" }, section.title),
          h("p", { class: "section-subtitle" }, section.subtitle),
          block(section)
        )
      )
    );

    if (section.nav !== false) {
      nav.append(h("li", null, h("a", { href: `#${section.id}` }, section.nav || section.title)));
    }
  });
})();
