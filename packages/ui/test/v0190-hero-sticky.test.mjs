// File: packages/ui/test/v0190-hero-sticky.test.mjs
// Map: parts/site-hero-media.css -> .oc-hero-media--sticky (0.19.0): overflow: clip (not hidden, so the section is no
//      scroll box and position: sticky works against the page), the media sticks to the top of the viewport.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const css = (await fs.readFile(path.resolve(here, "../src/parts/site-hero-media.css"), "utf8")).replace(/\r\n/g, "\n");

function rule(selector) {
  const re = new RegExp(`(^|\\n)\\s*${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{([^}]*)\\}`, "m");
  const m = css.match(re);
  assert.ok(m, `rule ${selector} exists`);
  return m[2];
}

test(".oc-hero-media--sticky uses overflow: clip, not hidden", () => {
  const body = rule(".oc-hero-media--sticky");
  assert.match(body, /(^|;|\s)overflow\s*:\s*clip\b/);
  assert.doesNotMatch(body, /overflow\s*:\s*hidden\b/);
});

test(".oc-hero-media--sticky > .oc-hero-media__media sticks to the top", () => {
  const body = rule(".oc-hero-media--sticky > .oc-hero-media__media");
  assert.match(body, /(^|;|\s)position\s*:\s*sticky\b/);
  assert.match(body, /(^|;|\s)inset-block-start\s*:\s*0\b/);
});
