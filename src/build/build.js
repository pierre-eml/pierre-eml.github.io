/* Generates the website: content.js + src/ + static/ -> output folder */

import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { renderRedirect, renderRobots, renderSitemap } from "../templates/files.js";
import { renderPage } from "../templates/page.js";
import { CLIENT, STATIC, STYLES } from "./paths.js";
import { findBrokenAnchors, validate } from "./validate.js";

/* Merged into one file, in this order */
const STYLESHEETS = [
  "base", "buttons", "navbar", "hero", "sections",
  "projects", "text", "timeline", "chips", "links",
  "footer", "reduced-motion",
];

export class ContentError extends Error {
  constructor(errors) {
    super(`content.js needs fixing:\n${errors.map((error) => `  - ${error}`).join("\n")}`);
  }
}

function stopIfAny(errors) {
  if (errors.length > 0) throw new ContentError(errors);
}

export function build(content, output) {
  // Everything that can fail because of the content comes first, so that
  // a mistake leaves the previous version untouched.
  stopIfAny(validate(content));
  const page = renderPage(content);
  stopIfAny(findBrokenAnchors(page));

  const { url } = content.meta;
  const files = new Map([
    ["index.html", page],
    ["styles.css", STYLESHEETS.map((name) => readFileSync(join(STYLES, `${name}.css`), "utf8")).join("\n")],
    ["sitemap.xml", renderSitemap(url)],
    ["robots.txt", renderRobots(url)],
  ]);
  for (const { from, to } of content.redirects ?? []) {
    const path = from.endsWith(".html") ? from : `${from}/index.html`;
    if (files.has(path) || existsSync(join(STATIC, path))) stopIfAny([`the redirect "${from}" would replace an existing page`]);
    files.set(path, renderRedirect(new URL(to, url).href));
  }

  rmSync(output, { recursive: true, force: true });
  cpSync(STATIC, output, { recursive: true });
  cpSync(CLIENT, join(output, "js"), { recursive: true });
  for (const [path, text] of files) {
    mkdirSync(dirname(join(output, path)), { recursive: true });
    writeFileSync(join(output, path), text);
  }
}
