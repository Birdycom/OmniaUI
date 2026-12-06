<!-- File: packages/vue/src/components/OcRichText.vue | Map: props -> div.oc-rich-text (toolbar of toggle groups with OcWebicon + tooltips, content, link popover, file input, hidden value, notice) -> bindRichText (engine + sanitizer from props) -> v-model (not written back while the text has focus) -->
<script setup lang="ts">
/**
 * Rich text (0.18.0): a small editor for mail texts and signatures. Pass the engine and the sanitizer yourself, so they are only in
 * the bundles that use them: import Squire from 'squire-rte'; import DOMPurify from 'dompurify';
 *   <OcRichText v-model="html" :engine="Squire" :sanitize="DOMPurify" />
 * Without either the editor shows why and stays read-only. Sanitize the HTML on the server too before you store or send it.
 * Events: update:modelValue (html), notice ({ type, message }). Prop image-upload: (file) => url; else data: images up to max-image-size.
 * Classes: .oc-rich-text (--paper, --error), .oc-rich-text__toolbar, .oc-rich-text__content, .oc-rich-text__link, .oc-rich-text__notice
 */
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { bindRichText, richTextIcons, richTextLabels, richTextToolbar, richTextTooltip, RICH_TEXT_IMAGE_TYPES } from '../../../ui/src/rich-text.js'
import type { RichTextApi, RichTextCommand, RichTextEngineSource, RichTextLabels, RichTextNotice, RichTextSanitizer } from '../../../ui/src/rich-text.js'
import OcWebicon from './OcWebicon.vue'
import { useUid } from '../composables/useUid'

const props = withDefaults(
  defineProps<{
    /** The editing engine: import Squire from 'squire-rte'. */
    engine: RichTextEngineSource
    /** The sanitizer: import DOMPurify from 'dompurify', or a function html => clean html. */
    sanitize: RichTextSanitizer
    modelValue?: string
    defaultValue?: string
    placeholder?: string
    disabled?: boolean
    readOnly?: boolean
    /** Hidden input with the HTML, for a plain form post. */
    name?: string
    /** Accessible name of the text box (default labels.content, "Message"). */
    label?: string
    labels?: Partial<RichTextLabels>
    toolbar?: Array<RichTextCommand | '|'>
    /** Minimum height of the text (CSS length, default 10rem). */
    minHeight?: string
    /** Upload an image and return its https URL; without it an image becomes a data: URI up to maxImageSize. */
    imageUpload?: (file: File) => Promise<string | { url: string }> | string | { url: string }
    /** Largest data: image in bytes (default 256 KB). */
    maxImageSize?: number
    /** A light canvas in both themes, as the message looks in a mail program. */
    paper?: boolean
    invalid?: boolean
    id?: string
  }>(),
  {
    modelValue: undefined, defaultValue: '', placeholder: undefined, name: undefined, label: undefined, labels: undefined,
    toolbar: () => richTextToolbar, minHeight: undefined, imageUpload: undefined, maxImageSize: undefined, id: undefined,
  },
)
const emit = defineEmits<{ 'update:modelValue': [html: string]; notice: [notice: RichTextNotice] }>()

const PRESSABLE = new Set<RichTextCommand>(['bold', 'italic', 'underline', 'bulletList', 'numberedList', 'link'])
const text = computed(() => ({ ...richTextLabels, ...props.labels }))
const generated = useUid('oc-rt').replace(/[^a-zA-Z0-9-]/g, '')
const uid = props.id || generated
const groups = computed(() => {
  const out: RichTextCommand[][] = [[]]
  for (const cmd of props.toolbar) {
    if (cmd === '|') out.push([])
    else if (richTextIcons[cmd]) out[out.length - 1].push(cmd)
  }
  return out.filter((g) => g.length)
})
const inner = ref(props.modelValue ?? props.defaultValue ?? '')

