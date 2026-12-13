// File: packages/ui/test/v0190-copy-page.test.mjs (same tests in OmniaCSS: apps/docs/test/copy-page-0190.test.mjs)
// Map: transform (page actions) -> built pages (every Copy page has a .md twin) -> public/js/oc-docs-v2.js (Markdown URL)
// Regression (0.19.0 rescan):
// - "Copy page" said "Copy failed" on moved pages (noindex: /docs/typography/font-families, /docs/typography/font-usage):
//   the buttons came on every docs/** page, but those pages get no .md twin (isMarkdownPage in scripts/lib/page-md.mjs).
// - "Copy page" failed on a folder page opened without its trailing slash (/docs/anchor-positioning): the script asked
//   /docs/anchor-positioning.md instead of /docs/anchor-positioning/index.md (same script on both sites).
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { transform } from "../../../apps/site/src/lib/transform.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const PAGE = '<section class="oc-docs-section"><div class="oc-section-header"><h1 class="oc-section-header__title">Page</h1><p class="oc-section-header__desc">Intro.</p></div></section>';

test("no Copy page / Copy prompt on a noindex or redirect page (no .md twin there)", () => {
  const noindex = transform(PAGE, "ui/components/old.html", { head: '<meta name="robots" content="noindex, follow">' }).html;
  assert.doesNotMatch(noindex, /data-oc-copy-page|ocd-page-actions/);
  const refresh = transform(PAGE, "docs/old.html", { head: '<meta http-equiv="refresh" content="0; url=new.html">' }).html;
  assert.doesNotMatch(refresh, /data-oc-copy-page|ocd-page-actions/);
  assert.match(transform(PAGE, "ui/components/modal.html").html, /data-oc-copy-page/);
});

test("the buttons carry the path of the twin, also for a folder page (index.html)", () => {
  const html = transform(PAGE, "ui/components/index.html").html;
  assert.match(html, /data-oc-copy-page(="")? data-md-href="\/ui\/components\/index\.md"/);
  assert.match(html, /data-oc-copy-prompt(="")? data-md-href="\/ui\/components\/index\.md"/);
});

test("every built page with Copy page has its .md twin next to it (after a build)", (t) => {
  const out = path.join(ROOT, "public");
  const pages = fs.globSync("**/*.html", { cwd: out }).filter((rel) => !/^(node_modules|vendor)\b/.test(rel));
  const withActions = pages.filter((rel) => /data-oc-copy-page|ocd-page-actions/.test(fs.readFileSync(path.join(out, rel), "utf8")));
  if (withActions.length < 20) return t.skip("no site build yet");
  // The .md twins are build output (public/**/*.md is not committed): a checkout without a build has none, so skip there too.
  if (!fs.globSync("**/*.md", { cwd: out }).some((rel) => !/^(node_modules|vendor)\b/.test(rel))) return t.skip("no .md twins: the site build has not run in this checkout");
  const missing = withActions.filter((rel) => !fs.existsSync(path.join(out, rel.replace(/\.html$/, ".md"))));
  assert.deepEqual(missing, []);
});

test("the site script fetches data-md-href, not a guess from the address", async () => {
  const listeners = {};
  const fetched = [];
  const doc = {
    body: {},
    activeElement: null,
    documentElement: { classList: { add() {}, remove() {} } },
    addEventListener(type, fn) { (listeners[type] ??= []).push(fn); },
    getElementById: () => null,
    querySelector: () => null,
  };
  const copied = [];
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "public/js/oc-docs-v2.js"), "utf8"), {
    document: doc, URL, setTimeout: () => 0, clearTimeout,
    location: { origin: "https://site.test", pathname: "/ui/components", href: "https://site.test/ui/components" },
    navigator: { clipboard: { writeText: async (text) => { copied.push(text); } } },
    fetch: async (url) => { fetched.push(String(url)); return { ok: true, text: async () => "# Page" }; },
  });
  const button = (attr) => ({ textContent: "Copy", dataset: { mdHref: "/ui/components/index.md" }, hasAttribute: (n) => n === attr });
  const click = async (btn) => { for (const fn of listeners.click ?? []) await fn({ target: { closest: (sel) => (/data-oc-copy-(page|prompt)/.test(sel) ? btn : null) } }); };
  const page = button("data-oc-copy-page");
  await click(page);
  assert.deepEqual(fetched, ["https://site.test/ui/components/index.md"]);
  assert.equal(page.textContent, "Copied");
  await click(button("data-oc-copy-prompt"));
  assert.match(copied.at(-1), /https:\/\/site\.test\/ui\/components\/index\.md/);
});
