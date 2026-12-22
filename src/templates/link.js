import { html } from "./html.js";

/* A link; other websites open in a new tab */
export function link({ url, className, label }, content) {
  const external = /^https?:/.test(url);
  return html`<a href="${url}" class="${className}"${label && html` aria-label="${label}"`}${external && html` target="_blank" rel="noopener noreferrer"`}>${content}</a>`;
}

export function button({ url, primary }, content) {
  return link({ url, className: `btn ${primary ? "btn-primary" : "btn-outline"}` }, content);
}
