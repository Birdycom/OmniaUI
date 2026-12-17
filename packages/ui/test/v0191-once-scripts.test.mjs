// File: packages/ui/test/v0191-once-scripts.test.mjs
// Regression (0.19.1, D21): the @once script of route-steps, content-blocks and type-picker looked for its blocks the moment
// it stood in the page, so a second block further down was never bound. It now binds on DOMContentLoaded (once per block),
// and each script is wrapped, so several of them on one page do not redeclare a global.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const dir = path.join(ROOT, "php-packages/omniaui-laravel/resources/views/components/block");

const CASES = [
  ["route-steps", "oc-block-route-steps", '<ol class="oc-block-route-steps-list"></ol>'],
  ["content-blocks", "oc-block-content-blocks", '<ol class="oc-block-content-blocks-list"></ol>'],
  ["type-picker", "oc-block-type-picker", '<div class="oc-block-type-picker-grid"></div>'],
];

for (const [name, cls, inner] of CASES) {
  test(`${name}: a second block after the script is bound too`, async () => {
    const { JSDOM } = await import("jsdom");
    const src = fs.readFileSync(path.join(dir, `${name}.blade.php`), "utf8");
    const scripts = [...src.matchAll(/^[ \t]*<script>([\s\S]*?)^[ \t]*<\/script>/gm)].map((m) => m[1]);
    assert.ok(scripts.length > 0);
    const dom = new JSDOM(`<!doctype html><body><section class="${cls}" id="a">${inner}</section></body>`, { runScripts: "outside-only" });
    const { window } = dom;
    for (const code of scripts) window.eval(code);
    window.document.body.insertAdjacentHTML("beforeend", `<section class="${cls}" id="b">${inner}</section>`);
    window.document.dispatchEvent(new window.Event("DOMContentLoaded"));
    for (const id of ["a", "b"]) assert.equal(window.document.getElementById(id).dataset.ocBound, "1", `${name} #${id}`);
  });
}

test("the three scripts can stand on one page (no redeclared global)", async () => {
  const { JSDOM } = await import("jsdom");
  const window = new JSDOM("<!doctype html><body></body>", { runScripts: "outside-only" }).window;
  for (const [name] of CASES) {
    const src = fs.readFileSync(path.join(dir, `${name}.blade.php`), "utf8");
    for (const m of src.matchAll(/^[ \t]*<script>([\s\S]*?)^[ \t]*<\/script>/gm)) window.eval(m[1]);
  }
});
