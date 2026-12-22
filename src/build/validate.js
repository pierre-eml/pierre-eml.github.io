/* Checks content.js and reports every mistake at once */

import { BLOCKS } from "../templates/blocks/index.js";
import { boolean, file, list, object, oneOf, required, siteUrl, string, url } from "./schema.js";

const sectionType = required(oneOf(Object.keys(BLOCKS)));

function sectionId(value, path, errors) {
  if (typeof value !== "string" || !/^[a-z][a-z0-9-]*$/.test(value)) {
    errors.push(`${path} must only contain lowercase letters, digits and "-"`);
  }
}

function navLabel(value, path, errors) {
  if (value !== false) string(value, path, errors);
}

function section(value, path, errors) {
  const block = Object.hasOwn(BLOCKS, value?.type ?? "") ? BLOCKS[value.type] : null;
  if (!block) {
    sectionType(value?.type, `${path}.type`, errors);
    return;
  }
  object({
    type: sectionType,
    id: required(sectionId),
    title: required(string),
    nav: navLabel,
    subtitle: string,
    hidden: boolean,
    ...block.options,
  })(value, path, errors);
}

function redirectSource(value, path, errors) {
  if (typeof value !== "string" || !/^[\w-]+(\/[\w-]+)*(\.html)?$/.test(value)) {
    errors.push(`${path} must look like "old-page.html" or "old-page"`);
  }
}

const site = object({
  meta: required(object({
    url: required(siteUrl),
    title: required(string),
    description: required(string),
    author: required(string),
    image: required(file),
    imageAlt: required(string),
  })),
  hero: required(object({
    greeting: string,
    name: required(string),
    rolePrefix: string,
    roles: required(list(required(string))),
    tagline: string,
    buttons: list(object({ label: required(string), url: required(url), primary: boolean })),
  })),
  redirects: list(object({ from: required(redirectSource), to: required(string) })),
  sections: required(list(section)),
});

export function validate(content) {
  const errors = [];
  site(content, "content", errors);

  const ids = ["home"]; // the top of the page
  for (const { id } of Array.isArray(content?.sections) ? content.sections.filter(Boolean) : []) {
    if (ids.includes(id)) errors.push(`the id "${id}" is used twice`);
    ids.push(id);
  }
  return errors;
}

/* Links such as "#projects" must lead to a section of the page */
export function findBrokenAnchors(page) {
  const ids = new Set([...page.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]));
  return [...page.matchAll(/ href="#([^"]+)"/g)]
    .filter((match) => !ids.has(match[1]))
    .map((match) => `the link "#${match[1]}" does not lead to any visible section`);
}
