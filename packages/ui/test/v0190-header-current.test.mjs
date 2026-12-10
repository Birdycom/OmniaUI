// File: packages/ui/test/v0190-header-current.test.mjs
// Map: headerCurrent(route) -> built public/ui/pro.html (after a build): no header item current, the Pro button is
// Regression (0.19.0 rescan): on /ui/pro "Blocks" was marked as the current page in the top menu.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { headerCurrent, sectionOf } from "../../../apps/site/src/lib/site.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

test("the Pro page marks no header item as current; its sidebar section stays Blocks", () => {
  assert.equal(headerCurrent("ui/pro.html"), null);
  assert.equal(sectionOf("ui/pro.html"), "blocks");
  assert.equal(headerCurrent("ui/blocks.html"), "blocks");
  assert.equal(headerCurrent("ui/blocks/hero.html"), "blocks");
  assert.equal(headerCurrent("ui/components/toast.html"), "components");
  assert.equal(headerCurrent("ui/webicons.html"), "webicons");
  assert.equal(headerCurrent("index.html"), null, "home is not a header item");
});

test("built /ui/pro.html: only the Pro button is aria-current (after a build)", (t) => {
  const file = path.join(root, "public/ui/pro.html");
  if (!fs.existsSync(file)) return t.skip("no build yet");
  const html = fs.readFileSync(file, "utf8");
  const current = [...html.matchAll(/<a\b[^>]*aria-current="page"[^>]*>([^<]*)<\/a>/g)].map((m) => m[1].trim());
  assert.ok(!current.includes("Blocks"), `current items: ${current.join(", ")}`);
  assert.ok(current.includes("Pro"), `current items: ${current.join(", ")}`);
});
