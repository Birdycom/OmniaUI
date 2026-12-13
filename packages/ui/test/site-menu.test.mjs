// File: packages/ui/test/site-menu.test.mjs
// The fixed top menu is the same on every generated page of omniaui.eu (home, components, blocks, starter kits,
// webicons, Pro, legal, 404): every HEADER_LINKS item, in the same order, with "HTML" right after "Docs".
// omniacss.eu has the same list (apps/docs/src/lib/site.mjs in the OmniaCSS repo); keep both equal.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { HEADER_LINKS } from "../../../apps/site/src/lib/site.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const PUBLIC = path.join(root, "public");

function htmlFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...htmlFiles(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const menuLabels = (html) => {
  const nav = html.match(/<ul class="oc-navmenu oc-navmenu--site">([\s\S]*?)<\/ul>/);
  return nav ? [...nav[1].matchAll(/<a class="oc-navmenu-link"[^>]*>([^<]+)<\/a>/g)].map((m) => m[1].trim()) : null;
};

test("HEADER_LINKS has HTML right after Docs, pointing to the OmniaCSS HTML page", () => {
  const i = HEADER_LINKS.findIndex((l) => l.id === "docs");
  assert.equal(HEADER_LINKS[i + 1].id, "html");
  assert.match(HEADER_LINKS[i + 1].href, /\/html\/index\.html$/);
});

test("every generated page with the top bar shows the full menu, HTML included", () => {
  const expected = HEADER_LINKS.map((l) => l.label);
  const pages = htmlFiles(PUBLIC).filter((f) => fs.readFileSync(f, "utf8").includes('class="oc-topbar-nav"'));
  const rel = pages.map((f) => path.relative(PUBLIC, f).split(path.sep).join("/"));
  for (const kind of [/^index\.html$/, /^ui\/components\//, /^ui\/blocks\//, /^ui\/components\.html$/, /^ui\/blocks\.html$/, /^ui\/starter-kits\.html$/, /^ui\/webicons\.html$/, /^legal\//]) {
    assert.ok(rel.some((r) => kind.test(r)), `pages matching ${kind} have the top bar`);
  }
  for (const file of pages) assert.deepEqual(menuLabels(fs.readFileSync(file, "utf8")), expected, path.relative(root, file));
});
