// File: packages/ui/test/lightbox-width.test.mjs
// The lightbox dialog is position: fixed, so 100% is the window width without the scrollbar; 100vw counts the
// vertical scrollbar and makes the dialog ~10px wider than the visible window (the close button falls under it).
// Without a browser: reads the lightbox CSS and checks the first .oc-lightbox block.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

/** The first `.oc-lightbox { ... }` block of the lightbox CSS, as text. */
function lightboxBlock() {
  const css = fs.readFileSync(path.join(ROOT, "packages/ui/src/parts/media-lightbox.css"), "utf8");
  const from = css.indexOf(".oc-lightbox {");
  assert.ok(from >= 0, "media-lightbox.css has a .oc-lightbox block");
  const to = css.indexOf("}", from);
  assert.ok(to > from, "the .oc-lightbox block is closed");
  return css.slice(from, to + 1);
}

test("the lightbox dialog is never wider than the visible viewport", () => {
  const block = lightboxBlock();
  // 100vw includes the vertical scrollbar; a fixed dialog must use 100% (the window without the scrollbar).
  assert.ok(!block.includes("100vw"), "no 100vw in the .oc-lightbox block (it counts the scrollbar)");
  assert.match(block, /inline-size:\s*100%;/, ".oc-lightbox uses inline-size: 100%");
});
