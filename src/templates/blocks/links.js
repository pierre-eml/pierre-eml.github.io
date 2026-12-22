import { boolean, list, object, oneOf, required, string, url } from "../../build/schema.js";
import { html } from "../html.js";
import { icon, ICON_NAMES } from "../icons.js";
import { button } from "../link.js";

export const links = {
  options: {
    items: required(list(object({
      label: required(string),
      url,
      icon: oneOf(ICON_NAMES),
      primary: boolean,
    }))),
  },

  render: ({ items }) => html`
        <div class="links">
          ${items.filter((item) => item.url).map((item) => button(item, html`${item.icon && icon(item.icon)}${item.label}`))}
        </div>`,
};
