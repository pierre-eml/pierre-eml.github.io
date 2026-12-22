import { boolean, file, list, object, required, string, url } from "../../build/schema.js";
import { html } from "../html.js";
import { link } from "../link.js";

/* The buttons stay hidden until client/filters.js makes them work */
function filters(tags) {
  return html`
        <div class="filters" role="group" aria-label="Filter projects by tag" hidden>
          <button type="button" class="filter-btn" aria-pressed="true">All</button>
          ${tags.map((tag) => html`<button type="button" class="filter-btn" aria-pressed="false" data-tag="${tag}">${tag}</button>`)}
        </div>`;
}

function card({ title, description, tags = [], image, imageAlt, code, demo }) {
  return html`
          <article class="project-card" data-tags="${JSON.stringify(tags)}">
            <div class="project-card-body">
              ${image && html`<img class="project-image" src="${image}" alt="${imageAlt || title}" loading="lazy">`}
              <h3>${title}</h3>
              ${description && html`<p>${description}</p>`}
              ${tags.length > 0 && html`<div class="project-tags">${tags.map((tag) => html`<span class="tag">${tag}</span>`)}</div>`}
            </div>
            ${(code || demo) && html`<div class="project-card-links">
              ${code && link({ url: code, className: "card-link", label: `${title} source code` }, "Code")}
              ${demo && link({ url: demo, className: "card-link", label: `${title} live demo` }, "Live Demo")}
            </div>`}
          </article>`;
}

export const projects = {
  options: {
    filter: boolean,
    items: required(list(object({
      title: required(string),
      description: string,
      tags: list(string),
      image: file,
      imageAlt: string,
      code: url,
      demo: url,
    }))),
  },

  render({ items, filter }) {
    const tags = [...new Set(items.flatMap((item) => item.tags ?? []))];
    return html`${filter && tags.length > 1 && filters(tags)}
        <div class="projects-grid">${items.map(card)}
        </div>`;
  },
};
