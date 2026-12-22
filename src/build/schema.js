/* Small building blocks to describe what content.js may contain.
   Each one is a function (value, path, errors) that adds a readable
   message to `errors` when the value is wrong. */

import { existsSync } from "node:fs";
import { join } from "node:path";
import { STATIC } from "./paths.js";

const isWebUrl = (value) => /^https?:\/\//.test(value) && URL.canParse(value);

export function string(value, path, errors) {
  if (typeof value !== "string") errors.push(`${path} must be text in quotes`);
}

export function boolean(value, path, errors) {
  if (typeof value !== "boolean") errors.push(`${path} must be true or false`);
}

/* A file of static/, or an image on another website */
export function file(value, path, errors) {
  if (typeof value !== "string") return string(value, path, errors);
  if (value === "" || isWebUrl(value)) return;
  if (!existsSync(join(STATIC, value))) errors.push(`${path}: file not found: static/${value}`);
}

/* A web address, email, phone number, section (#id) or file of static/.
   Links to sections are checked once the page is rendered. */
export function url(value, path, errors) {
  if (typeof value !== "string") return string(value, path, errors);
  if (isWebUrl(value) || /^(mailto:|tel:|#).+/.test(value)) return;
  if (/^[a-z][a-z\d+.-]*:/i.test(value)) errors.push(`${path}: invalid address "${value}"`);
  else file(value, path, errors);
}

export function siteUrl(value, path, errors) {
  if (typeof value !== "string" || !isWebUrl(value) || !value.endsWith("/")) {
    errors.push(`${path} must be a full address ending with "/"`);
  }
}

export function oneOf(allowed) {
  return (value, path, errors) => {
    if (!allowed.includes(value)) errors.push(`${path}: "${value}" is unknown (use one of: ${allowed.join(", ")})`);
  };
}

export function list(type) {
  return (value, path, errors) => {
    if (!Array.isArray(value)) errors.push(`${path} must be a list: [ ... ]`);
    else value.forEach((item, i) => type(item, `${path}[${i}]`, errors));
  };
}

export function object(options) {
  return (value, path, errors) => {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      errors.push(`${path} must be a group of options: { ... }`);
      return;
    }
    for (const name of Object.keys(value)) {
      if (!Object.hasOwn(options, name)) {
        errors.push(`${path}.${name} is not a known option (use: ${Object.keys(options).join(", ")})`);
      }
    }
    for (const [name, type] of Object.entries(options)) {
      if (value[name] !== undefined || type.isRequired) type(value[name], `${path}.${name}`, errors);
    }
  };
}

export function required(type) {
  const check = (value, path, errors) => {
    if (value === undefined || value === "" || (Array.isArray(value) && value.length === 0)) {
      errors.push(`${path} is missing or empty`);
    } else {
      type(value, path, errors);
    }
  };
  check.isRequired = true;
  return check;
}
