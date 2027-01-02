# Starter kits

Source: https://omniaui.eu/ui/starter-kits (version 0.19.11)

A Laravel app with sign-in, settings and a dashboard, ready to build on. The screens are the same in every kit; you choose the stack. Free and MIT licensed, without Tailwind.

## Pick a kit

![Dashboard of the Livewire kit](https://omniaui.eu/img/starter-kits/livewire.webp)![Dashboard of the Livewire kit, dark](https://omniaui.eu/img/starter-kits/livewire-dark.webp)

Livewire

Single-file Livewire pages with the OmniaUI Blade components (`<x-oc::…>`), wire:model forms, modals and toasts.

`laravel new my-app --using=birdycom/omniaui-livewire-starter-kit`

[Open the live demo](https://demo-livewire.omniaui.eu/)[GitHub](https://github.com/Birdycom/omniaui-livewire-starter-kit)

![Dashboard of the Blade kit](https://omniaui.eu/img/starter-kits/blade.webp)![Dashboard of the Blade kit, dark](https://omniaui.eu/img/starter-kits/blade-dark.webp)

Blade

Plain Blade views and controllers with the OmniaUI Blade components; Alpine.js only where a screen needs it.

`laravel new my-app --using=birdycom/omniaui-blade-starter-kit`

[Open the live demo](https://demo-blade.omniaui.eu/)[GitHub](https://github.com/Birdycom/omniaui-blade-starter-kit)

![Dashboard of the React kit](https://omniaui.eu/img/starter-kits/react.webp)![Dashboard of the React kit, dark](https://omniaui.eu/img/starter-kits/react-dark.webp)

React

Inertia pages with the OmniaUI React components (`@birdycom/omniaui-react`): no Radix, no Tailwind.

`laravel new my-app --using=birdycom/omniaui-react-starter-kit`

[Open the live demo](https://demo-react.omniaui.eu/)[GitHub](https://github.com/Birdycom/omniaui-react-starter-kit)

![Dashboard of the Vue kit](https://omniaui.eu/img/starter-kits/vue.webp)![Dashboard of the Vue kit, dark](https://omniaui.eu/img/starter-kits/vue-dark.webp)

Vue

Inertia pages with the OmniaUI Vue components (`@birdycom/omniaui-vue`): no Reka UI, no Tailwind.

`laravel new my-app --using=birdycom/omniaui-vue-starter-kit`

[Open the live demo](https://demo-vue.omniaui.eu/)[GitHub](https://github.com/Birdycom/omniaui-vue-starter-kit)

![Dashboard of the Laravel for Rust kit](https://omniaui.eu/img/starter-kits/rust.webp)![Dashboard of the Laravel for Rust kit, dark](https://omniaui.eu/img/starter-kits/rust-dark.webp)

Laravel for Rust

Inertia and the OmniaUI React components on Laravel for Rust (Axum, Tokio) with SQLite. No live demo: clone it and run it locally.

`git clone https://github.com/Birdycom/omniaui-laravel-rust-starter-kit my-app`

[GitHub](https://github.com/Birdycom/omniaui-laravel-rust-starter-kit)

![Dashboard of the Laravel for Go kit](https://omniaui.eu/img/starter-kits/go.webp)![Dashboard of the Laravel for Go kit, dark](https://omniaui.eu/img/starter-kits/go-dark.webp)

Laravel for Go

Inertia and the OmniaUI React components on Laravel for Go with SQLite, in one Go binary. No live demo: clone it and run it locally.

`git clone https://github.com/Birdycom/omniaui-laravel-go-starter-kit my-app`

[GitHub](https://github.com/Birdycom/omniaui-laravel-go-starter-kit)

![Operations page of the Filament panel kit](https://omniaui.eu/img/starter-kits/filament.webp)![Operations page of the Filament panel kit, dark](https://omniaui.eu/img/starter-kits/filament-dark.webp)

Filament panel

A Filament 5 admin panel whose own pages use OmniaUI Blade components; Filament's colors come from the OmniaUI palette. No Tailwind build.

[Open the live demo](https://demo-filament.omniaui.eu/admin)

![Example app in Blood](https://omniaui.eu/img/starter-kits/blood.webp)![Example app in Blood, dark](https://omniaui.eu/img/starter-kits/blood-dark.webp)

Blood

Experimental: plain HTML from a server in Blood, with free components, webicons and a safe contact form. No Laravel, no sign-in and no live demo.

`git clone https://github.com/Birdycom/omniaui-blood-starter-kit my-app`

[GitHub](https://github.com/Birdycom/omniaui-blood-starter-kit)[Guide](./frameworks-blood.md)

## What is in which kit

The two-factor and passkey screens are only in the four PHP kits.

| What you get | Livewire | Blade | React | Vue | Rust | Go |
| --- | --- | --- | --- | --- | --- | --- |
| Sign-in, sign-up and password reset | Yes | Yes | Yes | Yes | Yes | Yes |
| Two-factor and passkeys | Yes | Yes | Yes | Yes | No | No |
| Profile, security and appearance settings | Yes | Yes | Yes | Yes | Yes | Yes |
| Sidebar or top bar, a sheet on phones | Yes | Yes | Yes | Yes | Yes | Yes |
| Light and dark, without a flash | Yes | Yes | Yes | Yes | Yes | Yes |
| Only the CSS you use | Yes | Yes | Yes | Yes | Yes | Yes |
| Live demo | Yes | Yes | Yes | Yes | No | No |
| Tests | 34 | 35 | 40 | 40 | 34 | 34 |

## Install

### PHP kits

You need PHP 8.3+, Composer, Node.js and the [Laravel installer](https://laravel.com/docs/installation). The command creates the app, installs the packages and runs the migrations.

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
