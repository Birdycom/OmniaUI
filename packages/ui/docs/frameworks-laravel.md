# Laravel

Source: https://omniaui.eu/ui/frameworks-laravel (version 0.19.10)

`birdycom/omniaui-laravel` turns every component and block into an anonymous Blade component under the prefix `oc`: `<x-oc::button variant="primary">`, `<x-oc::block.app-shell>`. The markup and classes are exactly the ones in the HTML snippets; the CSS packages own all styling and dark mode (`light-dark()`), so there are no colors in PHP. Props map to modifiers, slots become `$slot` and named slots, and `$attributes` is merged onto the root element. [React](./frameworks-react.md) and [Vue](./frameworks-vue.md) have their own wrappers.

## Start with a starter kit

The [Livewire and Blade starter kits](./starter-kits.md) are complete Laravel apps (sign-in, two-factor, passkeys, settings) built with these Blade components: one `laravel new` command, no Tailwind.

## Installation

PHP 8.2+ and Laravel 11, 12 or 13. The service provider is auto-discovered.

```shell
composer require birdycom/omniaui-laravel
php artisan omniacss:install
npm install && npm run dev
```

- **`omniacss:install`**: detects Vite, adds`@birdycom/omniacss`and`@birdycom/omniaui`(`--blocks`adds`@birdycom/omniaui-blocks`) to`package.json`, puts the`@import`lines at the top of`resources/css/app.css`, publishes`config/omniacss.php`and prints the next steps. Use`--dry-run`to see the changes without writing anything.
- **Layout**: add the`@omniacss`directive to the`<head>`of your layout.

```html
<head>
    <meta charset="utf-8">
    @omniacss
</head>
```

## Asset sources

Set `source` in `config/omniacss.php` (or `OMNIACSS_SOURCE` in `.env`). `@omniacss('cdn')` overrides it for one page.

| Source | Output of `@omniacss` |
| --- | --- |
| `vite` (default) | `@vite` for `vite.entries`; `app.css` imports `@birdycom/omniacss`, `@birdycom/omniaui` and optionally `@birdycom/omniaui-blocks` |
| `cdn` | `<link>` tags to `https://cdn.jsdelivr.net/npm/@omniacss/<pkg>@<version>/dist/<file>.min.css` (`omnia.starter.min.css`, `components.min.css`, `blocks.min.css`) |
| `public` | `<link>` tags to `asset('vendor/omniacss/<file>.min.css')`; copy the files there yourself |

```css
/* resources/css/app.css (written by omniacss:install) */
@import "@birdycom/omniacss";
@import "@birdycom/omniaui";
@import "@birdycom/omniaui-blocks";
```

## Usage

Props become modifiers (`variant`, `size`, boolean flags), the default slot is the content and named slots fill regions. Extra attributes (`class`, `wire:*`, `x-*`, `data-*`) are merged onto the root element. Form controls pass their attributes to the real input, so `name`, `value` and validation work as expected.

```html
<x-oc::card title="Create project" description="Deploy your new project in one click.">
    <x-oc::form-field label="Name" for="name" :error="$errors->first('name')">
        <x-oc::input id="name" name="name" placeholder="My project" />
    </x-oc::form-field>

    <x-slot:footer>
        <x-oc::button variant="outline">Cancel</x-oc::button>
        <x-oc::button type="submit">Deploy</x-oc::button>
    </x-slot:footer>
</x-oc::card>
```

### Dialogs without JavaScript

`modal`, `sheet` and `alert-dialog` render a native `<dialog>`; buttons open and close it with `command` and `commandfor`.

```html
<x-oc::modal id="delete" title="Are you sure?" size="sm">
    <x-slot:trigger>
        <x-oc::button command="show-modal" commandfor="delete">Delete</x-oc::button>
    </x-slot:trigger>
    This action cannot be undone.
    <x-slot:footer>
        <x-oc::button variant="outline" command="close" commandfor="delete">Cancel</x-oc::button>
        <x-oc::button variant="destructive">Delete</x-oc::button>
    </x-slot:footer>
</x-oc::modal>
```

### Pagination

```html
<x-oc::pagination :paginator="$users" />
```

## Components

