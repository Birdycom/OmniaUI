// File: packages/ui/test/no-native-title.test.mjs
// Map: walk the sources (snippets, blocks, React, Vue, Blade, Livewire, site pages and code tabs, scripts) -> fail on a
//      native title attribute on an HTML element
// 0.18.0 (C8): a tooltip is always the Omnia tooltip (.oc-tooltip + data-tooltip), never the browser's native title. The
// accessible name stays on aria-label or the text. title on svg, iframe and abbr (and the <title> element) may stay.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const DIRS = ["packages/ui/snippets", "packages/ui/js", "packages/blocks/blocks", "packages/react/src", "packages/vue/src",
  "php-packages/omniaui-laravel/resources", "php-packages/omniaui-livewire/resources", "apps/site/src", "scripts"];
const EXT = /\.(html|blade\.php|tsx|ts|vue|js|mjs)$/;
const SKIP = /node_modules|[\/]dist[\/]|[\/]vendor[\/]/;
// An element start tag, literal or escaped in a code tab (&lt;…&gt;), with a title attribute (title=, :title=).
const ALLOWED = new Set(["svg", "iframe", "abbr", "title", "link", "style", "meta", "oc-demo", "oc-code"]);
const TAG = /(?:<|&lt;)([a-z][\w-]*)\b((?:->|=>|-&gt;|=&gt;|(?!&gt;)[^<>])*?)(?:\/?>|\/?&gt;)/g;
const TITLE = /\s:?title=["{]/;

function* walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (SKIP.test(p + path.sep)) continue;
    if (e.isDirectory()) yield* walk(p);
    else if (EXT.test(e.name)) yield p;
  }
}

export function nativeTitles(file) {
  const src = fs.readFileSync(file, "utf8");
  const hits = [];
  for (const m of src.matchAll(TAG)) {
    const [, tag, attrs] = m;
    if (ALLOWED.has(tag.toLowerCase()) || /^[A-Z]/.test(tag) || tag.includes(":") || !TITLE.test(attrs)) continue;
    // only HTML elements (components such as <x-oc::card title="…"> or <Card title="…"> take title as a prop)
    if (!/^(a|b|i|p|em|li|td|th|tr|div|span|code|small|label|button|strong|section|article|header|footer|nav|img|input|select|textarea|h[1-6]|ul|ol|table|time|figure|figcaption|summary|details|output|mark)$/.test(tag)) continue;
    hits.push(`${path.relative(root, file)}:${src.slice(0, m.index).split("\n").length} <${tag}${attrs.slice(0, 80)}`);
  }
  // scripts that set a title at run time
  for (const m of src.matchAll(/\.title\s*=[^=]|setAttribute\(\s*["']title["']/g)) {
    const line = src.slice(0, m.index).split("\n").length;
    if (!/document\.title/.test(src.split("\n")[line - 1])) hits.push(`${path.relative(root, file)}:${line} sets title at run time`);
  }
  return hits;
}

test("no native title tooltips: use .oc-tooltip with data-tooltip (title on svg, iframe and abbr may stay)", () => {
  const hits = DIRS.flatMap((d) => [...walk(path.join(root, d))]).flatMap(nativeTitles);
  assert.deepEqual(hits, [], `native title attributes found:\n${hits.join("\n")}`);
});

test("the check itself finds a native title, also in a code tab, and lets svg, abbr and component props pass", () => {
  const tmp = path.join(root, "packages/ui/test/.tmp-title.html");
  fs.writeFileSync(tmp, '<button title="Edit"></button>\n&lt;span title="Full"&gt;x&lt;/span&gt;\n<svg title="ok"></svg><abbr title="ok">A</abbr><Card title="ok" /><x-oc::card title="ok" />\n<span class="oc-tooltip" data-tooltip="ok">x</span>');
  try {
    const hits = nativeTitles(tmp);
    assert.equal(hits.length, 2, hits.join("\n"));
  } finally { fs.rmSync(tmp, { force: true }); }
});
