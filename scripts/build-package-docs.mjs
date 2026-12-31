// scripts/build-package-docs.mjs
// Copies the Markdown twins that `npm run site:build` writes to public/ui into packages/ui/docs and packages/blocks/docs,
// so that agents can read the docs offline inside a project (no network needed).
// Map: public/ui/components/*.md -> packages/ui/docs/components/*.md, public/ui/<page>.md -> packages/ui/docs/<page>.md,
// public/ui/blocks/*.md -> packages/blocks/docs/*.md, plus packages/ui/llms.txt and packages/blocks/llms.txt.
// Run: npm run site:build  (or: npm run gen:package-docs)

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'public', 'ui');

// Map: live hosts used in the docs -> the public hosts shipped with the package
const HOSTS = [
  ['https://omniaui.test', 'https://omniaui.eu'],
  ['https://omniacss.test', 'https://omniacss.eu'],
];

// Map: .test hosts -> .eu hosts
export function liveHosts(md) {
  let out = md;
  for (const [from, to] of HOSTS) out = out.split(from).join(to);
  return out;
}

// Map: the guide pages shipped next to the components (posix paths under public/ui)
const GUIDES = ['components.md', 'frameworks-react.md', 'frameworks-vue.md', 'frameworks-laravel.md', 'frameworks-go.md', 'frameworks-rust.md', 'frameworks-blood.md', 'webicons.md', 'security.md', 'starter-kits.md'];

// Map: a posix path under public/ui -> true when it belongs in the package docs (components/*.md, blocks/*.md, blocks.md, the guides)
export function wanted(rel) {
  if (rel === 'blocks.md' || GUIDES.includes(rel)) return true;
  return rel.startsWith('components/') || rel.startsWith('blocks/');
}

// Map: a site path (ui/components/x, ui/blocks/x, ui/blocks, ui/<page>) -> { pkg, file } inside the package
export function uiTarget(pad) {
  let p = (pad || '').replace(/^\//, '').replace(/\.html$/, '');
  if (p === 'ui/blocks') return { pkg: 'blocks', file: 'docs/blocks.md' };
  if (p.startsWith('ui/blocks/')) return { pkg: 'blocks', file: `docs/${p.slice('ui/blocks/'.length)}.md` };
  if (p.startsWith('ui/components/')) return { pkg: 'ui', file: `docs/${p.slice('ui/'.length)}.md` };
  if (p.startsWith('ui/')) return { pkg: 'ui', file: `docs/${p.slice('ui/'.length)}.md` };
  return null;
}

// Map: Markdown links to the live docs -> relative links to the local files of the same package in `have`
export function localLinks(md, fromRel, have, map) {
  return md.replace(/\]\(https:\/\/omniaui\.eu\/ui(\/[^)#\s]*)?(#[^)\s]*)?\)/g, (all, pad, hash) => {
    const target = map(`ui${pad || ''}`);
    if (!target || !have.has(target.file)) return all;
    let rel = path.posix.relative(path.posix.dirname(fromRel), target.file);
    if (!rel.startsWith('.')) rel = `./${rel}`;
    return `](${rel}${hash || ''})`;
  });
}

// Map: every .md file under dir, as posix paths relative to dir
async function walk(dir, base = dir) {
  const out = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const abs = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(abs, base)));
    else if (entry.isFile() && entry.name.endsWith('.md')) {
      out.push(path.posix.join(path.relative(base, abs).split(path.sep).join('/')));
    }
  }
  return out;
}

// Map: "[Title](docs/x.md)" -> "Title"
function plain(text) {
  return text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim();
}

function titleOf(md) {
  const line = md.split('\n').find((l) => l.startsWith('# '));
  return line ? plain(line.slice(2)) : '';
}

// Map: the first line of a site page, <!--oc-page {json}-->, -> { pro, title, description } (title without "OmniaUI - ")
export function proMeta(firstLine) {
  const m = (firstLine || '').match(/<!--oc-page\s+(\{.*\})\s*-->/);
  if (!m) return { pro: '', title: '', description: '' };
  let meta;
  try {
    meta = JSON.parse(m[1]);
  } catch {
    return { pro: '', title: '', description: '' };
  }
  return {
    pro: meta.pro || '',
    title: String(meta.title || '').replace(/^OmniaUI\s*-\s*/, ''),
    description: meta.description || '',
  };
}

// Map: a Pro-only component or block: a stub pointing at the live page, never the free Markdown
export function proStub({ title, description, url }) {
  return `# ${title}\n\nSource: ${url}\n\n${description}\n\nPart of OmniaUI Pro: the markup, props and code ship with the Pro package, not with this free package.\n`;
}

// Map: the first line of apps/site/src/content/ui/<folder>/<slug>.html, or "" when there is no page
async function firstLine(folder, slug) {
  const file = path.join(ROOT, 'apps', 'site', 'src', 'content', 'ui', folder, `${slug}.html`);
  const text = await fs.readFile(file, 'utf8').catch(() => '');
  return text.split('\n')[0] || '';
}

