// File: packages/react/src/components/ChartLine.tsx
// Map: types -> geometry (smooth path, area, percentages) -> ChartLine (head -> y axis -> plot: svg series + hover columns -> x axis -> legend; each part only when its props are given)
// Same markup as packages/ui/snippets/chart-line.html. The paths are computed here; tooltips open on :hover / :focus-visible (CSS only).
"use client";

import { forwardRef } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils";
import { useControllable } from "../hooks";

export interface ChartLineSeries {
  name: string;
  /** 0.18.0: null (or a shorter list) is a gap: no point, no dot, no tooltip row. */
  values: (number | null)[];
  dashed?: boolean;
}

export interface ChartLineProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title?: ReactNode;
  sub?: ReactNode;
  /** Big number in the head (`oc-chart-line__value`). */
  value?: ReactNode;
  /** The data; nothing is drawn without it (no demo data). */
  series?: ChartLineSeries[];
  /** One label per point, used in the tooltips (e.g. "January"); without it the tooltip shows only the values. */
  labels?: string[];
  /** Short x axis labels (default: labels; no x axis without either). */
  xLabels?: string[];
  /** Top of the y axis (default: a round number above the highest value). */
  max?: number;
  /** 0.18.0: bottom of the y axis (default 0, or a round number below the lowest negative value). */
  min?: number;
  /** Gridline rows (default 4). */
  rows?: number;
  /** "area" fills the series, "spark" draws only the line: no axes, grid or legend. */
  variant?: "line" | "area" | "spark";
  /** Dots always visible. */
  dots?: boolean;
  /** aria-label of the point columns. */
  label?: string;
  format?: (value: number) => string;
  /**
   * 0.18.0: width of the y axis column (`--oc-chart-line-axis-width`): a number is pixels, a string any CSS length
   * ("3rem"). Give charts side by side the same width and their plots start on the same line. Default: as wide as the labels.
   */
  axisWidth?: number | string;
  /** 0.19.2: a soft fade to transparent under every series (`oc-chart-line--fade`; works on line and area). */
  fade?: boolean;
  /** 0.19.2: the legend items become buttons: a click shows only that series (the others at 8 %), a second click shows all again. */
  isolate?: boolean;
  /** 0.19.2: the isolated series (index in `series`, or null for all); controlled. */
  selected?: number | null;
  defaultSelected?: number | null;
  onSelectedChange?: (index: number | null) => void;
}

/** 0.18.0: the CSS value of `axisWidth`: a number is pixels, a string a CSS length ("3rem", "calc(2rem + 4px)", "var(--w)");
 *  anything else (negative, NaN, empty, a ";" or quote) gives undefined, so the axis keeps its own width. */
export const axisWidthValue = (w: number | string | null | undefined): string | undefined => {
  if (typeof w === "number") return Number.isFinite(w) && w >= 0 ? `${w}px` : undefined;
  if (typeof w !== "string") return undefined;
  const v = w.trim();
  if (/^\d+(\.\d+)?$/.test(v)) return `${v}px`;
  return /^[\w.%()+\-*/, ]+$/.test(v) && !v.startsWith("-") ? v : undefined;
};

/** Shown only when given: null, undefined, false and "" render nothing. */
const has = (v: ReactNode) => v != null && v !== "" && v !== false;

/** Number with at most 2 decimals and no trailing zeros ("75", "37.5", "4.69"). */
const n2 = (n: number) => String(parseFloat(n.toFixed(2)));
/** Round axis maximum: step = max / rows rounded up to 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8 or 10 x 10^k. */
export function niceMax(value: number, rows = 4) {
  if (value <= 0) return rows;
  const raw = value / rows, pow = 10 ** Math.floor(Math.log10(raw));
  return ([1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((s) => s * pow >= raw) ?? 10) * pow * rows;
}
/** 0.18.0: a value that is drawn: a finite number (null, undefined, NaN or a missing point is a gap). */
export const isPoint = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);

/**
 * 0.18.0: the y range { top, bottom }: `max` / `min` when given; otherwise from 0 up to a round number above the data, and
 * with negative values down to a round number below them, on `rows` whole gridlines.
 */
