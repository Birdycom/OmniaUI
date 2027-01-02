// File: packages/ui/test/v0199-blood-demo.test.mjs
// Map: which demos get a Blood tab -> labels, note and report link in the page -> highlighting keeps the text

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { highlight } from "../../../apps/site/src/lib/highlight.mjs";
import { transform, withBlood } from "../../../apps/site/src/lib/transform.mjs";
import { htmlToBlood } from "../bin/lib/blood.mjs";

const langs = (...codes) => withBlood(codes.map(([lang, code = "<p>x</p>"]) => ({ lang, code }))).map((c) => c.lang);

test("a demo with HTML and a framework tab gets Blood, last", () => {
  assert.deepEqual(langs(["html"], ["tsx"], ["livewire"]), ["html", "tsx", "livewire", "blood"]);
  assert.deepEqual(langs(["html"]), ["html"]);
  assert.deepEqual(langs(["css"]), ["css"]);
  assert.deepEqual(langs(["html"], ["vue"], ["blood", "x"]), ["html", "vue", "blood"]);
  assert.deepEqual(langs(["html", "<Button>x</Button>"], ["tsx"]), ["html", "tsx"]);
  assert.deepEqual(langs(["html", "<x-oc::button />"], ["blade"]), ["html", "blade"]);
  assert.deepEqual(langs(["html", "<!-- <Button> --><p>x</p>"], ["tsx"]), ["html", "tsx", "blood"]);
});

const demo = (attrs = "") => transform(`<h1>Date &amp; time</h1><oc-demo title="T"${attrs}><p>x</p><oc-code lang="html">&lt;p&gt;$5&lt;/p&gt;</oc-code><oc-code lang="tsx">&lt;P /&gt;</oc-code></oc-demo>`).html;

test("the page shows the tab, that it is experimental and where to report", () => {
  const html = demo();
  assert.deepEqual([...html.matchAll(/class="oc-demo__tab"><input[^>]*><span>([^<]+)<\/span>/g)].map((m) => m[1]), ["Preview", "HTML", "React", "Blood"]);
  assert.match(html, /<strong>Experimental\.<\/strong> Checked with Blood \d+\.\d+\.\d+\./);
  assert.ok(html.includes('href="https://github.com/Birdycom/OmniaUI/issues/new?template=blood.yml&component=Date%20%26%20time"'), html);
  assert.ok(html.includes('data-lang="blood"') && html.includes("$$5"));
  assert.ok(!html.includes("data-with-preview"));
  assert.equal(html.match(/oc-demo__beta/g).length, 1, "only above the Blood code");
});

test("a Pro demo gets no Blood", () => assert.ok(!demo(" pro").includes("Blood")));

test("highlighting keeps the text and the number of lines", () => {
  const code = htmlToBlood('<a class="x" href="#">"$5" &amp; \\ """</a>\n<iconify-icon icon="mdi:plus"></iconify-icon>');
  const out = highlight(code, "blood");
  const text = out.replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  assert.equal(text, code);
  assert.ok(out.includes('<span class="hl-keyword">pub</span>') && out.includes('<span class="hl-tag">&lt;a</span>') && out.includes('<span class="hl-comment">// npx -p @birdycom/omniaui'));
});

test("the example stays in view with every code tab; only Pro hides it", () => {
  const css = readFileSync(new URL("../../../public/css/oc-docs-v2.css", import.meta.url), "utf8");
  const rules = css.split("\n").filter((line) => line.includes(".oc-demo__preview") && line.includes("display: none"));
  assert.equal(rules.length, 1);
  assert.ok(rules[0].startsWith(".oc-demo--pro:has("));
});
