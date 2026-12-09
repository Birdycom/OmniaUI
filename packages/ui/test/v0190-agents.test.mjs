// File: packages/ui/test/v0190-agents.test.mjs
// Tests for `omniaui agents`: marker blocks in AGENTS.md and the skill install/remove flow.
// Author: Serge Cools | Framework: OmniaUI (on OmniaCSS)

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { upsertBlock, removeBlock, installAgents } from "../bin/lib/agents.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const ui = path.resolve(here, "..");

test("upsertBlock creates the block, replaces it later, keeps surrounding text and CRLF", () => {
  const start = "# Guide\n\nIntro text.\n";
  const end = "\nOutro text.\n";
  const text = start + end;
  const first = upsertBlock(text, "omniaui", "Body one.");
  assert.ok(first.includes("<!-- omniaui:start -->\nBody one.\n<!-- omniaui:end -->"));
  assert.ok(first.startsWith("# Guide\n\nIntro text.\n"));
  assert.ok(first.includes("Outro text."));
  assert.ok(first.endsWith("<!-- omniaui:end -->\n"));

  const second = upsertBlock(first, "omniaui", "Body two.");
  assert.ok(second.includes("<!-- omniaui:start -->\nBody two.\n<!-- omniaui:end -->"));
  assert.ok(!second.includes("Body one."));
  assert.ok(second.includes("Intro text."));
  assert.ok(second.includes("Outro text."));
  assert.equal(second, first.replace("Body one.", "Body two."));

  // CRLF stays CRLF.
  const crlf = upsertBlock(text.replace(/\n/g, "\r\n"), "omniaui", "Body one.");
  assert.ok(crlf.includes("\r\n"));
  assert.ok(!crlf.replace(/\r\n/g, "\n").includes("\r"));
});

test("removeBlock removes the block and keeps the rest", () => {
  const text = upsertBlock("# Guide\n\nIntro.\n", "omniaui", "Body.");
  const out = removeBlock(text, "omniaui");
  assert.ok(!out.includes("<!-- omniaui:start -->"));
  assert.ok(!out.includes("Body."));
  assert.ok(out.includes("# Guide"));
  assert.ok(out.includes("Intro."));
});

test("installAgents writes the skill and AGENTS.md, keeps other files, dryRun writes nothing, remove cleans up", async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "oc-agents-"));
  const skillSource = path.join(ui, "skills", "omniaui");
  const log = () => {};
  try {
    // An existing instruction file must stay byte-identical.
    fs.writeFileSync(path.join(tmp, "RULES.md"), "mine");

    const res = await installAgents({ cwd: tmp, product: "omniaui", skillSource, body: "Use OmniaUI.", log });
    assert.ok(res.written.includes("AGENTS.md"));
    assert.ok(res.written.includes(".agents/skills/omniaui/SKILL.md"));
    assert.ok(fs.existsSync(path.join(tmp, ".agents", "skills", "omniaui", "SKILL.md")));
    assert.ok(fs.existsSync(path.join(tmp, "AGENTS.md")));
    assert.equal(fs.readFileSync(path.join(tmp, "RULES.md"), "utf8"), "mine");
    const agents = fs.readFileSync(path.join(tmp, "AGENTS.md"), "utf8");
    assert.ok(agents.includes("<!-- omniaui:start -->\nUse OmniaUI.\n<!-- omniaui:end -->"));

    // dryRun writes nothing new.
    const before = fs.readdirSync(tmp, { recursive: true }).sort().join("\n");
    await installAgents({ cwd: tmp, product: "omniaui", skillSource, body: "Other body.", dryRun: true, log });
    const after = fs.readdirSync(tmp, { recursive: true }).sort().join("\n");
    assert.equal(after, before);
    assert.equal(fs.readFileSync(path.join(tmp, "AGENTS.md"), "utf8"), agents);

    // A skill dir outside the project is an error.
    await assert.rejects(
      () => installAgents({ cwd: tmp, product: "omniaui", skillSource, body: "x", skillDirs: ["../buiten"], log }),
      /outside the project/
    );

    // remove with dryRun keeps everything.
    await installAgents({ cwd: tmp, product: "omniaui", skillSource, body: "Use OmniaUI.", remove: true, dryRun: true, log });
    assert.ok(fs.existsSync(path.join(tmp, ".agents", "skills", "omniaui", "SKILL.md")));
    assert.equal(fs.readFileSync(path.join(tmp, "AGENTS.md"), "utf8"), agents);

    // remove deletes the skill folder and the block.
    await installAgents({ cwd: tmp, product: "omniaui", skillSource, body: "Use OmniaUI.", remove: true, log });
    assert.ok(!fs.existsSync(path.join(tmp, ".agents", "skills", "omniaui")));
    const cleaned = fs.readFileSync(path.join(tmp, "AGENTS.md"), "utf8");
    assert.ok(!cleaned.includes("<!-- omniaui:start -->"));
    assert.equal(fs.readFileSync(path.join(tmp, "RULES.md"), "utf8"), "mine");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test("packages/ui/package.json ships api, api.json, docs, skills and llms.txt", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ui, "package.json"), "utf8"));
  for (const entry of ["api", "api.json", "docs", "skills", "llms.txt"]) {
    assert.ok(pkg.files.includes(entry), `files misses "${entry}"`);
  }
  const exports = {
    "./api.json": "./api.json",
    "./api/*": "./api/*",
    "./docs/*": "./docs/*",
    "./skills/*": "./skills/*",
    "./llms.txt": "./llms.txt"
  };
  for (const [key, value] of Object.entries(exports)) {
    assert.equal(pkg.exports[key], value, `exports misses "${key}"`);
  }
});

test("the skill starts with frontmatter name: omniaui", () => {
  const skill = fs.readFileSync(path.join(ui, "skills", "omniaui", "SKILL.md"), "utf8");
  assert.ok(skill.replace(/\r\n/g, "\n").startsWith("---\nname: omniaui\n"));
});

test("packages/blocks ships docs and llms.txt; react and vue READMEs point to the docs", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ui, "..", "blocks", "package.json"), "utf8"));
  for (const entry of ["docs", "llms.txt"]) {
    assert.ok(pkg.files.includes(entry), `blocks files misses "${entry}"`);
  }
  assert.equal(pkg.exports["./docs/*"], "./docs/*");
  assert.equal(pkg.exports["./llms.txt"], "./llms.txt");
  for (const name of ["react", "vue"]) {
    const readme = fs.readFileSync(path.join(ui, "..", name, "README.md"), "utf8").replace(/\r\n/g, "\n");
    assert.ok(readme.includes("npx omniaui agents"), `${name} README misses "npx omniaui agents"`);
    assert.ok(readme.includes("omniaui/llms.txt"), `${name} README misses "omniaui/llms.txt"`);
  }
});
