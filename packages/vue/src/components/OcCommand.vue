<script setup lang="ts">
/**
 * Command palette / searchable list. Filtering, aria-selected and keyboard navigation
 * (ArrowUp/ArrowDown/Enter) are handled here (the CSS only styles the markup).
 * v-model:query is the search text. Emits `select` with the chosen item.
 * Emits select (item, details) and query-change (query, details) (0.19.0: details = { reason, source }).
 * Classes: .oc-command, -input, -list, -group-label, -item, -shortcut, -separator, -empty
 * 0.18.0: the rows can also come from the default slot: <OcCommandGroup label="…"><OcCommandItem value="…">…</OcCommandItem>
 * </OcCommandGroup> (after `items`); an OcCommandItem shows its own slot content and may have its own @select.
 */
import { computed, Comment, Fragment, h, isVNode, nextTick, ref, useAttrs, useSlots, watch } from 'vue'
import { useUid } from '../composables/useUid'
import type { VNode } from 'vue'
import OcWebicon from './OcWebicon.vue'
import OcCommandItem from './OcCommandItem.vue'
import OcCommandGroup from './OcCommandGroup.vue'

export interface CommandItem {
  label: string
  value?: string
  group?: string
  shortcut?: string
  disabled?: boolean
}

/** 0.19.0: why select / query-change fired. Same words as detail.reason / detail.source of the oc-* events. */
export interface CommandChangeDetails { reason: 'select' | 'input' | 'clear'; source: 'user' | 'api' | 'system' }

const props = withDefaults(
  defineProps<{
    items?: CommandItem[]
    placeholder?: string
    label?: string
    emptyText?: string
  }>(),
  { items: () => [], placeholder: 'Type a command or search...', label: undefined, emptyText: 'No results found.' },
)
// 0.18.1: the input carries the accessible name: label, else an aria-label / aria-labelledby set on <OcCommand>, else
// "Search commands" (an empty label counts as none); the other attributes stay on the root
defineOptions({ inheritAttrs: false })
const attrs = useAttrs()
const rootAttrs = computed(() => {
  const { 'aria-label': _l, 'aria-labelledby': _b, ariaLabel: _l2, ariaLabelledby: _b2, ...rest } = attrs as Record<string, unknown>
  return rest
})
const labelledBy = computed(() => (attrs['aria-labelledby'] ?? attrs.ariaLabelledby) as string | undefined)
const inputLabel = computed(() =>
  labelledBy.value ? undefined : props.label || ((attrs['aria-label'] ?? attrs.ariaLabel) as string | undefined) || 'Search commands',
)
const emit = defineEmits<{
  select: [item: CommandItem, details: CommandChangeDetails]
  'query-change': [query: string, details: CommandChangeDetails]
}>()
const query = defineModel<string>('query', { default: '' })

type Row = CommandItem & { content?: () => unknown; onPick?: (item: CommandItem, details: CommandChangeDetails) => void }
const slots = useSlots()

/** Text of slot vnodes (the searched label of a slotted row). */
function textOf(nodes: unknown): string {
  if (typeof nodes === 'string' || typeof nodes === 'number') return String(nodes)
  if (Array.isArray(nodes)) return nodes.map(textOf).join('')
  if (isVNode(nodes)) {
    const c = nodes.children as unknown
    if (c && typeof c === 'object' && !Array.isArray(c) && typeof (c as { default?: unknown }).default === 'function') {
      return textOf((c as { default: () => unknown }).default())
    }
    return textOf(c)
  }
  return ''
}

const flag = (v: unknown) => v !== undefined && v !== false && v !== null
const slotFn = (node: VNode) => (node.children as { default?: () => VNode[] } | null)?.default

