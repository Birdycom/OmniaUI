# React

Source: https://omniaui.eu/ui/frameworks-react (version 0.19.11)

`@birdycom/omniaui-react` wraps every component and block in a typed React function component. The markup and classes are exactly the ones in the HTML snippets; the CSS packages own all styling. Props map to modifiers (`variant`, `size`, boolean flags), slots become `children` and named props (`title`, `description`, `actions`, `footer`). Works with React 18 and 19, including server components (interactive files carry `"use client"`).

## Start with a starter kit

The [React starter kit](./starter-kits.md) is a complete Laravel + Inertia app (sign-in, two-factor, passkeys, settings) built with these React components: one `laravel new` command, no Tailwind or Radix.

## Installation

Install the React package next to the stylesheets it renders for. React and React DOM are peer dependencies (version 18 or newer).

```shell
npm install @birdycom/omniaui-react @birdycom/omniaui @birdycom/omniaui-blocks react react-dom
```

- **Required CSS**:`omnia_main.css`,`oc-layout-module.css`,`oc-components.css`, plus`oc-blocks.css`when you use blocks.
- **Only the CSS you use**: with the OmniaCSS PostCSS plugin (`@omniaui;`) you list only your own files under`content`. The plugin reads which components you import from`@birdycom/omniaui-react`(`import { PriceCard } from "@birdycom/omniaui-react"`), scans their source in`node_modules`and the components they use themselves, on every build. Class names built in code (`oc-price-card__price--${kind}`) stay. Turn it off with`wrappers: false`.
- **Copy mode**: the package ships its`src/`folder too. Copy`src/components/Button.tsx`(and`src/utils.ts`,`src/hooks.tsx`) into your project to own the code, or import from`@birdycom/omniaui-react/src/components/Button`.
- **Manifest**:`@birdycom/omniaui-react/manifest.json`lists every item as`{ name, kind, file, snippet }`and points to the matching HTML snippet.

## Usage

Import components and blocks from the package root. Refs are forwarded, extra props are spread on the root element and `className` is merged with the component classes.

### Buttons, cards and form fields

```js
import { Button, Card, CardHeader, CardTitle, CardContent, CardFooter, FormField, Input } from "@birdycom/omniaui-react";

export function CreateProject() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Create project</CardTitle>
      </CardHeader>
      <CardContent>
        <FormField label="Name" description="Shown in the sidebar.">
          <Input placeholder="My project" />
        </FormField>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Cancel</Button>
        <Button size="sm">Deploy</Button>
      </CardFooter>
    </Card>
  );
}
```

### Dialogs: the open prop

`Modal`, `AlertDialog`, `Sheet` and `BlockWizardDialog` render a native `<dialog>`. The `open` prop is synced to `showModal()` / `close()` in an effect; Escape and backdrop clicks come back through `onOpenChange(false)`. Use `defaultOpen` for uncontrolled usage and `ModalClose` for buttons that close the dialog.

```js
const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Open modal</Button>
<Modal
  open={open}
  onOpenChange={setOpen}
  title="Are you sure?"
  description="This action cannot be undone."
  footer={<>
    <ModalClose variant="outline">Cancel</ModalClose>
    <ModalClose variant="destructive">Delete</ModalClose>
  </>}
/>
```

### Toasts: ToastProvider and useToast

Wrap your app once in `ToastProvider`; it keeps the queue, renders the fixed container and auto-dismisses after `duration` milliseconds (default 5000, `0` keeps the toast until dismissed).

```js
function SaveButton() {
  const { toast } = useToast();
  return (
    <Button onClick={() => toast({ variant: "success", title: "Contact saved", description: "Your changes are stored." })}>
      Save
    </Button>
  );
}

<ToastProvider><App /></ToastProvider>
```

### Wrapper logic built in

- **Command**: filters items from the search input (non-matching rows get`hidden`), keeps`aria-selected`on the active row, arrow keys and Enter.
- **PasswordInput**: show / hide button with`aria-pressed`.
- **CopyField**: clipboard copy with the 2 second`is-copied`feedback.
- **Dropdown, Popover, NavmenuDropdown**: native`popover`wired through`popovertarget`and a generated id.
- **Controlled or uncontrolled**:`OtpInput`,`Segmented`,`Tabs`,`TagInput`,`ThemeSwitch`,`ColorField`,`Collapsible`take`value`/`defaultValue`/`onChange`(or`open`/`defaultOpen`/`onOpenChange`).

