import { list, required, string } from "../../build/schema.js";
import { html } from "../html.js";

export const chips = {
  options: { items: required(list(string)) },

  render: ({ items }) => html`
        <ul class="chips">
          ${items.map((item, i) => html`<li class="chip" style="--i: ${i}">${item}</li>`)}
        </ul>`,
};
