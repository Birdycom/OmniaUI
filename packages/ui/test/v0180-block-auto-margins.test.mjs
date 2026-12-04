// File: packages/ui/test/v0180-block-auto-margins.test.mjs
// Regression (0.18.0): a centered block (max width + auto side margins) as a child of a grid or a flex column used to
// size to fit-content and did not shrink (.oc-block-stats: 508px in a 313px column at 360). Every block root with auto
// side margins now also gets inline-size: 100% (and min-inline-size: 0), here or in the shared :where() rule.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import postcss from "postcss";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const SRC = path.join(ROOT, "packages/blocks/src");
const files = ["blocks.css", ...fs.readdirSync(path.join(SRC, "parts")).map((f) => `parts/${f}`)];
const roots = postcss.root();
for (const f of files) roots.append(postcss.parse(fs.readFileSync(path.join(SRC, f), "utf8")).nodes);

/** Block selectors whose own rule centers them with auto side margins (not children like `.oc-block-hero p`). */
function centered(root) {
  const out = new Set();
  root.walkDecls((d) => {
    const parts = d.value.trim().split(/\s+/);
    const auto = (d.prop === "margin" && parts.length <= 3 && parts[1] === "auto") || (d.prop === "margin-inline" && d.value.trim() === "auto");
    if (!auto || d.parent.type !== "rule") return;
    for (const s of d.parent.selectors) if (/^\.oc-block-[\w-]+$/.test(s.trim())) out.add(s.trim());
  });
  return out;
}

/** Selectors with a definite inline-size: 100% (own rule or the shared :where() list) or a fixed size. */
function filling(root) {
  const out = new Set();
  root.walkDecls("inline-size", (d) => {
    // 100% fills; a fixed size (a 9rem chart) cannot overflow its column because of the auto margins either.
    if (d.parent.type !== "rule" || /^(auto|fit-content|max-content|min-content)$/.test(d.value.trim())) return;
    const sel = d.parent.selector.replace(/\s+/g, " ");
    const inner = sel.match(/^:where\((.*)\)$/);
    for (const s of (inner ? inner[1] : sel).split(",")) out.add(s.trim());
  });
  return out;
}

test("every centered block root fills its parent (shrinks in a grid / flex column)", () => {
  const fill = filling(roots);
  const missing = [...centered(roots)].filter((s) => !fill.has(s) && !/-logo$/.test(s));
  assert.deepEqual(missing, [], `no inline-size: 100% for ${missing.join(", ")}`);
});

test(".oc-block-stats is in the shared rule with min-inline-size: 0 and border-box", () => {
  let found = false;
  roots.walkRules((r) => {
    if (!/^:where\(/.test(r.selector) || !r.selector.includes(".oc-block-stats")) return;
    const decl = (p) => r.nodes.find((n) => n.type === "decl" && n.prop === p)?.value;
    assert.equal(decl("inline-size"), "100%");
    assert.equal(decl("min-inline-size"), "0");
    assert.equal(decl("box-sizing"), "border-box");
    found = true;
  });
  assert.ok(found);
});