## Components

Every component links to its CSS component page for the class reference. Sizes are `sm`, `md` (default, no class) and `lg`. Links from data (menu items, breadcrumbs, cards, rows, tiles, form actions of blocks) are checked: a `javascript:`, `vbscript:` or `data:` link is never written and the item becomes text or a button. A `href` you pass straight to a component (button, link card, pagination, toast action …) is written as given: pass only URLs you trust.

| Component | Main props |
| --- | --- |
| [Accordion](./components/accordion.md), `AccordionItem` | `title`, `name` (same name = exclusive), `open` |
| [AccordionAccent](./components/accordion-accent.md), `AccordionAccentMeta` | `accent` blue \| cyan \| green \| orange \| red \| violet \| yellow, `tone` success \| warning \| danger, `flush`; children = `AccordionItem` |
| [AffixInput](./components/affix-input.md) | `variant` currency \| percent \| email, `prefix`, `suffix`, `alignEnd`, `error`, input props |
| [Alert](./components/alert.md) | `variant` info \| success \| warning \| danger, `title`, children = description |
| [AlertDialog](./components/alert-dialog.md) | `open`, `defaultOpen`, `onOpenChange`, `type` success \| error \| warning \| info \| question, `icon`, `title`, `message`, `footer` |
| [AlphaTabs](./components/alpha-tabs.md) | `letters`, `available`, `value` / `defaultValue` / `onChange`, `href(letter)`, `allLabel`, `wrap`, `plain` |
| [Attachment](./components/attachment.md), `AttachmentImage`, `AttachmentThumb`, `AttachmentList` | `name`, `size`, `type` pdf \| doc \| sheet \| zip \| image, `href`, `state` uploading \| error, `progress`, `onRemove`; list: `items`, `stack` |
| [Avatar](./components/avatar.md), `AvatarGroup` | `size` sm \| md \| lg \| xl, `src`, `alt`, children = initials |
| [BackLink](./components/back-link.md) | anchor props |
| [Badge](./components/badge.md) | `variant` default \| secondary \| outline \| destructive \| success \| warning \| info |
| [BarcodeInput](./components/barcode-input.md) | `value` / `defaultValue` / `onChange`, `label`, `emptyText`, `error` |
| [Breadcrumb](./components/breadcrumb.md) | `items` [{ label, href }] (last = current page) |
| [BrowserFrame](./components/browser-frame.md) | `url`, `src`, `alt`, `caption`, `actions`, `minimal`, `dark`, `tilt`, `ratio` |
| [BusyOverlay](./components/busy-overlay.md) | `open` / `defaultOpen` / `onOpenChange`, `title`, `text`, `progress`, `label` |
| [Button](./components/button.md), `ButtonLink` | `variant` default \| secondary \| outline \| ghost \| link \| destructive \| success \| gradient \| glass, `size` xs \| sm \| md \| lg, `icon`, `pill`; `buttonClass()` returns the class string |
| [Card](./components/card.md) | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`; `accent`, `inactive`, part `CardBand` |
| [ChartLine](./components/chart-line.md) | `series` [{ name, values, dashed }], `labels`, `xLabels`, `variant` line \| area \| spark, `title`, `value`, `max`, `dots`, `format` |
| [ChatComposer](./components/chat-composer.md) | `value` / `defaultValue` / `onValueChange`, `onSend(text)`, `placeholder`, `tools`, `hint`, `inline`, `sendOnEnter` |
| [Checkbox](./components/forms.md), `Radio` | `label` (wraps the input in a label), input props |
| [Checklist](./components/checklist.md), `ChecklistItem` | `card`; item: `done`, `title`, `hint`, `action` |
| [ChipFilter](./components/chip-filter.md) | `options` [{ value, label, count, disabled }], `multiple`, `value` / `defaultValue` / `onChange`, `size` sm \| md, `scroll` |
| [CodePlate](./components/code-plate.md) | children = the code (img, svg, Barcode), `caption`, `mode` test \| live \| both, `labels`, `size` sm \| md |
| [Collapsible](./components/collapsible.md) | `title`, `icon`, `dense`, `open` / `defaultOpen` / `onOpenChange`; `plain` |
| [ColorField](./components/color-field.md) | `value` / `defaultValue`, `onChange(hex)`, `id`, `name` |
| [ColorSelect](./components/color-select.md) | `options` [{ value, label, color }], `value` / `defaultValue` / `onChange`, `name`, `list`, `size` sm \| md |
| [ColumnMenu](./components/column-menu.md) | `columns` [{ label, visible, locked }], `onColumnToggle`, `triggerLabel`, `title`, `resetLabel`, children = table |
| [Combobox](./components/combobox.md) | `options` [{ value, label, icon?, disabled? }], `value` / `defaultValue` / `onChange`, `label`, `placeholder`, `icon` (field icon), `emptyText`, `name` (hidden input) |
| [Command](./components/command.md) | `groups` [{ label, items: [{ id, label, shortcut, disabled, keywords }] }], `onSelect`, `query`, `placeholder`, `label` (name of the search input, default "Search commands"), `emptyText` |
| [ConfirmDialog](./components/confirm-dialog.md) | `open` / `defaultOpen` / `onOpenChange`, `type`, `title`, `message`, `confirmWord`, `onConfirm`, `onDiscard`, `confirmLabel`, `cancelLabel` |
| [CookieConsent](./components/cookie-consent.md) | `categories` [{ name, label, text, required }], `title`, `text`, `policyHref`, `policyLabel`, `okLabel` (the single button without categories), `customizeLabel`, `necessaryLabel`, `selectedLabel`, `allLabel`, `openLabel` (null hides the reopen button), `bar`, `manual`, `storageKey`, `onConsent` |
| [CopyField](./components/copy-field.md) | `value`, `label`, `buttonLabel`, `onCopy` |
| [Counter](./components/counter.md) | `to`, `suffix`, `onView` |
| [DataTable](./components/data-table.md) | `columns` [{ key, header, numeric, sortable, hideable }], `rows` [{ key, cells, status, href }], `pageSize`, `selectable`, `draggable`, `filters`, `onBulk` |
| [DecimalInput](./components/decimal-input.md) | `value` / `defaultValue` / `onValueChange` (number \| null), `locale`, `decimals`, `unit`, `error` |
| [DefinitionList](./components/definition-list.md) | `title`, `description`, `items` [{ term, detail }], `footer` |
| [DocViewer](./components/doc-viewer.md) | `items` [{ label, meta, src, type pdf \| video \| image, download }], `openText`, `downloadText` |
| [Dropdown](./components/dropdown.md) | `trigger`, `triggerProps`; parts `DropdownLabel`, `DropdownItem` (`href` = link), `DropdownSeparator`; `DropdownItem icon` |
| [Dropzone](./components/dropzone.md) | `icon`, `hint`, `onFiles`, `accept`, `multiple`, `disabled` |
| [EmojiPicker](./components/emoji-picker.md) | `groups` [{ label, emojis }], `onSelect(emoji)`, `inline`, `trigger`, `triggerLabel` |
| [EmptyState](./components/empty-state.md) | `icon`, `title`, `description`, `actions` |
| [EntityCard](./components/entity-card.md) | `title`, `eyebrow`, `description`, `src` / `glyph` / `media`, `facts` [[label, value]], `footer`, `stacked`, `size` sm \| md |
| [FactList](./components/fact-list.md) | `items` [{ label, value }], `plain`, `compact`, `stacked`, `accent` |
| [FilterCounts](./components/filter-counts.md) | `options` [{ value, label, count, hint, tone }], `value` / `defaultValue` / `onChange`, `name`, `compact` |
| [FlipCard](./components/flip-card.md) | `front`, `back`, `trigger` toggle \| hover \| manual, `flipped` / `defaultFlipped` / `onFlippedChange`, `vertical` |
| [FormField](./components/forms.md), `FieldGroup` | `label`, `description`, `error`, `horizontal`, `htmlFor`; wires ids and `aria-describedby` to a single child control |
| [Greeting](./components/greeting.md) | `name`, `date`, `timeOfDay` morning \| afternoon \| evening, `words`, `locale`, `hideDate`, `icon`, `actions` |
| [Heading](./components/heading.md) | `title`, `description`, `level` 1-4, `size` md \| sm |
| [Icon](./webicons.md) | `d` (24x24 path data) or children = shapes, SVG props |
| [ImageZoom](./components/image-zoom.md) | `src`, `alt`, `levels`, `defaultZoom`, `ratio` square \| photo, `media` |
| [Input](./components/forms.md), `Textarea`, `Select`, `InputGroup` | `error` (error class + `aria-invalid`); Select: `options`; InputGroup: `prefix`, `suffix` |
| [LanguageMenu](./components/language-select.md#menu-flags) | `options` [{ value, label, code?, flag?, href? }], `value` / `defaultValue` / `onChange`, `show` code \| name, `compact`, `ghost`, `label` |
| [LanguageSelect](./components/language-select.md) | `options` [{ value, label }], `value` / `defaultValue` / `onChange`, `currency`, `ghost`, `icon` |
| [LauncherCard](./components/launcher-card.md) | `icon`, `title`, `badge`, `description`, `footer`, `href`, `active`, `disabled` |
| [Lightbox](./components/lightbox.md) | `open` / `defaultOpen` / `onOpenChange`, `images` [{ src, alt, caption, thumb }], `title`, `thumbnails` |
| [LinkArrow](./components/link-arrow.md) | `direction` forward \| back \| external, `tone` default \| accent \| muted, `size` sm \| default \| lg, anchor props |
| [ListToolbar](./components/list-toolbar.md) | `search`, `count`, `views` [{ value, label, icon }], `view` / `defaultView` / `onViewChange`, `actions`, `sticky`, `bordered` |
| [Logo](./components/logo.md) | `src`, `alt`, `fit` contain \| box, `plate` auto \| light \| dark \| both \| none, `height`, `maxWidth`; `useLogoPlate`, `measureLogo` |
| [Marquee](./components/marquee.md) | `items`, `reverse`, `speed` default \| slow \| fast, `plain`, `noFade` |
| [MediaCard](./components/media-card.md) | `title`, `href`, `meta`, `avatar`, `thumb` (MediaThumb props), `menu`, `compact` |
| [MediaRow](./components/media-row.md), `MediaRowList` | `title`, `href`, `meta`, `thumb`, `current`, `menu`; list: `numbered` |
| [MediaThumb](./components/media-thumb.md) | `src`, `alt`, `href`, `duration`, `badge`, `live`, `progress`, `watched`, `ratio` video \| square \| portrait |
| [Message](./components/message.md), `MessageList`, `MessageDivider`, `MessageAttachments` | `direction` in \| out, `sender`, `avatar`, `time`, `status` sent \| read \| failed, `text`, `quote`, `attachments`, `actions`, `onAction`; list: `items`, `log` |
| [MessageThread](./components/message-thread.md) | `title`, `participants`, `status`, `menu` / `onMenu`, `messages`, `busy`, `composer`, `tools`, `onSend`, `back`, `plain` |
| [Modal](./components/modal.md), `ModalClose` | `open` / `defaultOpen` / `onOpenChange`, `title`, `description`, `footer`, `size` sm \| md \| lg \| xl \| full, `closeOnBackdrop` |
| [ModeBadge](./components/mode-badge.md) | `mode` test \| live \| both, `size` sm \| md \| lg, `labels` { test, live } |
| [Navmenu](./components/navmenu.md) | `Navmenu` (`label`), `NavmenuItem`, `NavmenuLink` (`current`), `NavmenuDropdown` (`label`) |
| [NextTeaser](./components/next-teaser.md) | `name`, `label`, `tagline`, `mark`, `prev`, anchor props |
| [NumberInput](./components/number-input.md) | `value` / `defaultValue` / `onChange` (number \| null), `min`, `max`, `step`, `size` sm \| md, `block`, `error` |
| [OtpInput](./components/otp-input.md) | `length`, `value` / `defaultValue` / `onChange`, `onComplete`, `invalid`, `alphanumeric` |
| [PageHeader](./components/page-header.md) | `title`, `subtitle`, `meta`, `back`, `actions`, `level` 1-3, `bordered`, `sticky`, `size` sm |
| [Pagination](./components/pagination.md) | `page`, `pageCount`, `onPageChange`, `hrefFor` |
| [PasswordInput](./components/password-input.md) | input props, `showLabel`, `hideLabel`, `error` |
| [PasswordRequirements](./components/password-requirements.md) | `password`, `rules` [{ label, test }] (default `defaultPasswordRules`), `inline`, `hideWhenEmpty` |
| [PhoneInput](./components/phone-input.md) | `value` / `defaultValue` / `onChange`, `countries` [{ dial, label }], `defaultDial`, `size` sm \| md, `error` |
| [Popover](./components/popover.md) | `trigger`, `triggerProps`, `size` sm \| md \| lg, `title`, `text` |
| [PriceCard](./components/price-card.md) | `name`, `description`, `monthly` / `yearly` { amount, period, was, note }, `defaultPeriod`, `features`, `cta`, `featured`, `discount` |
| [ProductMark](./components/product-mark.md) | `size` sm \| default \| lg \| xl, `accent` blue \| cyan \| green \| orange \| red \| violet \| yellow, `soft`, `glow`, `cover` |
| [Progress](./components/progress.md) | `value`, `max`, `variant` default \| success \| warning \| danger |
| [ProjectCard](./components/project-card.md) | `name`, `type`, `meta`, `more`, `image`, `imageAlt`, `flat`, anchor props |
| [Prose](./components/prose.md), `ProseLead` | `size` sm \| md \| lg, `full`, `as` article \| div \| section, children = plain HTML |
| [RecoveryCodes](./components/recovery-codes.md) | `codes`, `title`, `warning`, `fileName`, `onCopy`, `onDownload` |
| [Segmented](./components/segmented.md) | `options` [{ value, label }], `value` / `defaultValue` / `onChange`, `block`, `size` |
| [SeverityCard](./components/severity-card.md) | `level` low \| medium \| high \| critical, `title`, `tags`, `levelLabel`, `icon`, `resolved`, `actions`, `name` |
| [Sheet](./components/sheet.md) | `open` / `onOpenChange`, `side` right \| left \| top \| bottom, `wide`, `title`, `description`, `footer`; 0.16.0: `glass`, `inset`, `footerPanel` |
| [Sidebar](./components/sidebar.md) | `collapsed`, `right`, `floating`, `header`, `footer`; parts `SidebarGroup` (`label`), `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton` (`icon`, `badge`, `current`, `size`), `SidebarCollapsible`, `SidebarSeparator` |
| [SidebarMeta](./components/sidebar.md#meta) | `brand`, `version`, `copyright` (in `<Sidebar footer>`) |
| [Skeleton](./components/skeleton.md) | `variant` circle \| title \| text \| rect |
| [SortableRow](./components/sortable-row.md) | `gripLabel`, `dragging`, `drop` before \| after, `locked`, `grabbed`, `onGripKeyDown` |
| [StackCard](./components/stack-card.md) | `title`, `href`, `meta`, `count`, `panel`, `thumb` (MediaThumb props) |
| [StackList](./components/stack-list.md) | `items` (node or { label, icon }), `neutral`, `size` default \| sm |
| [StatCard](./components/stat-card.md), `StatCardGrid` | `value`, `label`, `icon`, `trend`, `trendDirection` up \| down, `tone` default \| accent \| success \| warning, `stripe`, `href` / `onClick` |
| [Stepper](./components/stepper.md) | `steps` [{ label, meta }], `current`, `horizontal`, `onStepChange` |
| [Switch](./components/forms.md) | input props (`checked`, `defaultChecked`, `onChange`) |
| [Table](./components/table.md) | `striped`, `compact`, `borderless`, `sticky`, `caption`; parts `TableSort`, `TableActions`, `TableRowAction` (`tone`), `TableEmpty` |
| [TableActionIcon](./components/table-actions.md), `TableActionsMenu` | `label`, `tone` default \| primary \| success \| destructive, `href` (link) or button props; menu: `label`, children = items |
| [TableCompact](./components/table-compact.md) | `columns` [{ key, label, numeric, wrap }], `rows`, `footer`, `bordered`, `plain` |
| [Tabs](./components/tabs.md) | `tabs` [{ value, label, content }], `value` / `defaultValue` / `onChange` |
| [TagInput](./components/tag-input.md) | `value` / `defaultValue` / `onChange`, `suggestions`, `placeholder` |
| [TerminalLog](./components/terminal-log.md) | `lines` [{ level info \| success \| warn \| error \| debug, message, time }], `title`, `status`, `prompt`, `height`, `autoScroll` |
| [ThemeSwitch](./components/theme-switch.md) | `value` / `defaultValue` / `onChange`, `modes`, `as` fieldset \| div |
| [TimeInput](./components/time-input.md) | `value` / `defaultValue` / `onChange` (HH:mm), `slots`, `error` |
| [Timeline](./components/timeline.md) | `items` [{ date, dateTime, title, text, current }], `size` default \| lg, `accent` |
| [Toast](./components/toast.md), `ToastProvider`, `ToastContainer`, `useToast` | Toast: `variant` success \| error \| warning \| info, `title`, `description`, `onDismiss`; provider: `top`, `duration`, `limit`; container: `top`, `static`; `toast({ variant, title, description, duration })` |
| [ToggleField](./components/toggle-field.md) | `label`, `description`, `card`, `reverse`, input props (`checked`, `defaultChecked`, `onChange`) |
| [Tooltip](./components/tooltip.md) | `content` |
| [TopProgress](./components/top-progress.md) | `active`, `value`, `tone` default \| success \| warning \| danger \| brand, `large`, `static`, `fadeMs` |
| [Tree](./components/tree.md) | `items` [{ label, href, icon, count, actions, children, open, current }], `head`, `headActions`, `quiet`, `flush` |
| [UpgradeBanner](./components/upgrade-banner.md) | `title`, `plan`, `text`, `usage` { label, value, max }, `icon`, `actions`, `premium`, `compact`, `onDismiss` |
| [User](./components/user.md) | `name`, `email`, `initials`, `avatarSrc`, `avatarSize` |
| [VersionBanner](./components/version-banner.md) | `version`, `text`, `short`, `actionLabel`, `onReload`, `tone` warning \| info \| success, `floating` |

## Blocks

Page sections are exported as `Block*` components. Repeating parts are data props, free-form parts are `ReactNode` slots. Blocks marked Pro come from `@birdycom/omniaui-pro-react` ([OmniaUI Pro](https://omniaui.eu/ui/pro)): `import { BlockCmsDashboard } from "@birdycom/omniaui-pro-react"`.

| Block | Main props |
| --- | --- |
| [BlockAboutTimeline](https://omniaui.eu/ui/blocks/about-timeline) | `eyebrow`, `title`, children = text, `timeline` [{ date, title, text, current }], `image`, `badge`, `reverse` |
| [BlockAppHeader](https://omniaui.eu/ui/blocks/app-header) | `toggleFor`, `nav` [{ label, href, current }], `actions`, `title` |
| [BlockAppShell](https://omniaui.eu/ui/blocks/app-shell) | `sidebar`, `header`, `breadcrumbs`, `toggleId`, `height`, children = content |
| [BlockAuthSplit](https://omniaui.eu/ui/blocks/auth-split) | `logo`, `quote`, `quoteAuthor`, `title`, `subtitle`, `onSubmit({ email, password, remember })` |
| [BlockAuth](https://omniaui.eu/ui/blocks/auth) | `title`, `subtitle`, `socialLabel`, `footer`, `onSubmit` |
| [BlockChatInbox](https://omniaui.eu/ui/blocks/chat-inbox) Pro | `conversations` [{ id, name, initials, subject, preview, unread, messages }], `selected`, `onSelect(id)`, `onSend(id, text)`, `title` |
| [BlockCmsDashboard](https://omniaui.eu/ui/blocks/cms-dashboard) Pro | `brand`, `nav` [{ label, items }], `user`, `title`, `flash`, `tiles` [{ label, count, icon, accent, links }], `recent`, `height` |
| [BlockContactGrid](https://omniaui.eu/ui/blocks/contact-grid) | `eyebrow`, `title`, `lead`, `cards` [{ title, lines: [{ text, href }], icon, accent, address }], `plain` |
| [BlockCta](https://omniaui.eu/ui/blocks/cta) | `title`, `description`, `actions` |
| [BlockDashboardStats](https://omniaui.eu/ui/blocks/dashboard-stats) Pro | `items` [{ label, icon, value, delta, trend up \| down, note }] |
| [BlockDataTable](https://omniaui.eu/ui/blocks/data-table) | `title`, `description`, `actions`, `toolbar`, `bulk`, `footer`, children = Table; helpers `FilterPills`, `FilterPill`, `BlockDataTableSpacer` |
| [BlockFaq](https://omniaui.eu/ui/blocks/faq) | `eyebrow`, `title`, `lead`, `items` [{ question, answer }], `openIndex`, `more`, `split`, `name` |
| [BlockFeatures](https://omniaui.eu/ui/blocks/features) | `title`, `description`, `features` [{ icon, title, description }] |
| [BlockFooter](https://omniaui.eu/ui/blocks/footer) | `columns` [{ title, links }], `copyright`, `credit` |
| [BlockFormBuilder](https://omniaui.eu/ui/blocks/form-builder) Pro | `title`, `subtitle`, `fields` [{ id, label, name, type, required, options }], `types`, `onSave(fields)`, `onBuilderChange`, `previewHref` |
| [BlockFormPage](https://omniaui.eu/ui/blocks/form-page) | `actions`, children = Collapsible sections; `BlockFormPageGrid` |
| [BlockHeroCode](https://omniaui.eu/ui/blocks/hero-code) | `eyebrow`, `title`, `lead`, `actions`, `codeTitle`, `code`, `tiles` |
| [BlockHeroOrbit](https://omniaui.eu/ui/blocks/hero-orbit) | `eyebrow`, `title`, `lead`, `actions`, `marks` [{ glyph, accent }], `codeTitle`, `code`, `center`, `duration` |
| [BlockHeroSplit](https://omniaui.eu/ui/blocks/hero) | `title`, `description`, `actions`, `visual` |
| [BlockHero](https://omniaui.eu/ui/blocks/hero) | `badge`, `title`, `description`, `actions` |
| [BlockHubLauncher](https://omniaui.eu/ui/blocks/hub-launcher) Pro | `items` = LauncherCard props |
| [BlockMasonryGallery](https://omniaui.eu/ui/blocks/masonry-gallery) Pro | `title`, `lead`, `categories`, `items` [{ title, meta, category, image, size tall \| square \| wide }], `allLabel`, `lightboxTitle` |
| [BlockMediaManager](https://omniaui.eu/ui/blocks/media-manager) Pro | `title`, `hint`, `documents`, `videos`, `photos`, `dropzones`, `onUpload(kind, files)`, `onDelete` |
| [BlockModuleHeader](https://omniaui.eu/ui/blocks/module-header) | `icon`, `title`, `intro`, `meta`, `actions` |
| [BlockOnboardingChecklist](https://omniaui.eu/ui/blocks/onboarding-checklist) Pro | `icon`, `title`, `description`, `steps` [{ title, hint, done, href, actionLabel }] |
| BlockPageHero | `eyebrow`, `title`, `description`, `actions` |
| [BlockPortfolioGrid](https://omniaui.eu/ui/blocks/portfolio-grid) | `eyebrow`, `title`, `lead`, `link`, `projects` (ProjectCard props + `accent`), `two` |
| [BlockPricing](https://omniaui.eu/ui/blocks/pricing) | `title`, `description`, `plans` [{ name, description, price, period, features, featured, action, href, onAction }] |
| [BlockProcess](https://omniaui.eu/ui/blocks/process) | `eyebrow`, `title`, `steps` [{ title, text }], `marquee` string[] |
| [BlockProductGrid](https://omniaui.eu/ui/blocks/product-grid) | `eyebrow`, `title`, `products` [{ href, accent, icon, pill, name, tagline, summary, more }] |
| [BlockProfileHeader](https://omniaui.eu/ui/blocks/profile-header) | `name`, `avatar`, `meta`, `bio`, `banner`, `actions`, `tabs` [{ label, href, current }], `compact`, `headingLevel` 1 \| 2 |
| [BlockServicesTabs](https://omniaui.eu/ui/blocks/services-tabs) Pro | `eyebrow`, `title`, `lead`, `services` [{ name, icon, media, text, points, actions, documents }], `docsTitle` |
| [BlockSettingsPage](https://omniaui.eu/ui/blocks/settings-page) Pro | `nav` [{ label, href, active }]; parts `BlockSettingsSection`, `BlockSettingsRow` (`danger`), `BlockSettingsActions` |
| [BlockShowcase](https://omniaui.eu/ui/blocks/showcase) | `eyebrow`, `title`, `projects` [{ href, accent, background, image, pill, name, summary, more }] |
| [BlockSiteFooter](https://omniaui.eu/ui/blocks/site-footer) | `brand`, `about`, `columns` [{ title, links \| address }], `copyright`, `credit` |
| [BlockSiteHeader](https://omniaui.eu/ui/blocks/site-header) | `brand`, `links` [{ label, href, current }], `cta` |
| [BlockSpotlight](https://omniaui.eu/ui/blocks/spotlight) | `accent`, `badge`, `icon`, `title`, `tagline`, `lead`, `action`, `modules` |
| [BlockStatsCounter](https://omniaui.eu/ui/blocks/stats) | `stats` [{ to, suffix, label }] |
| [BlockStats](https://omniaui.eu/ui/blocks/stats) | `stats` [{ value, label }] |
| [BlockStatusPage](https://omniaui.eu/ui/blocks/status-page) Pro | `code`, `title`, `text`, `detail`, `actions` (nodes, or an array of nodes or { label, href, variant } links), `help`, `logo`, `logoHref`, `quote`, `maintenance`, `full` |
| [BlockTeamList](https://omniaui.eu/ui/blocks/team-list) | `members` [{ name, email, initials, role, roleVariant, menu }] |
| [BlockTwoFactor](https://omniaui.eu/ui/blocks/two-factor) | `qr`, `setupKey`, `recoveryCodes`, `codeLength`, `onSubmit(code)` |
| [BlockWatchLayout](https://omniaui.eu/ui/blocks/watch-layout) Pro | `title`, `player`, `channel`, `actions`, `stats`, `description`, `sideTitle`, `related` [{ title, href, meta, duration, thumb }], `stacked` |
| [BlockWizardDialog](https://omniaui.eu/ui/blocks/wizard-dialog) | `open` / `onOpenChange`, `steps` [{ label, content }], `step` / `defaultStep` / `onStepChange`, `onFinish` |
| [BlockTypePicker](https://omniaui.eu/ui/blocks/type-picker) | `title`, `text`, `options` [{ value, label, hint, preview, category, disabled }], `categories`, `value` / `defaultValue` / `onValueChange`, `search`, `emptyText`, `noItemsText` (text without options), `footer` |
| [BlockContentBlocks](https://omniaui.eu/ui/blocks/content-blocks) | `title`, `meta`, `nav`, `actions`, `items` [{ id, type, icon, color, peek, content, open, locked }], `onMove(id, to)`, `onRemove(id)`, `add`, `labels` |
| [BlockRouteSteps](https://omniaui.eu/ui/blocks/route-steps) | `title`, `count`, `steps` [{ id, name, meta, kind, numbered, icon, color, image, status, statusTone }], `selected`, `onSelect`, `onMove`, `onDuplicate`, `onRemove`, `kinds`, `search`, `labels` (`labels.none`: text without steps, `labels.empty`: no match), `footer` |
| [BlockRouteProgress](https://omniaui.eu/ui/blocks/route-progress) | `title`, `meta`, `score`, `done`, `total`, `next` { title, sub, meta, icon, tone, onClick }, `steps` [{ name, sub, value, marker, state, onClick }] |
| [BlockStepView](https://omniaui.eu/ui/blocks/step-view), `StepViewCountdown` | `back`, `distance`, `picture` / `number`, `badges`, `title`, `place`, `task`, `blocks`, `question` { text, options, value, onValueChange, onSend }, children = text; countdown: `label`, `time`, `left`, `tone` |

## Source & further reading

- **Package**:`packages/react`with README and tests (Vitest + Testing Library);`scripts/build-manifest.mjs`writes the component list,`tsup`builds`dist`.
- **Reference**:[Components](./components.md)and[Blocks](https://omniaui.eu/ui/blocks)document every class and modifier.
- **React**:[react.dev](https://react.dev/)·[documentation](https://react.dev/learn)·[API reference](https://react.dev/reference/react)
- **Inertia**(the React and Vue starter kits):[inertiajs.com](https://inertiajs.com/)(the site is the documentation)
- **Laravel**:[laravel.com](https://laravel.com/)·[documentation](https://laravel.com/docs)·[official starter kits](https://laravel.com/docs/starter-kits)
- **Other flavours**:[Laravel (Blade and Livewire)](./frameworks-laravel.md),[Vue](./frameworks-vue.md), and the[starter kits](./starter-kits.md).
