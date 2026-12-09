---
name: omniaui
description: Build interfaces with OmniaUI components and blocks (CSS-first, native HTML, React/Vue/Blade wrappers) on OmniaCSS. Use when adding or changing UI in a project that has @birdycom/omniaui installed.
---

# OmniaUI

OmniaUI is the component and block library for OmniaCSS: components and page blocks as plain HTML with `oc-*` classes,
plus wrappers for React, Vue and Laravel Blade. Behaviour comes from native HTML (dialog, popover, details, `:has()`),
so most components need no JavaScript. Layout and spacing around them use OmniaCSS utilities.

## Where the docs are

- `node_modules/@birdycom/omniaui/llms.txt`: the offline docs of the installed version (rules, install, every component).
- `node_modules/@birdycom/omniaui/docs/components/<name>.md`: the page of one component (markup, props, events).
- `node_modules/@birdycom/omniaui/api.json` and `api/<name>.json`: props, events, v-model and slots per component.
- `node_modules/@birdycom/omniaui-blocks/llms.txt`: the page blocks (dashboards, auth, pricing …).
- Live: `https://omniaui.eu/llms.txt`.

## How to work

1. Read the page of the component you need first (`docs/components/<name>.md`, or the llms.txt above).
2. Copy its markup or the wrapper code as it is, then change the content; the classes, ARIA attributes and structure matter.
3. `npx omniaui add <name>` copies a component or block into the project in the flavour you use (`-f css|vue|react|blade`);
   `npx omniaui list` shows what can be added.

## Rules

- Use the OmniaUI components and classes (`oc-*`) and OmniaCSS utilities; not Tailwind, no own CSS where OmniaUI has a part.
- Icons: only Omnia webicons (`mdi:…`, `material-symbols:…`); no other icon libraries.
- No `style="…"` attributes; use a class or a data variable.
- Colors come from theme tokens (`--oc-primary`, `--oc-background`, `--oc-foreground`, `--oc-border` …); never hard-code them.
- Components and blocks marked Pro: here only the name and description, the code is in the OmniaUI Pro package.
- Demo data stays neutral: Company 1, Customer 1, info@company1.example.