const root = ref<HTMLElement | null>(null)
let api: RichTextApi | undefined
onMounted(() => {
  if (!root.value) return
  api = bindRichText(root.value, {
    engine: props.engine,
    sanitize: props.sanitize,
    value: inner.value,
    placeholder: props.placeholder,
    disabled: props.disabled,
    readOnly: props.readOnly,
    labels: props.labels,
    maxImageSize: props.maxImageSize,
    onChange: (html: string) => { inner.value = html; emit('update:modelValue', html) },
    onImageUpload: props.imageUpload ? (file: File) => props.imageUpload!(file) : undefined,
    onNotice: (n: RichTextNotice) => emit('notice', n),
  })
})
onBeforeUnmount(() => api?.destroy())

watch(() => props.modelValue, (v) => { if (v !== undefined && v !== inner.value) { inner.value = v; api?.setValue(v) } })
watch(() => props.disabled, (v) => api?.setDisabled(!!v))
watch(() => props.readOnly, (v) => api?.setReadOnly(!!v))
watch(() => props.placeholder, (v) => api?.setPlaceholder(v))
watch(() => props.maxImageSize, (v) => api?.set({ maxImageSize: v }))

defineExpose({ api: () => api, getHTML: () => api?.getHTML() ?? inner.value, focus: () => api?.focus() })
</script>

<template>
  <div
    ref="root"
    :id="id"
    class="oc-rich-text"
    :class="{ 'oc-rich-text--paper': paper, 'oc-rich-text--error': invalid }"
    :aria-invalid="invalid || undefined"
    :style="minHeight ? { '--oc-rich-text-min-height': minHeight } : undefined"
  >
    <div class="oc-rich-text__toolbar" role="toolbar" :aria-label="text.toolbar" :aria-controls="`${uid}-content`">
      <div v-for="(group, g) in groups" :key="g" class="oc-toggle-group oc-toggle-group--spaced" role="group">
        <button
          v-for="cmd in group"
          :key="cmd"
          type="button"
          class="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom"
          :data-oc-rt="cmd"
          :aria-label="text[cmd]"
          :data-tooltip="richTextTooltip(cmd, text[cmd], false)"
          :aria-pressed="PRESSABLE.has(cmd) ? 'false' : undefined"
          :popovertarget="cmd === 'link' ? `${uid}-link` : undefined"
          :disabled="disabled || readOnly || undefined"
        ><OcWebicon :name="richTextIcons[cmd]" /></button>
      </div>
    </div>
    <div :id="`${uid}-content`" class="oc-rich-text__content" :aria-label="label ?? text.content" :data-placeholder="placeholder"></div>
    <div v-if="toolbar.includes('link')" :id="`${uid}-link`" class="oc-popover oc-rich-text__link" popover="auto">
      <label class="oc-field-label" :for="`${uid}-link-url`">{{ text.linkUrl }}</label>
      <input :id="`${uid}-link-url`" class="oc-input" type="text" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://" :aria-describedby="`${uid}-link-error`">
      <p :id="`${uid}-link-error`" class="oc-field-error oc-rich-text__link-error"></p>
      <div class="oc-rich-text__link-actions">
        <button type="button" class="oc-btn oc-btn--sm" data-oc-rt-link="apply">{{ text.linkApply }}</button>
        <button type="button" class="oc-btn oc-btn--ghost oc-btn--sm" data-oc-rt-link="remove">{{ text.linkRemove }}</button>
      </div>
    </div>
    <input v-if="toolbar.includes('image')" type="file" class="oc-rich-text__file" :accept="RICH_TEXT_IMAGE_TYPES.join(',')" hidden tabindex="-1" aria-hidden="true">
    <input v-if="name" type="hidden" class="oc-rich-text__value" :name="name" :value="inner">
    <p :id="`${uid}-notice`" class="oc-rich-text__notice" role="status" aria-live="polite"></p>
  </div>
</template>
