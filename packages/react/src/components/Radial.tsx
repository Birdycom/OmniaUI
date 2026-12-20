// File: packages/react/src/components/Radial.tsx
// Map: types -> geometry (radius per ring, clamped value) -> Radial (figure: svg rings + center -> legend)
// Same markup as packages/ui/snippets/radial.html. The arc is drawn by CSS from --oc-radial-value (0-100).
import { forwardRef } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../utils";

export interface RadialRing {
  label: string;
  /** 0-100; anything outside is clamped, NaN counts as 0. */
  value: number;
  /** The text after the label in the legend (default: the rounded value with a % sign). */
  text?: ReactNode;
}

export interface RadialProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  /** One ring per item, the first is the outermost; at most five are drawn. Nothing is drawn without it. */
  rings?: RadialRing[];
  /** Big text in the middle (e.g. the first value); the middle stays empty without it. */
  center?: ReactNode;
  /** Small caption under the big text. */
  caption?: ReactNode;
  /** Short transition, for a value every few seconds. */
  live?: boolean;
  /** Diameter: a number is pixels, a string any CSS length ("12rem"). Default 11rem. */
  size?: number | string;
  /** Hide the legend (the rings alone, with their labels in the aria-label). */
  legend?: boolean;
}

/** Radius of ring `i` in the 0..100 viewBox: 46, 37, 28, 19, 10. */
export const radialRadius = (i: number) => 46 - i * 9;
/** A ring value as a whole percentage between 0 and 100 (NaN is 0). */
export const radialValue = (v: number) => (Number.isFinite(v) ? Math.max(0, Math.min(100, Math.round(v))) : 0);

/** `figure.oc-radial`: radial meter with up to five concentric rings, a center text and a legend. */
export const Radial = forwardRef<HTMLElement, RadialProps>(function Radial(
  { rings = [], center, caption, live, size, legend = true, className, style, "aria-label": ariaLabel, ...rest },
  ref,
) {
  const shown = rings.slice(0, 5);
  const diameter = typeof size === "number" && Number.isFinite(size) && size > 0 ? `${size}px` : typeof size === "string" && /^[\w.%()+\-*/, ]+$/.test(size) && !size.startsWith("-") ? size : undefined;
  const label = ariaLabel ?? (shown.length ? shown.map((r) => `${r.label} ${radialValue(r.value)}%`).join(", ") : undefined);
  return (
    <figure
      ref={ref}
      className={cx("oc-radial", live && "oc-radial--live", className)}
      style={diameter ? ({ ...style, "--oc-radial-size": diameter } as CSSProperties) : style}
      aria-label={label}
      {...rest}
    >
      {shown.length > 0 && (
        <div className="oc-radial__plot">
          <svg className="oc-radial__svg" viewBox="0 0 100 100" aria-hidden="true">
            {shown.map((r, i) => {
              const v = radialValue(r.value);
              return (
                <g key={i} className="oc-radial__ring" data-empty={v === 0 ? "" : undefined} style={{ "--oc-radial-value": v } as CSSProperties}>
                  <circle className="oc-radial__track" cx="50" cy="50" r={radialRadius(i)} pathLength="100" />
                  <circle className="oc-radial__arc" cx="50" cy="50" r={radialRadius(i)} pathLength="100" />
                </g>
              );
            })}
          </svg>
          {(center != null || caption != null) && (
            <div className="oc-radial__center">
              {center != null && <span className="oc-radial__value">{center}</span>}
              {caption != null && <span className="oc-radial__caption">{caption}</span>}
            </div>
          )}
        </div>
      )}
      {legend && shown.length > 0 && (
        <ul className="oc-radial__legend">
          {shown.map((r, i) => (
            <li key={i}>
              <span className="oc-radial__swatch" />
              <span className="oc-radial__label">{r.label}</span>
              <span className="oc-radial__amount">{r.text ?? `${radialValue(r.value)}%`}</span>
            </li>
          ))}
        </ul>
      )}
    </figure>
  );
});
