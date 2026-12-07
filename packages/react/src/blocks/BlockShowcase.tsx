// File: packages/react/src/blocks/BlockShowcase.tsx | Map: types -> BlockShowcase (eyebrow, title -> card grid of browser-framed projects)
// 0.18.1: href and image go through safeHref like Href::safe in Blade; a card without a safe href is a <span> with the same class.
import { forwardRef } from "react";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx, safeHref } from "../utils";

export interface ShowcaseProject {
  href: string;
  accent?: string;
  /** CSS `background` of the browser frame body (e.g. a gradient of palette variables) or an image URL via `image`. */
  background?: string;
  image?: string;
  imageAlt?: string;
  pill?: ReactNode;
  name: ReactNode;
  summary?: ReactNode;
  more?: ReactNode;
}

export interface BlockShowcaseProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: ReactNode;
  /** Display title; wrap a word in `<span className="oc-text-gradient">`. */
  title: ReactNode;
  projects: ShowcaseProject[];
  /** Minimum card width (default 20rem, as in the snippet: `.oc-card-grid--min-20`; another value sets `--oc-card-min`). */
  cardMin?: string;
}

/** Portfolio grid: project cards with a browser frame around the screenshot. */
export const BlockShowcase = forwardRef<HTMLElement, BlockShowcaseProps>(function BlockShowcase(
  { eyebrow, title, projects, cardMin = "20rem", className, ...rest },
  ref,
) {
  return (
    <section ref={ref} className={cx("oc-section-pad", className)} {...rest}>
      <div className="oc-container">
        {eyebrow != null && <p className="oc-eyebrow">{eyebrow}</p>}
        <h2 className="oc-display oc-display--md">{title}</h2>
        <div className={cx("oc-card-grid", cardMin === "20rem" && "oc-card-grid--min-20")} style={cardMin === "20rem" ? undefined : ({ "--oc-card-min": cardMin } as CSSProperties)}>
          {projects.map((p, i) => {
            const href = safeHref(p.href);
            const image = safeHref(p.image);
            const Card = (href ? "a" : "span") as "a";
            return (
            <Card className={cx("oc-product-card", p.accent && `oc-accent--${p.accent}`, "p-0 overflow-hidden")} href={href} key={i}>
              <span className="oc-browser-frame m-1">
                <span className="oc-browser-frame__bar"><i /><i /><i /></span>
                <span className={cx("oc-browser-frame__body", p.background && "oc-browser-frame__body--bg")} style={p.background ? ({ "--oc-browser-frame-bg": p.background } as CSSProperties) : undefined}>
                  {image && <img src={image} alt={p.imageAlt ?? ""} />}
                </span>
              </span>
              <span className="grid gap-0.5 p-1.5 pt-0">
                {p.pill != null && <span className="oc-pill oc-pill--accent justify-self-start">{p.pill}</span>}
                <span className="oc-product-card__name">{p.name}</span>
                {p.summary != null && <span className="oc-product-card__summary">{p.summary}</span>}
                {p.more != null && <span className="oc-product-card__more">{p.more}</span>}
              </span>
            </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
});
