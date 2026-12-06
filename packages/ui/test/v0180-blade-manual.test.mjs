// File: packages/ui/test/v0180-blade-manual.test.mjs
// Map: MANUAL list of tools/build-blocks.mjs -> hand-written views (header, no snippet fallback) -> generator run into a temp
//      dir (skips MANUAL, reproduces every other view)
// Regression (0.18.0, demo clean-up): `npm run blade:blocks` regenerates every block view from its snippet. The blocks that
// show no demo content without props are written by hand now, so they must be in MANUAL and the generator must leave them alone
// (a run used to put the sign-in demo texts, links and the demo sidebar back into ten views).
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const GENERATOR = path.join(ROOT, "php-packages/omniaui-laravel/tools/build-blocks.mjs");
const VIEWS = path.join(ROOT, "php-packages/omniaui-laravel/resources/views/components/block");
const SNIPPETS = path.join(ROOT, "packages/blocks/blocks");

// Hand-written since 0.17.0 or earlier (array props, multi-root markup).
const OLDER = [
  "wizard-dialog", "contact-form", "site-header", "site-footer", "route-progress", "step-view", "route-steps", "type-picker",
  "showcase", "hero-code", "product-grid", "about-timeline", "portfolio-grid", "contact-grid", "auth-split", "hero-orbit", "app-header",
];
// Written by hand in 0.18.0: no demo content without props or slots.
const DEMO_CLEANUP = [
  "app-shell", "login-01", "login-02", "login-03", "signup-01", "signup-02", "otp-01", "otp-02", "forgot-password", "reset-password",
  "auth", "sidebar-01", "sidebar-02", "sidebar-03", "sidebar-04", "sidebar-05",
  "content-blocks", "cta", "data-table", "faq", "features", "footer", "form-page", "hero", "hero-split", "module-header", "page-hero",
  "pricing", "process", "profile-header", "spotlight", "stats", "stats-counter", "team-list", "two-factor",
];

function runGenerator() {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "oc-blade-"));
  const log = execFileSync(process.execPath, [GENERATOR, "--out", out], { cwd: ROOT, encoding: "utf8" });
  const manual = log.match(/\(manual: ([^)]*)\)/)[1].split(",").map((s) => s.trim()).filter(Boolean);
  const made = fs.readdirSync(out).filter((f) => f.endsWith(".blade.php")).map((f) => f.replace(/\.blade\.php$/, ""));
  return { out, manual, made };
}

test("MANUAL lists every hand-written view, the generator skips them and reproduces every other view exactly", () => {
  const { out, manual, made } = runGenerator();
  try {
    assert.deepEqual([...manual].sort(), [...OLDER, ...DEMO_CLEANUP].sort());
    for (const name of manual) assert.ok(!made.includes(name), `generator wrote the hand-written view ${name}`);
    for (const name of made) {
      assert.equal(
        fs.readFileSync(path.join(out, `${name}.blade.php`), "utf8"),
        fs.readFileSync(path.join(VIEWS, `${name}.blade.php`), "utf8"),
        `${name}.blade.php differs from the generator: add it to MANUAL or run npm run blade:blocks`,
      );
    }
    const snippets = fs.readdirSync(SNIPPETS).filter((f) => f.endsWith(".html")).length;
    assert.equal(made.length + manual.length, snippets);
  } finally {
    fs.rmSync(out, { recursive: true, force: true });
  }
});

test("the 0.18.0 hand-written views say so and no longer claim a snippet fallback", () => {
  // The older hand-written views lost their snippet fallbacks in 0.18.0 too (wizard-dialog and contact-form never had demo content).
  const cleaned = [...DEMO_CLEANUP, ...OLDER.filter((name) => !["wizard-dialog", "contact-form"].includes(name))];
  for (const name of cleaned) {
    const src = fs.readFileSync(path.join(VIEWS, `${name}.blade.php`), "utf8");
    assert.match(src, /Written by hand \(MANUAL in tools\/build-blocks\.mjs\)/, name);
    assert.doesNotMatch(src, /falls back to the snippet content|show(s)? the snippet (content|rows|cards)|equal to packages\/blocks/, name);
    assert.doesNotMatch(src, /\r\n/, `${name}: LF line endings`);
  }
});
