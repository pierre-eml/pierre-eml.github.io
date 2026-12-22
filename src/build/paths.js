import { fileURLToPath } from "node:url";

const fromRoot = (path) => fileURLToPath(new URL(`../../${path}`, import.meta.url));

export const ROOT = fromRoot("");
export const CONTENT = fromRoot("content.js");
export const SOURCE = fromRoot("src");
export const STATIC = fromRoot("static");
export const STYLES = fromRoot("src/styles");
export const CLIENT = fromRoot("src/client");
export const OUTPUT = fromRoot("_site");
