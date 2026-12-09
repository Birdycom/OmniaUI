# Starter kits

Source: https://omniaui.eu/ui/starter-kits (version 0.18.1)

Four Laravel starter kits, rebuilt from the official Laravel kits with [OmniaCSS](https://omniacss.eu/docs/) utilities and OmniaUI components: **Livewire**, **Blade**, **React** and **Vue**. Same backend and tests (Laravel Fortify: sign-in, two-factor, passkeys, settings), no Tailwind, and every kit ships only the CSS it uses, about 13 to 15 kB gzipped. Free and MIT licensed. Try a live demo, or start a new app with one `laravel new` command.

## Pick a kit

Click a kit to open its live demo in a new tab. The demo account is filled in on the login page.

[**Livewire**Single-file Livewire pages with the OmniaUI Blade components (`<x-oc::…>`), wire:model forms, modals and toasts._Livewire 4 · Blade components__34 tests_](https://demo-livewire.omniaui.eu/) [**Blade**Plain Blade views and controllers with the OmniaUI Blade components; Alpine.js only where a screen needs it._Blade · Alpine.js__35 tests_](https://demo-blade.omniaui.eu/) [**React**Inertia pages with the OmniaUI React components (`@birdycom/omniaui-react`): no Radix, no Tailwind._Inertia · React__40 tests_](https://demo-react.omniaui.eu/) [**Vue**Inertia pages with the OmniaUI Vue components (`@birdycom/omniaui-vue`): no Reka UI, no Tailwind._Inertia · Vue__40 tests_](https://demo-vue.omniaui.eu/) [**Filament panel**_Prototype_A Filament 5 admin panel whose own pages use OmniaUI Blade components; Filament's colors come from the OmniaUI palette. No Tailwind build._Filament 5 · omniaui-filament_](https://demo-filament.omniaui.eu/admin)

## Install

PHP 8.3+, Composer, Node.js and the [Laravel installer](https://laravel.com/docs/installation). The command creates the app, installs the packages and runs the migrations.

| Kit | Command | Live demo | GitHub |
| --- | --- | --- | --- |
| Livewire | `laravel new my-app --using=birdycom/omniaui-livewire-starter-kit` | [Live demo](https://demo-livewire.omniaui.eu/) | [GitHub](https://github.com/Birdycom/omniaui-livewire-starter-kit) |
| Blade | `laravel new my-app --using=birdycom/omniaui-blade-starter-kit` | [Live demo](https://demo-blade.omniaui.eu/) | [GitHub](https://github.com/Birdycom/omniaui-blade-starter-kit) |
| React | `laravel new my-app --using=birdycom/omniaui-react-starter-kit` | [Live demo](https://demo-react.omniaui.eu/) | [GitHub](https://github.com/Birdycom/omniaui-react-starter-kit) |
| Vue | `laravel new my-app --using=birdycom/omniaui-vue-starter-kit` | [Live demo](https://demo-vue.omniaui.eu/) | [GitHub](https://github.com/Birdycom/omniaui-vue-starter-kit) |

```bash
laravel new my-app --using=birdycom/omniaui-livewire-starter-kit
cd my-app
composer run dev
```

## Live demo

Every kit runs as a live app. Log in with the demo account (already filled in) or register your own account.

- Demo account:`demo@omniaui.test`with password`password`.
- Everyone shares the demo account and its data is reset every hour, so do not store anything you want to keep.
- Try two-factor, passkeys, the profile and appearance settings, and the light and dark theme.

## In every kit

The same screens and the same tests in all four kits.

- **Sign-in and sign-up**: login, registration, password reset, email verification and password confirmation, all by Laravel Fortify.
- **Two-factor and passkeys**: authenticator app with QR code and recovery codes, plus passkeys for sign-in without a password.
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
<Icon icon="material-symbols:home-outline" />  <!-- React and Vue -->
```

## AI assistants

The [OmniaCSS MCP server](https://omniacss.eu/docs/ai) checks every class and gives your assistant the reference markup of every component, so it extends the kit without falling back to Tailwind. Without MCP, point it at `omniacss.eu/llms.txt` and `omniaui.eu/llms.txt`.

```bash
claude mcp add omniacss -- npx -y @birdycom/omniacss-mcp
```
