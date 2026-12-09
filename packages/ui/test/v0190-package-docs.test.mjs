// File: packages/ui/test/v0190-package-docs.test.mjs
// 0.19.0: scripts/build-package-docs.mjs copies the Markdown twins from public/ui into packages/ui/docs and packages/blocks/docs.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { uiTarget, localLinks, proMeta, proStub, wanted } from "../../../scripts/build-package-docs.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");

test("uiTarget: site paths -> package file", () => {
  assert.deepEqual(uiTarget("ui/components/card"), { pkg: "ui", file: "docs/components/card.md" });
  assert.deepEqual(uiTarget("ui/frameworks-react"), { pkg: "ui", file: "docs/frameworks-react.md" });
  assert.deepEqual(uiTarget("ui/blocks/pricing"), { pkg: "blocks", file: "docs/pricing.md" });
  assert.deepEqual(uiTarget("ui/blocks"), { pkg: "blocks", file: "docs/blocks.md" });
  assert.equal(uiTarget("docs/x"), null);
});

test("wanted: only the shipped docs, no icons or Pro pages", () => {
  assert.equal(wanted("components/button.md"), true);
  assert.equal(wanted("blocks.md"), true);
  assert.equal(wanted("frameworks-vue.md"), true);
  assert.equal(wanted("icons/catalog.md"), false);
  assert.equal(wanted("pro.md"), false);
  assert.equal(wanted("index.md"), false);
});

test("localLinks: same-package links become relative, other packages stay live", () => {
  const have = new Set(["docs/components/button.md", "docs/components/card.md", "docs/frameworks-react.md", "docs/blocks.md"]);
  const from = "docs/components/button.md";
  const link = (pad, hash = "") => `[x](https://omniaui.eu/ui/${pad}${hash})`;
  assert.equal(localLinks(link("components/card"), from, have, uiTarget), "[x](./card.md)");
  assert.equal(localLinks(link("frameworks-react"), from, have, uiTarget), "[x](../frameworks-react.md)");
  assert.equal(localLinks(link("components/card", "#demo"), from, have, uiTarget), "[x](./card.md#demo)");
  assert.equal(localLinks(link("components/card.html"), from, have, uiTarget), "[x](./card.md)");
  assert.equal(localLinks(link("blocks/pricing"), from, have, uiTarget), link("blocks/pricing"));
  assert.equal(localLinks(link("components/missing"), from, have, uiTarget), link("components/missing"));
});

test("proStub: title, description and source, no code or markup", () => {
  const stub = proStub({ title: "Data table", description: "A dense table.", url: "https://omniaui.eu/ui/components/data-table" });
  assert.ok(stub.includes("# Data table"));
  assert.ok(stub.includes("A dense table."));
  assert.ok(stub.includes("Source: https://omniaui.eu/ui/components/data-table"));
  assert.ok(stub.includes("Part of OmniaUI Pro"));
  assert.ok(!stub.includes("```") && !stub.includes("class="));
});

test("proMeta: first line of a site page, title without the OmniaUI prefix", () => {
  const line = '<!--oc-page {"title": "OmniaUI - Button", "description": "Buttons in many variants.", "pro": "all"}-->';
  assert.deepEqual(proMeta(line), { pro: "all", title: "Button", description: "Buttons in many variants." });
  assert.deepEqual(proMeta("<!--oc-page {\"title\": \"OmniaUI - Card\"}-->"), { pro: "", title: "Card", description: "" });
  assert.deepEqual(proMeta("<!doctype html>"), { pro: "", title: "", description: "" });
});

test("built docs: Pro components are stubs, no test markup in the package docs", (t) => {
  const dir = path.join(root, "packages/ui/docs/components");
  if (!fs.existsSync(dir)) return t.skip("packages/ui/docs/components not built yet");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".md"));
  assert.ok(files.length > 0);
  for (const file of files) {
    const text = fs.readFileSync(path.join(dir, file), "utf8");
    const source = path.join(root, "apps/site/src/content/ui/components", file.replace(/\.md$/, ".html"));
    const meta = fs.existsSync(source) ? proMeta(fs.readFileSync(source, "utf8").split("\n")[0]) : {};
    if (meta.pro === "all") {
      assert.ok(text.includes("not with this free package"), `${file}: a Pro component ships as a stub`);
      assert.ok(!text.includes("```"), `${file}: Pro stub must not contain code fences`);
      assert.ok(!text.includes("class="), `${file}: Pro stub must not contain markup`);
    }
  }
  for (const pkg of ["packages/ui/docs", "packages/blocks/docs"]) {
    const base = path.join(root, pkg);
    if (!fs.existsSync(base)) continue;
    for (const entry of fs.readdirSync(base, { recursive: true })) {
      const full = path.join(base, entry);
      if (fs.statSync(full).isFile()) assert.ok(!fs.readFileSync(full, "utf8").includes(".test/"), `${pkg}/${entry}`);
    }
  }
});

test("built docs: no icons folder, correct component links in llms.txt", (t) => {
  const llms = path.join(root, "packages/ui/llms.txt");
  if (!fs.existsSync(llms)) return t.skip("packages/ui/llms.txt not built yet");
  const text = fs.readFileSync(llms, "utf8");
  assert.ok(text.includes("](docs/components/button.md)"), "llms.txt must link docs/components/button.md");
  assert.ok(!text.includes("components/components"), "llms.txt must not contain components/components");
  assert.ok(!fs.existsSync(path.join(root, "packages/ui/docs/icons")), "packages/ui/docs/icons must not exist");
  const mega = path.join(root, "packages/ui/docs/components/mega-menu.md");
  if (!fs.existsSync(mega)) return;
  const megaText = fs.readFileSync(mega, "utf8");
  assert.ok(megaText.includes("Part of OmniaUI Pro"), "mega-menu.md must be a Pro stub");
  assert.ok(!megaText.includes("```"), "mega-menu.md: Pro stub must not contain code fences");
});
