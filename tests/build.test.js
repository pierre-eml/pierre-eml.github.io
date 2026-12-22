import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";
import content from "../content.js";
import { build } from "../src/build/build.js";

const folder = mkdtempSync(join(tmpdir(), "site-"));
after(() => rmSync(folder, { recursive: true, force: true }));

const output = join(folder, "site");
const read = (path) => readFileSync(join(output, path), "utf8");

/* A small valid site, independent from the real content */
function sample(changes = {}) {
  return {
    meta: { ...content.meta, url: "https://example.com/" },
    hero: { name: "Name", roles: ["Role"] },
    sections: [{ type: "chips", id: "skills", title: "Skills", items: ["Git"] }],
    ...changes,
  };
}
const withSection = (section) => sample({ sections: [{ id: "one", title: "One", ...section }] });

test("the real content builds", () => {
  build(content, output);
  for (const file of ["index.html", "styles.css", "js/main.js", "favicon.svg", "sitemap.xml", "robots.txt"]) {
    assert.ok(existsSync(join(output, file)), `${file} is missing`);
  }
});

test("content is escaped", () => {
  build(withSection({ type: "text", paragraphs: ['<script>"&'] }), output);
  assert.match(read("index.html"), /<p>&lt;script&gt;&quot;&amp;<\/p>/);
});

test("hidden sections are in neither the page nor the menu", () => {
  const hidden = { type: "chips", id: "draft", title: "Draft", hidden: true, items: ["x"] };
  build(sample({ sections: [...sample().sections, hidden] }), output);
  assert.doesNotMatch(read("index.html"), /draft/i);
});

test("images fall back to the title as alt text", () => {
  build(withSection({ type: "projects", items: [{ title: "Robot", image: "images/og-image.png" }] }), output);
  assert.match(read("index.html"), /<img [^>]*alt="Robot"/);
});

test("links without address are left out", () => {
  build(withSection({ type: "links", items: [{ label: "Email", url: "" }] }), output);
  assert.doesNotMatch(read("index.html"), /Email/);
});

test("redirects, sitemap and robots use the site address", () => {
  build(sample({ redirects: [{ from: "old.html", to: "/#skills" }, { from: "cv", to: "/" }] }), output);
  assert.match(read("old.html"), /url=https:\/\/example\.com\/#skills"/);
  assert.match(read("cv/index.html"), /url=https:\/\/example\.com\/"/);
  assert.match(read("sitemap.xml"), /<loc>https:\/\/example\.com\/<\/loc>/);
  assert.match(read("robots.txt"), /Sitemap: https:\/\/example\.com\/sitemap\.xml/);
});

const mistakes = {
  "unknown block type": [withSection({ type: "nope" }), /"nope" is unknown/],
  "misspelled option": [withSection({ type: "chips", item: ["x"], items: ["x"] }), /\.item is not a known option/],
  "missing items": [withSection({ type: "chips" }), /items is missing/],
  "missing image": [withSection({ type: "text", paragraphs: ["x"], image: "images/no.jpg" }), /file not found/],
  "unsafe address": [withSection({ type: "links", items: [{ label: "x", url: "javascript:alert(1)" }] }), /invalid address/],
  "duplicate id": [sample({ sections: [...sample().sections, ...sample().sections] }), /"skills" is used twice/],
  "link to a missing section": [sample({ hero: { name: "x", roles: ["x"], buttons: [{ label: "x", url: "#no" }] } }), /"#no" does not lead/],
  "redirect over a page": [sample({ redirects: [{ from: "index.html", to: "/" }] }), /would replace/],
  "redirect outside the site": [sample({ redirects: [{ from: "../x.html", to: "/" }] }), /must look like/],
};
for (const [name, [site, message]] of Object.entries(mistakes)) {
  test(`stops on: ${name}`, () => assert.throws(() => build(site, output), message));
}

test("a mistake keeps the previous version", () => {
  build(sample(), output);
  const before = read("index.html");
  assert.throws(() => build(withSection({ type: "nope" }), output));
  assert.equal(read("index.html"), before);
});
