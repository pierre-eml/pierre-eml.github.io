import { list, object, required, string } from "../../build/schema.js";
import { html } from "../html.js";

export const timeline = {
  options: {
    items: required(list(object({
      title: required(string),
      date: string,
      place: string,
      description: string,
    }))),
  },

  render: ({ items }) => html`
        <ol class="timeline">${items.map(({ date, title, place, description }) => html`
          <li class="timeline-item">
            ${date && html`<p class="timeline-date">${date}</p>`}
            <h3>${title}</h3>
            ${place && html`<p class="timeline-place">${place}</p>`}
            ${description && html`<p>${description}</p>`}
          </li>`)}
        </ol>`,
};
