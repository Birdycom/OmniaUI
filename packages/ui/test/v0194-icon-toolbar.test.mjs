// File: packages/ui/test/v0194-icon-toolbar.test.mjs
// Tests for icon size consistency and sync script configuration.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const read = (p) => fs.readFileSync(new URL("../../../" + p, import.meta.url), "utf8");

test("icon sizes in oc-icons.js and oc-icons-search.js are defined in omnia-site.css", () => {
  const iconsJs = read("public/js/oc-icons.js");
  const searchJs = read("public/js/oc-icons-search.js");
  const siteCss = read("public/css/omnia-site.css");

  // Extract sizes from oc-icons.js
  const sizesMatch = iconsJs.match(/var SIZES = \[.*?\]/);
  assert.ok(sizesMatch, "SIZES array not found in oc-icons.js");
  const sizesLine = sizesMatch[0];
  const sizeNames = [...sizesLine.matchAll(/"(size-[\d.]+)"/g)].map(m => m[1]);
  assert.ok(sizeNames.length >= 1, "No size names found in SIZES array");

  // Extract sizes from oc-icons-search.js
  const searchSizeNames = [...searchJs.matchAll(/class="(size-[\d.]+)"/g)].map(m => m[1]);
  assert.ok(searchSizeNames.length >= 1, "No size names found in oc-icons-search.js");

  // Check that all size names are defined in omnia-site.css
  const allSizeNames = [...new Set([...sizeNames, ...searchSizeNames])];
  for (const name of allSizeNames) {
    // In the CSS each dot in the class name is escaped with a backslash
    const escapedName = name.replace(/\./g, "\\\\.");
    // Build regex: literal dot, then escaped name, then optional spaces, then { or ,
    const selectorRegex = new RegExp(`\\.${escapedName}\\s*[{,]`);
    assert.ok(selectorRegex.test(siteCss), `Size class .${name} not found in omnia-site.css`);
  }
});

test("icon sizes in SIZES array are at most 3", () => {
  const iconsJs = read("public/js/oc-icons.js");
  const sizesMatch = iconsJs.match(/var SIZES = \[.*?\]/);
  assert.ok(sizesMatch, "SIZES array not found in oc-icons.js");
  const sizesLine = sizesMatch[0];
  const sizeNames = [...sizesLine.matchAll(/"(size-[\d.]+)"/g)].map(m => m[1]);

  for (const name of sizeNames) {
    const sizeValue = Number(name.slice(5)); // Remove "size-" prefix
    assert.ok(sizeValue <= 3, `Size ${name} is greater than 3`);
  }
});

test("sync-site.mjs content array includes icon files", () => {
  const syncScript = read("scripts/sync-site.mjs");
  const contentLine = syncScript.split("\n").find(line => line.trim().startsWith("content: ["));
  assert.ok(contentLine, "content: [ line not found in sync-site.mjs");
  assert.ok(contentLine.includes("public/js/oc-icons.js"), "oc-icons.js not referenced in content array");
  assert.ok(contentLine.includes("public/js/oc-icons-search.js"), "oc-icons-search.js not referenced in content array");
});