export function chartLineScale(values: readonly unknown[], rows = 4, max?: number, min?: number): { top: number; bottom: number } {
  const pts = values.filter(isPoint);
  const hi = Math.max(0, ...pts);
  const lo = Math.min(0, ...pts);
  if (max != null && min != null) return { top: max, bottom: min };
  if (lo >= 0 || max != null) return { top: max ?? niceMax(hi, rows), bottom: min ?? (lo < 0 ? -niceMax(-lo, rows) : 0) };
  let raw = (hi - lo) / rows;
  for (let k = 0; k < 40; k++) {
    const pow = 10 ** Math.floor(Math.log10(raw));
    for (const s of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) {
      const step = s * pow;
      if (step < raw) continue;
      const bottom = Math.floor(lo / step) * step;
      if (bottom + step * rows >= hi - 1e-9) return { top: bottom + step * rows, bottom: min ?? bottom };
    }
    raw = pow * 10;
  }
  return { top: hi, bottom: lo };
}

/** The runs of drawn points as [x, y] (x 0-100 over `count` points, y 0 at the top), split at every gap. */
function chartLineRuns(values: readonly unknown[], max: number, bottom = 0, count = values.length) {
  const runs: number[][][] = [];
  let run: number[][] = [];
  const span = max - bottom || 1;
  values.forEach((v, i) => {
    if (!isPoint(v)) { if (run.length) runs.push(run); run = []; return; }
    run.push([count > 1 ? (i / (count - 1)) * 100 : 50, 100 - ((v - bottom) / span) * 100]);
  });
  if (run.length) runs.push(run);
  return runs;
}

