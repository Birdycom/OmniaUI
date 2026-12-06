// File: packages/react/src/blocks/BlockPortfolioGrid.tsx | Map: types -> BlockPortfolioGrid (head (title, lead, link) -> grid of ProjectCard)
// 0.18.1: linkHref goes through safeHref like Href::safe in Blade (an unsafe one gives a <span class="oc-link-arrow">); the
//         project cards are ProjectCard, which checks href and image itself.
import { forwardRef, isValidElement, useId } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import { cx, safeHref } from "../utils";
import { ProjectCard } from "../components/ProjectCard";
import { LinkArrow } from "../components/LinkArrow";
import type { LinkArrowProps } from "../components/LinkArrow";
import type { ProjectCardProps } from "../components/ProjectCard";

export type PortfolioGridProject = ProjectCardProps & {
  /** Accent preset for the card (green, violet, ...). */
  accent?: string;
};

export interface BlockPortfolioGridProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: ReactNode;
  /** Display title; wrap a word in `<span className="oc-text-gradient">`. */
  title: ReactNode;
  lead?: ReactNode;
  /** Link at the right of the head, e.g. <LinkArrow href="/work">All projects</LinkArrow>, or just its text with `linkHref`. */
  link?: ReactNode;
  /** With a text `link`: renders it as a LinkArrow to this URL. */
  linkHref?: string;
  /** Tone of that LinkArrow (default, accent, muted). */
  linkTone?: LinkArrowProps["tone"];
  projects: PortfolioGridProject[];
  /** Wider cards. */
  two?: boolean;
}

/** `.oc-block-portfolio`: heading plus a grid of project cards. */
export const BlockPortfolioGrid = forwardRef<HTMLElement, BlockPortfolioGridProps>(function BlockPortfolioGrid(
  { eyebrow, title, lead, link, linkHref, linkTone, projects, two = false, className, ...rest },
  ref,
) {
  const titleId = `oc-portfolio-title-${useId().replace(/[^\w-]/g, "")}`;
  return (
    <section ref={ref} className={cx("oc-block-portfolio oc-section-pad", two && "oc-block-portfolio--two", className)} aria-labelledby={titleId} {...rest}>
      <div className="oc-container">
        <div className="oc-block-portfolio-head">
          <div>
            {eyebrow != null && <p className="oc-eyebrow">{eyebrow}</p>}
            <h2 className="oc-display oc-display--md" id={titleId}>{title}</h2>
            {lead != null && <p className="oc-block-portfolio-lead">{lead}</p>}
          </div>
          {linkHref != null && link != null && !isValidElement(link)
            ? (safeHref(linkHref)
              ? <LinkArrow href={safeHref(linkHref)} tone={linkTone}>{link}</LinkArrow>
              : <span className={cx("oc-link-arrow", (linkTone === "accent" || linkTone === "muted") && `oc-link-arrow--${linkTone}`)}>{link}</span>)
            : link}
        </div>
        <div className="oc-block-portfolio-grid">
          {projects.map(({ accent, className: cardClass, ...card }, i) => (
            <ProjectCard key={i} className={cx(accent && `oc-accent--${accent}`, cardClass)} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
});
