/* html`<p>${text}</p>` builds HTML with every value escaped.
   Nested html`...` and arrays are inserted as they are;
   undefined, null and false are skipped (handy for conditions). */

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

class SafeHtml {
  constructor(text) {
    this.text = text;
  }

  toString() {
    return this.text;
  }
}

function toHtml(value) {
  if (value === undefined || value === null || value === false) return "";
  if (Array.isArray(value)) return value.map(toHtml).join("");
  if (value instanceof SafeHtml) return value.text;
  return String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

export function html(strings, ...values) {
  return new SafeHtml(strings.reduce((result, part, i) => result + toHtml(values[i - 1]) + part));
}
