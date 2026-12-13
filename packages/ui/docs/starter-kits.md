# Starter kits

Source: https://omniaui.eu/ui/starter-kits (version 0.18.1)

Six Laravel starter kits, rebuilt from the official Laravel kits with [OmniaCSS](https://omniacss.eu/docs/) utilities and OmniaUI components: **Livewire**, **Blade**, **React** and **Vue** on Laravel for PHP, plus **Laravel for Rust** and **Laravel for Go** with Inertia and React. The PHP kits share Laravel Fortify (sign-in, two-factor, passkeys, settings); the Rust and Go kits have the same screens without two-factor and passkeys, which those frameworks do not have yet. No Tailwind, and every kit ships only the CSS it uses, about 13 to 22 kB gzipped. Free and MIT licensed.

## Pick a kit

Click a PHP kit to open its live demo in a new tab; the demo account is filled in on the login page. The Rust and Go kits have no live demo: they open their GitHub repository.

[**Livewire**Single-file Livewire pages with the OmniaUI Blade components (`<x-oc::…>`), wire:model forms, modals and toasts._Livewire 4 · Blade components__34 tests_](https://demo-livewire.omniaui.eu/) [**Blade**Plain Blade views and controllers with the OmniaUI Blade components; Alpine.js only where a screen needs it._Blade · Alpine.js__35 tests_](https://demo-blade.omniaui.eu/) [**React**Inertia pages with the OmniaUI React components (`@birdycom/omniaui-react`): no Radix, no Tailwind._Inertia · React__40 tests_](https://demo-react.omniaui.eu/) [**Vue**Inertia pages with the OmniaUI Vue components (`@birdycom/omniaui-vue`): no Reka UI, no Tailwind._Inertia · Vue__40 tests_](https://demo-vue.omniaui.eu/) [**Laravel for Rust**_New_Inertia and the OmniaUI React components on Laravel for Rust (Axum, Tokio) with SQLite. No live demo: clone it and run it locally._Rust · Inertia · React__34 tests_](https://github.com/Birdycom/omniaui-laravel-rust-starter-kit) [**Laravel for Go**_New_Inertia and the OmniaUI React components on Laravel for Go with SQLite, in one Go binary. No live demo: clone it and run it locally._Go · Inertia · React__34 tests_](https://github.com/Birdycom/omniaui-laravel-go-starter-kit) [**Filament panel**_Prototype_A Filament 5 admin panel whose own pages use OmniaUI Blade components; Filament's colors come from the OmniaUI palette. No Tailwind build._Filament 5 · omniaui-filament_](https://demo-filament.omniaui.eu/admin)

## Install

PHP kits: PHP 8.3+, Composer, Node.js and the [Laravel installer](https://laravel.com/docs/installation); the command creates the app, installs the packages and runs the migrations. The Rust and Go kits are not on Packagist: clone the repository (see below).

| Kit | Command | Live demo | GitHub |
| --- | --- | --- | --- |
| Livewire | `laravel new my-app --using=birdycom/omniaui-livewire-starter-kit` | [Live demo](https://demo-livewire.omniaui.eu/) | [GitHub](https://github.com/Birdycom/omniaui-livewire-starter-kit) |
| Blade | `laravel new my-app --using=birdycom/omniaui-blade-starter-kit` | [Live demo](https://demo-blade.omniaui.eu/) | [GitHub](https://github.com/Birdycom/omniaui-blade-starter-kit) |
| React | `laravel new my-app --using=birdycom/omniaui-react-starter-kit` | [Live demo](https://demo-react.omniaui.eu/) | [GitHub](https://github.com/Birdycom/omniaui-react-starter-kit) |
| Vue | `laravel new my-app --using=birdycom/omniaui-vue-starter-kit` | [Live demo](https://demo-vue.omniaui.eu/) | [GitHub](https://github.com/Birdycom/omniaui-vue-starter-kit) |
| Laravel for Rust | `git clone https://github.com/Birdycom/omniaui-laravel-rust-starter-kit my-app` | No live demo | [GitHub](https://github.com/Birdycom/omniaui-laravel-rust-starter-kit) |
| Laravel for Go | `git clone https://github.com/Birdycom/omniaui-laravel-go-starter-kit my-app` | No live demo | [GitHub](https://github.com/Birdycom/omniaui-laravel-go-starter-kit) |

```bash
laravel new my-app --using=birdycom/omniaui-livewire-starter-kit
cd my-app
composer run dev
```

### Laravel for Rust and Laravel for Go

You need the [Laravel CLI](https://laravel.com/rust/docs/installation), Node.js and Rust or Go. `laravel key:generate` creates `.env` from `.env.example`; the seeder adds the demo account `demo@omniaui.test` with password `password`.

```bash
git clone https://github.com/Birdycom/omniaui-laravel-rust-starter-kit my-app   # or omniaui-laravel-go-starter-kit
cd my-app
laravel key:generate
npm install
laravel migrate
laravel db:seed
laravel dev
```

## Live demo

Every PHP kit runs as a live app (the Rust and Go kits have none: run them locally). Log in with the demo account (already filled in) or register your own account.

- Demo account:`demo@omniaui.test`with password`password`.
- Everyone shares the demo account and its data is reset every hour, so do not store anything you want to keep.
- Try two-factor, passkeys, the profile and appearance settings, and the light and dark theme.

## In every kit

The same screens in all six kits; the two-factor and passkey screens only in the four PHP kits.

- **Sign-in and sign-up**: login, registration, password reset, email verification and password confirmation, by Laravel Fortify in the PHP kits and by the framework's own auth in the Rust and Go kits.
- **Two-factor and passkeys**: authenticator app with QR code and recovery codes, plus passkeys for sign-in without a password (PHP kits only).
- **Settings**: profile, security and appearance pages, and deleting the account with a confirmation.
- **App shell**: collapsible sidebar or a top bar, breadcrumbs, user menu, and a sheet on phones.
- **Light and dark**: follows the operating system or the user's choice, without a flash on load.
- **Only the CSS you use**: the OmniaCSS PostCSS plugin scans your views and keeps only the used utilities, components and blocks.

## Filament panel

A prototype: `birdycom/omniaui-filament` runs a Filament panel on OmniaCSS and OmniaUI, without a Tailwind build.

- Your own Filament pages and widgets use OmniaUI Blade components (`<x-oc::stat-card>`,`<x-oc::tabs>`, charts) and OmniaCSS utilities.
- Filament's colors come from the OmniaUI palette, and OmniaUI follows Filament's light, dark and system setting.
- Filament's own screens keep Filament's compiled CSS; the package does not restyle the`fi-*`components.
- With OmniaUI Pro, the Pro blocks (charts, calendars, inbox, dashboards) work in Filament pages too.

[Open the Filament demo](https://demo-filament.omniaui.eu/admin)

## Icons

The kits use the OmniaCSS [webicons](./webicons.md), bundled with the app: no icon font and no calls to an icon API.

Installed sets: Material Design Icons (`mdi:`), MDI Light (`mdi-light:`), Material Symbols (`material-symbols:`), SVG Spinners (`svg-spinners:`), Flags (`flag:`) and VSCode Icons (`vscode-icons:`). Write an icon name in a view and the build adds only that icon.

```html
<x-icon name="mdi:cog-outline" />               <!-- Livewire and Blade -->
<Icon icon="material-symbols:home-outline" />  <!-- React, Vue, Rust and Go -->
```

## AI assistants

The [OmniaCSS MCP server](https://omniacss.eu/docs/ai) checks every class and gives your assistant the reference markup of every component, so it extends the kit without falling back to Tailwind. Without MCP, point it at `omniacss.eu/llms.txt` and `omniaui.eu/llms.txt`.

```bash
claude mcp add omniacss -- npx -y @birdycom/omniacss-mcp
```
