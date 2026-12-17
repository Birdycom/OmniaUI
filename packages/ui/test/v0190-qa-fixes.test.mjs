// File: packages/ui/test/v0190-qa-fixes.test.mjs
// Map: findings of the full QA round before 0.19.0, one test per finding
// - back-link "event details" demo: preview = HTML tab, a live script shows reason / source / cancel() (no navigation)
// - phone (360 px): API tables and agents tables scroll in .oc-expandable-table; a long inherited type wraps; the QA
//   harness checks 360 too
// - /ui/pro: three plans side by side from 36rem (the docs column at 1280 px), the three-option switch stays in the card
// - modal, alert dialog, confirm dialog and command: a demo with a v0.19.0 badge for the details of onOpenChange /
//   onSelect / onQueryChange (counted as "updated")
// - version banner: no fade-in (the text had too little contrast while a tab showed it again)
// - agents page: snapshot window full width and reachable with the keyboard; badge only on the demo title; New label
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { freshness } from "../../../scripts/lib/page-version.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "../../..");
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const page = (name) => read(`apps/site/src/content/ui/${name}`);
const decode = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const norm = (s) => s.replace(/\r\n/g, "\n").trim();

/** Preview markup and HTML tab of the demo with this title. */
function demo(src, title) {
  const start = src.indexOf(`<oc-demo title="${title}"`);
  assert.ok(start >= 0, `demo "${title}" missing`);
  const body = src.slice(src.indexOf(">", start) + 1, src.indexOf("</oc-demo>", start));
  const preview = body.split("<oc-code")[0];
  const html = body.match(/<oc-code lang="html">([\s\S]*?)<\/oc-code>/);
  return { preview: norm(preview), html: html ? norm(decode(html[1])) : null, body };
}

test("back link, event details: preview = HTML tab, live script with reason, source and cancel()", () => {
  const src = page("components/back-link.html");
  for (const title of ["Back link - event details", "Back link - own back action"]) {
    const d = demo(src, title);
    assert.equal(d.html, d.preview, `${title}: the HTML tab differs from the preview`);
    assert.match(d.preview, /<script type="module" src="\/js\/oc-back-link\.js"><\/script>/, title);
  }
  const d = demo(src, "Back link - event details");
  for (const part of ['id="back-to-list"', 'id="back-event-log"', 'role="status"', "event.detail.cancel()", "${reason}", "${source}"]) {
    assert.ok(d.preview.includes(part), `event details demo misses ${part}`);
  }
});

test("phone: API and agents tables scroll in .oc-expandable-table, a long inherited type wraps", () => {
  const api = read("apps/site/src/lib/api-section.mjs");
  assert.match(api, /class="oc-section-content__desc wrap-anywhere">Also accepts the attributes of/);
  assert.doesNotMatch(api, /class="oc-section-content__desc">\$\{text\(c\.description\)\}/, "a component description can widen the page on a phone");
  const agents = page("agents.html");
  const tables = [...agents.matchAll(/<table class="oc-table-ref/g)];
  assert.ok(tables.length >= 4);
  for (const m of tables) {
    assert.match(agents.slice(Math.max(0, m.index - 60), m.index), /<div class="oc-expandable-table[^"]*">$/, "agents.html: a reference table outside .oc-expandable-table");
  }
  assert.match(read("scripts/qa/qa-site.mjs"), /for \(const w of \[768, 390, 360\]\)/, "the QA harness does not check 360 px");
});

test("/ui/pro: three plans side by side from 36rem, the three-option switch stretches inside the card", (t) => {
  const file = path.join(ROOT, "public/css/oc-blocks-pro.css");
  if (!fs.existsSync(file) || !fs.readFileSync(file, "utf8").includes(".oc-block-plans-grid")) return t.skip("no Pro sheet synced");
  const css = fs.readFileSync(file, "utf8");
  assert.match(css, /@container \(min-width: 36rem\) \{\s*\.oc-block-plans-grid \{ grid-template-columns: none; grid-auto-flow: column;/);
  assert.match(css, /\.oc-block-plans-grid > \.oc-price-card > \.oc-price-card__toggle:has\(> :nth-child\(3\)\) \{ justify-self: stretch; \}/);
});

test("dialogs and command: a v0.19.0 demo for the details of the change callbacks, counted as updated", () => {
  const cases = {
    "modal.html": ["Modal - open-change details", "onOpenChange={(next, details)", "@open-change"],
    "alert-dialog.html": ["Alert dialog - open-change details", "onOpenChange={(next, details)", "@open-change"],
    "confirm-dialog.html": ["Confirm dialog - open-change details", "onOpenChange={(next, details)", "@open-change"],
    "command.html": ["Command - select and query details", "onQueryChange={(query, details)", "@query-change"],
  };
  for (const [file, [title, react, vue]] of Object.entries(cases)) {
    const src = page(`components/${file}`);
    const d = demo(src, title);
    const before = src.slice(Math.max(0, src.indexOf(`<oc-demo title="${title}"`) - 1500), src.indexOf(`<oc-demo title="${title}"`));
    assert.match(before, /<h3 [^>]*>[^<]*<span class="oc-badge-version">v0\.19\.0<\/span><\/h3>/, `${file}: no v0.19.0 badge on the demo title`);
    assert.ok(decode(d.body).includes(react), `${file}: React tab without ${react}`);
    assert.ok(decode(d.body).includes(vue), `${file}: Vue tab without ${vue}`);
    assert.match(d.preview, /role="status"/, `${file}: the preview does not show the details`);
    assert.equal(freshness(src, "0.19.0"), "updated", `${file} is not counted as updated in 0.19.0`);
  }
});

test("version banner: entry without a fade, so the text never has too little contrast", () => {
  const css = read("packages/ui/src/parts/app-version-banner.css");
  const start = css.match(/@starting-style \{([^}]*)\}/);
  assert.ok(start, "no @starting-style");
  assert.doesNotMatch(start[1], /opacity/);
});

test("agents page: snapshot window full width and focusable; badge only on the demo; New in the sidebar", () => {
  const src = page("agents.html");
  const d = demo(src, "Agent snapshot");
  assert.doesNotMatch(d.body, /md:grid-cols-2/, "the snapshot window is squeezed into half the demo");
  for (const part of [d.body.split("<oc-code")[0], decode(d.body.split('<oc-code lang="html">')[1] || "")]) {
    assert.match(part, /<pre class="oc-code-window__body" id="agent-demo-out" aria-live="polite" aria-label="Snapshot" tabindex="0">/);
  }
  assert.match(src, /id="webmcp-tools">Tools of the bridge<\/h3>/, "badge on a reference section without a demo");
  assert.match(src, /id="snapshot">Live snapshot <span class="oc-badge-version">v0\.19\.0<\/span>/);
  const navFile = path.join(ROOT, "public/data/oc-components-nav.json");
  const nav = JSON.parse(fs.readFileSync(navFile, "utf8"));
  const agents = nav.leftSections[0].items.find((i) => i.id === "agents");
  // 0.19.1: the page was brought by 0.19.0; it is "new" only while 0.19.0 is the newest release named on any page
  assert.ok(["0.19.0", undefined].includes(agents.new), "AI agents has a wrong New label in the sidebar");
});
