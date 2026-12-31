// File: packages/ui/test/v0180-names.test.mjs
// Completeness of the OmniaUI catalog (0.18.0): one name per component that works in every flavour, nothing shown on the
// site that the CLI cannot add, every block with a demo, every wrapper with a test, Pro in every flavour it promises.
// Map: names.json up to date -> docs pages vs names -> every name, alias and old wrapper name resolves in css/react/vue/blade
//      -> gallery footers and every "omniaui add" on the site work -> Pro parity -> block has a demo -> wrapper in a test
// The copied code itself (imports, tsc, vue-tsc) is checked by scripts/check-cli-copies.mjs ("npm run check:cli").

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const rd = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const json = (p) => JSON.parse(rd(p));
const FWS = ["css", "react", "vue", "blade"];
const NAMES = json("packages/ui/names.json");
const CONTENT = "apps/site/src/content/ui";
const dec = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const metaOf = (src) => JSON.parse(src.match(/^<!--oc-page (.*?)-->/)?.[1] || "{}");
const pages = (kind) => fs.readdirSync(path.join(ROOT, CONTENT, kind)).filter((f) => f.endsWith(".html")).map((f) => ({ name: f.slice(0, -5), src: rd(`${CONTENT}/${kind}/${f}`) }));

const { catalog } = await import(pathToFileURL(path.join(ROOT, "packages/ui/bin/lib/catalog.mjs")).href);
const { resolveNames } = await import(pathToFileURL(path.join(ROOT, "packages/ui/bin/lib/add.mjs")).href);
const cats = Object.fromEntries(await Promise.all(FWS.map(async (fw) => [fw, await catalog(fw)])));
const resolve = (fw, name, kind) => resolveNames(cats[fw], fw, [name], kind).then(([e]) => e);

test("names.json is generated from the current manifests (npm run gen:names)", async () => {
  const cwd = process.cwd();
  process.chdir(ROOT); // build-names.mjs reads the repo from the working directory
  try {
    const { buildNames, serialize } = await import(pathToFileURL(path.join(ROOT, "scripts/build-names.mjs")).href + "?test"); assert.equal(rd("packages/ui/names.json").replace(/\r\n/g, "\n"), serialize(buildNames()), "packages/ui/names.json is stale: run npm run gen:names"); }
  finally { process.chdir(cwd); }
});

test("every component page is a component, a guide or a Pro component", () => {
  const pro = new Set((json("packages/blocks/pro.json").components || []).map((c) => c.name));
  const stray = [];
  for (const p of pages("components")) {
    const meta = metaOf(p.src);
    if (meta.kind === "guide") { assert.ok(NAMES.guides.includes(p.name), `${p.name}: guide missing in names.json`); continue; }
    if (meta.pro === "all") { assert.ok(pro.has(p.name), `${p.name}: Pro page without a Pro component`); continue; }
    if (!NAMES.component[p.name]) stray.push(p.name);
  }
  assert.deepEqual(stray, [], "pages without a snippet in packages/ui/snippets (add one, or meta \"kind\": \"guide\")");
});

test("one name per component and block works in every flavour; old wrapper names stay aliases", async () => {
  const failures = [];
  for (const kind of ["component", "block"]) {
    for (const [name, info] of Object.entries(NAMES[kind])) {
      for (const fw of FWS) {
        try {
          const e = await resolve(fw, name, kind);
          if (e.name !== name) failures.push(`${fw} ${kind} ${name}: resolves to ${e.name}`);
          // a flavour with wrappers copies them, not the HTML
          if (fw !== "css" && info[fw]?.length && e.html) failures.push(`${fw} ${name}: copies HTML although it has ${info[fw].join(", ")}`);
        } catch (err) { failures.push(`${fw} ${kind} ${name}: ${err.message}`); }
        for (const alias of info.aliases || []) {
          try { await resolve(fw, alias, kind); } catch (err) { failures.push(`${fw} alias ${alias} (${name}): ${err.message}`); }
        }
      }
    }
  }
  // every wrapper keeps its own name (topbar, lazy-image, OcBreadcrumbItem as breadcrumb-item …)
  for (const fw of ["react", "vue", "blade"]) {
    for (const b of cats[fw].bases) {
      try { await resolve(fw, b.name, b.kind); } catch (err) { failures.push(`${fw} wrapper ${b.name}: ${err.message}`); }
    }
  }
  assert.deepEqual(failures, []);
});

