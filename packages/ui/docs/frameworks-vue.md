# Vue

Source: https://omniaui.eu/ui/frameworks-vue (version 0.19.11)

`@birdycom/omniaui-vue` wraps every component and block in a Vue 3 single-file component (`<script setup lang="ts">`). The markup and classes are exactly the ones in the HTML snippets; the CSS packages own all styling and the SFCs carry no styles. Props map to modifiers (`variant`, `size`, boolean flags), slots map to the snippet slots, and `v-model` is used where it is natural (inputs, switch, segmented, tabs, tag input, OTP, dialogs).

## Start with a starter kit

The [Vue starter kit](./starter-kits.md) is a complete Laravel + Inertia app (sign-in, two-factor, passkeys, settings) built with these Vue components: one `laravel new` command, no Tailwind or Reka UI.

## Installation

Install the Vue package next to the stylesheets it renders for. Vue (version 3.4 or newer) is a peer dependency; the package has no other dependencies.

```shell
npm install @birdycom/omniaui-vue @birdycom/omniaui @birdycom/omniaui-blocks vue
```

- **Required CSS**:`omnia_main.css`,`oc-layout-module.css`,`oc-components.css`, plus`oc-blocks.css`when you use blocks.
- **Plugin**:`app.use(OmniaVue)`registers every`Oc*`component globally. Named imports are tree-shakable (`sideEffects: false`).
- **Only the CSS you use**: with the OmniaCSS PostCSS plugin (`@omniaui;`) you list only your own files under`content`. The plugin reads which components you import from`@birdycom/omniaui-vue`(`import { OcBadge } from '@birdycom/omniaui-vue'`), scans their source in`node_modules`and the components they use themselves, on every build. Class names built in code (`oc-price-card__price--${kind}`) stay. Turn it off with`wrappers: false`.
- **Copy mode**: the package ships its`src/`folder too. Copy`src/components/OcButton.vue`(and the files in`src/composables/`it imports) into your project to own the code, or import from`@birdycom/omniaui-vue/src/components/OcButton.vue`.
- **Manifest**:`@birdycom/omniaui-vue/manifest.json`lists every item as`{ name, kind, file, snippet }`and points to the matching HTML snippet.

## Usage

Extra attributes and `class` fall through to the root element. For wrappers around a form control (checkbox, switch, password input, dropzone) `class` and `style` stay on the wrapper and every other attribute (`id`, `name`, `disabled`...) goes to the input.

### Plugin and named imports

```js
import { createApp } from "vue";
import { OmniaVue } from "@birdycom/omniaui-vue";
import App from "./App.vue";

createApp(App).use(OmniaVue).mount("#app");

// or import what you use:
import { OcButton, OcCard, OcFormField, OcInput } from "@birdycom/omniaui-vue";
```

### Buttons, cards and form fields

```html
<script setup lang="ts">
import { ref } from "vue";
import { OcButton, OcCard, OcFormField, OcInput } from "@birdycom/omniaui-vue";
const name = ref("");
</script>

<template>
  <OcCard title="Create project" description="Deploy your new project in one click.">
    <OcFormField label="Name" description="Shown in the sidebar." v-slot="field">
      <OcInput v-model="name" :id="field.id" :aria-describedby="field.describedBy" placeholder="My project" />
    </OcFormField>
    <template #footer>
      <OcButton variant="outline">Cancel</OcButton>
      <OcButton>Deploy</OcButton>
    </template>
  </OcCard>
</template>
```

### Dialogs: v-model:open

`OcModal`, `OcAlertDialog`, `OcSheet` and `OcBlockWizardDialog` render a native `<dialog>`. `v-model:open` is synced to `showModal()` / `close()`; Escape and backdrop clicks write `false` back to the model. The footer slot receives `{ close }`.

```html
<script setup lang="ts">
import { ref } from "vue";
import { OcButton, OcModal } from "@birdycom/omniaui-vue";
const open = ref(false);
</script>

<template>
  <OcButton @click="open = true">Open modal</OcButton>
  <OcModal v-model:open="open" title="Are you sure?" description="This action cannot be undone.">
    <template #footer="{ close }">
      <OcButton variant="outline" @click="close">Cancel</OcButton>
      <OcButton variant="destructive" @click="close">Delete</OcButton>
    </template>
  </OcModal>
</template>
```

### Toasts: useToast and OcToastContainer

Mount `OcToastContainer` once near the root. `useToast()` shares one queue across the app and auto-dismisses after `duration` milliseconds (default 5000, `0` keeps the toast until dismissed).

```html
<script setup lang="ts">
import { OcButton, OcToastContainer, useToast } from "@birdycom/omniaui-vue";
const toast = useToast();
</script>

<template>
  <OcButton @click="toast.success('Contact saved', 'Your changes are stored.')">Save</OcButton>
  <OcToastContainer />
</template>
```

### Wrapper logic built in

