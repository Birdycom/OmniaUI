// File: packages/ui/test/v0180-rich-text.test.mjs
// Map: sanitizing (XSS vectors, link and image schemes, styles, Office HTML and lists, local images, template tokens) -> bind without
//      engine or sanitizer (no editable field) -> bind with the real engine (value, hidden input, change event, toolbar commands,
//      aria-pressed, roving focus, link popover, controlled value during focus, disabled / read-only, destroy) -> CSS -> snippet

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import createDOMPurify from "dompurify";

const here = path.dirname(fileURLToPath(import.meta.url));
const read = async (f) => (await fs.readFile(path.resolve(here, f), "utf8")).replace(/\r\n/g, "\n");

// One window for the whole file: the engine reads the DOM globals (document, Node, ...) when it runs.
const win = new JSDOM("<!doctype html><html><body></body></html>", { url: "https://example.test/", pretendToBeVisual: true }).window;
for (const key of ["window", "document", "Node", "Element", "HTMLElement", "Text", "Range", "DocumentFragment", "NodeFilter", "MutationObserver",
  "CustomEvent", "Event", "KeyboardEvent", "getSelection", "navigator", "DOMParser", "HTMLImageElement", "HTMLDivElement", "FileReader", "InputEvent", "ClipboardEvent", "Selection", "MouseEvent", "FocusEvent", "HTMLBRElement", "Comment", "DOMRect"]) {
  if (win[key] !== undefined) Object.defineProperty(globalThis, key, { value: key === "getSelection" ? win.getSelection.bind(win) : win[key], configurable: true, writable: true });
}
// and every DOM interface (HTMLLIElement, Selection, ...) the engine checks with instanceof
for (const key of Object.getOwnPropertyNames(win)) {
  if (/^[A-Z]/.test(key) && typeof win[key] === "function" && !(key in globalThis)) Object.defineProperty(globalThis, key, { value: win[key], configurable: true, writable: true });
}
const DOMPurify = createDOMPurify(win);
const RT = await import("../src/rich-text.js");
const { default: Squire } = await import("squire-rte");

const clean = (html) => RT.sanitizeRichText(html, { sanitize: DOMPurify, doc: win.document });

