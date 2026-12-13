// File: packages/ui/test/v0190-agent-page.test.mjs
// Map: docs page ui/agents.html -> meta and sections -> demo preview matches its HTML tab -> house rules -> script wiring
// Regression (0.19.0): the agent bridge has a docs page with a live snapshot demo, the security attributes and WebMCP.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const rd = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const dec = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const PAGE = "apps/site/src/content/ui/agents.html";

test("the page has its meta, the version badge and every section", () => {
  const src = rd(PAGE);
  const meta = JSON.parse(src.match(/^<!--oc-page (.*?)-->/)[1]);
  assert.equal(meta.title, "OmniaUI - AI agents");
  assert.equal(meta.layout, "sidebar");
  assert.ok(meta.head.some((h) => h.includes("/js/oc-agent.js")), "the page loads /js/oc-agent.js");
  assert.ok(src.includes('<span class="oc-badge-version">v0.19.0</span>'));
  for (const id of ["overview", "demo", "opt-in", "security", "api", "events", "frameworks", "webmcp", "support", "source"]) {
    assert.ok(src.includes(`id="${id}"`), `section #${id} is missing`);
  }
  for (const attr of ["data-agent-hidden", "data-agent-secret", "data-agent-confirm", "data-agent-name", "data-agent-webmcp"]) {
    assert.ok(src.includes(attr), `${attr} is not documented`);
  }
  assert.ok(src.includes("document.modelContext"), "the WebMCP entry point is named");
  assert.ok(/experimental/i.test(src), "WebMCP is marked experimental");
});

test("the demo preview matches its HTML tab", () => {
  const src = rd(PAGE);
  const demo = src.match(/<oc-demo title="Agent snapshot">([\s\S]*?)<\/oc-demo>/)?.[1];
  assert.ok(demo, "demo \"Agent snapshot\" is missing");
  const preview = demo.split("<oc-code")[0];
  const html = dec(demo.match(/<oc-code lang="html">([\s\S]*?)<\/oc-code>/)?.[1] ?? "");
  const norm = (s) => s.replace(/\s+/g, " ").trim();
  assert.equal(norm(html), norm(preview), "the HTML tab shows exactly the preview (markup and script)");
  for (const lang of ["tsx", "vue", "blade"]) assert.ok(demo.includes(`<oc-code lang="${lang}">`), `${lang} tab missing`);
  assert.ok(preview.includes("data-agent"), "the demo opts in with data-agent");
  assert.ok(preview.includes('type="password"'), "the demo shows that a password stays secret");
  assert.ok(preview.includes("data-agent-confirm"), "the demo shows a confirmed action");
  assert.ok(preview.includes("Company 1") && preview.includes("info@company1.example"), "neutral demo data");
});

test("house rules: no style attributes, no browser dialogs, no vendor names", () => {
  const src = rd(PAGE);
  assert.ok(!/\sstyle="/.test(src), "no style attributes");
  assert.ok(!/\b(alert|confirm|prompt)\(/.test(src.replace(/<oc-code[\s\S]*?<\/oc-code>/g, "").replace(/<code>[\s\S]*?<\/code>/g, "")), "no alert/confirm/prompt in the page (names in <code> are documentation)");
  assert.ok(!/\b(claude|anthropic|openai|chatgpt|gemini|copilot)\b/i.test(src), "no vendor or model names");
});

// Regression (0.19.0 rescan, round 3): the page missed the error invalid-value, the element field truncated and the role file.
test("the page documents every error code, element field and role of agent.d.ts", () => {
  const src = rd(PAGE);
  const types = rd("packages/ui/src/agent.d.ts");
  const literals = (name) => [...types.match(new RegExp(`export type ${name} =([\\s\\S]*?);`))[1].matchAll(/"([a-z-]+)"/g)].map((m) => m[1]);
  const errors = src.match(/<code>error<\/code> of <code>act\(\)<\/code>[\s\S]*?<\/table>/)?.[0] ?? "";
  for (const code of literals("AgentError")) assert.ok(errors.includes(`<tr><td><code>${code}</code></td>`), `error ${code} is not in the act() error table`);
  const snapshotRow = src.match(/<tr><td><code>bridge\.snapshot\(\{ format \}\)<\/code><\/td>[\s\S]*?<\/tr>/)?.[0] ?? "";
  const fields = [...types.match(/export interface AgentElement \{([\s\S]*?)\n\}/)[1].matchAll(/^\s+(\w+)\??:/gm)].map((m) => m[1]);
  for (const field of fields) assert.ok(new RegExp(`[{ ]${field}\\??[,} ]`).test(snapshotRow), `element field ${field} is not in the snapshot row`);
  for (const role of literals("AgentRole")) assert.ok(snapshotRow.includes(`<code>${role}</code>`), `role ${role} is not in the snapshot row`);
});

test("agent.js ships: export, site copy and copy-js entry", () => {
  const pkg = JSON.parse(rd("packages/ui/package.json"));
  assert.equal(pkg.exports["./agent.js"], "./dist/agent.js");
  assert.ok(rd("scripts/build-packages.mjs").includes('"public/js/oc-agent.js"'), "build-packages copies agent.js to public/js/oc-agent.js");
  assert.ok(rd("packages/ui/bin/lib/copy-js.mjs").includes('"oc-agent.js"'), "omniaui copy-js knows agent");
});

test("the React and Vue packages export useAgentBridge (also after the index is regenerated)", () => {
  assert.ok(rd("packages/react/src/index.ts").includes('export * from "./agentBridge";'), "React index exports agentBridge");
  assert.ok(rd("packages/react/scripts/build-manifest.mjs").includes("./agentBridge"), "the React index generator keeps it");
  assert.ok(rd("packages/vue/src/index.ts").includes("export { useAgentBridge } from './composables/useAgentBridge'"), "Vue index exports useAgentBridge");
  assert.ok(rd("packages/vue/scripts/generate-index.mjs").includes("useAgentBridge"), "the Vue index generator keeps it");
});
