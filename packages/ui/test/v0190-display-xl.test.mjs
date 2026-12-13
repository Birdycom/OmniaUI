// File: packages/ui/test/v0190-display-xl.test.mjs
// 0.19.0: .oc-display--xl is one step above .oc-display (clamp maximum in rem, larger than the base 4.6rem)

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, f), "utf8")).replace(/\r\n/g, "\n");

/** The maximum (third argument) of the first clamp() in a rule, in rem. */
const clampMaxRem = (css, selector) => {
  const rule = css.match(new RegExp(`${selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*\\{[^}]*font-size:\\s*clamp\\(([^)]+)\\)`));
  assert.ok(rule, `${selector} has a font-size: clamp(...)`);
  const args = rule[1].split(",").map((s) => s.trim());
  assert.equal(args.length, 3, `${selector} clamp has three arguments`);
  const max = args[2].match(/^([\d.]+)rem$/);
  assert.ok(max, `${selector} clamp maximum is in rem`);
  return parseFloat(max[1]);
};

test("display: .oc-display--xl steps up from .oc-display", async () => {
  const css = await read("../src/showcase.css");
  assert.match(css, /\.oc-display--xl \{/);
  assert.ok(clampMaxRem(css, ".oc-display--xl") > clampMaxRem(css, ".oc-display"), "the xl maximum is larger than the base");
  assert.equal(clampMaxRem(css, ".oc-display"), 4.6);
});
