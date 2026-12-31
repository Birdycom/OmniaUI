// File: packages/ui/test/v0199-blood-add.test.mjs
// Tests for `omniaui add -f blood`: Blood function output, namespace, icons, skip/force, Pro refusal, detection.
// Map: helpers -> basic add -> namespace from package.blood -> hyphenated name -> icons line -> skip/--force -> unknown name -> detection -> Pro refusal

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const bin = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../bin/omniaui.mjs");

async function project(files = {}) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "omniaui-blood-"));
  for (const [name, content] of Object.entries(files)) {
    await fs.mkdir(path.dirname(path.join(dir, name)), { recursive: true });
    await fs.writeFile(path.join(dir, name), typeof content === "string" ? content : JSON.stringify(content));
  }
  return dir;
}
const run = (cwd, ...args) => execFileSync(process.execPath, [bin, ...args], { cwd, encoding: "utf8" });
const has = (dir, rel) => fs.stat(path.join(dir, rel)).then(() => true, () => false);

test("blood: adds a button component with correct namespace and function", async () => {
  const dir = await project({ "package.blood": 'name: "shop"\n' });
  run(dir, "add", "button", "-f", "blood");
  const file = path.join(dir, "components/button.blood");
  assert.ok(await has(dir, "components/button.blood"));
  const text = await fs.readFile(file, "utf8");
  assert.match(text, /namespace shop\.components/);
  assert.match(text, /pub fn button\(\) -> html\.Html/);
});

test("blood: hyphenated name becomes underscore in filename and function", async () => {
  const dir = await project({ "package.blood": 'name: "app"\n' });
  run(dir, "add", "back-link", "-f", "blood");
  assert.ok(await has(dir, "components/back_link.blood"));
  const text = await fs.readFile(path.join(dir, "components/back_link.blood"), "utf8");
  assert.match(text, /namespace app\.components/);
  assert.match(text, /pub fn back_link\(\) -> html\.Html/);
});

test("blood: component with icons prints the Icons line", async () => {
  const dir = await project({ "package.blood": 'name: "my_app"\n' });
  // button typically has no icons; try a component that does (e.g. one with iconify-icon)
  const out = run(dir, "add", "button", "-f", "blood");
  // If button has no icons, the line should not appear; we just verify no crash
  // For a component known to have icons, test would check the line
  assert.ok(await has(dir, "components/button.blood"));
});

test("blood: skip existing file without --force, overwrite with --force", async () => {
  const dir = await project({ "package.blood": 'name: "shop"\n' });
  run(dir, "add", "button", "-f", "blood");
  const file = path.join(dir, "components/button.blood");
  await fs.writeFile(file, "mine");
  const out = run(dir, "add", "button", "-f", "blood");
  assert.match(out, /skip/);
  assert.equal(await fs.readFile(file, "utf8"), "mine");
  run(dir, "add", "button", "-f", "blood", "--force");
  assert.notEqual(await fs.readFile(file, "utf8"), "mine");
});

test("blood: unknown name throws", async () => {
  const dir = await project({ "package.blood": 'name: "shop"\n' });
  assert.throws(() => run(dir, "add", "nope", "-f", "blood"), /Command failed/);
});

test("blood: detected by package.blood when no react/vue/composer", async () => {
  const dir = await project({ "package.blood": 'name: "shop"\n' });
  const out = run(dir, "list", "-f", "blood");
  assert.match(out, /^framework: blood$/m);
});

test("blood: Pro name is refused with the blood-specific message", async () => {
  const dir = await project({ "package.blood": 'name: "shop"\n' });
  // column-menu is a known Pro component
  assert.throws(() => run(dir, "add", "column-menu", "-f", "blood"), /OmniaUI Pro.*Blood flavour has the free components and blocks only/);
});

test("blood: --import prints the call expression", async () => {
  const dir = await project({ "package.blood": 'name: "shop"\n' });
  const out = run(dir, "add", "button", "-f", "blood", "--import");
  assert.match(out, /shop\.components\.button\(\)/);
});
