<!-- File: packages/vue/src/components/OcChartLine.vue | Map: props -> computed axis / paths -> figure (head, y axis, plot: svg + hover columns, x axis, legend) -->
<script setup lang="ts">
/**
 * Line / area chart in inline SVG (same markup as snippets/chart-line.html); tooltips open on :hover / :focus-visible (CSS only).
 * series: { name, values, dashed? }[]; labels = one per point (tooltips), xLabels = short axis labels. max defaults to a round
 * number above the data. variant: line | area | spark (spark: no axes, grid or legend); dots = always visible. Only what is
 * passed is shown: no demo title, labels or data. Classes: .oc-chart-line(--area/--dots/--spark) __head
 * __title __sub __value __body __y __plot __svg __series __area __path(--dashed) __cols __col __dot __tip __row __x; .oc-chart-legend
 */
import { computed, ref } from 'vue'
import { axisNumber, axisWidthValue, chartLineArea, chartLinePath, chartLineScale, isPoint, n2 } from '../composables/chartLine'

/** 0.18.0: null in values (or a shorter list) is a gap: no point, no dot, no tooltip row. */
export interface ChartLineSeries { name: string; values: (number | null)[]; dashed?: boolean }
const props = withDefaults(
  defineProps<{
    title?: string | number
    sub?: string | number
    value?: string | number
    series?: ChartLineSeries[]
    labels?: string[]
    xLabels?: string[]
    max?: number
    /** 0.18.0: bottom of the y axis (default 0, or a round number below the lowest negative value). */
    min?: number
    rows?: number
    variant?: 'line' | 'area' | 'spark'
    dots?: boolean
    label?: string
    /** 0.18.0: width of the y axis column (--oc-chart-line-axis-width): a number is pixels, a string a CSS length. */
    axisWidth?: number | string
    /** 0.19.2: a soft fade to transparent under every series (oc-chart-line--fade). */
    fade?: boolean
    /** 0.19.2: legend items become buttons: a click shows only that series (the others at 8 %), a second click shows all again. */
    isolate?: boolean
    /** 0.19.2: the isolated series (index in series, or null for all); v-model:selected. */
    selected?: number | null
  }>(),
  { series: () => [], rows: 4, variant: 'line', dots: true },
)
const emit = defineEmits<{ (e: 'update:selected', index: number | null): void }>()
const own = ref<number | null>(null)
const pick = computed(() => (props.selected !== undefined ? props.selected : own.value))
const picked = computed(() => (props.isolate && pick.value != null && pick.value >= 0 && pick.value < Math.min(props.series.length, 5) ? pick.value : null))
const choose = (i: number) => {
  const next = picked.value === i ? null : i
  own.value = next
  emit('update:selected', next)
}
const spark = computed(() => props.variant === 'spark')
const axis = computed(() => (spark.value ? [] : props.xLabels ?? props.labels ?? []))
const legend = computed(() => !spark.value && props.series.some((s) => s.name))
const scale = computed(() => chartLineScale(props.series.flatMap((s) => s.values), props.rows, props.max, props.min))
const top = computed(() => scale.value.top)
const count = computed(() => Math.max(0, ...props.series.map((s) => s.values.length)))
const paths = computed(() => props.series.map((s) => chartLinePath(s.values, top.value, scale.value.bottom, count.value)))
const areas = computed(() => props.series.map((s) => chartLineArea(s.values, top.value, scale.value.bottom, count.value)))
// 0.18.0: rounded like Blade (no 0.30000000000000004 on the axis)
const yLabels = computed(() => Array.from({ length: props.rows + 1 }, (_, i) => axisNumber(top.value - ((top.value - scale.value.bottom) / props.rows) * i)))
const pct = (v: number) => n2(((v - scale.value.bottom) / (top.value - scale.value.bottom || 1)) * 100)
const tipLabel = (i: number) => props.labels?.[i]
// a gap (null, or past the end of a shorter series) is left out, not shown as "undefined" or "null"
const colLabel = (i: number) => {
  const values = props.series.filter((s) => isPoint(s.values[i])).map((s) => (s.name ? `${s.name} ${s.values[i]}` : `${s.values[i]}`)).join(', ')
  return tipLabel(i) ? `${tipLabel(i)}: ${values}` : values
}
// 0.18.0: 0 is a value too (only null, undefined and "" hide a part of the head)
const shown = (v: unknown) => v != null && v !== ''
// 0.18.0: a fixed y axis width, so charts side by side start their plots on the same line
const axisStyle = computed(() => {
  const w = axisWidthValue(props.axisWidth)
  return w ? { '--oc-chart-line-axis-width': w } : undefined
})
</script>

<template>
  <figure :class="['oc-chart-line', variant !== 'line' && `oc-chart-line--${variant}`, dots && 'oc-chart-line--dots', fade && 'oc-chart-line--fade']" :style="axisStyle" :data-selected="picked != null ? picked + 1 : undefined">
    <figcaption v-if="shown(title) || shown(sub) || shown(value)" class="oc-chart-line__head">
      <span v-if="shown(title)" class="oc-chart-line__title">{{ title }}</span>
      <span v-if="shown(sub)" class="oc-chart-line__sub">{{ sub }}</span>
      <span v-if="shown(value)" class="oc-chart-line__value">{{ value }}</span>
    </figcaption>
    <div class="oc-chart-line__body">
      <ul v-if="!spark && count > 0" class="oc-chart-line__y" aria-hidden="true"><li v-for="(y, i) in yLabels" :key="i">{{ y }}</li></ul>
      <div class="oc-chart-line__plot" :style="rows !== 4 ? `--oc-chart-line-rows:${rows}` : undefined">
        <svg class="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <g v-for="(s, i) in series" :key="i" class="oc-chart-line__series">
            <path class="oc-chart-line__area" :d="areas[i]" />
            <path :class="['oc-chart-line__path', s.dashed && 'oc-chart-line__path--dashed']" :d="paths[i]" />
          </g>
        </svg>
        <ul v-if="count > 0" class="oc-chart-line__cols" :style="`--n:${count}`" :aria-label="label || undefined">
          <li v-for="i in count" :key="i" class="oc-chart-line__col" :style="`--x:${i - 1}`" tabindex="0" :aria-label="colLabel(i - 1)">
            <i v-for="(s, j) in series" :key="j" class="oc-chart-line__dot" :hidden="!isPoint(s.values[i - 1]) || undefined" :style="isPoint(s.values[i - 1]) ? `--y:${pct(s.values[i - 1] as number)}%` : undefined"></i>
            <span class="oc-chart-line__tip" aria-hidden="true">
              <strong v-if="tipLabel(i - 1)">{{ tipLabel(i - 1) }}</strong>
              <span v-for="(s, j) in series" :key="j" class="oc-chart-line__row" :hidden="!isPoint(s.values[i - 1]) || undefined">{{ s.name }}<b>{{ isPoint(s.values[i - 1]) ? s.values[i - 1] : '' }}</b></span>
            </span>
          </li>
        </ul>
      </div>
      <ol v-if="axis.length" class="oc-chart-line__x" aria-hidden="true"><li v-for="(l, i) in axis" :key="i">{{ l }}</li></ol>
    </div>
    <ul v-if="legend" class="oc-chart-legend"><li v-for="(s, i) in series" :key="i">
      <button v-if="isolate" type="button" :aria-pressed="picked === i" @click="choose(i)"><span class="oc-chart-swatch"></span>{{ s.name }}</button>
      <template v-else><span class="oc-chart-swatch"></span>{{ s.name }}</template>
    </li></ul>
  </figure>
</template>
