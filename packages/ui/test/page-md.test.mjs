// File: packages/ui/test/page-md.test.mjs
// 0.19.0: scripts/lib/page-md.mjs turns a built docs page into Markdown (the .md twin of a page, "Copy page").
// The same file lives in ../omniacss/scripts/lib/page-md.mjs and must stay identical.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pageToMarkdown, htmlToMarkdown, isMarkdownPage, decodeEntities } from "../../../scripts/lib/page-md.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const URL_ = "https://omniaui.eu/ui/components/accordion";

const page = (main) => `<!doctype html><html><head><title>Accordion · OmniaUI</title><style>.x{}</style></head><body>
<nav class="oc-sidebar"><a href="/ui/components/button">Button</a></nav>
<main class="ocd-content"><!-- File: apps/site/x.html -->${main}</main>
<footer class="oc-site-footer">Footer text</footer><script>var leak = 1;</script></body></html>`;

const demo = (extra, cls = "oc-demo oc-demo--v2") => `<div class="${cls}"><div class="oc-demo__bar"><h4 class="oc-demo__title">Exclusive</h4>
<div class="oc-demo__tablist" role="radiogroup" aria-label="Show"><label class="oc-demo__tab"><input type="radio" name="d1" value="preview" checked><span>Preview</span></label><label class="oc-demo__tab"><input type="radio" name="d1" value="code-1"><span>HTML</span></label><label class="oc-demo__tab"><input type="radio" name="d1" value="code-2"><span>React</span></label></div>
<div class="oc-demo__widths"><label class="oc-demo__width oc-tooltip" data-tooltip="Full width"><input type="radio"><svg viewBox="0 0 24 24"><rect/></svg></label></div></div>
<div class="oc-demo__preview oc-theme-scope"><div class="oc-accordion">PREVIEW-ONLY</div></div>
${extra}</div>`;

const code = (n, lang, body) => `<div class="oc-demo__code" data-code="${n}"><div class="oc-code-block" data-lang="${lang}"><pre class="oc-code-block__gutter" aria-hidden="true">1
2</pre><pre class="code-preview"><code>${body}</code></pre><button class="oc-code-copy">Copy</button></div></div>`;