test("a page copies all its parts (Vue breadcrumb parts, React TableActions cell, the site header's Topbar)", async () => {
  const files = async (fw, name, kind = "component") => (await resolve(fw, name, kind)).files.map((f) => path.basename(f));
  for (const part of ["OcBreadcrumbItem.vue", "OcBreadcrumbLink.vue", "OcBreadcrumbSeparator.vue", "OcBreadcrumbList.vue", "OcBreadcrumbPage.vue"]) assert.ok((await files("vue", "breadcrumb")).includes(part), part);
  assert.ok((await files("vue", "button-group")).includes("OcButtonGroupText.vue"));
  assert.ok((await files("vue", "item")).includes("OcItemGroup.vue"));
  assert.ok((await files("vue", "kbd")).includes("OcKbdGroup.vue"));
  assert.ok((await files("vue", "radio")).includes("OcRadioGroup.vue"));
  assert.ok((await files("vue", "toggle")).includes("OcToggleGroup.vue"));
  assert.ok((await files("vue", "stat-card")).includes("OcStatCardGrid.vue"));
  assert.ok((await files("vue", "card")).includes("OcCardGrid.vue"));
  assert.ok((await files("react", "table-actions")).includes("Table.tsx"), "the TableActions cell lives in Table.tsx");
  assert.deepEqual(await files("react", "site-header"), ["Topbar.tsx"]);
  assert.ok((await files("blade", "site-footer")).includes("footerbar.blade.php"));
  assert.ok((await files("blade", "dropdown-menu")).some((f) => f === "sub.blade.php"));
  // no wrapper in a flavour: the HTML snippet (as a Blade view in Blade)
  assert.equal((await resolve("react", "chart")).html, true);
});

test("gallery cards: never an empty footer, guides say Guide, a shared name gets --kind", () => {
  for (const kind of ["components", "blocks"]) {
    const html = rd(`${CONTENT}/${kind}.html`);
    const cards = [...html.matchAll(/<a class="gx-card[^"]*" href="[^"]+\/([\w-]+)\.html"[^>]*>[\s\S]*?<small[^>]*><i>([^<]*)<\/i>/g)];
    assert.ok(cards.length > 50, `${kind}: cards found`);
    for (const [, name, footer] of cards) {
      assert.notEqual(footer.trim(), "", `${kind}/${name}: empty footer`);
      if (kind === "components" && NAMES.guides.includes(name)) assert.equal(footer, "Guide", `${name} is a guide`);
    }
    for (const name of ["site-header", "site-footer", "data-table"]) {
      assert.match(html, new RegExp(`omniaui add ${name} --kind ${kind.slice(0, -1)}<`), `${kind}: ${name} needs --kind`);
    }
  }
  const stats = rd(`${CONTENT}/components.html`).match(/<ul class="gx-stats">([\s\S]*?)<\/ul>/)[1];
  const free = +stats.match(/<b>(\d+)<\/b>free/)[1];
  const real = pages("components").filter((p) => !metaOf(p.src).kind && metaOf(p.src).pro !== "all").length;
  assert.equal(free, real, "free components count real components only, no guides");
});

test("every \"omniaui add\" command on the site and in the READMEs works", async () => {
  const files = [...pages("components"), ...pages("blocks")].map((p) => p.src);
  for (const f of ["components.html", "blocks.html", "pro.html"]) files.push(rd(`${CONTENT}/${f}`));
  for (const f of ["README.md", "packages/ui/README.md"]) if (fs.existsSync(path.join(ROOT, f))) files.push(rd(f));
  const proNames = new Set([...(json("packages/blocks/pro.json").items || []), ...(json("packages/blocks/pro.json").components || [])].map((i) => i.name));
  const failures = [];
  let count = 0;
  for (const text of files) {
    for (const m of dec(text).matchAll(/omniaui add ((?:[a-z0-9][a-z0-9-]*)(?: [a-z0-9][a-z0-9-]*)*)((?: (?:--kind|-k) (?:component|block))?)((?: (?:-f|--framework) [a-z]+)?)/g)) {
      const names = m[1].split(" ").filter((n) => !["block", "component"].includes(n));
      const kind = m[2] ? m[2].trim().split(" ")[1] : /^ ?block /.test(m[1]) ? "block" : undefined;
      // Blood is made from the HTML files (see v0199-blood-add.test.mjs)
      const fws = m[3] ? [m[3].trim().split(" ")[1].replace(/^blood$/, "html")] : FWS;
      for (const name of names) {
        if (proNames.has(name)) continue; // needs the licensed package: the Pro message is tested below
        for (const fw of fws) {
          count++;
          try { await resolve(fw, name, kind); } catch (err) { failures.push(`omniaui add ${m[0].slice(12)} (${fw}): ${err.message}`); }
        }
      }
    }
  }
  assert.deepEqual([...new Set(failures)], []);
  assert.ok(count > 500, `${count} commands checked`);
});