test("rich-text.js: XSS vectors are removed (scripts, handlers, javascript: links, svg, iframes, forms, mXSS)", () => {
  const vectors = [
    '<img src=x onerror="alert(1)">',
    '<a href="javascript:alert(1)">a</a>',
    '<a href=" jav&#x09;ascript:alert(1)">b</a>',
    '<a href="JaVaScRiPt:alert(1)">c</a>',
    '<a href="data:text/html;base64,PHNjcmlwdD4=">d</a>',
    '<a href="vbscript:msgbox(1)">e</a>',
    '<p onclick="alert(1)" onmouseover="alert(1)">f</p>',
    "<svg><script>alert(1)</script></svg>",
    '<svg onload="alert(1)"><circle r="1"/></svg>',
    "<script>alert(1)</script>",
    '<iframe src="https://example.test"></iframe>',
    '<object data="x.swf"></object><embed src="x.swf">',
    '<form action="https://example.test"><input name="a"><button formaction="javascript:alert(1)">b</button></form>',
    '<math><mtext><table><mglyph><style><img src=x onerror=alert(2)></style></mglyph></table></mtext></math>',
    '<img src="data:image/svg+xml;base64,PHN2ZyBvbmxvYWQ9ImFsZXJ0KDEpIj4=">',
    '<div style="background:url(javascript:alert(1))">g</div>',
    '<div style="width: expression(alert(1))">h</div>',
    '<style>body{display:none}</style>',
    '<meta http-equiv="refresh" content="0;url=https://example.test">',
    '<base href="https://example.test/">',
    '<details open ontoggle="alert(1)">i</details>',
    '<a href="https://ok.example" onclick="alert(1)">ok</a>',
  ];
  const { html } = clean(vectors.join(""));
  assert.doesNotMatch(html, /<script|onerror|onclick|onload|ontoggle|onmouseover|javascript:|vbscript:|<iframe|<svg|<math|<object|<embed|<form|<input|<button|<style|<meta|<base|expression|url\(|data:text|data:image\/svg/i);
  assert.match(html, /<a href="https:\/\/ok\.example" rel="noopener noreferrer">ok<\/a>/);
});

test("rich-text.js: links only https / http / mailto / tel (or a whole template token); target only _blank; rel always set", () => {
  assert.equal(RT.safeHref("https://company1.example"), "https://company1.example");
  assert.equal(RT.safeHref("mailto:info@company1.example"), "mailto:info@company1.example");
  assert.equal(RT.safeHref("tel:+3220000000"), "tel:+3220000000");
  assert.equal(RT.safeHref("{unsubscribe_url}"), "{unsubscribe_url}");
  for (const bad of ["javascript:alert(1)", "ftp://x", "//evil.example", "/relative", "file:///c:/x", "data:text/html,x"]) assert.equal(RT.safeHref(bad), null, bad);
  const { html } = clean('<a href="https://a.example" target="_top">a</a><a href="https://b.example" target="_blank" rel="opener">b</a>');
  assert.match(html, /<a href="https:\/\/a\.example" rel="noopener noreferrer">a<\/a>/);
  assert.match(html, /<a href="https:\/\/b\.example" target="_blank" rel="noopener noreferrer">b<\/a>/);
  assert.equal(RT.normalizeLink("www.company1.example"), "https://www.company1.example");
  assert.equal(RT.normalizeLink("info@company1.example"), "mailto:info@company1.example");
  assert.equal(RT.normalizeLink("javascript:alert(1)"), null);
});

test("rich-text.js: images: https and data: png / jpeg / gif / webp stay; local files are left out and counted", () => {
  assert.equal(RT.safeImageSrc("data:image/png;base64,iVBORw0KGgo=").src, "data:image/png;base64,iVBORw0KGgo=");
  assert.ok(RT.safeImageSrc("data:image/webp;base64,UklGR").src);
  assert.equal(RT.safeImageSrc("data:image/svg+xml;base64,PHN2Zz4=").src, undefined);
  assert.equal(RT.safeImageSrc("cid:image001.png@01D").local, true);
  assert.equal(RT.safeImageSrc("file:///C:/Users/x/clip.png").local, true);
  const r = clean('<img src="https://company1.example/logo.png" width="80" height="27" alt="Company 1"><img src="cid:image002.png@01DA"><img src="file:///C:/x.png">');
  assert.match(r.html, /<img src="https:\/\/company1\.example\/logo\.png" width="80" height="27" alt="Company 1">/);
  assert.equal(r.localImages, 2);
});

test("rich-text.js: styles keep colours, fonts, sizes, spacing and borders; mso-*, position, url() go", () => {
  assert.equal(RT.cleanStyle("color:#1F3864;mso-fareast-language:EN-GB;position:absolute;font-family:'Arial',sans-serif"), "color: #1F3864; font-family: 'Arial',sans-serif");
  assert.equal(RT.cleanStyle("background:#DEEAF6;padding:0cm 5.4pt"), "background-color: #DEEAF6; padding: 0cm 5.4pt");
  assert.equal(RT.cleanStyle("background:url(x.png) red"), "");
  assert.equal(RT.cleanStyle("color: red !important; z-index: 9"), "color: red");
  assert.equal(RT.cleanStyle("font-family: 'a;b', serif; color: blue"), "font-family: 'a;b', serif; color: blue");
});

const OUTLOOK = `<html xmlns:o="urn:schemas-microsoft-com:office:office"><head><style><!-- p.MsoNormal{margin:0} --></style><!--[if gte mso 9]><xml><o:shapedefaults v:ext="edit"/></xml><![endif]--></head>
<body><div class=WordSection1>
<p class=MsoNormal><span style='font-family:"Arial",sans-serif;color:#1F3864;mso-fareast-language:EN-GB'>Dear {customer},<o:p></o:p></span></p>
<p class=MsoListParagraphCxSpFirst style='text-indent:-18.0pt;mso-list:l0 level1 lfo1'><![if !supportLists]><span style='font-family:Symbol'><span style='mso-list:Ignore'>·<span style='font:7.0pt "Times New Roman"'>&nbsp;&nbsp; </span></span></span><![endif]>First item<o:p></o:p></p>
<p class=MsoListParagraphCxSpMiddle style='text-indent:-18.0pt;mso-list:l0 level2 lfo1'><![if !supportLists]><span style='mso-list:Ignore'>o<span style='font:7.0pt "Times New Roman"'>&nbsp; </span></span><![endif]>Sub item<o:p></o:p></p>
<p class=MsoListParagraphCxSpLast style='text-indent:-18.0pt;mso-list:l0 level1 lfo1'><![if !supportLists]><span style='font-family:Symbol'><span style='mso-list:Ignore'>·<span style='font:7.0pt "Times New Roman"'>&nbsp;&nbsp; </span></span></span><![endif]>Second item<o:p></o:p></p>
<p class=MsoNormal>Between</p>
<p class=MsoListParagraph style='text-indent:-18.0pt;mso-list:l1 level1 lfo2'><![if !supportLists]><span style='mso-list:Ignore'>1.<span style='font:7.0pt "Times New Roman"'>&nbsp; </span></span><![endif]>Numbered one<o:p></o:p></p>
<p class=MsoListParagraph style='text-indent:-18.0pt;mso-list:l1 level1 lfo2'><![if !supportLists]><span style='mso-list:Ignore'>2.<span style='font:7.0pt "Times New Roman"'>&nbsp; </span></span><![endif]>Numbered two<o:p></o:p></p>
<table class=MsoNormalTable border=0 cellspacing=0 cellpadding=0 style='border-collapse:collapse;mso-yfti-tbllook:1184'><tr><td width=120 valign=top style='width:90pt;background:#DEEAF6;padding:0cm 5.4pt'><p class=MsoNormal><!--[if gte vml 1]><v:shape><v:imagedata src="file:///C:/x/clip_image001.png"/></v:shape><![endif]--><![if !vml]><img width=80 height=27 src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==" alt="Company 1 logo"><![endif]></p></td>
<td><b><span style='font-size:12.0pt;font-family:"Georgia",serif;color:#2F5496'>Customer 1</span></b></td></tr></table>
<p class=MsoNormal><img src="cid:image002.png@01DA0000"></p>
</div></body></html>`;

test("rich-text.js: Outlook / Word HTML: mso noise goes, lists become ul / ol (nested), table, colours, fonts and the logo stay", () => {
  const { html, localImages } = clean(OUTLOOK);
  assert.doesNotMatch(html, /Mso|mso-|o:p|<o:|<v:|<xml|<style|WordSection|supportLists|<!--/i);
  assert.match(html, /<ul><li>First item<ul><li>Sub item<\/li><\/ul><\/li><li>Second item<\/li><\/ul>/);
  assert.match(html, /<ol><li>Numbered one<\/li><li>Numbered two<\/li><\/ol>/);
  assert.match(html, /<p>Between<\/p>/);
  assert.match(html, /<table border="0" cellspacing="0" cellpadding="0" style="border-collapse: collapse">/);
  assert.match(html, /<td width="120" valign="top" style="width: 90pt; background-color: #DEEAF6; padding: 0cm 5.4pt">/);
  assert.match(html, /color: #1F3864/);
  assert.match(html, /font-family: &quot;Georgia&quot;,serif/);
  assert.match(html, /<img width="80" height="27" src="data:image\/png;base64,iVBOR[^"]+" alt="Company 1 logo">/);
  assert.match(html, /Dear \{customer\},/);
  assert.equal(localImages, 1);
});

test("rich-text.js: a sanitizer is required; a plain function also works", () => {
  assert.throws(() => RT.sanitizeRichText("<b>x</b>", { doc: win.document }), /sanitizer/);
  const { html } = RT.sanitizeRichText('<b>x</b><img src=x onerror="a()">', { sanitize: (h) => h, doc: win.document });
  // even a sanitizer that does nothing cannot bring handlers through: the allowlist runs after it
  assert.equal(html, "<b>x</b>");
  assert.equal(RT.isRichTextEmpty("<div><br></div>"), true);
  assert.equal(RT.isRichTextEmpty("<div>&nbsp;</div><p></p>"), true);
  assert.equal(RT.isRichTextEmpty('<div><img src="https://a.example/x.png"></div>'), false);
});

const mount = (html = "") => {
  const host = win.document.createElement("div");
  host.innerHTML = html || '<div class="oc-rich-text" data-oc-rich-text></div>';
  win.document.body.append(host);
  return host.firstElementChild;
};

test("rich-text.js: without an engine or a sanitizer nothing becomes editable and the notice says why", () => {
  const errors = [];
  const orig = console.error;
  console.error = (...a) => errors.push(a.join(" "));
  try {
    const a = mount();
    let fired = false;
    a.addEventListener("oc-rich-text-error", () => { fired = true; });
    assert.equal(RT.bindRichText(a, { sanitize: DOMPurify }), undefined);
    assert.equal(a.querySelector("[contenteditable]"), null);
    assert.ok(a.classList.contains("oc-rich-text--unavailable"));
    assert.match(a.querySelector(".oc-rich-text__notice").textContent, /engine \(squire-rte\) and a sanitizer \(DOMPurify\)/);
    assert.ok(fired);
    const b = mount();
    assert.equal(RT.bindRichText(b, { engine: Squire }), undefined);
    assert.equal(b.querySelector("[contenteditable]"), null);
    assert.equal(errors.length, 2);
  } finally {
    console.error = orig;
  }
});

test("rich-text.js: with the engine: toolbar, value sanitized, hidden input, change event, commands, aria-pressed", () => {
  const root = mount();
  const changes = [];
  root.addEventListener("oc-rich-text-change", (e) => changes.push(e.detail.html));
  const api = RT.bindRichText(root, { engine: Squire, sanitize: DOMPurify, name: "body", value: '<div>Dear {customer}<img src=x onerror="alert(1)"></div>', placeholder: "Write" });
  assert.ok(api);
  const content = root.querySelector(".oc-rich-text__content");
  assert.equal(content.getAttribute("contenteditable"), "true");
  assert.equal(content.getAttribute("role"), "textbox");
  assert.equal(content.getAttribute("aria-multiline"), "true");
  assert.equal(content.getAttribute("data-placeholder"), "Write");
  assert.equal(api.getHTML(), "<div>Dear {customer}</div>");
  assert.equal(root.querySelector('input[type="hidden"][name="body"]').value, "<div>Dear {customer}</div>");
  const bar = root.querySelector('.oc-rich-text__toolbar[role="toolbar"]');
  assert.equal(bar.getAttribute("aria-label"), "Formatting");
  const cmds = [...bar.querySelectorAll("[data-oc-rt]")].map((b) => b.dataset.ocRt);
  assert.deepEqual(cmds, ["bold", "italic", "underline", "bulletList", "numberedList", "link", "image", "clear", "undo", "redo"]);
  assert.equal(bar.querySelectorAll(".oc-toggle-group").length, 5);
  const bold = bar.querySelector('[data-oc-rt="bold"]');
  assert.equal(bold.getAttribute("data-tooltip"), "Bold (Ctrl+B)");
  assert.equal(bold.hasAttribute("title"), false);
  assert.equal(bold.querySelector("iconify-icon").getAttribute("icon"), "mdi:format-bold");
  assert.equal(bar.querySelector('[data-oc-rt="link"]').getAttribute("popovertarget"), root.querySelector(".oc-rich-text__link[popover]").id);
  // one tab stop in the toolbar
  assert.equal([...bar.querySelectorAll("[data-oc-rt]")].filter((b) => b.tabIndex === 0).length, 1);

  // select the text and make it bold through the toolbar
  content.focus();
  const range = win.document.createRange();
  range.selectNodeContents(content.querySelector("div"));
  api.engine.setSelection(range);
  bold.click();
  assert.match(api.getHTML(), /<b>Dear \{customer\}<\/b>/);
  assert.equal(changes.at(-1), api.getHTML());
  assert.equal(root.querySelector('input[name="body"]').value, api.getHTML());
  api.exec("bulletList");
  assert.match(api.getHTML(), /<ul><li>/);
  api.exec("clear");
  assert.doesNotMatch(api.getHTML(), /<b>/);
  // the mousedown on a toolbar button keeps the selection in the text
  const down = new win.MouseEvent("mousedown", { bubbles: true, cancelable: true });
  bold.dispatchEvent(down);
  assert.equal(down.defaultPrevented, true);
  api.destroy();
  assert.equal(content.hasAttribute("contenteditable"), false);
  assert.equal(root.querySelector(".oc-rich-text__toolbar"), null);
});

test("rich-text.js: arrow keys, Home and End move the focus in the toolbar", () => {
  const root = mount();
  const api = RT.bindRichText(root, { engine: Squire, sanitize: DOMPurify });
  const list = () => [...root.querySelectorAll("[data-oc-rt]")].filter((b) => !b.disabled);
  const first = list()[0];
  first.focus();
  const key = (k) => win.document.activeElement.dispatchEvent(new win.KeyboardEvent("keydown", { key: k, bubbles: true, cancelable: true }));
  key("ArrowRight");
  assert.equal(win.document.activeElement.dataset.ocRt, "italic");
  key("End");
  assert.equal(win.document.activeElement, list().at(-1));
  key("Home");
  assert.equal(win.document.activeElement.dataset.ocRt, "bold");
  key("ArrowLeft");
  assert.equal(win.document.activeElement, list().at(-1));
  assert.equal(win.document.activeElement.tabIndex, 0);
  api.destroy();
});

test("rich-text.js: the link field refuses other schemes and sets a link on the selection", () => {
  const root = mount();
  const api = RT.bindRichText(root, { engine: Squire, sanitize: DOMPurify, value: "<div>Company 1</div>" });
  const content = root.querySelector(".oc-rich-text__content");
  const pop = root.querySelector(".oc-rich-text__link");
  const input = pop.querySelector("input");
  const range = win.document.createRange();
  range.selectNodeContents(content.querySelector("div"));
  api.engine.setSelection(range);
  // jsdom has no popover: send the toggle the browser sends
  const toggle = new win.Event("toggle");
  toggle.newState = "open";
  pop.dispatchEvent(toggle);
  input.value = "javascript:alert(1)";
  pop.querySelector('[data-oc-rt-link="apply"]').click();
  assert.match(pop.querySelector(".oc-rich-text__link-error").textContent, /https:\/\//);
  assert.equal(input.getAttribute("aria-invalid"), "true");
  assert.doesNotMatch(api.getHTML(), /<a /);
  input.value = "www.company1.example";
  input.dispatchEvent(new win.KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
  assert.match(api.getHTML(), /<a href="https:\/\/www\.company1\.example" rel="noopener noreferrer">Company 1<\/a>/);
  api.destroy();
});

test("rich-text.js: a controlled value is not written while the text has focus, but after blur; disabled and read-only", () => {
  const root = mount();
  const api = RT.bindRichText(root, { engine: Squire, sanitize: DOMPurify, value: "<div>One</div>", name: "body" });
  const content0 = root.querySelector(".oc-rich-text__content");
  content0.focus();
  api.setValue("<div>Two</div>");
  assert.equal(api.getHTML(), "<div>One</div>");
  content0.blur();
  assert.equal(api.getHTML(), "<div>Two</div>");
  api.setValue('<div>Three<script>alert(1)</script></div>');
  assert.equal(api.getHTML(), "<div>Three</div>");
  const content = root.querySelector(".oc-rich-text__content");
  api.setDisabled(true);
  assert.equal(content.getAttribute("contenteditable"), "false");
  assert.equal(content.getAttribute("aria-disabled"), "true");
  assert.ok(root.classList.contains("oc-rich-text--disabled"));
  assert.ok([...root.querySelectorAll("[data-oc-rt]")].every((b) => b.disabled));
  assert.equal(root.querySelector('input[name="body"]').disabled, true);
  assert.equal(api.exec("bold"), false);
  api.setDisabled(false);
  api.setReadOnly(true);
  assert.equal(content.getAttribute("aria-readonly"), "true");
  assert.ok(root.classList.contains("oc-rich-text--readonly"));
  api.setReadOnly(false);
  assert.equal(content.getAttribute("contenteditable"), "true");
  api.setValue("");
  assert.equal(content.hasAttribute("data-empty"), true);
  api.destroy();
});

test("rich-text.js: initRichText uses window globals and data attributes (Blade: start value from the hidden input, labels JSON)", () => {
  win.Squire = Squire;
  win.DOMPurify = DOMPurify;
  const root = mount(`<div class="oc-rich-text" data-oc-rich-text data-oc-labels='{"bold":"Vet"}'>
    <div class="oc-rich-text__toolbar" role="toolbar"><div class="oc-toggle-group"><button type="button" class="oc-toggle" data-oc-rt="bold" aria-pressed="false" aria-label="Vet" data-tooltip="Vet (Ctrl+B)"></button></div></div>
    <div class="oc-rich-text__content"><b>server markup</b><img src=x onerror="alert(1)"></div>
    <input type="hidden" class="oc-rich-text__value" name="body" value="&lt;div&gt;From the input&lt;/div&gt;&lt;script&gt;alert(1)&lt;/script&gt;">
  </div>`);
  const apis = RT.initRichText(root.parentElement);
  assert.equal(apis.length, 1);
  assert.equal(apis[0].getHTML(), "<div>From the input</div>");
  assert.equal(root.querySelectorAll("[data-oc-rt]").length, 1);
  apis[0].destroy();
  delete win.Squire;
  delete win.DOMPurify;
});

test("forms-rich-text.css: tokens only (no hex), reuses the input look, placeholder, paper, notice and states", async () => {
  const css = await read("../src/parts/forms-rich-text.css");
  assert.doesNotMatch(css.replace(/\/\*[\s\S]*?\*\//g, ""), /#[0-9a-f]{3,8}\b/i);
  for (const sel of [".oc-rich-text {", ".oc-rich-text__toolbar {", ".oc-rich-text__content {", "[data-empty][data-placeholder]::before", ".oc-rich-text--paper .oc-rich-text__content", ".oc-rich-text__notice:empty", ".oc-rich-text--disabled", ".oc-rich-text--readonly", ".oc-rich-text--unavailable"]) {
    assert.ok(css.includes(sel), sel);
  }
  assert.match(css, /var\(--oc-input-border, var\(--oc-input\)\)/);
  assert.doesNotMatch(css, /\.ad-|\.oc-ad-/);
});

test("snippets/rich-text.html: class API comment, toolbar markup, link popover, no title attributes", async () => {
  const html = await read("../snippets/rich-text.html");
  assert.match(html, /Class API/);
  assert.match(html, /data-oc-rich-text/);
  assert.match(html, /role="toolbar"/);
  assert.match(html, /class="oc-popover oc-rich-text__link"[^>]*popover/);
  assert.doesNotMatch(html, /\stitle=/);
  for (const icon of Object.values(RT.richTextIcons)) assert.ok(html.includes(`icon="${icon}"`), icon);
});
