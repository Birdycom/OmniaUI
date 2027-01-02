// packages/ui/test/v01912-blood-guide.test.mjs - the Blood guide can be followed as it is written (0.19.12)
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { BLOOD_VERSION } from "../bin/lib/blood.mjs";

const page = fs.readFileSync(new URL("../../../apps/site/src/content/ui/frameworks-blood.html", import.meta.url), "utf8");

// Unescape HTML entities in order: &lt; &gt; &quot; and finally &amp;
const unescape = (s) => s
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, "&");

// Collect all <oc-code lang="blood"> blocks
const bloodBlocks = [...page.matchAll(/<oc-code lang="blood">([\s\S]*?)<\/oc-code>/g)]
  .map((m) => unescape(m[1]));

const allBlood = bloodBlocks.join("\n");

test("the guide shows every function it calls", () => {
  // Defined: names after "priv fn " or "pub fn "
  const defined = new Set();
  for (const m of allBlood.matchAll(/(?:priv|pub)\s+fn\s+([a-z_]\w*)/g)) {
    defined.add(m[1]);
  }

  // Called: template calls ${name( and my_app.pages.name(
  const called = new Set();
  for (const m of allBlood.matchAll(/\$\{\s*([a-z_]\w*)\(/g)) {
    called.add(m[1]);
  }
  for (const m of allBlood.matchAll(/my_app\.pages\.(\w+)\(/g)) {
    called.add(m[1]);
  }

  assert.ok(called.size >= 4, `expected at least 4 distinct called names, got ${called.size}`);
  for (const name of called) {
    assert.ok(defined.has(name), `called function "${name}" is not defined`);
  }
});

test("the icon command names every icon in the code", () => {
  // Icon names from icon("set:name") or webicon("set:name") in blood blocks
  const iconNames = new Set();
  for (const m of allBlood.matchAll(/(?:icon|webicon)\("([a-z0-9-]+:[a-z0-9-]+)"/g)) {
    iconNames.add(m[1]);
  }

  assert.ok(iconNames.size >= 4, `expected at least 4 icon names, got ${iconNames.size}`);

  // Find the shell block that contains "omniaui webicons"
  const shellBlocks = [...page.matchAll(/<oc-code lang="shell">([\s\S]*?)<\/oc-code>/g)]
    .map((m) => unescape(m[1]));
  const webiconBlock = shellBlocks.find((b) => b.includes("omniaui webicons"));
  assert.ok(webiconBlock, "a shell block with 'omniaui webicons' exists");

  for (const name of iconNames) {
    assert.ok(webiconBlock.includes(name), `icon "${name}" is not in the webicons shell block`);
  }
});

test("the guide names the Blood version of the tools", () => {
  const matches = [...page.matchAll(/(?<![\d.])0\.0\.\d+/g)];
  assert.ok(matches.length >= 1, "at least one version match in the page");
  for (const m of matches) {
    assert.equal(m[0], BLOOD_VERSION, `version "${m[0]}" does not match BLOOD_VERSION "${BLOOD_VERSION}"`);
  }
});

test("the markup in the code blocks is escaped", () => {
  const raw = [...page.matchAll(/<oc-code lang="\w+">([\s\S]*?)<\/oc-code>/g)].filter((m) => /<\/?[a-z!]/i.test(m[1]));
  assert.deepEqual(raw.map((m) => m[1].match(/<\/?[a-z!][^>]*>?/i)[0]), []);
});
