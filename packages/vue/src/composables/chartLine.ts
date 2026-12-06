// File: packages/vue/src/composables/chartLine.ts
// Map: number format -> nice axis maximum -> smooth path (same geometry as the chart-line snippet and the React wrapper)

/** Number with at most 2 decimals and no trailing zeros ("75", "37.5", "4.69"). */
export const n2 = (n: number) => String(parseFloat(n.toFixed(2)))

/** Round axis maximum: step = max / rows rounded up to 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8 or 10 x 10^k. */
export function niceMax(value: number, rows = 4) {
  if (value <= 0) return rows
  const raw = value / rows
  const pow = 10 ** Math.floor(Math.log10(raw))
  return ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((s) => s * pow >= raw) ?? 10) * pow * rows
}

/** 0.18.0: a value that is drawn: a finite number (null, undefined, NaN or a missing point is a gap). */
export const isPoint = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)

/**
 * 0.18.0: the y range { top, bottom }: `max` / `min` when given; otherwise from 0 up to a round number above the data, and
 * with negative values down to a round number below them, on `rows` whole gridlines.
 */
export function chartLineScale(values: readonly unknown[], rows = 4, max?: number, min?: number): { top: number; bottom: number } {
  const pts = values.filter(isPoint)
  const hi = Math.max(0, ...pts)
  const lo = Math.min(0, ...pts)
  if (max != null && min != null) return { top: max, bottom: min }
  if (lo >= 0 || max != null) return { top: max ?? niceMax(hi, rows), bottom: min ?? (lo < 0 ? -niceMax(-lo, rows) : 0) }
  let raw = (hi - lo) / rows
  for (let k = 0; k < 40; k++) {
    const pow = 10 ** Math.floor(Math.log10(raw))
    for (const s of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
      const step = s * pow
      if (step < raw) continue
      const bottom = Math.floor(lo / step) * step
      if (bottom + step * rows >= hi - 1e-9) return { top: bottom + step * rows, bottom: min ?? bottom }
    }
    raw = pow * 10
  }
  return { top: hi, bottom: lo }
}

/** The runs of drawn points as [x, y] (x 0-100 over `count` points, y 0 at the top), split at every gap. */
function chartLineRuns(values: readonly unknown[], max: number, bottom = 0, count = values.length) {
  const runs: number[][][] = []
  let run: number[][] = []
  const span = max - bottom || 1
  values.forEach((v, i) => {
    if (!isPoint(v)) { if (run.length) runs.push(run); run = []; return; }
    run.push([count > 1 ? (i / (count - 1)) * 100 : 50, 100 - ((v - bottom) / span) * 100])
  })
  if (run.length) runs.push(run)
  return runs
}

/** One run of points as a smooth path; control points stay between their two ends. */
function runPath(pts: number[][]) {
  const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b))
  let d = `M${n2(pts[0][0])} ${n2(pts[0][1])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, clamp(p1[1] + (p2[1] - p0[1]) / 6, p1[1], p2[1])]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, clamp(p2[1] - (p3[1] - p1[1]) / 6, p1[1], p2[1])]
    d += ` C${n2(c1[0])} ${n2(c1[1])} ${n2(c2[0])} ${n2(c2[1])} ${n2(p2[0])} ${n2(p2[1])}`
  }
  return d
}

/** Smooth path through the points (x 0-100, y = 100 - value / max * 100); control points stay between their two ends.
 *  0.18.0: `bottom` for negative values, `count` = the points of the longest series (a shorter one ends early), gaps
 *  (null, NaN) break the line. */
export function chartLinePath(values: readonly unknown[], max: number, bottom = 0, count = values.length) {
  return chartLineRuns(values, max, bottom, count).map(runPath).join(' ')
}

/** 0.18.0: the filled area under the line, closed per run down to the bottom of the plot. */
export function chartLineArea(values: readonly unknown[], max: number, bottom = 0, count = values.length) {
  return chartLineRuns(values, max, bottom, count)
    .map((pts) => `${runPath(pts)} L${n2(pts[pts.length - 1][0])} 100 L${n2(pts[0][0])} 100 Z`)
    .join(' ')
}

/** 0.18.0: a y axis number without floating point noise (0.30000000000000004 -> 0.3). */
export const axisNumber = (n: number) => parseFloat(n.toFixed(10))

/** 0.18.0: the CSS value of `axisWidth`: a number is pixels, a string a CSS length ("3rem", "calc(2rem + 4px)", "var(--w)");
 *  anything else (negative, NaN, empty, a ";" or quote) gives undefined, so the axis keeps its own width. */
export function axisWidthValue(w: number | string | null | undefined): string | undefined {
  if (typeof w === 'number') return Number.isFinite(w) && w >= 0 ? `${w}px` : undefined
  if (typeof w !== 'string') return undefined
  const v = w.trim()
  if (/^\d+(\.\d+)?$/.test(v)) return `${v}px`
  return /^[\w.%()+\-*/, ]+$/.test(v) && !v.startsWith('-') ? v : undefined
}
