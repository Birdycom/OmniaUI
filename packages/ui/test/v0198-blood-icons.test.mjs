// `omniaui webicons --out icons.blood`: a Blood source file with the icons as inline SVG.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { bloodSource, scanNames } from "../bin/lib/webicons.mjs";

const run = promisify(execFile);
const bin = fileURLToPath(new URL("../bin/omniaui.mjs", import.meta.url));

test("the Blood source has one arm per icon and a safe fallback", () => {
  const src = bloodSource({
    "mdi:home": { body: '<path fill="currentColor" d="M1 2"/>', width: 24, height: 24 },
    "flag:be-4x3": { body: '<path d="M3 4"/>', width: 640, height: 480 },
  }, "my_app.icons");
  assert.match(src, /^namespace my_app\.icons$/m);
  assert.match(src, /pub fn webicon\(name: str, size: str = ""\) -> html\.Html/);
  assert.match(src, /"mdi:home" => r#" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path fill="currentColor" d="M1 2"\/><\/svg>"#/);
  assert.match(src, /"flag:be-4x3" => r#" viewBox="0 0 640 480" width="1\.3333em" height="1em" fill="currentColor" style="--oc-icon-ratio: 1\.3333" aria-hidden="true">/);
  assert.match(src, /_ => return html\.Html\.empty\(\)/);
  assert.match(src, /"xs" \| "sm" \| "md" \| "lg" \| "xl"/);
  assert.ok(src.endsWith("\n") && !src.includes("\r"));
});

test("a body that would close the raw string gets a longer fence", () => {
  const src = bloodSource({ "mdi:x": { body: '<path d="M1"#/>', width: 24, height: 24 } }, "app.icons");
  assert.match(src, /r##" viewBox=.*"##/);
});

test("a wrong namespace is refused", () => {
  assert.throws(() => bloodSource({}, "app icons; evil"), /namespace/);
});

test("the command writes .blood, takes the namespace from package.blood and scans .blood files", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "oc-blood-"));
  try {
    await fs.writeFile(path.join(dir, "package.blood"), 'Package {\n    name: "shop"\n}\n');
    await fs.writeFile(path.join(dir, "main.blood"), 'let i = webicon("mdi:check")\n');
    assert.deepEqual(await scanNames(dir), ["mdi:check"]);
    const { stdout } = await run(process.execPath, [bin, "webicons", "--scan", ".", "--out", "icons.blood"], { cwd: dir });
    const src = await fs.readFile(path.join(dir, "icons.blood"), "utf8");
    assert.match(src, /^namespace shop\.icons$/m);
    assert.match(src, /"mdi:check" => /);
    assert.match(stdout, /shop\.icons\.webicon\("mdi:check"\)/);
    assert.doesNotMatch(stdout, /addWebicons/);
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
});

test("a .json file stays as it was", async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), "oc-blood-"));
  try {
    const { stdout } = await run(process.execPath, [bin, "webicons", "mdi:check", "--out", "icons.json"], { cwd: dir });
    assert.ok(JSON.parse(await fs.readFile(path.join(dir, "icons.json"), "utf8"))["mdi:check"].body);
    assert.match(stdout, /addWebicons/);
  } finally {
    await fs.rm(dir, { recursive: true, force: true });
  }
});
