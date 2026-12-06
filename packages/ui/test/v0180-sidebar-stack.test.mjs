// File: packages/ui/test/v0180-sidebar-stack.test.mjs
// Sidebars block on a phone: the 16rem sidebar used to leave the page column a sliver (24px). In a frame of 30rem or
// less the sidebar now goes above the page. A container query cannot restyle the frame itself, so the rule has to sit
// on the frame's children (every part spans all columns), never on .oc-block-sb itself.
// The real measurement in a browser (360 px, all sixteen variants) gives page column = frame width.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const css = fs.readFileSync(path.join(ROOT, "packages/blocks/src/blocks.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

/** Bodies of every `@container oc-block-sb (max-width: 30rem)` block. */
function phoneBlocks(src) {
  const out = [];
  for (const m of src.matchAll(/@container oc-block-sb \(max-width: 30rem\)\s*\{/g)) {
    let depth = 1, i = m.index + m[0].length;
    const start = i;
    while (depth && i < src.length) { if (src[i] === "{") depth++; else if (src[i] === "}") depth--; i++; }
    out.push(src.slice(start, i - 1));
  }
  return out;
}

test("sidebars block: a phone-width frame stacks the sidebar above the page", () => {
  const body = phoneBlocks(css).join("\n");
  assert.ok(body, "a 30rem container query for the sidebars frame exists");
  assert.match(body, /\.oc-block-sb > \*\s*\{\s*grid-column:\s*1 \/ -1;?\s*\}/, "every part of the frame spans all columns");
  assert.match(body, /\.oc-block-sb > \.oc-sidebar[^{]*\{[^}]*inline-size:\s*auto[^}]*order:\s*-1/, "the sidebar takes the full width and comes first");
});

test("sidebars block: the phone rule never targets the container frame itself", () => {
  for (const body of phoneBlocks(css)) {
    for (const [, sel] of body.matchAll(/([^{}]+)\{/g)) {
      for (const s of sel.split(",").map((x) => x.trim())) {
        assert.notEqual(s, ".oc-block-sb", "a container query does not apply to its own container");
      }
    }
  }
});

test("sidebars block: Pro variants follow the same phone layout", () => {
  const proPath = path.join(ROOT, "vendor/omniaui-pro/pro.css");
  if (!fs.existsSync(proPath)) return;
  const pro = fs.readFileSync(proPath, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const body = phoneBlocks(pro).join("\n");
  assert.match(body, /\.oc-block-sb--right > \.oc-sidebar\s*\{\s*order:\s*-1/, "the right sidebar goes above the page too");
  assert.match(body, /\.oc-block-sb--double > \.oc-block-sb-rail\s*\{[^}]*flex-direction:\s*row/, "the icon rail lies flat above the sidebar");
});