test("Pro: every block and component exists in React, Vue and Blade, and the CLI says how to use it", async () => {
  const pro = json("packages/blocks/pro.json");
  for (const item of [...pro.items, ...pro.components.filter((c) => !c.extends)]) {
    assert.deepEqual(Object.keys(item.frameworks || {}).sort(), ["blade", "react", "vue"], `${item.name}: flavours in pro.json (npm run sync:site in omniaUI-pro)`);
  }
  const page = rd(`${CONTENT}/pro.html`);
  for (const c of pro.components.filter((x) => !x.extends)) {
    assert.match(page, new RegExp(`components/${c.name}\\.html">[^<]+</a></td><td>[^<]*\\(HTML, React, Vue, Blade\\)`), `pro.html promises every flavour for ${c.name}`);
  }
  await assert.rejects(resolve("react", "calendar-01"), /@birdycom\/omniaui-pro-react.*BlockCalendar01/);
  await assert.rejects(resolve("vue", "mega-menu"), /@birdycom\/omniaui-pro-vue.*OcMegaMenu/);
  await assert.rejects(resolve("blade", "cms-dashboard"), /Composer package birdycom\/omniaui-pro-laravel.*<x-oc::block\.cms-dashboard \/>/);
  await assert.rejects(resolve("css", "network-graph"), /install the licensed package @birdycom\/omniaui-pro/);
  await assert.rejects(resolve("react", "tint-card-fill"), /addition to the free "tint-card"/);
  await assert.rejects(resolve("css", "forms"), /is a guide/);
});

test("every free block has a demo with its own tabs on a blocks page", () => {
  const all = pages("blocks");
  const src = all.map((p) => dec(p.src)).join("\n");
  // its own page with demos (data-table), or a demo whose Blade tab uses it (login-01 on login.html)
  const ownPage = (n) => all.some((p) => p.name === n && /<oc-demo\b/.test(p.src));
  const missing = json("packages/blocks/manifest.json").items.map((i) => i.name).filter((n) => !ownPage(n) && !new RegExp(`x-oc::block\\.${n}(?![\\w-])`).test(src));
  assert.deepEqual(missing, [], "blocks without a demo (own page, or a Blade tab <x-oc::block.name>) on the ui/blocks pages");
});

test("every wrapper has a test of its own (React, Vue, Blade)", () => {
  const all = (dir, re) => fs.readdirSync(path.join(ROOT, dir), { recursive: true }).filter((f) => re.test(f)).map((f) => rd(path.join(dir, f))).join("\n");
  const tReact = all("packages/react/test", /\.tsx?$/);
  const tVue = all("packages/vue/tests", /\.ts$/);
  const tBlade = all("php-packages/omniaui-laravel/tests", /\.php$/) + all("php-packages/omniaui-livewire/tests", /\.php$/);
  const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const missing = [];
  for (const dir of ["components", "blocks"]) {
    for (const f of fs.readdirSync(path.join(ROOT, "packages/react/src", dir)).filter((x) => x.endsWith(".tsx"))) {
      const exported = [...rd(`packages/react/src/${dir}/${f}`).matchAll(/export (?:const|function) ([A-Z]\w*)/g)].map((m) => m[1]);
      if (!exported.some((e) => new RegExp(`<${e}\\b|\\b${e}\\(`).test(tReact))) missing.push(`react ${f}`);
    }
    for (const f of fs.readdirSync(path.join(ROOT, "packages/vue/src", dir)).filter((x) => x.endsWith(".vue"))) {
      if (!new RegExp(`\\b${f.slice(0, -4)}\\b`).test(tVue)) missing.push(`vue ${f}`);
    }
  }
  const bladeDir = "php-packages/omniaui-laravel/resources/views/components";
  for (const f of fs.readdirSync(path.join(ROOT, bladeDir), { recursive: true }).filter((x) => x.endsWith(".blade.php"))) {
    const tag = f.split(path.sep).join("/").replace(".blade.php", "").replace(/\/index$/, "").replace(/\//g, ".");
    if (!new RegExp(`x-oc::${esc(tag)}(?![\\w.-])|['"]oc::${esc(tag)}['"]`).test(tBlade) && !tag.startsWith("block.")) missing.push(`blade ${tag}`);
  }
  assert.deepEqual(missing, [], "add a test that renders it without props and with real data");
});
