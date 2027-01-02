<!-- File: README.md | Map: intro -> badges -> version -> showcase -> packages -> install -> Pro -> dev workflow -> vendored OmniaCSS -> PHP -> recent changes -->
# OmniaUI

CSS-first components and blocks, built on the utilities of [OmniaCSS](https://omniacss.eu).
As little JavaScript as possible: popover, dialog, details, `:has()` and anchor positioning do the work.
Wrappers for React, Vue and Laravel (Blade + Livewire) use exactly the same markup and `oc-` classes.

[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![npm](https://img.shields.io/npm/v/@birdycom/omniaui.svg?label=npm&color=blue)](https://www.npmjs.com/package/@birdycom/omniaui)
[![(UI) Build and Test](https://img.shields.io/github/actions/workflow/status/Birdycom/OmniaUI/ci.yml?branch=main&label=%28UI%29%20Build%20and%20Test&logo=github)](https://github.com/Birdycom/OmniaUI/actions/workflows/ci.yml)
[![(npm) Release](https://img.shields.io/github/actions/workflow/status/Birdycom/OmniaUI/release.yml?label=%28npm%29%20Release&logo=github)](https://github.com/Birdycom/OmniaUI/actions/workflows/release.yml)
[![(Packagist) Laravel](https://img.shields.io/github/actions/workflow/status/Birdycom/OmniaUI/split-php.yml?label=%28Packagist%29%20Laravel&logo=github)](https://github.com/Birdycom/OmniaUI/actions/workflows/split-php.yml)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

**Version:** `0.19.11` — the same value in `package.json`, every `@birdycom/omniaui*` package and OmniaCSS (`MAJOR.MINOR.PATCH`).

**Site:** https://omniaui.eu · **CSS docs:** https://omniacss.eu/docs/index.html · **CSS framework:** [OmniaCSS](https://github.com/Birdycom/OmniaCSS)

## Showcase

A short tour: the homepage with live components (segmented control, dropdown menu), the components gallery,
the data table, the blocks gallery, a Pro block (CMS dashboard), the switch to the dark theme and the OmniaUI Pro pricing.

![Tour of omniaui.eu: homepage, components, data table, blocks, CMS dashboard, dark mode and Pro pricing](docs/readme/omniaui-tour.gif)

| | |
|---|---|
| ![OmniaUI homepage with live components](docs/readme/omniaui-home.png) | ![OmniaUI homepage in dark mode](docs/readme/omniaui-home-dark.png) |
| Homepage: stat cards, modal, segmented control, progress and tabs, all live | The homepage in dark mode |
| ![Components gallery, Overlays category](docs/readme/omniaui-components.png) | ![Blocks gallery in dark mode with live previews](docs/readme/omniaui-blocks-dark.png) |
| Components gallery: every component with its `npx omniaui add` command | Blocks gallery in dark mode, Pro blocks marked |
| ![CMS dashboard Pro block demo](docs/readme/omniaui-cms.png) | ![OmniaUI Pro pricing: Free, Pro and Pro Team](docs/readme/omniaui-pro.png) |
| A Pro block: the CMS dashboard with its live demo | OmniaUI Pro: Free, Pro and Pro Team |

## Packages

| Package | Folder | Contents |
|---|---|---|
| `@birdycom/omniaui` | `packages/ui` | Component CSS (`dist/components.css`), HTML snippets, `manifest.json`, CLI `omniaui` (add/list/copy-js) |
| `@birdycom/omniaui-blocks` | `packages/blocks` | Block CSS (`dist/blocks.css`) and block snippets (app shell, hero, auth, …) |
| `@birdycom/omniaui-react` | `packages/react` | React components (`<Button>`, `<BlockHero>`) |
| `@birdycom/omniaui-vue` | `packages/vue` | Vue 3 components (`<OcButton>`, `<OcBlockHero>`) |
| `@birdycom/omniaui-site` (private) | `apps/site` | Astro site with the components, blocks and webicons pages |
| `birdycom/omniaui-laravel` (Composer) | `php-packages/omniaui-laravel` | Anonymous Blade components `<x-oc::button>`, `<x-oc::block.hero>`, `@omniacss` directive |
| `birdycom/omniaui-livewire` (Composer) | `php-packages/omniaui-livewire` | Livewire 3 components with `wire:model`, modals, toasts, DataTable |

`@birdycom/omniaui` depends on `@birdycom/omniacss` (the utilities and tokens).

## Install

```bash
npm i @birdycom/omniacss @birdycom/omniaui
# optional
npm i @birdycom/omniaui-blocks @birdycom/omniaui-react   # or @birdycom/omniaui-vue
```

Copy a component into your project (HTML, React or Vue, depending on your framework):

```bash
npx omniaui list
npx omniaui add button card
npx omniaui copy-js            # the scripts (data table, carousel, barcode, form extras; Pro blocks) to public/js/oc-*.js
```

The OmniaCSS CLI (`npx omniacss build`) includes the OmniaUI CSS automatically when the package is installed.

**In your editor:** [OmniaCSS IntelliSense](https://omniacss.eu/docs/editor) for VS Code and Cursor completes every `oc-*` class
and shows its CSS on hover, from the OmniaUI version your project has installed (Pro classes included when Pro is installed).

## OmniaUI Pro

OmniaUI and every component stay free and open source (MIT). [OmniaUI Pro](https://omniaui.eu/ui/pro.html) adds
34 larger app blocks — CMS dashboard, form builder, media manager, chat inbox, dashboards, calendars, sidebars 06–16
and more — under a commercial license, from a separate private repository.

This repository only holds what the site needs to show them: `vendor/omniaui-pro/pro.css` with the list of names,
and the demo markup on the docs pages (`<oc-demo pro>`: a live preview without code). `packages/blocks/pro.json`
(names only) lets the CLI tell you that a block is part of Pro.

## Dev workflow

Node 22+, Windows/Git Bash or macOS/Linux.

| What | Command |
|---|---|
| Install | `npm install` |
| Build everything (packages, wrappers, site) | `npm run build` |
| Only CSS + manifests | `npm run build:packages` |
| Build React/Vue (also generates `index.ts`) | `npm run build:wrappers` |
| Site locally (Astro dev) | `npm run site:dev` |
| Build the site into `public/` | `npm run site:build` |
| Tests (build + CLI + React + Vue) | `npm test` |
| Regenerate the Blade blocks | `npm run blade:blocks` |
| Update the code syntax theme | `npm run code-syntax-theme` |
| Bump the version | `npm run release -- minor "Description"` |

Adding components or blocks: see [CONTRIBUTING.md](CONTRIBUTING.md). You only create new files;
navigation, routes, manifests, CSS bundles and wrapper indexes are generated.

Locally, Laravel Herd serves `public/` (https://omniaui.test). `public/index.php` serves the home page and redirects
`/docs/` and `/pages/` to OmniaCSS. The URL of the other site lives in one place: `OMNIACSS_URL` in `apps/site/src/lib/site.mjs`.

Publishing: push a tag (`git tag v0.11.1 && git push origin v0.11.1`). The release workflow builds, tests and
publishes to npm with Trusted Publishing. Publish OmniaCSS with the same version first.

## Vendored OmniaCSS

The site build uses a copy of the OmniaCSS build in `vendor/omniacss` (committed): `dist/omnia.css`,
`dist/oc-colors.css`, `src/engine.mjs`, `src/variants.mjs`. With it, the site builds `public/css/omnia-site.css`
(only the utilities it uses), without needing the OmniaCSS repository next to this one.

```bash
npm run sync:omniacss   # reads ../omniacss/packages/core (build there first: npm run build:packages)
```

The other way round, OmniaCSS vendors our `oc-components.css`, `oc-blocks.css` and `oc-code-syntax.css` (`npm run sync:omniaui` in that repository).

## PHP

```bash
cd php-packages/omniaui-laravel && composer install && vendor/bin/phpunit
cd php-packages/omniaui-livewire && composer install && vendor/bin/phpunit
```

See [php-packages/README.md](php-packages/README.md).

## Recent changes

| Version | Date | Changes |
|--------|-------|-----|
| `0.19.11` | 2027-01-02 | Blood, Rust and Go guides: component scripts start, and Blood blocks get a namespace that follows their folder |
| `0.19.10` | 2027-01-02 | The example stays in view above the code of every tab, and the page slides to the code under a tall example |
| `0.19.9` | 2026-12-31 | Blood: every free component and block shows its Blood code with a preview, and omniaui add -f blood puts it in your project (experimental) |
| `0.19.8` | 2026-12-31 | Blood: OmniaUI and the webicons in a Blood web app, with a guide and a starter kit |
| `0.19.7` | 2026-12-27 | Patch: lange tooltiptekst breekt af, tijd- en weekveld even hoog, omlijnde rode knop |
| `0.19.6` | 2026-12-25 | Nieuwe vormgeving van de documentatiesite: homepage, componenten met bouwer, blocks met maatlijn, webicons en starter kits; menubalk op één regel |
| `0.19.5` | 2026-12-23 | Patch: sm/md/lg-ruimtes op de gewone maat, papiertint papyrus, beveiligingsupdates |
| `0.19.4` | 2026-12-22 | Patch: webicons zoeken en werkbalk op de nieuwe maatschaal |
| `0.19.3` | 2026-12-20 | Patch: Combobox- en Command-lijst geen tabstop, filled-form select hover |
| `0.19.2` | 2026-12-20 | Patch: radial, ChartLine fade/isolate, Combobox callbacks, brede tooltip |
| `0.19.1` | 2026-12-17 | Patch: veiliger links, VS Code props, eigen waarden en één maatschaal (migrate quarter-scale) |
| `0.19.0` | 2026-12-13 | Agent-ready docs and components, CSS Wrapped 2026, HTML page, soft and glass buttons |
| `0.18.1` | 2026-12-07 | No demo content without props in the remaining blocks; command palette, controlled dialog, safe links and muted-contrast fixes |
| `0.18.0` | 2026-12-06 | Overlays inside dialogs, rich text editor, sortable list, QR codes, split and striped progress, sheet floating, toast actions, many new component options, blocks without demo content by default, React and Vue for every Pro block, no fixed inline styles in component code |
| `0.17.3` | 2026-11-24 | Contact-form volgt --oc-block-gap, lange woorden in display-titels, break-words |
| `0.17.2` | 2026-11-23 | Header-combobox, dropdown radio, DataTable bulkActions, Button asChild |
| `0.17.1` | 2026-11-23 | Release notes, knoptokens, status-badges, DataTable onReorder, gsm-fixes |
| `0.17.0` | 2026-11-23 | Nieuwe homepage, module-kleur, ledger, compound-componenten, liquid glass, wrappers voor React, Vue, Blade en Livewire, blocks-restyle, vele QA-fixes |
| `0.16.2` | 2026-11-17 | Tooltip blijft niet staan na een klik en verdwijnt bij een open menu, webicons-scan zonder valse melding, top-progress-gloed in Firefox, Pro-megamenu blijft in het venster |
| `0.16.1` | 2026-11-17 | Webicon: iconen op naam als inline SVG zonder iconify-runtime (React, Vue, Blade, CLI omniaui webicons); taalmenu-vlaggen werken zonder runtime; Card accent band van rand tot rand; closeRound/closeClassName en optionele sluitknop op dialogen; LiveFrame laptop |
| `0.16.0` | 2026-11-17 | Nieuw: paper, combobox met iconen, language menu, logo, mode badge, code plate, kaart met accentband, sheet-opties (glass, inset, footer), sidebar meta, theme.js en de blocks type-picker, content-blocks, route-steps, route-progress en step-view; sheet-animatie, sluitknoppen, checkbox/radio in Opera, Firefox-fixes; call-to-action, contactformulier en gradient-knop rustiger |
| `0.15.1` | 2026-11-10 | OmniaCSS 0.15.1: geen verwijzing meer naar niet-meegeleverde lettertypebestanden |
| `0.15.0` | 2026-11-10 | Thema-schakelaar met iconen; juridische pagina's naar birdycom.be; fly-in met willekeurige timing en scroll-voortgangsbalk; dropdown sluit na een klik; tooltip in glas; React/Vue-klassen automatisch gescand (OmniaCSS-plugin) |
| `0.14.4` | 2026-11-06 | Pijlen en vinkjes uit CSS tonen weer goed (escapes, ook na minify); Pro-kopieën in de repo duidelijk niet onder MIT |
| `0.14.3` | 2026-11-05 | omniacss build: utilities in the last cascade layer, so a utility on a component always wins |
| `0.14.2` | 2026-11-04 | Pro components (mega menu, data table Pro and more) counted and labelled from one source; modals close on a click outside; severity card, step list and glossary fixes |
| `0.14.1` | 2026-11-04 | Tint card, document layout with table of contents, step list, glossary, styled language list; animations on the GPU |
| `0.14.0` | 2026-11-03 | Reading, callout, static menu, group, accordion status, neon, backgrounds, particle field and graph; Pro network graph |
| `0.13.0` | 2026-11-03 | Site building blocks without own CSS: forms, panel, result, brand-mark, page sections, feature and link cards, icon list, shot grid, fly-in, hover effects, contact-form block |
| `0.12.6` | 2026-11-02 | Winkel- en productblocks, nieuwe componenten (ribbon, lazy loading, rating, gallery …), header/footer-varianten, liquid glass, sneller scrollen |
| `0.12.5` | 2026-11-01 | Webicons in alle componenten, starterkits-pagina, Filament licht-modus |
| `0.12.4` | 2026-10-30 | Price card lifetime option and security notices |
| `0.12.3` | 2026-10-30 | Status dot, glass en title bar; @omniaui in de PostCSS-plugin; copy-js; kleinere build; hover-rand van de cards |
| `0.12.2` | 2026-10-30 | Watermark, live frame en link row; Pro-blocks device mockups en ecosystem map; iconify-icon met icon-toolbar; eigen CSS-tokens behouden; extensie-fix |
| `0.12.1` | 2026-10-29 | Versie gelijk met OmniaCSS 0.12.1 (MCP met OmniaUI-componenten, migrate-fixes) |
| `0.12.0` | 2026-10-28 | Tooltip met anchor positioning, titel en plaatsing; Pro-blocks infinite carousel en pricing plans; carousel-lus; schone URL's; favicons en SEO; lightbox- en kleurfixes |
| `0.11.2` | 2026-10-28 | mobiel site-header-menu, leesbare accenttekst in dark mode, minify behoudt scroll-animaties |
| `0.11.1` | 2026-10-28 | docs layout, browser support and demo fixes |
| `0.11.0` | 2026-10-24 | Chat, CMS dashboard and search in the docs |
| `0.10.0` | 2026-10-23 | Form builder, media manager and cookie consent |
| `0.9.0` | 2026-10-23 | Same version as OmniaCSS: CSS functions and docs |
| `0.8.4` | 2026-10-23 | Same version as OmniaCSS: color docs |
| `0.8.3` | 2026-10-23 | Same version as OmniaCSS: IntelliSense images |
| `0.8.2` | 2026-10-23 | Same version as OmniaCSS: color CSS in IntelliSense |
| `0.8.1` | 2026-10-23 | Linux binaries of Rollup and esbuild stay in the lockfile |
| `0.8.0` | 2026-10-18 | Same version as OmniaCSS: IntelliSense |
| `0.7.0` | 2026-10-16 | List table for business apps, price and barcode fields on the left |
| `0.6.0` | 2026-10-15 | OmniaUI split off from OmniaCSS: components, blocks, React/Vue, Laravel/Livewire and webicons; npm scope @birdycom. New components for forms, data/app UX, media and marketing, plus the blocks status-page, faq, about-timeline, contact-grid, hero-orbit, profile-header, watch-layout and portfolio-grid. |

## License

MIT — Serge Cools (Birdycom).

**Except OmniaUI Pro.** OmniaUI Pro is commercial software under its own [OmniaUI Pro license](https://omniaui.eu/legal/pro-license), not MIT. This repository holds copies of the built Pro CSS and Pro block scripts only for the live previews on omniaui.eu: `vendor/omniaui-pro/` and the scripts in `public/js/` that start with the "OmniaUI Pro" banner (listed in [vendor/omniaui-pro/LICENSE.md](vendor/omniaui-pro/LICENSE.md)). The MIT license does not cover them; using them needs a [Pro license](https://omniaui.eu/ui/pro).