All names live under `<x-oc::...>`; sub-parts use a dot (`accordion.item`). Links from data (menu items, breadcrumbs, cards, rows, tiles, form actions of blocks) are checked: a `javascript:`, `vbscript:` or `data:` link is never written and the item becomes text or a button. A `href` you pass straight to a component (button, link card, pagination, toast action …) is written as given: pass only URLs you trust.

| Component | Props and slots |
| --- | --- |
| [`accordion`](./components/accordion.md), `accordion.item` | `flush`; item: `title`, `name`, `open` |
| [`accordion-accent`](./components/accordion-accent.md) | `accent` (blue, cyan, green, orange, red, violet, yellow), `tone` (success, warning, danger), `flush`; slot: `accordion.item` entries |
| [`affix-input`](./components/affix-input.md) | `variant` (currency, percent, email), `prefix`, `suffix`, `end`, `error`; attributes go to the input |
| [`alert`](./components/alert.md) | `variant` (info, success, warning, danger), `title` |
| [`alert-dialog`](./components/alert-dialog.md) | `id`, `type`, `title`, `icon`, `cancel`, `confirm`, `confirmVariant`; slot `footer` |
| [`alpha-tabs`](./components/alpha-tabs.md) | `current`, `available`, `href` (pattern with `{letter}`), `letters`, `all`, `wrap`, `size` (sm), `plain` |
| [`aspect-ratio`](./components/aspect-ratio.md) | `ratio`, `center`; slot = content |
| [`attachment`](./components/attachment.md), `attachment.image`, `attachment.thumb`, `attachment.list` | `name`, `size`, `type` (pdf, doc, sheet, zip, image), `href`, `state`, `progress`, `removable`; list: `items`, `stack` |
| [`avatar`](./components/avatar.md), `avatar.group` | `size` (sm, lg, xl), `src`, `alt` |
| [`back-link`](./components/back-link.md), [`badge`](./components/badge.md) | `href`; badge `variant` (secondary, outline, destructive, success, warning, info) |
| [`barcode-input`](./components/barcode-input.md) | `label`, `id`, `name`, `value`, `empty`, `error`; slot `preview` |
| [`breadcrumb`](./components/breadcrumb.md) | `items` (`label`, `href`) |
| [`browser-frame`](./components/browser-frame.md) | `url`, `src`, `alt`, `caption`, `minimal`, `dark`, `tilt`, `ratio`; slots default, `actions` |
| [`busy-overlay`](./components/busy-overlay.md) | `id`, `title`, `text`, `progress`, `label`; opens on submit of a form with `data-oc-busy` |
| [`button`](./components/button.md) | `variant` (primary, secondary, outline, ghost, destructive, success, link), `size` (xs, sm, lg), `icon`, `href`, `type` |
| [`button-group`](./components/button-group.md) | `vertical`, `label`; slot: `button` entries |
| [`card`](./components/card.md) | `title`, `description`, `size`; slots `header`, `footer` |
| [`card-band`](./components/card.md#accent) | `title`, `description`; slots `start`, default (in the `band` slot of `x-oc::card`) |
| [`chart-line`](./components/chart-line.md) | `series` (`name`, `values`), `labels`, `xLabels`, `variant` (line, area, spark), `title`, `sub`, `value`, `max`, `dots` |
| [`chat-composer`](./components/chat-composer.md) | `action`, `method`, `name`, `placeholder`, `hint`, `inline`, `disabled`; slot `tools` |
| [`checkbox`](./components/forms.md), [`switch`](./components/forms.md) | `checkbox`: `radio`, `label`; `switch`: attributes go to the input |
| [`checklist`](./components/checklist.md), `checklist.item` | `items`, `card`; item: `done`, `title`, `hint` |
| [`chip-filter`](./components/chip-filter.md) | `name`, `options` (value => label or [label, count]), `value`, `multiple`, `size` (sm), `scroll` |
| [`code-plate`](./components/code-plate.md) | slot = the code, `caption`, `mode` test \| live \| both, `size` sm, `test` / `live` |
| [`collapsible`](./components/collapsible.md) | `title`, `open`, `dense`; slot `icon` |
| [`color-field`](./components/color-field.md), [`copy-field`](./components/copy-field.md), [`counter`](./components/counter.md) | `label`, `name`, `value`; `to`, `suffix`, `onView` |
| [`color-select`](./components/color-select.md) | `name`, `options` (value => [label, color]), `value`, `list`, `size` (sm) |
| [`column-menu`](./components/column-menu.md) | `id`, `columns` (`label`, `visible`, `locked`), `trigger`, `title`, `reset`; slot = the table |
| [`combobox`](./components/combobox.md) | `options` (value => label or ['label', 'icon', 'disabled']), `value`, `name`, `label`, `placeholder`, `icon`, `empty`; needs `oc-combobox.js` |
| [`command`](./components/command.md), [`dropdown`](./components/dropdown.md), [`navmenu`](./components/navmenu.md), [`popover`](./components/popover.md) | `items`, `label`, `id`, `trigger`, `title`, `text`; dropdown keyboard: `oc-menu.js`; popover in a sheet or dialog: `oc-popover.js` |
| [`confirm-dialog`](./components/confirm-dialog.md) | `id`, `type`, `title`, `icon`, `cancel`, `confirm`, `discard`, `word`, `action`, `method` (dialog, post, get) |
| [`cookie-consent`](./components/cookie-consent.md) | `categories` (`name`, `label`, `text`, `required`), `title`, `policyHref`, `policyLabel`, `okLabel` (the single button without categories), `customizeLabel`, `necessaryLabel`, `selectedLabel`, `allLabel`, `openLabel` (an empty string hides the reopen button), `bar`, `manual`; slot = text |
| [`data-table`](./components/data-table.md) | `title`, `tableId`, `columns` (`key`, `header`, `numeric`, `sortable`, `hideable`), `rows`, `pageSize`, `live` |
| [`decimal-input`](./components/decimal-input.md) | `unit`, `start`, `error`, `pattern`; attributes go to the input |
| [`definition-list`](./components/definition-list.md) | `title`, `description`, `items` (term => detail); slot `footer` |
| [`doc-viewer`](./components/doc-viewer.md), `doc-viewer.media` | `id`, `items` (`label`, `meta`, `src`, `type`, `download`), `openText`, `downloadText` |
| [`dropzone`](./components/dropzone.md), [`empty-state`](./components/empty-state.md), [`launcher-card`](./components/launcher-card.md) | `title`, `hint`, `accept`; `text`, `icon`; `href`, `active`, `disabled` |
| [`emoji-picker`](./components/emoji-picker.md) | `id`, `target`, `groups` (label => emojis), `inline`, `triggerLabel`, `label` |
| [`entity-card`](./components/entity-card.md) | `title`, `eyebrow`, `description`, `src`, `glyph`, `facts`, `stacked`, `size`; slots `media`, `footer` |
| [`fact-list`](./components/fact-list.md) | `items`, `plain`, `compact`, `stacked`, `accent` |
| [`filter-counts`](./components/filter-counts.md) | `name`, `options` (`value`, `label`, `count`, `hint`, `tone`), `value`, `compact` |
| [`flip-card`](./components/flip-card.md) | `id`, `trigger` (toggle, hover, manual), `flipped`, `vertical`; slots `front`, `back` |
| [`form-field`](./components/forms.md), [`heading`](./components/heading.md) | `label`, `for`, `description`, `error`; `title`, `size`, `level` |
| [`greeting`](./components/greeting.md) | `name`, `time`, `words`, `date`, `format`, `eyebrow`, `lg`, `hideDate`; slots `icon`, `actions` |
| [`hover-card`](./components/hover-card.md) | `label`, `href`, `top`, `sm`; slots default = card content, `trigger` |
| [`image-zoom`](./components/image-zoom.md) | `src`, `alt`, `levels`, `zoom`, `ratio`, `name`; slot replaces the image |
| [`input`](./components/forms.md), [`textarea`](./components/forms.md), [`select`](./components/forms.md), [`input-group`](./components/forms.md) | `error` (set automatically from the validator for `name`), `options`, `value`, `prefix`, `suffix` |
| [`item`](./components/item.md), `item.group` | `variant`, `size`, `href`, `title`, `description`; slots `media`, `actions`, `header`, `footer`; group: `outline` |
| [`kbd`](./components/kbd.md) | `keys` (array or "Ctrl+K"), `sep`; without keys the slot is one key |
| [`label`](./components/label.md) | `required`, `inline`, `muted`; attributes go to the label |
| [`language-menu`](./components/language-select.md#menu-flags) | `options` (value => ['label', 'flag', 'href', 'code']), `value`, `show` code \| name, `compact`, `ghost`, `label`, `id` |
| [`language-select`](./components/language-select.md) | `options` (value => label), `value`, `currency`, `ghost`, `icon`; attributes go to the select |
| [`lightbox`](./components/lightbox.md) | `id`, `images` (`src`, `alt`, `caption`, `thumb`), `title`, `label`, `thumbnails` |
| [`link-arrow`](./components/link-arrow.md) | `href`, `direction` (forward, back, external), `tone`, `size`; slot = text |
| [`list-toolbar`](./components/list-toolbar.md) | `count`, `views`, `view`, `name`, `sticky`, `bordered`; slots `search`, `actions` |
| [`logo`](./components/logo.md) | `src`, `alt`, `fit` contain \| box, `plate` (auto needs `oc-logo.js`), `height`, `max-width` |
| [`marquee`](./components/marquee.md) | `items`, `reverse`, `speed` (slow, fast), `plain`, `noFade`, `label` |
| [`media-card`](./components/media-card.md) | `title`, `href`, `meta`, `avatar`, `thumb` (media-thumb props), `compact`; slots `avatar`, `menu` |
| [`media-row`](./components/media-row.md) | `title`, `href`, `meta`, `thumb`, `current`; slot `menu` |
| [`media-thumb`](./components/media-thumb.md) | `src`, `alt`, `href`, `duration`, `badge`, `live`, `progress`, `watched`, `ratio` (video, square, portrait) |
| [`message`](./components/message.md), `message.list`, `message.divider` | `direction` (in, out), `sender`, `time`, `status`, `quote`, `text`, `attachments`, `actions`; list: `items`, `log`; divider: `system` |
| [`message-thread`](./components/message-thread.md) | `id`, `title`, `participants`, `status`, `menu`, `messages`, `busy`, `action`, `method`, `tools`; slots default, `back`, `composer` |
| [`modal`](./components/modal.md), [`sheet`](./components/sheet.md) | `id`, `title`, `description`, `size` / `side`, `wide`; slots `trigger`, `footer` |
| [`mode-badge`](./components/mode-badge.md) | `mode` test \| live \| both, `size` sm \| md \| lg, `test` / `live` |
| [`next-teaser`](./components/next-teaser.md) | `href`, `label`, `name`, `tagline`, `prev`; slots `mark`, default = name |
| [`number-input`](./components/number-input.md) | `name`, `value`, `size` (sm), `block`, `error`, `decrement`, `increment`; `min`, `max`, `step` as attributes |
| [`otp-input`](./components/otp-input.md), [`password-input`](./components/password-input.md) | `length`, `label`, `name`, `error` |
| [`page-header`](./components/page-header.md) | `title`, `subtitle`, `level`, `bordered`, `sticky`, `sm`; slots `back`, `meta`, `actions` |
| [`pagination`](./components/pagination.md) | `paginator` or `current` + `total` |
| [`password-requirements`](./components/password-requirements.md) | `for` (id of the password input), `rules` (`label` + `min` or `pattern`), `inline` |
| [`phone-input`](./components/phone-input.md) | `name`, `dialName`, `dial`, `countries` (dial => label), `value`, `size` (sm), `error` |
| [`price-card`](./components/price-card.md) | `name`, `description`, `discount`, `monthly` / `yearly` (`amount`, `period`, `was`, `note`), `defaultPeriod`, `features`, `featured`; slot = call to action |
| [`product-mark`](./components/product-mark.md) | `size` (sm, lg, xl), `accent` (blue, cyan, green, orange, red, violet, yellow), `soft`, `glow`, `cover` |
| [`progress`](./components/progress.md), [`skeleton`](./components/skeleton.md), [`tooltip`](./components/tooltip.md) | `value`, `max`, `variant`; `shape`; `text` |
| [`project-card`](./components/project-card.md) | `href`, `name`, `type`, `meta`, `more`, `image`, `imageAlt`, `flat` |
| [`prose`](./components/prose.md) | `size` (sm, lg), `full`, `as` (article, div, section); slot = the text |
| [`radio`](./components/radio.md) | `name`, `options` (value => label or [label, description, disabled]), `value`, `legend`, `row`, `card`, `error` |
| [`recovery-codes`](./components/recovery-codes.md), [`stepper`](./components/stepper.md) | `codes`; `steps`, `current`, `horizontal` |
| [`scroll-area`](./components/scroll-area.md) | `x` (horizontal), `shadows`, `label`; slot = content |
| [`segmented`](./components/segmented.md), [`tabs`](./components/tabs.md), `tabs.panel`, [`theme-switch`](./components/theme-switch.md) | `name`, `options`, `value`, `size`, `block`; tabs: `tabs`, `active` |
| [`separator`](./components/separator.md) | `vertical`, `strong`, `label` |
| [`severity-card`](./components/severity-card.md) | `level` (low, medium, high, critical), `title`, `tags`, `levelLabel`, `resolved`, `name`, `open`; slots `icon`, `actions` |
| [`sidebar`](./components/sidebar.md), `sidebar.group`, `sidebar.item` | `collapsed`, `right`, `floating`; item: `href`, `current`, `badge`; slots `header`, `footer`, `icon`, `sub` |
| [`sidebar.meta`](./components/sidebar.md#meta) | `brand`, `version`, `copyright` (in the `footer` slot of `x-oc::sidebar`) |
| [`slider`](./components/slider.md) | `value`, `min`, `max`, `step`, `vertical`, `label`, `id` |
| [`sortable-row`](./components/sortable-row.md) | `grip`, `dragging`, `drop` (before, after), `locked`; slot = the row cells |
| [`spinner`](./components/spinner.md) | `size` (sm, lg, xl), `color` (primary, muted), `label` |
| [`stack-card`](./components/stack-card.md) | `title`, `href`, `meta`, `count`, `panel`, `thumb` (media-thumb props) |
| [`stack-list`](./components/stack-list.md) | `items`, `neutral`, `size` (sm) |
| [`stat-card`](./components/stat-card.md) | `value`, `label`, `trend`, `down`, `tone` (accent, success, warning), `stripe`, `href`; slot `icon` |
| [`table`](./components/table.md), `table.sort`, `table.empty` | `caption`, `striped`, `compact`, `borderless`, `sticky` |
| [`table-actions`](./components/table-actions.md) | `menu` (label of the overflow trigger; turns on menu mode), `id`; slot = icon actions or menu items |
| [`table-compact`](./components/table-compact.md) | `columns` (`key`, `label`, `numeric`, `wrap`), `rows`, `footer`, `bordered`, `plain` |
| [`tag-input`](./components/tag-input.md), [`toast`](./components/toast.md), `toast.container`, [`user`](./components/user.md) | `tags`, `name`, `suggestions`; `variant`, `title`; `top`; `name`, `email` |
| [`terminal-log`](./components/terminal-log.md) | `lines` (`level`, `message`, `time`), `title`, `status`, `prompt`, `height`, `label` |
| [`time-input`](./components/time-input.md) | `id`, `slots` (HH:mm suggestions), `error`; attributes go to the input |
| [`timeline`](./components/timeline.md) | `items` (`date`, `title`, `text`, `current`), `size` (lg), `accent` |
| [`toggle`](./components/toggle.md), `toggle.group` | `variant` (outline), `size` (sm, lg), `icon`, `radio`, `button`, `pressed`; group: `label`, `single`, `spaced` |
| [`toggle-field`](./components/toggle-field.md) | `label`, `description`, `card`, `reverse`, `id`; attributes go to the checkbox |
| [`top-progress`](./components/top-progress.md) | `value`, `max`, `tone` (success, warning, danger, brand), `lg`, `static`, `hidden`, `label` |
| [`tree`](./components/tree.md) | `items` (`label`, `href`, `count`, `children`, `open`, `current`), `head`, `quiet`, `flush`; slot = head actions |
| [`upgrade-banner`](./components/upgrade-banner.md) | `title`, `plan`, `used`, `max`, `usage`, `premium`, `compact`, `dismissible`; slots `icon`, `actions` |
| [`version-banner`](./components/version-banner.md) | `version`, `short`, `action`, `tone` (warning, info, success), `floating`, `hidden`; slot = long text |

## Blocks

Every block is available as `<x-oc::block.NAME>` and needs `@birdycom/omniaui-blocks`. Without slots or props a block renders its structure with neutral texts and no demo content (0.18.1: the demo content stays in the HTML snippets and the docs previews); a named slot replaces only its own region, and many blocks take their content as props. Links from props go through `Href::safe`: a `javascript:`, `vbscript:` or `data:` link is never written. Blocks marked Pro come from `birdycom/omniaui-pro-laravel` ([OmniaUI Pro](https://omniaui.eu/ui/pro)) and use the same `x-oc::block.` prefix.

```html
<x-oc::block.app-shell height="40rem">
    <x-slot:sidebar>
        <x-oc::sidebar label="Main navigation">
            <x-oc::sidebar.group label="Platform">
                <x-oc::sidebar.item href="/" current>Dashboard</x-oc::sidebar.item>
                <x-oc::sidebar.item href="/contacts" badge="12">Contacts</x-oc::sidebar.item>
            </x-oc::sidebar.group>
        </x-oc::sidebar>
    </x-slot:sidebar>

    <h1 class="oc-heading-title">Contacts</h1>
</x-oc::block.app-shell>

<x-oc::block.hero>
    <x-slot:title>Build faster</x-slot:title>
</x-oc::block.hero>
```

| Block | Named slots |
| --- | --- |
| [`about-timeline`](https://omniaui.eu/ui/blocks/about-timeline) | `badge`, `eyebrow`, `title`, `text`, default = timeline |
| [`app-header`](https://omniaui.eu/ui/blocks/app-header) | `toggle`, `nav`, `actions` |
| [`app-shell`](https://omniaui.eu/ui/blocks/app-shell) | `sidebar`, `header`, `breadcrumbs`, default = content; prop `height` |
| [`auth`](https://omniaui.eu/ui/blocks/auth), [`auth-split`](https://omniaui.eu/ui/blocks/auth-split) | `footer`; `logo`, `quote`, `title`, `subtitle`, `fields` (props `action`, `method`, CSRF field included) |
| [`chat-inbox`](https://omniaui.eu/ui/blocks/chat-inbox) | `title`, `items` (conversation rows), default = message threads |
| [`cms-dashboard`](https://omniaui.eu/ui/blocks/cms-dashboard) | `sidebar`, `title`, `user`, default = body; props `brand`, `nav`, `user`, `title`, `logoutHref`, `logoutLabel`, `flash`, `tilesTitle`, `tiles`, `recentTitle`, `recentColumns`, `recent`, `height`, `id` |
| [`contact-grid`](https://omniaui.eu/ui/blocks/contact-grid) | `eyebrow`, `title`, `lead`, default = cards |
| [`cta`](https://omniaui.eu/ui/blocks/cta), [`hero`](https://omniaui.eu/ui/blocks/hero), [`hero-split`](https://omniaui.eu/ui/blocks/hero), [`page-hero`](https://omniaui.eu/ui/blocks/hero#demo) | `title`, `text`, `actions` (plus `badge`, `visual`, `eyebrow`) |
| [`data-table`](https://omniaui.eu/ui/blocks/data-table) | `title`, `description`, `actions`, `toolbar`, `table`, `footer` |
| [`faq`](https://omniaui.eu/ui/blocks/faq) | `eyebrow`, `title`, `lead`, `more`, default = questions |
| [`features`](https://omniaui.eu/ui/blocks/features), [`pricing`](https://omniaui.eu/ui/blocks/pricing) | `title`, `text`, default = grid |
| [`form-builder`](https://omniaui.eu/ui/blocks/form-builder) | `title`, `subtitle`, `actions`, `types` (palette), default = field cards |
| [`form-page`](https://omniaui.eu/ui/blocks/form-page) | default; props `action`, `method` |
| [`hero-orbit`](https://omniaui.eu/ui/blocks/hero-orbit) | `eyebrow`, `title`, `lead`, `actions`, `center`, default = orbit marks |
| [`masonry-gallery`](https://omniaui.eu/ui/blocks/masonry-gallery) | `title`, `lead`, `filter`, `lightbox`, default = grid items |
| [`media-manager`](https://omniaui.eu/ui/blocks/media-manager) | `title`, `hint`, default = tabs and panels |
| [`module-header`](https://omniaui.eu/ui/blocks/module-header) | `icon`, `title`, `intro`, `meta`, `actions` |
| [`portfolio-grid`](https://omniaui.eu/ui/blocks/portfolio-grid) | `eyebrow`, `title`, `lead`, `link`, default = project cards |
| [`profile-header`](https://omniaui.eu/ui/blocks/profile-header) | `avatar`, `name`, `meta`, `bio`, `actions`, default = tabs |
| [`services-tabs`](https://omniaui.eu/ui/blocks/services-tabs) | `title`, `lead`, default = tabset |
| [`settings-page`](https://omniaui.eu/ui/blocks/settings-page), [`site-header`](https://omniaui.eu/ui/blocks/site-header) | `nav`; `brand`, `nav` |
| [`status-page`](https://omniaui.eu/ui/blocks/status-page) | `visual`, `logo`, `code`, `title`, `text`, `detail`, `actions`, `help`; props `code`, `codeLabel`, `title`, `text`, `detail`, `quote`, `logoHref`, `maintenance`, `full`, `id`, `actions` (array of `label`, `href`, `variant`, or a slot) |
| [`two-factor`](https://omniaui.eu/ui/blocks/two-factor) | `qr`, `key`, `code`, `recovery` |
| [`watch-layout`](https://omniaui.eu/ui/blocks/watch-layout) | `player`, `title`, `channel`, `actions`, `description`, default = up next list |
| [`wizard-dialog`](https://omniaui.eu/ui/blocks/wizard-dialog) | props `id`, `steps`, `current`, `trigger`; slots `rail`, default, `footer` |
| [`type-picker`](https://omniaui.eu/ui/blocks/type-picker) | slots `title`, `text`, default (the cards), `footer`; props `options`, `categories`, `value`, `name`, `search`, `emptyText`, `noItemsText` (text without options, default "No block types yet."); the filter script comes once per page |
| [`content-blocks`](https://omniaui.eu/ui/blocks/content-blocks) | slots `title`, `meta`, `actions`, default (the `li` cards); the move script comes once per page |
| [`route-steps`](https://omniaui.eu/ui/blocks/route-steps) | slots `title`, `count`, default (the `li` steps), `footer`; props `steps`, `selected`, `kinds`, `actions`, `emptyText`, `noItemsText` (text without steps, default "No steps yet."); the script comes once per page |
| [`route-progress`](https://omniaui.eu/ui/blocks/route-progress) | slots `title`, `meta`, `next` (the whole next-step button), default (the `li` steps) |
| [`step-view`](https://omniaui.eu/ui/blocks/step-view) | slots `title`, default (the text), `blocks`, `question` |
| [`sidebar-01` to `sidebar-16`](https://omniaui.eu/ui/blocks/sidebars) | default slot = page body; props `brand`, `groups`, `user`, `breadcrumbs`, `navLabel` (shared by all sixteen; a sidebar ignores the ones it does not use) plus their own, such as `collapsed`, `sections`, `menu` |
| [`calendar-01` to `calendar-05`](https://omniaui.eu/ui/blocks/calendars) | default slot; props `value`, `month`, `today`, `locale`, `min`, `max`, `name`, `nav` (calendar-02: `start`, `end`; calendar-03: `slots`, `selectedSlot`, `unavailable`, `emptyTitle`; calendar-04: `presets`; calendar-05: `date`, `time`, `timeSlots`); a locale that is not known falls back to English |
| shop and product blocks (Pro) | `shop-catalog` (`items`, `categories`, `view`, `action`), `shop-product` (`images`, `price`, `stock`, `maxQuantity`, `colors`, `sizes`, `tabs`), `shop-cart` (`lines`, `shipping`, `freeFrom`, `vat`, `checkoutHref`, `continueHref`), `shop-checkout` (`lines`, `delivery`, `payment`, `termsHref`), `product-detail`, `product-editor`, `product-list`, `product-picker` (`products`, `lines`), `quote-lines`, `relations-list` (`title`, `breadcrumb`, `actions`, `table`); all with `currency`, `locale`, `id` where they show prices |
| page examples | `charts`, `dashboard-01`, `login-01` to `login-05`, `signup-01` to `signup-03`, `otp-01` to `otp-03`, `forgot-password`, `reset-password`: default slot |
| other blocks | `dashboard-stats`, `footer`, `hero-code`, `hub-launcher`, `onboarding-checklist`, `process`, `product-grid`, `showcase`, `site-footer`, `spotlight`, `stats`, `stats-counter`, `team-list`: default slot |

## Own the code

`omniacss:publish-components` copies Blade files into `resources/views/components/oc`. Published files are used as `<x-oc.button>`; the package keeps serving `<x-oc::button>`.

```shell
php artisan omniacss:publish-components button card modal
php artisan omniacss:publish-components block.app-shell
php artisan omniacss:publish-components --all
php artisan omniacss:publish-components --list
```

## Livewire

`birdycom/omniaui-livewire` adds Livewire 3 and 4 variants where state matters. It uses the same `oc` prefix. Every interactive component demo (forms, modal, sheet, alert dialog, toast, data table …) has a **Livewire** tab with the component class and its view, next to HTML, React, Vue and Blade.

```shell
composer require birdycom/omniaui-livewire
```

| Component | What it does |
| --- | --- |
| [`wire.input`](./components/forms.md), [`wire.textarea`](./components/forms.md), [`wire.select`](./components/forms.md), [`wire.switch`](./components/forms.md), [`wire.checkbox`](./components/forms.md) | `model`, `live`, `blur`, `debounce` shorthand for `wire:model`; validation errors set the error state |
| [`wire.segmented`](./components/segmented.md), [`wire.otp`](./components/otp-input.md), [`wire.tag-input`](./components/tag-input.md) | Bound to a property: every radio, a one-time code with `complete="verify"`, an array of tags via `$wire.entangle` |
| [`wire.modal`](./components/modal.md), [`wire.sheet`](./components/sheet.md), [`wire.alert-dialog`](./components/alert-dialog.md) | Open state entangled with `ocModals.{name}` (trait `WithOcModal`) or any boolean `model` |
| [`toast-stack`](./components/toast-stack.md) | Listens for the `oc-toast` browser event; `$this->ocToast('success', 'Saved')` from trait `WithOcToast` |
| [`Omniacss\Livewire\DataTable`](https://omniaui.eu/ui/blocks/data-table) | Abstract component on the data-table block: search, sortable columns, pagination, row actions |

```blade
<x-oc::wire.input model="email" live :debounce="300" type="email" />
<x-oc::wire.segmented model="period" :options="['month' => 'Month', 'year' => 'Year']" />

<button class="oc-btn" wire:click="openOcModal('delete')">Delete</button>
<x-oc::wire.alert-dialog name="delete" title="Delete contact?" confirm="Delete" action="delete(5)">
    This cannot be undone.
</x-oc::wire.alert-dialog>

<x-oc::toast-stack />
```

```php
use Omniacss\Livewire\DataTable;

class UsersTable extends DataTable
{
    protected function columns(): array
    {
        return ['name' => 'Name', 'email' => ['label' => 'E-mail', 'sortable' => false]];
    }

    protected function query(): \Illuminate\Database\Eloquent\Builder
    {
        return User::query();
    }
}
```

## Source & further reading

- **Packages**:`php-packages/omniaui-laravel`and`php-packages/omniaui-livewire`, each with README and tests (Orchestra Testbench + PHPUnit).
- **Regenerate blocks**:`node php-packages/omniaui-laravel/tools/build-blocks.mjs`rebuilds the block views from`packages/blocks/blocks`.
- **Reference**:[Components](./components.md)and[Blocks](https://omniaui.eu/ui/blocks)document every class and modifier.
- **Laravel**:[laravel.com](https://laravel.com/)·[documentation](https://laravel.com/docs)·[official starter kits](https://laravel.com/docs/starter-kits)
- **Blade**:[Blade templates](https://laravel.com/docs/blade)·[Blade components](https://laravel.com/docs/blade#components)(anonymous components, slots,`$attributes`)
- **Livewire**:[livewire.laravel.com](https://livewire.laravel.com/)·[documentation](https://livewire.laravel.com/docs)
- **Other flavours**:[React](./frameworks-react.md),[Vue](./frameworks-vue.md), and the[starter kits](./starter-kits.md).