/** Rows from OcCommandGroup / OcCommandItem in the default slot (also inside v-for fragments). */
function slotRows(): Row[] {
  const rows: Row[] = []
  const walk = (nodes: unknown, group?: string) => {
    if (!Array.isArray(nodes)) return
    for (const node of nodes) {
      if (!isVNode(node)) continue
      if (node.type === Fragment) walk(node.children, group)
      else if (node.type === OcCommandGroup) walk(slotFn(node)?.(), (node.props?.label as string | undefined) ?? '')
      else if (node.type === OcCommandItem) {
        const p = (node.props ?? {}) as Record<string, unknown>
        const content = slotFn(node)
        const label = (p.label as string | undefined) ?? textOf(content?.()).trim()
        const row: Row = { label, content, onPick: p.onSelect as Row['onPick'] }
        if (p.value !== undefined) row.value = p.value as string
        if (group ?? p.group) row.group = (group ?? p.group) as string
        if (p.shortcut !== undefined) row.shortcut = p.shortcut as string
        if (flag(p.disabled)) row.disabled = true
        rows.push(row)
      }
    }
  }
  walk(slots.default?.())
  return rows
}

/** The flat list of the last render (keyboard navigation reads it). */
let flat: Row[] = []
/** 0.18.1: a stable key per row (value or label, plus a repeat number after a separator no value contains), taken over
 *  the unfiltered list in build(). */
const REPEAT = '\u0000'
let rowKeys = new Map<Row, string>()

/** Sections to render: `items` then the slotted rows, filtered by the query, grouped by `group`. Called in the render. */
function build() {
  const q = query.value.trim().toLowerCase()
  const all: Row[] = [...props.items, ...slotRows()]
  const seen = new Map<string, number>()
  rowKeys = new Map()
  for (const item of all) {
    const base = item.value ?? item.label
    const n = (seen.get(base) ?? 0) + 1
    seen.set(base, n)
    rowKeys.set(item, n === 1 ? base : `${base}${REPEAT}${n}`)
  }
  const filtered = q ? all.filter((i) => i.label.toLowerCase().includes(q)) : all
  const order: string[] = []
  const map = new Map<string, Row[]>()
  for (const item of filtered) {
    const key = item.group ?? ''
    if (!map.has(key)) {
      map.set(key, [])
      order.push(key)
    }
    map.get(key)!.push(item)
  }
  const sections = order.map((key) => ({ label: key, items: map.get(key)! }))
  flat = sections.flatMap((s) => s.items)
  return sections
}

/** An icon at the start of a row: OcWebicon, an svg / img / iconify-icon, or an element with "icon" in its class. */
function isIcon(node: VNode): boolean {
  if (node.type === OcWebicon) return true
  if (typeof node.type === 'string' && ['svg', 'img', 'iconify-icon'].includes(node.type)) return true
  const cls = node.props?.class
  return typeof cls === 'string' && /icon/i.test(cls)
}

/**
 * Renders the slot content of a slotted row. The row is a flex line with a gap, so loose nodes (<strong>New</strong> invoice)
 * would get that gap between them: leading icons stay their own flex items, the rest goes in one span and flows as text.
 */
const RowContent = (p: { render: () => unknown }) => {
  let nodes = ([] as unknown[]).concat(p.render() ?? []).filter((n) => !(isVNode(n) && n.type === Comment)) as VNode[]
  while (nodes.length === 1 && isVNode(nodes[0]) && nodes[0].type === Fragment && Array.isArray(nodes[0].children)) {
    nodes = (nodes[0].children as VNode[]).filter((n) => !(isVNode(n) && n.type === Comment))
  }
  let i = 0
  while (i < nodes.length && isVNode(nodes[i]) && isIcon(nodes[i])) i++
  const rest = nodes.slice(i)
  if (rest.length <= 1) return nodes
  return [...nodes.slice(0, i), h('span', null, rest)]
}

