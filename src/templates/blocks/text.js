import { file, list, required, string } from "../../build/schema.js";
import { html } from "../html.js";

export const text = {
  options: { paragraphs: required(list(string)), image: file, imageAlt: string },

  render: ({ title, paragraphs, image, imageAlt }) => html`
        <div class="text-block${image && " with-image"}">
          <div>
            ${paragraphs.map((paragraph) => html`<p>${paragraph}</p>`)}
          </div>
          ${image && html`<img src="${image}" alt="${imageAlt || title}" loading="lazy">`}
        </div>`,
};