test("main content only: no nav, footer, script, style or comments", () => {
  const md = htmlToMarkdown(page(`<section><h1 class="oc-hero-title">Accordion</h1><p>Hello <strong>world</strong>.</p></section>`), { url: URL_ });
  assert.match(md, /^# Accordion$/m);
  assert.match(md, /^Hello \*\*world\*\*\.$/m);
  for (const bad of ["Button", "Footer text", "leak", ".x{}", "File: apps"]) assert.ok(!md.includes(bad), `should not contain ${bad}`);
});

test("demo: title as heading, preview dropped, each code tab as a fenced block with its language", () => {
  const html = page(`<h2 id="demo">Demo</h2>` + demo(
    code(1, "html", `<span class="hl-tag">&lt;div</span> <span class="hl-attr">class</span>=<span class="hl-string">"oc-accordion"</span><span class="hl-tag">&gt;</span>\n  &lt;p&gt;A &amp; B&lt;/p&gt;\n<span class="hl-tag">&lt;/div&gt;</span>`) +
    code(2, "tsx", `&lt;Accordion name="faq" /&gt;`)));
  const md = htmlToMarkdown(html, { url: URL_ });
  assert.match(md, /^## Demo$/m);
  assert.match(md, /^#### Exclusive$/m);
  assert.ok(!md.includes("PREVIEW-ONLY"), "preview markup is not in the markdown");
  assert.ok(!/Full width|Preview\b|Copy\b/.test(md), "tab labels, width switches and copy buttons are not in the markdown");
  assert.ok(md.includes('HTML:\n\n```html\n<div class="oc-accordion">\n  <p>A & B</p>\n</div>\n```'), md);
  assert.ok(md.includes('React:\n\n```tsx\n<Accordion name="faq" />\n```'), md);
  assert.ok(!/^\s*1\s*$/m.test(md), "line-number gutter dropped");
});

test("Pro demo: title and a license note, never the preview or the code", () => {
  const html = page(demo(`<div class="oc-demo__code oc-demo__pro-lock" data-code="1"><pre class="code-preview"><code>SECRET-PRO-CODE</code></pre></div>`, "oc-demo oc-demo--v2 oc-demo--pro"));
  const md = htmlToMarkdown(html, { url: URL_ });
  assert.match(md, /^#### Exclusive$/m);
  assert.match(md, /OmniaUI Pro/);
  assert.ok(!md.includes("SECRET-PRO-CODE") && !md.includes("PREVIEW-ONLY"));
});

test("inline: code, links made absolute, emphasis, images, entities", () => {
  const md = htmlToMarkdown(page(`<p>Use <code>&lt;details&gt;</code> and <a href="/ui/components/button">the button</a>, <a href="#demo">demo</a>,
    <a href="https://developer.mozilla.org/x" target="_blank">MDN</a>, <em>soft</em> &mdash; done&nbsp;now. <img src="/img/a.png" alt="Logo"></p>`), { url: URL_ });
  assert.ok(md.includes("Use `<details>` and [the button](https://omniaui.eu/ui/components/button), [demo](https://omniaui.eu/ui/components/accordion#demo),"), md);
  assert.ok(md.includes("[MDN](https://developer.mozilla.org/x), _soft_ — done now. ![Logo](https://omniaui.eu/img/a.png)"), md);
});

test("lists (nested), tables, blockquote, pre without demo, line breaks", () => {
  const md = htmlToMarkdown(page(`<ul><li>One</li><li>Two<ul><li>Two a</li></ul></li></ul><ol><li>First</li><li>Second</li></ol>
    <table><thead><tr><th>Class</th><th>Value</th></tr></thead><tbody><tr><td><code>.round-1</code></td><td>a | b</td></tr></tbody></table>
    <blockquote><p>Quote</p></blockquote><pre><code class="language-css">.a {\n  color: red;\n}</code></pre><p>Line<br>break</p>`), { url: URL_ });
  assert.ok(md.includes("- One\n- Two\n  - Two a"), md);
  assert.ok(md.includes("1. First\n2. Second"), md);
  assert.ok(md.includes("| Class | Value |\n| --- | --- |\n| `.round-1` | a \\| b |"), md);
  assert.ok(md.includes("> Quote"), md);
  assert.ok(md.includes("```css\n.a {\n  color: red;\n}\n```"), md);
  assert.ok(md.includes("Line  \nbreak") || md.includes("Line\\\nbreak"), md);
});

test("skipped: hidden, aria-hidden, data-md-skip, buttons, forms controls, svg, header badges", () => {
  const md = htmlToMarkdown(page(`<h2>Title <span class="oc-section-header__badge-version oc-badge-version">v0.2.0</span></h2>
    <div hidden>HIDDEN</div><div aria-hidden="true">ARIA</div><div data-md-skip>SKIP</div><button>BTN</button>
    <select><option>OPT</option></select><svg><text>SVG</text></svg><p>Kept</p>`), { url: URL_ });
  assert.match(md, /^## Title$/m);
  for (const bad of ["HIDDEN", "ARIA", "SKIP", "BTN", "OPT", "SVG", "v0.2.0"]) assert.ok(!md.includes(bad), `should not contain ${bad}`);
  assert.match(md, /^Kept$/m);
});

test("output is tidy: no runs of blank lines, no trailing spaces except hard breaks, ends with one newline", () => {
  const md = htmlToMarkdown(page(`<section>\n\n<h1>T</h1>\n\n\n<div><div><p>  a   b  </p></div></div>\n\n</section>`), { url: URL_ });
  assert.ok(!/\n{3,}/.test(md));
  assert.ok(md.endsWith("\n") && !md.endsWith("\n\n"));
  assert.match(md, /^a b$/m);
});

test("pageToMarkdown: title, source line with version; null without <main>", () => {
  const r = pageToMarkdown(page(`<h1>Accordion</h1><p>x</p>`), { url: URL_, version: "0.19.0" });
  assert.equal(r.title, "Accordion");
  assert.ok(r.markdown.startsWith("# Accordion\n\n"), r.markdown);
  assert.ok(r.markdown.includes(`Source: ${URL_} (version 0.19.0)`), r.markdown);
  assert.equal(pageToMarkdown("<html><body><p>no main</p></body></html>", { url: URL_ }), null);
});

test("isMarkdownPage: docs, components, blocks and release notes; not legal, 404, story, home or redirects", () => {
  for (const rel of ["docs/borders/border-radius.html", "docs/index.html", "ui/components/accordion.html", "ui/blocks/pricing.html", "ui/frameworks-react.html", "release-notes.html"])
    assert.equal(isMarkdownPage(rel, "<main>x</main>"), true, rel);
  for (const rel of ["legal/privacy.html", "404.html", "story.html", "index.html", "google123abc.html", "css/x.html"])
    assert.equal(isMarkdownPage(rel, "<main>x</main>"), false, rel);
  assert.equal(isMarkdownPage("docs/old.html", '<meta http-equiv="refresh" content="0;url=/docs/new"><main>x</main>'), false);
  assert.equal(isMarkdownPage("docs/x.html", '<meta name="robots" content="noindex"><main>x</main>'), false);
});

test("decodeEntities: named, decimal and hex", () => {
  assert.equal(decodeEntities("&lt;a&gt; &amp; &quot;b&quot; &#39;c&#39; &#x2192; &hellip; &copy;"), "<a> & \"b\" 'c' → … ©");
});

test("identical copy in ../omniacss/scripts/lib/page-md.mjs (when that checkout exists)", (t) => {
  const other = path.resolve(root, "../omniacss/scripts/lib/page-md.mjs");
  if (!fs.existsSync(other)) return t.skip("no ../omniacss checkout");
  const norm = (f) => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
  assert.equal(norm(other), norm(path.join(root, "scripts/lib/page-md.mjs")), "page-md.mjs differs between omniaUI and omniacss");
});

test("links in headings and table cells are made absolute", () => {
  const md = htmlToMarkdown(page(`<h2>Column menu <a href="../pro">Pro</a></h2>
    <table><tr><th>A</th></tr><tr><td><a href="/x">x</a></td></tr></table>`), { url: URL_ });
  assert.match(md, /^## Column menu \[Pro\]\(https:\/\/omniaui\.eu\/ui\/pro\)$/m, md);
  assert.ok(md.includes("[x](https://omniaui.eu/x)"), md);
});

test("pageToMarkdown: title is plain text, no Markdown", () => {
  const r = pageToMarkdown(page(`<h1>Column menu <a href="../pro">Pro</a></h1><p>x</p>`), { url: URL_ });
  assert.equal(r.title, "Column menu Pro");
});

test("decorative images (empty or missing alt) are dropped, inline and as blocks", () => {
  const md = htmlToMarkdown(page(`<p><img src="/img/chrome.svg" alt="">Chrome</p><img src="/img/no-alt.svg">`), { url: URL_ });
  assert.match(md, /^Chrome$/m, md);
  assert.ok(!md.includes("!["), md);
});

test("fenced code block: fence longer than the longest backtick run in the content", () => {
  const md = htmlToMarkdown(page(`<pre><code>a\n\`\`\`\nb</code></pre>`), { url: URL_ });
  assert.ok(md.includes("````\na\n```\nb\n````"), md);
});
