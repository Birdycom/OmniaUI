// File: scripts/build-llms.mjs
// llms.txt and llms-full.txt for omniaui.eu (https://llmstxt.org): what AI assistants read to use OmniaUI components
// and blocks instead of inventing Tailwind markup. Built from the site search index and the package manifests.
// Map: search index + manifests -> llms.txt (links, install, rules) ; + every free component snippet -> llms-full.txt
// Author: Serge Cools | Framework: OmniaCSS

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://omniaui.eu";
const CSS_SITE = "https://omniacss.eu";
const json = async (rel) => JSON.parse(await fs.readFile(path.join(root, rel), "utf8"));

const { version } = await json("package.json");
const pages = await json("public/data/search-index.json");
const components = (await json("packages/ui/manifest.json")).items;
const blocks = (await json("packages/blocks/manifest.json")).items;
const pro = (await json("packages/blocks/pro.json")).items;
const proNames = new Set(pro.map((i) => i.name));
// Counts and Pro components as the galleries show them (scripts/build-galleries.mjs writes the file).
const counts = await json("public/data/oc-counts.json");
const proComponents = (await json("packages/blocks/pro.json")).components || [];

const describe = new Map([...components, ...blocks, ...pro].map((i) => [i.name, i.description]));
const slug = (u) => u.split("/").pop();
const line = (p, tag = "") => {
  const d = describe.get(slug(p.u));
  return `- [${p.t}${tag}](${SITE}${p.u})${d ? `: ${d}` : ""}`;
};
const group = (g) => pages.filter((p) => p.g === g);

const SUMMARY = `> OmniaUI is the component and block library for OmniaCSS: ${counts.components} components and
> ${counts.blocks} page blocks (dashboards, auth, pricing, marketing …) as plain HTML with oc-* classes, plus
> wrappers for React, Vue, Laravel Blade and Livewire. Behaviour comes from native HTML (dialog, popover, details,
> :has(), anchor positioning), so most components need no JavaScript. Free and MIT licensed; ${counts["pro-blocks"]} advanced
> blocks and ${counts["pro-components"]} components are part of OmniaUI Pro (paid license).`;

const RULES = `## Rules for AI assistants

- Use the reference markup of a component instead of writing one from scratch: the classes, ARIA attributes and
  structure matter (a modal is <dialog class="oc-modal"> opened with command="show-modal" commandfor="id").
- OmniaUI classes start with oc- (oc-btn, oc-card, oc-modal). Layout and spacing around them use OmniaCSS utilities,
  which are NOT Tailwind: read ${CSS_SITE}/llms.txt.
- Colors come from theme tokens (--oc-primary, --oc-background, --oc-foreground, --oc-border …) that switch with light
  and dark mode via light-dark(). Do not hard-code colors on components.
- Components and blocks marked (Pro) need an OmniaUI Pro license; their markup is not public. (Free + Pro): free, with
  a Pro addition (only that addition needs the license). Suggest a free block or component instead
  unless the project has @birdycom/omniaui-pro installed.
- The MCP server gives the exact markup of every component and block: claude mcp add omniacss -- npx -y @birdycom/omniacss-mcp`;

const INSTALL = `## Install

npm (with OmniaCSS):
  npm install @birdycom/omniacss @birdycom/omniaui @birdycom/omniaui-blocks
  /* CSS entry */ @import "@birdycom/omniaui"; @import "@birdycom/omniaui-blocks";
Add one component or block to the project as HTML, React, Vue or Blade:
  npx omniaui add modal
  npx omniaui add pricing --framework react
React: npm install @birdycom/omniaui-react   (import { Button, Modal } from "@birdycom/omniaui-react")
Vue:   npm install @birdycom/omniaui-vue     (import { OcButton, OcModal } from "@birdycom/omniaui-vue")
Laravel:
  composer require birdycom/omniaui-laravel && php artisan omniacss:install
  <x-oc::button variant="primary">Save</x-oc::button>   <x-oc::block.app-shell>…</x-oc::block.app-shell>
Livewire: composer require birdycom/omniaui-livewire
New Laravel app: start from a starter kit (${SITE}/ui/starter-kits): sign-in, two-factor, passkeys and settings on
OmniaUI, no Tailwind. One of:
  laravel new my-app --using=birdycom/omniaui-livewire-starter-kit
  laravel new my-app --using=birdycom/omniaui-blade-starter-kit
  laravel new my-app --using=birdycom/omniaui-react-starter-kit
  laravel new my-app --using=birdycom/omniaui-vue-starter-kit
Laravel for Rust or Laravel for Go (Inertia + React, no two-factor or passkeys, not on Packagist): clone
  https://github.com/Birdycom/omniaui-laravel-rust-starter-kit or https://github.com/Birdycom/omniaui-laravel-go-starter-kit
Blood (experimental, checked with Blood 0.0.30; free components and blocks only): every free example has a Blood tab, an html"""…"""
  template with the same markup. npx -p @birdycom/omniaui omniaui add modal --framework blood. Setup and starter kit: ${SITE}/ui/frameworks-blood
  Problems: https://github.com/Birdycom/OmniaUI/issues
Icons: the OmniaCSS webicons (${SITE}/ui/webicons) via <iconify-icon>: mdi:, mdi-light:, material-symbols:,
svg-spinners:, flag:, vscode-icons:. Never Lucide or another icon set.`;