async function main() {
  let exists = true;
  try {
    await fs.access(SRC);
  } catch {
    exists = false;
  }
  if (!exists) {
    console.log('[package-docs] no Markdown twins in public/ui, run npm run site:build first');
    return;
  }

  const files = (await walk(SRC)).filter(wanted).sort();
  // Set of package paths per package: "docs/components/button.md" (ui), "docs/pricing.md" (blocks)
  const have = { ui: new Set(), blocks: new Set() };
  for (const rel of files) {
    const target = uiTarget(`ui/${rel.replace(/\.md$/, '')}`);
    if (target) have[target.pkg].add(target.file);
  }

  await fs.rm(path.join(ROOT, 'packages', 'ui', 'docs'), { recursive: true, force: true });
  await fs.rm(path.join(ROOT, 'packages', 'blocks', 'docs'), { recursive: true, force: true });

  let bytes = 0;
  const components = []; // [slug, title]
  const guides = []; // [slug, title]
  const blocks = []; // [slug, title]
  for (const rel of files) {
    if (!wanted(rel)) continue;
    const target = uiTarget(`ui/${rel.replace(/\.md$/, '')}`);
    if (!target) continue;
    const md = liveHosts(await fs.readFile(path.join(SRC, rel), 'utf8'));
    const text = localLinks(md, target.file, have[target.pkg], uiTarget);
    const dest = path.join(ROOT, 'packages', target.pkg, target.file);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    await fs.writeFile(dest, text, 'utf8');
    bytes += Buffer.byteLength(text);

    // Pro guard: a component or block marked "pro": "all" ships with OmniaUI Pro, not with this free package
    const slug = path.posix.basename(rel, '.md');
    const folder = rel.startsWith('blocks/') ? 'blocks' : rel.startsWith('components/') ? 'components' : '';
    if (folder) {
      const meta = proMeta(await firstLine(folder, slug));
      if (meta.pro === 'all') {
        const url = `https://omniaui.eu/ui/${folder}/${slug}`;
        const stub = proStub({ title: meta.title, description: meta.description, url });
        await fs.writeFile(dest, stub, 'utf8');
        bytes += Buffer.byteLength(stub) - Buffer.byteLength(text);
      }
    }

    const title = titleOf(await fs.readFile(dest, 'utf8'));
    if (target.pkg === 'ui' && target.file.startsWith('docs/components/')) components.push([slug, title]);
    else if (target.pkg === 'blocks') blocks.push([slug, title]);
    else guides.push([slug, title, target.file]);
  }

  const pkg = JSON.parse(await fs.readFile(path.join(ROOT, 'package.json'), 'utf8'));
  const byTitle = (a, b) => (a[1] || a[0]) < (b[1] || b[0]) ? -1 : (a[1] || a[0]) > (b[1] || b[0]) ? 1 : 0;
  components.sort(byTitle);
  guides.sort(byTitle);
  blocks.sort(byTitle);

  const quote = '> CSS-first components on native HTML for OmniaCSS, with React, Vue and Blade wrappers. These files are the docs of this version, offline; the live docs are at https://omniaui.eu/llms.txt.';
  const uiLines = [
    `# OmniaUI ${pkg.version} (package docs)`,
    '',
    quote,
    '',
    '- [API of every component (props, events, slots)](api.json)',
    '- [Skill](skills/omniaui/SKILL.md)',
    '',
    '## Components',
    '',
    ...components.map(([slug, title]) => `- [${title || slug}](docs/components/${slug}.md)`),
    '',
    '## Guides',
    '',
    ...guides.map(([slug, title, file]) => `- [${title || slug}](${file})`),
    '',
  ];
  await fs.writeFile(path.join(ROOT, 'packages', 'ui', 'llms.txt'), uiLines.join('\n'), 'utf8');
  bytes += Buffer.byteLength(uiLines.join('\n'));

  const blocksLines = [
    `# OmniaUI blocks ${pkg.version} (package docs)`,
    '',
    quote.replace('CSS-first components', 'page blocks'),
    '',
    '- [Components, API and skill: @birdycom/omniaui](../omniaui/llms.txt)',
    '',
    '## Blocks',
    '',
    ...blocks.map(([slug, title, file]) => `- [${title || slug}](${file})`),
    '',
  ];
  await fs.writeFile(path.join(ROOT, 'packages', 'blocks', 'llms.txt'), blocksLines.join('\n'), 'utf8');
  bytes += Buffer.byteLength(blocksLines.join('\n'));

  console.log(`[package-docs] ${files.length} Markdown files -> packages/ui/docs + packages/blocks/docs (${Math.round(bytes / 1024)} KB)`);
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await main();