const active = ref(0)
// 0.18.1: every row has an id; the input points at the active one (aria-activedescendant) and the list scrolls it into view
const listId = useUid('oc-command-list')
const listEl = ref<HTMLUListElement | null>(null)
/** 0.18.1: the row id comes from the row key, so a row keeps its id when the list is filtered. */
// Every character other than A-Z, a-z and 0-9 is written as "_<hex>_", so the repeat number after "--" ("x--2") never
// comes from a value ("x~2" is "x_7e_2").
const idPart = (key: string) => {
  const [base, n] = key.split(REPEAT)
  return base.replace(/[^A-Za-z0-9]/g, (c) => `_${c.codePointAt(0)!.toString(16)}_`) + (n ? `--${n}` : '')
}
const optionId = (item: Row) => `${listId}-option-${idPart(rowKeys.get(item) ?? String(flat.indexOf(item)))}`
/** Id of the active row (read in the render, after build()). */
const activeOptionId = () => {
  const item = flat[current()]
  return item && !item.disabled ? optionId(item) : undefined
}
/** Keeps the active row inside the visible part of the list (only the list scrolls, never the page). */
function scrollActive() {
  nextTick(() => {
    const list = listEl.value
    const id = activeOptionId()
    const row = id ? list?.querySelector<HTMLElement>(`[id="${id}"]`) : null
    if (!list || !row) return
    const l = list.getBoundingClientRect()
    const r = row.getBoundingClientRect()
    if (r.top < l.top) list.scrollTop -= l.top - r.top
    else if (r.bottom > l.bottom) list.scrollTop += r.bottom - l.bottom
  })
}

function firstEnabled(from = 0, step = 1) {
  const list = flat
  for (let i = from; i >= 0 && i < list.length; i += step) if (!list[i].disabled) return i
  return -1
}

watch([query, () => props.items], () => {
  active.value = 0
  // 0.18.1: after filtering the first row is active again; keep it in view
  scrollActive()
})

/** The active index: the chosen one, or the first enabled row when that one is gone or disabled. */
function current() {
  const i = active.value
  return flat[i] && !flat[i].disabled ? i : Math.max(firstEnabled(), 0)
}

function move(step: 1 | -1) {
  const next = firstEnabled(current() + step, step)
  if (next !== -1) active.value = next
  scrollActive()
}

function choose(item: Row) {
  if (item.disabled) return
  const details: CommandChangeDetails = { reason: 'select', source: 'user' }
  if (!('onPick' in item)) return emit('select', item, details)
  const { content: _content, onPick, ...data } = item
  onPick?.(data, details)
  emit('select', data, details)
}

/** 0.19.0: the search text changed; v-model keeps the value, this only reports why. */
function onQueryInput(e: Event) {
  const v = (e.target as HTMLInputElement).value
  emit('query-change', v, { reason: v ? 'input' : 'clear', source: 'user' })
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    move(1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    move(-1)
  } else if (e.key === 'Enter') {
    const item = flat[current()]
    if (item) {
      e.preventDefault()
      choose(item)
    }
  }
}
</script>

<template>
  <div class="oc-command" v-bind="rootAttrs">
    <!-- 0.18.1: the input is the combobox (ARIA 1.2): it keeps the focus and points at the active row -->
    <input
      v-model="query"
      class="oc-command-input"
      type="search"
      role="combobox"
      aria-expanded="true"
      :aria-controls="listId"
      aria-autocomplete="list"
      :aria-activedescendant="(build(), activeOptionId())"
      :placeholder="placeholder"
      :aria-label="inputLabel"
      :aria-labelledby="labelledBy"
      @input="onQueryInput"
      @keydown="onKeydown"
    />
    <ul :id="listId" ref="listEl" class="oc-command-list" role="listbox" tabindex="-1">
      <template v-for="(section, s) in build()" :key="section.label + s">
        <li v-if="s > 0" class="oc-command-separator" role="presentation" aria-hidden="true"></li>
        <li v-if="section.label" class="oc-command-group-label" role="presentation">{{ section.label }}</li>
        <li
          v-for="(item, n) in section.items"
          :id="optionId(item)"
          :key="optionId(item)"
          class="oc-command-item"
          role="option"
          :aria-selected="flat[current()] === item ? 'true' : undefined"
          :aria-disabled="item.disabled ? 'true' : undefined"
          @click="choose(item)"
          @mousemove="!item.disabled && (active = flat.indexOf(item))"
        >
          <RowContent v-if="item.content" :render="item.content" /><template v-else>{{ item.label }}</template>
          <span v-if="item.shortcut" class="oc-command-shortcut">{{ item.shortcut }}</span>
        </li>
      </template>
    </ul>
    <div class="oc-command-empty" :hidden="flat.length > 0">{{ emptyText }}</div>
  </div>
</template>