- **Command**: filters items from the search input, keeps`aria-selected`on the active row, arrow keys and Enter (emits`select`).
- **PasswordInput**: show / hide button with`aria-pressed`.
- **CopyField, RecoveryCodes**: clipboard copy (2 second`is-copied`feedback) and a`.txt`download.
- **Dropdown, Popover, Navmenu**: native`popover`wired through`popovertarget`and a generated id.
- **Table**: sortable headers (`v-model:sort`), row selection (`v-model:selected`) and`aria-sort`/`aria-selected`.

## Components

Every component links to its CSS component page for the class reference. Sizes are `sm`, `md` (default, no class) and `lg`. `(model)` marks a `v-model`. Links from data (menu items, breadcrumbs, cards, rows, tiles, form actions of blocks) are checked: a `javascript:`, `vbscript:` or `data:` link is never written and the item becomes text or a button. A `href` you pass straight to a component (button, link card, pagination, toast action …) is written as given: pass only URLs you trust.

| Component | Props, models and slots |
| --- | --- |
| [OcAccordion](./components/accordion.md), `OcAccordionItem` | Accordion: `name` (shared by the items, same name = exclusive); item: `title` (or `title` slot), `v-model:open` |
| [OcAccordionAccent](./components/accordion-accent.md) | `accent` blue \| cyan \| green \| orange \| red \| violet \| yellow, `tone` success \| warning \| danger, `flush`, `name`; default slot = `OcAccordionItem`s |
| [OcAffixInput](./components/affix-input.md) | (model) string, `variant` currency \| percent \| email, `prefix`, `suffix`, `alignEnd`, `error`; slots `prefix`, `suffix` |
| [OcAlert](./components/alert.md) | `variant` info \| success \| warning \| danger, `title`, default slot = description |
| [OcAlertDialog](./components/alert-dialog.md) | `v-model:open`, `type` success \| error \| warning \| info \| question, `title`, `message`, `confirmLabel`, `cancelLabel`, `confirmVariant`; emits `confirm`, `cancel`; slots `icon`, `title`, default, `footer` |
| [OcAlphaTabs](./components/alpha-tabs.md) | (model) letter (default `all`), `letters`, `available`, `href`, `allLabel`, `wrap`, `size` sm, `plain` |
| [OcAspectRatio](./components/aspect-ratio.md) | `ratio` square \| photo \| portrait \| wide \| number \| string, `center`; default slot |
| [OcAttachment](./components/attachment.md), `OcAttachmentImage`, `OcAttachmentThumb`, `OcAttachmentList` | `name`, `size`, `type` pdf \| doc \| sheet \| zip \| image, `href`, `state` uploading \| error, `progress`; emits `remove`; list: `items`, `stack` |
| [OcAvatar](./components/avatar.md), `OcAvatarGroup` | `size` sm \| md \| lg \| xl, `src`, `alt`, default slot = initials |
| [OcBackLink](./components/back-link.md) | `href`, default slot |
| [OcBadge](./components/badge.md) | `variant` default \| secondary \| outline \| destructive \| success \| warning \| info |
| [OcBarcodeInput](./components/barcode-input.md) | (model) string, `label`, `emptyText`, `error`; slot `preview` |
| [OcBreadcrumb](./components/breadcrumb.md) | `items` [{ label, href }] (last = current page), `label` |
| [OcBrowserFrame](./components/browser-frame.md) | `url`, `src`, `alt`, `caption`, `minimal`, `dark`, `tilt`, `ratio`; slots `actions`, default, `caption` |
| [OcBusyOverlay](./components/busy-overlay.md) | `v-model:open`, `title`, `text`, `progress`, `label`; default slot |
| [OcButton](./components/button.md) | `variant` default \| secondary \| outline \| ghost \| link \| destructive \| success \| gradient \| glass, `size` xs \| sm \| md \| lg, `icon`, `pill`, `href` (renders a link), `type` |
| [OcButtonGroup](./components/button-group.md), `OcButtonGroupText` | `vertical`, `label`; default slot = buttons |
| [OcCard](./components/card.md) | `title`, `description`, `size` md \| sm; slots `header`, default (content), `footer`; `accent`, `inactive`, slot `band` |
| [OcCardBand](./components/card.md#accent) | `title`, `description`; slots `start`, default (in the `band` slot of OcCard) |
| [OcChartLine](./components/chart-line.md) | `series` [{ name, values, dashed }], `labels`, `xLabels`, `variant` line \| area \| spark, `title`, `value`, `max`, `dots` |
| [OcChatComposer](./components/chat-composer.md) | (model) text, `placeholder`, `hint`, `inline`, `sendOnEnter`, `disabled`; emits `send`; slot `tools` |
| [OcCheckbox](./components/forms.md) | `type` checkbox \| radio, `value`, `label`, (model) boolean \| array \| selected value |
| [OcChecklist](./components/checklist.md) | `items` [{ title, hint, done }], `card`, `label`; slot `action` ({ item }) |
| [OcChipFilter](./components/chip-filter.md) | (model) string \| string[], `options` [{ value, label, count, disabled }], `multiple`, `size` sm \| md, `scroll` |
| [OcCodePlate](./components/code-plate.md) | default slot = the code, `caption`, `mode` test \| live \| both, `labels`, `size` sm \| md |
| [OcCollapsible](./components/collapsible.md) | `title`, `dense`, `v-model:open`; slots `icon`, `title`, default; `plain` |
| [OcColorField](./components/color-field.md) | (model) color string, `pickerLabel`, `valueLabel` |
| [OcColorSelect](./components/color-select.md) | (model) value, `options` [{ value, label, color, disabled }], `list`, `size` sm \| md, `name` |
| [OcColumnMenu](./components/column-menu.md) | `columns` [{ label, visible, locked }], `triggerLabel`, `title`, `resetLabel`; emits `toggle`; default slot = table |
| [OcCombobox](./components/combobox.md) | (model) value, `options` [{ value, label, icon?, disabled? }], `label`, `placeholder`, `icon`, `emptyText`, `name`; slot `option` |
| [OcCommand](./components/command.md) | `items` [{ label, value, group, shortcut, disabled }], `v-model:query`, `placeholder`, `label`, `emptyText`; emits `select` |
| [OcConfirmDialog](./components/confirm-dialog.md) | `v-model:open`, `type`, `title`, `message`, `confirmWord`, `confirmLabel`, `cancelLabel`, `discardLabel`; emits `confirm`, `cancel`, `discard` |
| [OcCookieConsent](./components/cookie-consent.md) | `categories` [{ name, label, text, required }], `title`, `policyHref`, `policyLabel`, `okLabel` (the single button without categories), `customizeLabel`, `necessaryLabel`, `selectedLabel`, `allLabel`, `openLabel` (an empty string hides the reopen button), `bar`, `manual`, `storageKey`; emits `consent`; slot `text` |
| [OcCopyField](./components/copy-field.md) | `value`, `label`, `buttonLabel`; emits `copy` |
| [OcCounter](./components/counter.md) | `to`, `suffix`, `onView` |
| [OcDataTable](./components/data-table.md) | `columns` [{ key, header, numeric, sortable, hideable }], `rows` [{ key, cells, status, href }], `pageSize`, `selectable`, `draggable`, `filters` |
| [OcDecimalInput](./components/decimal-input.md) | (model) number \| null, `locale`, `decimals`, `unit`, `alignStart`, `error` |
| [OcDefinitionList](./components/definition-list.md) | `title`, `description`, `rows` [{ term, detail }]; slots `title`, `description`, default, `footer` |
| [OcDocViewer](./components/doc-viewer.md) | `items` [{ label, meta, src, type pdf \| video \| image, download }], `openText`, `downloadText` |
| [OcDropdown](./components/dropdown.md) | `label` (default trigger button), slot `trigger` ({ id }), default = menu; parts `OcDropdownLabel`, `OcDropdownItem` (`href` = link), `OcDropdownSeparator` |
| [OcDropzone](./components/dropzone.md) | (model) File[], `accept`, `multiple`, `disabled`, `hint`; slots `icon`, default, `hint` |
| [OcEmojiPicker](./components/emoji-picker.md) | `groups` [{ label, emojis }], `inline`, `triggerLabel`; emits `select` (emoji); slot `trigger` |
| [OcEmptyState](./components/empty-state.md) | `icon`, `title`, `text`; slots `icon`, `title`, default, `actions` |
| [OcEntityCard](./components/entity-card.md) | `title`, `eyebrow`, `description`, `src` / `glyph`, `facts` [[label, value]], `stacked`, `size` sm \| md; slots `media`, default, `footer` |
| [OcFactList](./components/fact-list.md) | `items` [{ label, value }], `plain`, `compact`, `stacked`, `accent`; default slot |
| [OcFilterCounts](./components/filter-counts.md) | (model) value, `options` [{ value, label, count, hint, tone }], `compact`, `name` |
| [OcFlipCard](./components/flip-card.md) | `v-model:flipped`, `trigger` toggle \| hover \| manual, `vertical`; slots `front`, `back` |
| [OcFormField](./components/forms.md) | `label`, `description`, `error`, `for`, `horizontal`; scoped slot { id, describedBy, invalid } |
| [OcGreeting](./components/greeting.md) | `name`, `date`, `timeOfDay` morning \| afternoon \| evening, `words`, `locale`, `hideDate`, `eyebrow`; slots `icon`, `actions` |
| [OcHeading](./components/heading.md) | `title`, `description`, `size` md \| sm, `as` h1 \| h2 \| h3 \| h4 |
| [OcHoverCard](./components/hover-card.md) | `label`, `href`, `top`, `small`; slots `trigger`, default = card content |
| [OcImageZoom](./components/image-zoom.md) | `v-model:zoom`, `src`, `alt`, `levels`, `ratio`; default slot = own media |
| [OcInput](./components/forms.md), `OcTextarea`, `OcSelect`, `OcInputGroup` | (model) value; `error` (error class + `aria-invalid`); Select: `options` (strings or { value, label, disabled }); InputGroup: `prefix`, `suffix` (or slots) |
| [OcItem](./components/item.md), `OcItemGroup`, `OcItemSeparator` | `variant` default \| outline \| muted, `size` sm \| md, `title`, `description`, `href`, `interactive`; slots `media`, default, `actions`, `header`, `footer` |
| [OcKbd](./components/kbd.md), `OcKbdGroup` | default slot = key; group: `keys`, `separator` |
| [OcLabel](./components/label.md) | `for`, `required`, `inline`, `muted`; default slot |
| [OcLanguageMenu](./components/language-select.md#menu-flags) | (model) value, `options` [{ value, label, code?, flag?, href? }], `show` code \| name, `compact`, `ghost`, `label` |
| [OcLanguageSelect](./components/language-select.md) | (model) value, `options` [{ value, label }], `currency`, `ghost`, `icon`; slot `icon` |
| [OcLauncherCard](./components/launcher-card.md) | `title`, `description`, `footer`, `href`, `current`, `disabled`; slots `icon`, `title`, `description`, `footer` |
| [OcLightbox](./components/lightbox.md) | `v-model:open`, `images` [{ src, alt, caption, thumb }], `title`, `thumbnails`; slot `caption` |
| [OcLinkArrow](./components/link-arrow.md) | `href`, `direction` forward \| back \| external, `tone` default \| accent \| muted, `size` sm \| default \| lg; default slot |
| [OcListToolbar](./components/list-toolbar.md) | `v-model:view`, `views` [{ value, label }], `count`, `sticky`, `bordered`; slots `search`, `view-icon`, `actions` |
| [OcLogo](./components/logo.md) | `src`, `alt`, `fit` contain \| box, `plate` auto \| light \| dark \| both \| none, `height`, `max-width` |
| [OcMarquee](./components/marquee.md) | `items` string[], `reverse`, `speed` default \| slow \| fast, `plain`, `noFade`, `label` |
| [OcMediaCard](./components/media-card.md) | `title`, `href`, `meta`, `avatar`, `thumb` (OcMediaThumb props), `compact`; slots `avatar`, `meta`, `menu` |
| [OcMediaRow](./components/media-row.md) | `title`, `href`, `meta`, `thumb`, `current`; slots `meta`, `menu` |
| [OcMediaThumb](./components/media-thumb.md) | `src`, `alt`, `href`, `duration`, `badge`, `live`, `progress`, `watched`, `ratio` video \| square \| portrait |
| [OcMessage](./components/message.md), `OcMessageList` | `direction` in \| out, `sender`, `time`, `status` sent \| read \| failed, `text`, `quote`, `attachments`, `actions`; emits `action`; list: `items`, `log` |
| [OcMessageThread](./components/message-thread.md) | `title`, `participants`, `status`, `menu`, `messages`, `busy`, `tools`, `onSend`, `plain`; emits `menu`, `tool`; slots `back`, default |
| [OcModal](./components/modal.md) | `v-model:open`, `title`, `description`, `size` sm \| md \| lg \| xl \| full, `closedby`; slots `header`, default (body), `footer` ({ close }) |
| [OcModeBadge](./components/mode-badge.md) | `mode` test \| live \| both, `size` sm \| md \| lg, `labels` |
| [OcNavmenu](./components/navmenu.md), `OcNavmenuList` | `items` [{ label, href, current, children, heading }], `label`; List renders the bare `<ul>` without the `<nav>` |
| [OcNextTeaser](./components/next-teaser.md) | `href`, `label`, `name`, `tagline`, `prev`; slots `mark`, `name`, `tagline` |
| [OcNumberInput](./components/number-input.md) | (model) number \| null, `min`, `max`, `step`, `size` sm \| md, `block`, `error`, `disabled` |
| [OcOtpInput](./components/otp-input.md) | (model) code, `length`, `invalid`, `numeric`; emits `complete` |
| [OcPageHeader](./components/page-header.md) | `title`, `subtitle`, `level` 1 \| 2 \| 3, `bordered`, `sticky`, `size` sm; slots `back`, `title`, `subtitle`, `meta`, `actions` |
| [OcPagination](./components/pagination.md) | (model) current page, `pages`, `hrefFor`, `label` |
| [OcPasswordInput](./components/password-input.md) | (model) value, `showLabel`, `hideLabel`, `toggleLabel`; attributes go to the input |
| [OcPasswordRequirements](./components/password-requirements.md) | `password`, `rules` [{ label, test }], `inline`, `hideWhenEmpty` |
| [OcPhoneInput](./components/phone-input.md) | (model) number string, `countries` [{ dial, label }], `defaultDial`, `size` sm \| md, `error`, `disabled` |
| [OcPopover](./components/popover.md) | `label`, `title`, `text`, `size` sm \| md \| lg; slot `trigger` ({ id }), default |
| [OcPriceCard](./components/price-card.md) | `name`, `description`, `monthly` / `yearly` { amount, period, was, note }, `defaultPeriod`, `features`, `featured`, `discount`; slots `features`, `cta` |
| [OcProductMark](./components/product-mark.md) | `size` sm \| default \| lg \| xl, `accent` blue \| cyan \| green \| orange \| red \| violet \| yellow, `soft`, `glow`, `cover`; default slot |
| [OcProgress](./components/progress.md) | `value`, `max`, `variant` default \| success \| warning \| danger, `label` |
| [OcProjectCard](./components/project-card.md) | `href`, `name`, `type`, `meta`, `more`, `image`, `imageAlt`, `flat`; slots `type`, `name`, `meta`, `more` |
| [OcProse](./components/prose.md) | `size` sm \| md \| lg, `full`, `as` article \| div \| section; default slot = plain HTML |
| [OcRadio](./components/radio.md), `OcRadioGroup` | (model) selected value; Radio: `value`, `description`, `card`, `disabled`; group: `legend`, `options`, `name`, `row`, `card` |
| [OcRecoveryCodes](./components/recovery-codes.md) | `codes`, `title`, `warning`, `copyLabel`, `downloadLabel`, `filename`; emits `copy`, `download`; slot `actions` |
| [OcScrollArea](./components/scroll-area.md) | `horizontal`, `shadows`, `label`; default slot |
| [OcSegmented](./components/segmented.md) | (model) value, `options` [{ value, label }], `label`, `block`, `size` md \| sm |
| [OcSeparator](./components/separator.md) | `vertical`, `strong`, `label` (or default slot) |
| [OcSeverityCard](./components/severity-card.md) | `v-model:open`, `level` low \| medium \| high \| critical, `title`, `tags`, `levelLabel`, `resolved`, `name`; slots `icon`, default, `actions` |
| [OcSheet](./components/sheet.md) | `v-model:open`, `side` right \| left \| top \| bottom, `wide`, `title`, `description`; slots `header`, default, `footer` ({ close }); `glass`, `inset`, `footer-panel` |
| [OcSidebar](./components/sidebar.md) | `collapsed`, `right`, `floating`, `label`; slots `header`, default, `footer`; parts `OcSidebarGroup` (`label`), `OcSidebarMenu`, `OcSidebarMenuButton` (`href`, `current`, `disabled`, `large`, `badge`, slot `icon`), `OcSidebarCollapsible` (`v-model:open`, `label`), `OcSidebarSeparator` |
| [OcSidebarMeta](./components/sidebar.md#meta) | `brand`, `version`, `copyright` (in the `footer` slot of OcSidebar) |
| [OcSkeleton](./components/skeleton.md) | `variant` text \| title \| circle \| rect |
| [OcSlider](./components/slider.md) | (model) number, `min`, `max`, `step`, `vertical` |
| [OcSortableRow](./components/sortable-row.md) | `gripLabel`, `dragging`, `drop` before \| after, `locked`, `grabbed`; emits `grip-keydown`; default slot = cells |
| [OcSpinner](./components/spinner.md) | `size` sm \| md \| lg \| xl, `color` primary \| muted, `label` |
| [OcStackCard](./components/stack-card.md) | `title`, `href`, `meta`, `count`, `panel`, `thumb` (OcMediaThumb props); slots `count`, `meta` |
| [OcStackList](./components/stack-list.md) | `items` (string or { label, icon }), `neutral`, `size` default \| sm |
| [OcStatCard](./components/stat-card.md) | `value`, `label`, `trend`, `trendDirection` up \| down, `tone` default \| accent \| success \| warning, `stripe`, `href`, `button`; slot `icon` |
| [OcStepper](./components/stepper.md) | (model) active index, `steps` [{ label, meta }], `horizontal`, `label` |
| [OcSwitch](./components/forms.md) | (model) boolean; attributes go to the input |
| [OcTable](./components/table.md) | `columns` [{ key, label, sortable, numeric, width }], `rows`, `rowKey`, `caption`, `striped`, `compact`, `borderless`, `sticky`, `selectable`, `v-model:selected`, `v-model:sort` ({ key, direction }); slots `cell-<key>`, `actions`, `empty` |
| [OcTableActions](./components/table-actions.md) | `menuLabel` (turns on the overflow menu); default slot = icon actions or menu items |
| [OcTableCompact](./components/table-compact.md) | `columns` [{ key, label, numeric, wrap }], `rows`, `footer`, `bordered`, `plain`; slot `cell` |
| [OcTabs](./components/tabs.md) | (model) active value, `tabs` [{ label, value }]; one slot per tab value renders its panel |
| [OcTagInput](./components/tag-input.md) | (model) string[], `suggestions`, `placeholder`, `label` |
| [OcTerminalLog](./components/terminal-log.md) | `lines` [{ level info \| success \| warn \| error \| debug, message, time }], `title`, `status`, `prompt`, `height`, `autoScroll` |
| [OcThemeSwitch](./components/theme-switch.md) | (model) system \| light \| dark, `options`, `as` fieldset \| div, `label` |
| [OcTimeInput](./components/time-input.md) | (model) HH:mm, `slots`, `error`, `placeholder` |
| [OcTimeline](./components/timeline.md) | `items` [{ date, dateTime, title, text, current }], `size` default \| lg, `accent` |
| [OcToast](./components/toast.md), `OcToastContainer`, `useToast` | Toast: `variant` success \| error \| warning \| info, `title`, `description`, `dismissible`; emits `dismiss`. Container: `position` bottom \| top, `static`. `useToast()`: `push({ title, description, variant, duration })`, `success`, `error`, `warning`, `info`, `dismiss(id)`, `clear()` |
| [OcToggle](./components/toggle.md), `OcToggleGroup` | (model) boolean, `value`, `variant` default \| outline, `size` sm \| md \| lg, `icon`; group: (model) string \| string[], `type` single \| multiple, `spaced` |
| [OcToggleField](./components/toggle-field.md) | (model) boolean, `label`, `description`, `card`, `reverse`; slots `label`, `description` |
| [OcTooltip](./components/tooltip.md) | `text`, default slot = the element it describes |
| [OcTopProgress](./components/top-progress.md) | `active`, `value`, `max`, `tone` default \| success \| warning \| danger \| brand, `large`, `static`, `fadeMs` |
| [OcTree](./components/tree.md) | `items` [{ label, href, count, children, open, current }], `head`, `quiet`, `flush`; slots `icon`, `actions`, `head-actions` |
| [OcUpgradeBanner](./components/upgrade-banner.md) | `title`, `plan`, `text`, `usage` { label, value, max }, `premium`, `compact`, `dismissible`; emits `dismiss`; slots `icon`, default, `actions` |
| [OcUser](./components/user.md) | `name`, `email`, `initials`, `src`, `avatarSize`; slot `avatar` |
| [OcVersionBanner](./components/version-banner.md) | `version`, `short`, `actionLabel`, `onReload`, `tone` warning \| info \| success, `floating`; default slot = text |

## Blocks

Page sections are exported as `OcBlock*` components. Repeating parts are data props, free-form parts are slots. The blocks render structure only: they carry no demo content. Blocks marked Pro come from `@birdycom/omniaui-pro-vue` ([OmniaUI Pro](https://omniaui.eu/ui/pro)): `import { OcBlockCmsDashboard } from "@birdycom/omniaui-pro-vue"`.

| Block | Props, models and slots |
| --- | --- |
| [OcBlockAboutTimeline](https://omniaui.eu/ui/blocks/about-timeline) | `eyebrow`, `title`, `highlight`, `timeline` [{ date, title, text, current }], `image`, `imageAlt`, `reverse`; slots `badge`, `title`, default |
| [OcBlockAppHeader](https://omniaui.eu/ui/blocks/app-header) | `toggleFor`, `toggleLabel`, `navItems` [{ label, href, current }], `navLabel`, `title`; slots `toggle`, `nav`, `actions` |
| [OcBlockAppShell](https://omniaui.eu/ui/blocks/app-shell) | `v-model:collapsed`, `toggleId`, `height`; slots `sidebar`, `header`, `breadcrumbs`, default = content |
| [OcBlockAuthSplit](https://omniaui.eu/ui/blocks/auth-split) | `title`, `subtitle`, `quote`, `quoteAuthor`, `submitLabel`, `action`, `method`; emits `submit`; slots `logo`, `quote`, default (fields), `row`, `submit`, `footer` |
| [OcBlockAuth](https://omniaui.eu/ui/blocks/auth) | `title`, `subtitle`, `divider`; slots default (fields), `actions`, `social`, `footer` |
| [OcBlockChatInbox](https://omniaui.eu/ui/blocks/chat-inbox) Pro | `conversations` [{ id, name, initials, subject, preview, unread, messages }], `selected`, `onSend`, `title`, `searchPlaceholder`; emits `select` |
| [OcBlockCmsDashboard](https://omniaui.eu/ui/blocks/cms-dashboard) Pro | `brand`, `nav` [{ label, items }], `user`, `title`, `flash`, `tiles`, `recent`, `recentColumns`, `height`; slots `sidebar`, default |
| [OcBlockContactGrid](https://omniaui.eu/ui/blocks/contact-grid) | `eyebrow`, `title`, `lead`, `cards` [{ title, lines: [{ text, href }], icon, accent, address }], `plain` |
| [OcBlockCta](https://omniaui.eu/ui/blocks/cta) | `title`, `text`; slot `actions` |
| [OcBlockDashboardStats](https://omniaui.eu/ui/blocks/dashboard-stats) Pro | `items` [{ label, value, delta, trend up \| down \| flat, note, icon }]; slot `icon` |
| [OcBlockDataTable](https://omniaui.eu/ui/blocks/data-table) | `title`, `description`, `selectedCount`; slots `actions`, `toolbar`, `bulk`, default (an OcTable), `footer` |
| [OcBlockFaq](https://omniaui.eu/ui/blocks/faq) | `eyebrow`, `title`, `lead`, `items` [{ question, answer }], `openIndex`, `split`, `name`; slots `lead`, default, `more` |
| [OcBlockFeatures](https://omniaui.eu/ui/blocks/features) | `title`, `description`, `items` [{ icon, title, text }] |
| [OcBlockFooter](https://omniaui.eu/ui/blocks/footer) | `columns` [{ title, links }], `copyright`, `credit`; slots `bottom-start`, `bottom-end` |
| [OcBlockFormBuilder](https://omniaui.eu/ui/blocks/form-builder) Pro | `v-model:fields` [{ id, label, name, type, required, options }], `types`, `title`, `subtitle`, `previewHref`; emits `change`, `save`; slot `actions` |
| [OcBlockFormPage](https://omniaui.eu/ui/blocks/form-page) | `cancelLabel`, `submitLabel`, `action`, `method`; emits `submit`, `cancel`; slots default (OcCollapsible sections), `actions` |
| [OcBlockHeroCode](https://omniaui.eu/ui/blocks/hero-code) | `eyebrow`, `title`, `highlight`, `titleEnd`, `lead`, `code`, `codeTitle`; slots `title`, `lead`, `actions`, `visual` |
| [OcBlockHeroOrbit](https://omniaui.eu/ui/blocks/hero-orbit) | `eyebrow`, `title`, `highlight`, `titleEnd`, `lead`, `marks` [{ glyph, accent }], `code`, `codeTitle`, `duration`; slots `title`, `lead`, `actions`, `center` |
| [OcBlockHeroSplit](https://omniaui.eu/ui/blocks/hero) | `title`, `text`; slots `actions`, `visual` |
| [OcBlockHero](https://omniaui.eu/ui/blocks/hero) | `badge`, `title`, `text`; slot `actions` |
| [OcBlockHubLauncher](https://omniaui.eu/ui/blocks/hub-launcher) Pro | default slot = `OcLauncherCard` tiles |
| [OcBlockMasonryGallery](https://omniaui.eu/ui/blocks/masonry-gallery) Pro | `title`, `lead`, `categories`, `items` [{ title, meta, category, image, size tall \| square \| wide }], `allLabel`, `lightboxTitle` |
| [OcBlockMediaManager](https://omniaui.eu/ui/blocks/media-manager) Pro | `title`, `hint`, `documents`, `videos`, `photos`, `labels`, `dropzones`; emits `upload` (kind, files), `delete` |
| [OcBlockModuleHeader](https://omniaui.eu/ui/blocks/module-header) | `title`, `intro`; slots `icon`, `meta`, `actions` |
| [OcBlockOnboardingChecklist](https://omniaui.eu/ui/blocks/onboarding-checklist) Pro | `title`, `description`, `items` [{ title, hint, done, href }], `actionLabel`; slots `icon`, `action`; progress is derived |
| OcBlockPageHero | `eyebrow`, `title`, `text`; slot `actions` |
| [OcBlockPortfolioGrid](https://omniaui.eu/ui/blocks/portfolio-grid) | `eyebrow`, `title`, `highlight`, `lead`, `projects` (OcProjectCard props + `accent`), `two`; slots `link`, default |
| [OcBlockPricing](https://omniaui.eu/ui/blocks/pricing) | `title`, `description`, `plans` [{ name, description, price, period, features, cta, featured, href }] (`href`: the action becomes a link; a `javascript:`, `vbscript:` or `data:` link stays the button. React names the label `action`, Vue `cta`); emits `select`; slot `action` |
| [OcBlockProcess](https://omniaui.eu/ui/blocks/process) | `eyebrow`, `title`, `highlight`, `steps` [{ title, text }], `marquee` string[] |
| [OcBlockProductGrid](https://omniaui.eu/ui/blocks/product-grid) | `eyebrow`, `title`, `highlight`, `products` [{ name, tagline, summary, tag, icon, accent, href, more }] |
| [OcBlockProfileHeader](https://omniaui.eu/ui/blocks/profile-header) | `name`, `meta`, `bio`, `initials`, `banner`, `tabs` [{ label, href, current }], `compact`, `headingLevel` 1 \| 2; slots `avatar`, `bio`, `actions` |
| [OcBlockServicesTabs](https://omniaui.eu/ui/blocks/services-tabs) Pro | `eyebrow`, `title`, `lead`, `services` [{ name, icon, media, text, points, actions, documents }], `docsTitle`, `name`; slot `lead` |
| [OcBlockSettingsPage](https://omniaui.eu/ui/blocks/settings-page) Pro | `nav` [{ label, href, active }]; parts `OcBlockSettingsSection` (`title`, `description`, slot `actions`), `OcBlockSettingsRow` (`title`, `hint`, `danger`) |
| [OcBlockShowcase](https://omniaui.eu/ui/blocks/showcase) | `eyebrow`, `title`, `highlight`, `projects` [{ name, summary, tag, accent, href, background, image, more }] |
| [OcBlockSiteFooter](https://omniaui.eu/ui/blocks/site-footer) | `about`, `columns` [{ title, links }], `contact` { title, lines }, `copyright`, `credit`; slots `brand`, `bottom-start`, `bottom-end` |
| [OcBlockSiteHeader](https://omniaui.eu/ui/blocks/site-header) | `items` [{ label, href, current }], `homeHref`; slots `brand`, `nav`, `cta` |
| [OcBlockSpotlight](https://omniaui.eu/ui/blocks/spotlight) | `accent`, `badge`, `icon`, `title`, `tagline`, `lead`, `ctaLabel`, `ctaHref`, `modules` [{ icon, label }]; slot `cta` |
| [OcBlockStatsCounter](https://omniaui.eu/ui/blocks/stats) | `items` [{ to, suffix, label }] |
| [OcBlockStats](https://omniaui.eu/ui/blocks/stats) | `items` [{ value, label }] |
| [OcBlockStatusPage](https://omniaui.eu/ui/blocks/status-page) Pro | `code`, `title`, `text`, `detail`, `quote`, `logoHref`, `actions` ([{ label, href, variant }], or the slot), `maintenance`, `full`; slots `logo`, `title`, default, `detail`, `actions`, `help` |
| [OcBlockTeamList](https://omniaui.eu/ui/blocks/team-list) | `members` [{ name, email, initials, role, roleVariant, actions: [{ label, href, separator }] }]; emits `action`; slot `meta` |
| [OcBlockTwoFactor](https://omniaui.eu/ui/blocks/two-factor) | (model) code, `setupKey`, `recoveryCodes`, `length`; emits `submit` (code); slot `qr` |
| [OcBlockWatchLayout](https://omniaui.eu/ui/blocks/watch-layout) Pro | `title`, `stats`, `description`, `sideTitle`, `related` [{ title, href, meta, duration, thumb }], `stacked`; slots `player`, `channel`, `actions` |
| [OcBlockWizardDialog](https://omniaui.eu/ui/blocks/wizard-dialog) | `v-model:open`, `v-model:step`, `steps` [{ label }], `backLabel`, `nextLabel`, `finishLabel`; emits `finish`; slots `step-<index>` or default ({ step, index }) |
| [OcBlockTypePicker](https://omniaui.eu/ui/blocks/type-picker) | `v-model` (picked value), `title`, `text`, `options` [{ value, label, hint, category, disabled }], `categories`, `search`, `emptyText`, `noItemsText` (text without options); slots `preview` ({ option }), `footer` |
| [OcBlockContentBlocks](https://omniaui.eu/ui/blocks/content-blocks) | `title`, `meta`, `items` [{ id, type, icon, color, peek, open, locked }]; emits `move` (id, to), `remove` (id); slots `nav`, `actions`, `block` ({ item }), `add` |
| [OcBlockRouteSteps](https://omniaui.eu/ui/blocks/route-steps) | `title`, `count`, `steps` [{ id, name, meta, kind, numbered, icon, color, status, statusTone }], `selected`, `kinds`, `search`, `actions`, `emptyText`, `noItemsText` (text without steps); emits `select`, `move`, `duplicate`, `remove`; slots `thumb` ({ step }), `footer` |
| [OcBlockRouteProgress](https://omniaui.eu/ui/blocks/route-progress) | `title`, `meta`, `score`, `done`, `total`, `next` { title, sub, meta, icon, tone }, `steps` [{ name, sub, value, marker, state }]; emits `next`, `step` (index) |
| [OcBlockStepView](https://omniaui.eu/ui/blocks/step-view) | `v-model:answer`, `title`, `place`, `task`, `number`, `question` { kicker, text, options, sendLabel, hint }; emits `send`; slots `back`, `distance`, `picture`, `badges`, default (text), `blocks` |

## Source & further reading

- **Package**:`packages/vue`with README and tests (Vitest + Vue Test Utils);`scripts/generate-index.mjs`writes the exports,`vite build`and`vue-tsc`build`dist`with types.
- **Reference**:[Components](./components.md)and[Blocks](https://omniaui.eu/ui/blocks)document every class and modifier.
- **Vue**:[vuejs.org](https://vuejs.org/)·[documentation](https://vuejs.org/guide/introduction.html)·[API reference](https://vuejs.org/api/)
- **Inertia**(the React and Vue starter kits):[inertiajs.com](https://inertiajs.com/)(the site is the documentation)
- **Laravel**:[laravel.com](https://laravel.com/)·[documentation](https://laravel.com/docs)·[official starter kits](https://laravel.com/docs/starter-kits)
- **Other flavours**:[Laravel (Blade and Livewire)](./frameworks-laravel.md),[React](./frameworks-react.md), and the[starter kits](./starter-kits.md).
