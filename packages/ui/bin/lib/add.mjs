// File: packages/ui/bin/lib/add.mjs
// The "add" and "list" commands of the omniaui CLI: copy components/blocks into a project (you own the code).
// Map: resolveNames (name -> entries, Pro and guide messages) -> copyFiles (rewrite imports) -> importLine -> cmdAdd -> cmdList

import fs from "node:fs/promises";
import path from "node:path";
import { catalog, closure, findEntries, INSTALL_HINT, names, PRO_INSTALL, proItem } from "./catalog.mjs";
import { cwd, defaultDir, ensureContentGlob, exists, pascal, posix, requireFromProject, resolveFramework } from "./project.mjs";
import { BLOOD_VERSION, bloodIcons, htmlToBlood, webiconsCommand } from "./blood.mjs";

/** Copied Blade files call each other as <x-oc.name>, matching the folder they land in (also in comments). Livewire tags
 *  (<x-oc::wire.modal>) stay: they come from the birdycom/omniaui-livewire package. */
export const rewriteBlade = (text) => text.replace(/x-oc::(?!wire\.)/g, "x-oc.");
/** Vue/React sources import the scripts of @birdycom/omniaui by path inside the monorepo (../../../ui/src/tabs.js); a copy
 *  in your project imports them from the package, which you have installed for the styles anyway. */
