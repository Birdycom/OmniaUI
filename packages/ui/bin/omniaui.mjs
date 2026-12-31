#!/usr/bin/env node
// File: packages/ui/bin/omniaui.mjs
// OmniaUI CLI — copy components and blocks into your project (css | vue | react | blade), list the registry.
// Map: args -> commands (add | list | copy-js | webicons | agents | help | version) -> lib/add.mjs (lib/catalog.mjs, lib/project.mjs),
//      lib/copy-js.mjs, lib/webicons.mjs, lib/agents.mjs
// Author: Serge Cools | Framework: OmniaUI (on OmniaCSS)
//
// These commands used to be "omniacss add/list" (moved here in October 2026). The CSS build stays in
// the omniacss CLI: "npx omniacss build" (package @birdycom/omniacss-cli).

import { parseArgs } from "node:util";
import { cmdAdd, cmdList } from "./lib/add.mjs";
import { cmdCopyJs } from "./lib/copy-js.mjs";
import { cmdWebicons } from "./lib/webicons.mjs";
import { installAgents } from "./lib/agents.mjs";
import { readJson } from "./lib/project.mjs";
import { fileURLToPath } from "node:url";

const HELP = `
OmniaUI CLI

  omniaui add <name...> [-f css|vue|react|blade|blood] [--kind component|block]
                                        copy components/blocks into your project (you own the code); the name
                                        is the one on omniaui.eu and works in every flavour (old wrapper names such
                                        as topbar or lazy-image too); without a wrapper you get the HTML snippet;
                                        blood is experimental (Blood functions)
  omniaui add <name...> -f vue --import  print the import line for the npm package instead
  omniaui list [blocks|components] [-f vue]  show what can be added in a flavour
  omniaui copy-js [name...] [--to public/js]  copy the scripts (data table, carousel, barcode; Pro: spotlight, ecosystem map,
                                        infinite carousel, barcode maker …) as oc-<name>.js, which start on their own from a script tag
  omniaui webicons [name...] [--scan src] [--out src/webicons.json]
                                        a small JSON file with only the webicons you use (mdi:, mdi-light:, material-symbols:,
                                        svg-spinners:, flag:, vscode-icons:), read from @iconify-json/<set> in node_modules;
                                        no network. React/Vue: addWebicons(json). Blade: config omniacss.webicons.files
                                        --out icons.blood writes a Blood source file
  omniaui agents [--skills-dir <dir>] [--remove] [--dry-run]
                                        install the OmniaUI skill in .agents/skills/omniaui and an OmniaUI block in
                                        AGENTS.md (between markers; the rest of the file and other instruction files
                                        stay untouched); --skills-dir adds another skills folder

Options:
  -f, --framework <fw>   css | vue | react | blade | blood (default: "framework" in omnia.config.json, else detected
                         from package.json / composer.json / package.blood, else css)
  -k, --kind <kind>      component | block (needed when a name exists as both)
      --dir <dir>        target folder (alias --to); defaults per flavour:
                         vue/react: resources/js/components/oc (Laravel) or src/components/oc,
                         css: resources/views/oc-snippets (Laravel) or oc-snippets,
                         blade: resources/views/components/oc, blood: components; copy-js: public/js (or js)
      --all              add every component (or block with --kind block)
      --force            overwrite existing files
      --dry-run          show what would be copied
      --import           print the import line for the npm package, copy nothing
      --skills-dir <dir> agents: another skills folder next to .agents/skills (repeatable)
      --remove           agents: remove the skill folder and the block from AGENTS.md

Blocks need @birdycom/omniaui-blocks, wrappers @birdycom/omniaui-vue / -react, Blade birdycom/omniaui-laravel.
Build only the CSS you use with the OmniaCSS CLI: npx omniacss build
`;

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      to: { type: "string" },
      out: { type: "string", short: "o" },
      scan: { type: "string" },
      dir: { type: "string" },
      framework: { type: "string", short: "f" },
      kind: { type: "string", short: "k" },
      all: { type: "boolean" },
      force: { type: "boolean" },
      "dry-run": { type: "boolean" },
      "skills-dir": { type: "string", multiple: true },
      remove: { type: "boolean" },
      import: { type: "boolean" },
      help: { type: "boolean", short: "h" },
      version: { type: "boolean", short: "v" },
    },
  });
  const [command, ...rest] = positionals;
  if (values.version) {
    console.log((await readJson(new URL("../package.json", import.meta.url))).version);
    return;
  }
  switch (command) {
    case "add": return cmdAdd(rest, values);
    case "list": return cmdList(rest[0], values);
    case "copy-js": return cmdCopyJs(rest, values);
    case "webicons": return cmdWebicons(rest, values);
    case "agents": return cmdAgents(values);
    default: console.log(HELP);
  }
}

/** `omniaui agents`: the OmniaUI skill in .agents/skills/omniaui (+ --skills-dir folders) and the block in AGENTS.md. */
async function cmdAgents(values) {
  const { version } = await readJson(new URL("../package.json", import.meta.url));
  const skillSource = fileURLToPath(new URL("../skills/omniaui/", import.meta.url));
  const body = `## OmniaUI ${version}

This project uses OmniaUI (CSS-first components on native HTML, with React, Vue and Blade wrappers) on OmniaCSS utilities.
Before you write or change UI:

- Read \`node_modules/@birdycom/omniaui/llms.txt\` (offline docs of this version) and the skill \`.agents/skills/omniaui/SKILL.md\`.
- Props, events and slots of every component: \`node_modules/@birdycom/omniaui/api.json\` and \`api/<name>.json\`.
- Use the OmniaUI components and classes (\`oc-*\`) and OmniaCSS utilities; not Tailwind, no own CSS where OmniaUI has a part.
- Icons: only Omnia webicons (\`mdi:…\`, \`material-symbols:…\`); no other icon libraries.
- No \`style="…"\` attributes; use a class or a data variable.`;
  const skillDirs = [...new Set([".agents/skills", ...(values["skills-dir"] || [])])];
  await installAgents({ cwd: process.cwd(), product: "omniaui", skillSource, body, skillDirs, dryRun: values["dry-run"], remove: values.remove });
}

main().catch((err) => {
  console.error(`omniaui: ${err.message}`);
  process.exit(1);
});