const sections = [
  ["Guides", [...group("Ui"), ...group("Catalog")].map((p) => line(p))],
  // The label after the title is the one on the site ("Pro", "Free + Pro"), from the search index.
  ["Components", group("Components").map((p) => line(p, p.p ? ` (${p.p})` : ""))],
  ["Blocks", group("Blocks").map((p) => line(p, p.p ? ` (${p.p})` : proNames.has(slug(p.u)) ? " (Pro)" : ""))],
  ["Pro components (license)", proComponents.map((i) => `- ${i.name}: ${i.description}`)],
  ["Pro blocks (license)", pro.map((i) => `- ${i.name}: ${i.description}`)],
];

const llms = `# OmniaUI

${SUMMARY}

Current version: ${version}.

${RULES}

${INSTALL}

${sections.map(([title, links]) => `## ${title}\n\n${links.join("\n")}`).join("\n\n")}

## Optional

- [Full reference markup of every free component](${SITE}/llms-full.txt)
- [OmniaCSS utilities for AI assistants](${CSS_SITE}/llms.txt)
- [OmniaUI Pro](${SITE}/ui/pro)
- [Source on GitHub](https://github.com/Birdycom/OmniaUI)
`;

// llms-full.txt: everything above plus the reference HTML of each free component.
const snippets = [];
for (const item of components) {
  const html = (await fs.readFile(path.join(root, "packages/ui", item.file), "utf8")).replace(/\r\n/g, "\n").trim();
  snippets.push(`### ${item.name}\n\n${item.description}\n\n\`\`\`html\n${html}\n\`\`\``);
}
const full = `# OmniaUI — full reference for AI assistants

${SUMMARY}

${RULES}

${INSTALL}

## Component reference markup

Copy these as they are and change the content. Docs page per component: ${SITE}/ui/components/<name>.

${snippets.join("\n\n")}

${sections.slice(2).map(([title, links]) => `## ${title}\n\n${links.join("\n")}`).join("\n\n")}
`;

await fs.writeFile(path.join(root, "public/llms.txt"), llms);
await fs.writeFile(path.join(root, "public/llms-full.txt"), full);
console.log(`[llms] public/llms.txt (${llms.length} chars), public/llms-full.txt (${full.length} chars)`);

// Local robots.txt + sitemap.xml (last step of "npm run site:build"), so sitemap coverage can be checked on Herd
// (https://omniaui.test). Generated files, not committed; "npm run deploy" writes the live versions with the production
// address (scripts/deploy.mjs, same rules: no redirects, no noindex pages such as 404.html, no google*.html).
const localSite = (process.env.SEO_SITE_URL || "https://omniaui.test").replace(/\/$/, "");
const sitemapPages = [];
for await (const entry of fs.glob("**/*.html", { cwd: path.join(root, "public") })) {
  const rel = entry.split(path.sep).join("/");
  if (/(^|\/)(google[0-9a-f]+|404)\.html$/.test(rel)) continue;
  const file = path.join(root, "public", entry);
  const html = await fs.readFile(file, "utf8");
  if (/http-equiv="refresh"/i.test(html) || /<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  sitemapPages.push([rel, (await fs.stat(file)).mtime.toISOString().slice(0, 10)]);
}
const sortKey = (rel) => (rel === "index.html" ? "" : rel); // home first
const sitemapUrls = sitemapPages
  .sort(([a], [b]) => (sortKey(a) < sortKey(b) ? -1 : 1))
  .map(([rel, lastmod]) => `  <url><loc>${localSite}/${rel.replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "")}</loc><lastmod>${lastmod}</lastmod></url>`);
await fs.writeFile(path.join(root, "public/robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${localSite}/sitemap.xml\n`);
await fs.writeFile(path.join(root, "public/sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join("\n")}\n</urlset>\n`);
console.log(`[seo] public/robots.txt + public/sitemap.xml (${sitemapUrls.length} pages, ${localSite})`);