export const rewriteScripts = (text) => text.replace(/(["'])(?:\.\.\/)+ui\/src\/([\w-]+)\.js\1/g, "$1@birdycom/omniaui/$2.js$1");
/** An HTML snippet as a Blade view: the header comment becomes a Blade comment (not sent to the browser). */
const snippetToBlade = (text) => text.replace(/^\s*<!--([\s\S]*?)-->/, (m, c) => `{{--${c}--}}`);

// Blood keywords that cannot be used as function names directly
const BLOOD_KEYWORDS = new Set(["match", "if", "else", "fn", "let", "struct", "enum", "layer", "test", "use", "type", "for", "while", "loop", "return", "move", "pub", "priv", "in", "is", "as"]);
/** A Blood-safe function name: trailing underscore when the name is a keyword. */
const bloodFnName = (name) => BLOOD_KEYWORDS.has(name) ? `${name}_` : name;

const pascalName = (name) => pascal(name);
/** The name in code of a Pro block or component per flavour (from pro.json, else by convention). */
function proCode(item, fw) {
  const own = item.frameworks?.[fw];
  if (own) return own;
  const p = pascalName(item.name);
  if (fw === "react") return item.kind === "block" ? `Block${p}` : p;
  if (fw === "vue") return item.kind === "block" ? `OcBlock${p}` : `Oc${p}`;
  return `<x-oc::${item.kind === "block" ? "block." : ""}${item.name} />`;
}

/** The message for a Pro name that is not installed (css) or that is not copied (React, Vue, Blade: use the package). */
export function proMessage(input, item, fw) {
  const what = `"${input}" is an OmniaUI Pro ${item.kind}`;
  if (item.extends) {
    return `${what} (an addition to the free "${item.extends}"): add the free one with "omniaui add ${item.extends}"` +
      ` and install @birdycom/omniaui-pro from your Pro release (${PRO_INSTALL}) for the addition.`;
  }
  if (fw === "blood") return `"${input}" is OmniaUI Pro: the Blood flavour has the free components and blocks only.`;
  if (fw === "css") return `${what}: install the licensed package @birdycom/omniaui-pro from your Pro release (${PRO_INSTALL}), then run this command again.`;
  if (fw === "blade") return `${what}: it is not copied, it comes with the licensed Composer package birdycom/omniaui-pro-laravel (${PRO_INSTALL}). Use ${proCode(item, fw)}`;
  return `${what}: it is not copied, it comes with the licensed package @birdycom/omniaui-pro-${fw} (${PRO_INSTALL}). Use: import { ${proCode(item, fw)} } from "@birdycom/omniaui-pro-${fw}";`;
}

/**
 * Names -> catalog entries for one flavour. Throws with a clear message for Pro names, guides and unknown names.
 * Exported for the tests (every name on the site must resolve in every flavour).
 */
export async function resolveNames(cat, fw, inputs, kind) {
  const map = await names();
  const selected = [];
  for (const input of inputs) {
    const hits = findEntries(cat.entries, input, kind);
    if (!hits.length) {
      const pro = await proItem(input);
      if (pro && (!kind || kind === pro.kind)) throw new Error(proMessage(input, pro, fw));
      if ((map.guides || []).includes(input)) throw new Error(`"${input}" is a guide (an explanation page), not a component: nothing to copy. Read it at https://omniaui.eu/ui/components/${input}.html`);
      throw new Error(`Unknown ${kind || "component or block"} "${input}" for ${fw}. Run "omniaui list -f ${fw}" to see the options.`);
    }
    if (hits.length > 1) throw new Error(`"${input}" exists as component and block. Pass --kind component or --kind block.`);
    selected.push(hits[0]);
  }
  return selected;
}

async function copyFiles(root, files, targetDir, fw, flags, done) {
  let copied = 0;
  for (const file of files) {
    // vue/react sources live in src/; keep their folder layout below it so relative imports stay valid
    const rel = fw === "blade" ? file : file.replace(/^src\//, "");
    const target = path.resolve(cwd, targetDir, rel);
    if (done.has(target)) continue; // shared by two names in one command (utils.ts, OcWebicon.vue)
    done.add(target);
    const shown = posix(path.relative(cwd, target));
    if (!flags.force && (await exists(target))) { console.log(`  skip    ${shown} (exists, use --force)`); continue; }
    if (!flags["dry-run"]) {
      await fs.mkdir(path.dirname(target), { recursive: true });
      const text = await fs.readFile(path.join(root, file), "utf8");
      await fs.writeFile(target, fw === "blade" ? rewriteBlade(text) : rewriteScripts(text));
    }
    console.log(`  ${flags["dry-run"] ? "would copy" : "copied   "} ${shown}`);
    copied++;
  }
  return copied;
}

/** The Blood namespace of a target folder: the package plus the folders below the project, "blocks" -> shop.blocks. */
function bloodNamespace(dir, pkg) {
  const parts = path.relative(cwd, path.resolve(cwd, dir)).split(/[\\/]/).filter(Boolean).map((part) => part.replace(/-/g, "_"));
  if (!parts.every((part) => /^[a-z_][a-z0-9_]*$/.test(part))) {
    throw new Error(`"${dir}" cannot be a Blood namespace: use a folder in the project with lowercase letters, digits, _ or -`);
  }
  return [pkg, ...parts].join(".");
}

/** An HTML snippet into the target folder (no sub-folders). css: name.html; blade: name.blade.php (a view you can call as
 *  <x-oc.name />); blood: name.blood (a Blood function); vue/react: name.html, markup to use in your components. */
async function copySnippet(entry, dir, fw, flags, pkgName) {
  const file = fw === "blade" ? `${entry.name}.blade.php` : fw === "blood" ? `${entry.name.replace(/-/g, "_")}.blood` : path.basename(entry.files[0]);
  const target = path.resolve(cwd, dir, file);
  const shown = posix(path.relative(cwd, target));
  const folderNs = fw === "blood" ? bloodNamespace(dir, pkgName || "my_app") : "";
  if (!flags.force && (await exists(target))) { console.log(`  skip    ${shown} (exists, use --force${fw === "blood" ? ", or --dir for another folder" : ""})`); return 0; }
  if (!flags["dry-run"]) {
    await fs.mkdir(path.dirname(target), { recursive: true });
    const text = await fs.readFile(path.join(entry.root, entry.files[0]), "utf8");
    if (fw === "blood") {
      const fnName = bloodFnName(entry.name.replace(/-/g, "_"));
      const ns = pkgName || "my_app";
      const body = htmlToBlood(text, { name: fnName, namespace: ns });
      const header = `// OmniaUI ${entry.name}, experimental: checked with Blood ${BLOOD_VERSION}. Problems: https://github.com/Birdycom/OmniaUI/issues\nnamespace ${folderNs}\n\n`;
      await fs.writeFile(target, `${header}${body}\n`);
    } else {
      await fs.writeFile(target, fw === "blade" ? snippetToBlade(text) : text);
    }
  }
  console.log(`  ${flags["dry-run"] ? "would copy" : "copied   "} ${shown}`);
  return 1;
}

/** The line a user pastes to use the npm package (or Blade tag) instead of copying code. */
async function importLine(fw, root, entry, pkgName, dir) {
  if (fw === "blood") {
    const fnName = bloodFnName(entry.name.replace(/-/g, "_"));
    return `${bloodNamespace(dir, pkgName || "my_app")}.${fnName}()`;
  }
  if (entry.html) return `<!-- ${entry.name}: HTML with oc- classes, no ${fw} component; the markup is @birdycom/omniaui${entry.kind === "block" ? "-blocks/blocks" : "/snippets"}/${entry.name}.html -->`;
  if (fw === "vue") {
    const codes = entry.codes || [entry.code];
    return `import { ${codes.join(", ")} } from "@birdycom/omniaui-vue";`;
  }
  if (fw === "react") {
    const found = [];
    for (const file of entry.files) {
      for (const m of (await fs.readFile(path.join(root, file), "utf8")).matchAll(/export\s+(?:const|function|class)\s+([A-Z]\w*)/g)) found.push(m[1]);
    }
    return `import { ${[...new Set(found)].join(", ")} } from "@birdycom/omniaui-react";`;
  }
  if (fw === "blade") return `<x-oc::${entry.kind === "block" ? "block." : ""}${entry.code || entry.name} />`;
  return entry.kind === "block" ? `@birdycom/omniaui-blocks/blocks/${entry.name}.html` : `@birdycom/omniaui/snippets/${entry.name}.html`;
}

export async function cmdAdd(args, flags) {
  const inputs = [...args];
  let kind = flags.kind;
  let legacyKind; // `omniaui add block <name>` keeps working
  if (["block", "component", "blocks", "components"].includes(inputs[0]) && inputs.length > 1) legacyKind = kind = inputs.shift().replace(/s$/, "");
  if (kind && !["component", "block"].includes(kind)) throw new Error(`Unknown kind "${kind}". Use component or block.`);
  if (!inputs.length && !flags.all) throw new Error("Usage: omniaui add <name...> [-f css|vue|react|blade|blood] [--kind component|block] [--dir dir] [--force] [--dry-run] [--import]");

  const fw = await resolveFramework(flags);
  const cat = await catalog(fw);
  const selected = [];
  if (flags.all) selected.push(...cat.entries.filter((e) => !e.hidden && e.kind === (kind || "component")));
  selected.push(...(await resolveNames(cat, fw, inputs, kind)));

  // Read package name from package.blood for blood flavour
  let pkgName = "my_app";
  if (fw === "blood") {
    try {
      const text = await fs.readFile(path.join(cwd, "package.blood"), "utf8");
      const m = text.match(/name:\s*"([^"]+)"/);
      if (m) pkgName = m[1];
    } catch { /* default my_app */ }
  }
  const dir = flags.dir || flags.to || (await defaultDir(fw, legacyKind));

  if (flags.import) {
    for (const entry of selected) console.log(await importLine(fw, cat.root, entry, pkgName, dir));
    if (fw === "vue" || fw === "react") {
      try { requireFromProject.resolve(`@birdycom/omniaui-${fw}/package.json`); } catch { console.log(`Package not installed in this project. Install it with: ${INSTALL_HINT[fw]}`); }
    }
    return;
  }

  console.log(`${fw} → ${dir}${flags["dry-run"] ? " (dry run)" : ""}`);
  let total = 0;
  const done = new Set();
  const allIcons = new Set();
  for (const entry of selected) {
    console.log(`${entry.kind} "${entry.name}"`);
    if (fw === "css" || fw === "blood") {
      total += await copySnippet(entry, dir, fw, flags, pkgName);
      if (fw === "blood") {
        const html = await fs.readFile(path.join(entry.root, entry.files[0]), "utf8");
        for (const icon of bloodIcons(html)) allIcons.add(icon);
      }
    } else if (entry.html) {
      console.log(`  note    no ${fw} component for "${entry.name}": it is HTML with oc- classes${fw === "blade" ? `, copied as a view (<x-oc.${entry.name} />)` : ", copied to use in your templates"}`);
      total += await copySnippet(entry, dir, fw, flags, pkgName);
    } else total += await copyFiles(cat.root, await closure(fw, cat.root, entry, cat.bases), dir, fw, flags, done);
  }
  if (flags["dry-run"]) { console.log(`\n${total} file(s) would be copied.`); return; }
  const hasBlock = selected.some((e) => e.kind === "block");
  const glob = { css: "**/*.html", vue: "**/*.vue", react: "**/*.tsx", blade: "**/*.blade.php", blood: "**/*.blood" }[fw];
  await ensureContentGlob(`${posix(path.normalize(dir)).replace(/\/$/, "")}/${glob}`, hasBlock);
  if (fw !== "css" && fw !== "blade" && fw !== "blood" && selected.some((e) => e.html)) await ensureContentGlob(`${posix(path.normalize(dir)).replace(/\/$/, "")}/**/*.html`, hasBlock);
  const hasPro = selected.some((e) => e.pro);
  console.log(`\n${total} file(s) copied. Styles come from @birdycom/omniaui${hasBlock ? " and @birdycom/omniaui-blocks" : ""}${hasPro ? " and @birdycom/omniaui-pro" : ""} ("omniacss build" includes them).`);
  if (fw === "vue" || fw === "react") console.log(`These files need ${fw} in your project (${fw === "vue" ? "3.4+" : "18+"}) and @birdycom/omniaui (some import its scripts).`);
  // Print icons line for blood flavour
  if (fw === "blood" && allIcons.size > 0) {
    const sorted = [...allIcons].sort();
    console.log(`Icons: ${webiconsCommand(sorted)}`);
  }
}

export async function cmdList(what, flags = {}) {
  const fw = await resolveFramework(flags);
  const kinds = flags.kind ? [flags.kind] : what ? [what.replace(/s$/, "")] : ["component", "block"];
  const cat = await catalog(fw);
  console.log(`framework: ${fw}`);
  for (const kind of kinds) {
    console.log(`\n${kind}s`);
    for (const e of cat.entries.filter((x) => x.kind === kind && !x.hidden)) {
      const label = (fw === "css" || fw === "blood") ? "" : e.html ? "(HTML)"
        : fw === "vue" ? e.code
        : fw === "react" ? e.code
        : `<x-oc::${kind === "block" ? "block." : ""}${e.code || e.name}>`;
      console.log(`  ${e.name.padEnd(18)} ${label.padEnd((fw === "css" || fw === "blood") ? 0 : 30)}${e.description || ""}`.trimEnd());
    }
  }
}