/** One run of points as a smooth path; control points stay between their two ends. */
function runPath(pts: number[][]) {
  const clamp = (v: number, a: number, b: number) => Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b));
  let d = `M${n2(pts[0][0])} ${n2(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, clamp(p1[1] + (p2[1] - p0[1]) / 6, p1[1], p2[1])];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, clamp(p2[1] - (p3[1] - p1[1]) / 6, p1[1], p2[1])];
    d += ` C${n2(c1[0])} ${n2(c1[1])} ${n2(c2[0])} ${n2(c2[1])} ${n2(p2[0])} ${n2(p2[1])}`;
  }
  return d;
}

/** Smooth path through the points (x 0-100, y = 100 - value / max * 100); control points stay between their two ends.
 *  0.18.0: `bottom` for negative values, `count` = the points of the longest series (a shorter one ends early), gaps
 *  (null, NaN) break the line. */
export function chartLinePath(values: readonly unknown[], max: number, bottom = 0, count = values.length) {
  return chartLineRuns(values, max, bottom, count).map(runPath).join(" ");
}

/** 0.18.0: the filled area under the line, closed per run down to the bottom of the plot. */
export function chartLineArea(values: readonly unknown[], max: number, bottom = 0, count = values.length) {
  return chartLineRuns(values, max, bottom, count)
    .map((pts) => `${runPath(pts)} L${n2(pts[pts.length - 1][0])} 100 L${n2(pts[0][0])} 100 Z`)
    .join(" ");
}

/** 0.18.0: a y axis number without floating point noise (0.30000000000000004 -> 0.3). */
export const axisNumber = (n: number) => parseFloat(n.toFixed(10));

/** `figure.oc-chart-line`: line / area chart in inline SVG with axes, legend and tooltips. Only what is passed is shown (no demo defaults). */
export const ChartLine = forwardRef<HTMLElement, ChartLineProps>(function ChartLine(
  { title, sub, value, series = [], labels, xLabels, max, min, rows = 4, variant = "line", dots = true, label, format = String, axisWidth, fade, isolate, selected, defaultSelected, onSelectedChange, className, style, ...rest },
  ref,
) {
  const [pick, setPick] = useControllable<number | null>(selected, defaultSelected ?? null, onSelectedChange);
  const picked = isolate && pick != null && pick >= 0 && pick < Math.min(series.length, 5) ? pick : null;
  const spark = variant === "spark";
  const { top, bottom } = chartLineScale(series.flatMap((s) => s.values), rows, max, min);
  const count = Math.max(0, ...series.map((s) => s.values.length));
  const pct = (v: number) => n2(((v - bottom) / (top - bottom || 1)) * 100);
  const axis = spark ? undefined : xLabels ?? labels;
  const legend = !spark && series.some((s) => s.name);
  // a gap (null, or past the end of a shorter series) is left out, not shown as "undefined" or "null"
  const axisW = axisWidthValue(axisWidth);
  const values = (i: number) => series.filter((s) => isPoint(s.values[i])).map((s) => `${s.name ? `${s.name} ` : ""}${format(s.values[i] as number)}`).join(", ");
  return (
    <figure ref={ref} className={cx("oc-chart-line", variant !== "line" && `oc-chart-line--${variant}`, dots && "oc-chart-line--dots", fade && "oc-chart-line--fade", className)} data-selected={picked != null ? picked + 1 : undefined} style={axisW ? ({ ...style, "--oc-chart-line-axis-width": axisW } as CSSProperties) : style} {...rest}>
      {(has(title) || has(sub) || has(value)) && (
        <figcaption className="oc-chart-line__head">
          {has(title) && <span className="oc-chart-line__title">{title}</span>}
          {has(sub) && <span className="oc-chart-line__sub">{sub}</span>}
          {has(value) && <span className="oc-chart-line__value">{value}</span>}
        </figcaption>
      )}
      <div className="oc-chart-line__body">
        {!spark && count > 0 && (
          <ul className="oc-chart-line__y" aria-hidden="true">
            {Array.from({ length: rows + 1 }, (_, i) => <li key={i}>{format(axisNumber(top - ((top - bottom) / rows) * i))}</li>)}
          </ul>
        )}
        <div className="oc-chart-line__plot" style={rows !== 4 ? ({ "--oc-chart-line-rows": rows } as CSSProperties) : undefined}>
          <svg className="oc-chart-line__svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {series.map((s, i) => {
              const d = chartLinePath(s.values, top, bottom, count);
              return (
                <g key={i} className="oc-chart-line__series">
                  <path className="oc-chart-line__area" d={chartLineArea(s.values, top, bottom, count)} />
                  <path className={cx("oc-chart-line__path", s.dashed && "oc-chart-line__path--dashed")} d={d} />
                </g>
              );
            })}
          </svg>
          {count > 0 && (
            <ul className="oc-chart-line__cols" style={{ "--n": count } as CSSProperties} aria-label={label || undefined}>
              {Array.from({ length: count }, (_, i) => (
                <li key={i} className="oc-chart-line__col" style={{ "--x": i } as CSSProperties} tabIndex={0} aria-label={labels?.[i] ? `${labels[i]}: ${values(i)}` : values(i)}>
                  {series.map((s, j) => {
                    const v = s.values[i];
                    return isPoint(v)
                      ? <i key={j} className="oc-chart-line__dot" style={{ "--y": `${pct(v)}%` } as CSSProperties} />
                      : <i key={j} className="oc-chart-line__dot" hidden />;
                  })}
                  <span className="oc-chart-line__tip" aria-hidden="true">
                    {labels?.[i] && <strong>{labels[i]}</strong>}
                    {series.map((s, j) => {
                      const v = s.values[i];
                      return <span key={j} className="oc-chart-line__row" hidden={!isPoint(v) || undefined}>{s.name}<b>{isPoint(v) ? format(v) : ""}</b></span>;
                    })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        {axis && axis.length > 0 && <ol className="oc-chart-line__x" aria-hidden="true">{axis.map((l, i) => <li key={i}>{l}</li>)}</ol>}
      </div>
      {legend && (
        <ul className="oc-chart-legend">
          {series.map((s, i) => (
            <li key={i}>
              {isolate ? (
                <button type="button" aria-pressed={picked === i} onClick={() => setPick(picked === i ? null : i)}><span className="oc-chart-swatch" />{s.name}</button>
              ) : (
                <><span className="oc-chart-swatch" />{s.name}</>
              )}
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
});
