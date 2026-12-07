// File: packages/react/src/components/ProjectCard.tsx | Map: props -> ProjectCard (a -> frame (bar + shot) -> body)
// 0.18.1: href and image go through safeHref like Href::safe in Blade; without a safe href the card is a <span> with the same class.
import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cx, safeHref } from "../utils";

// The native anchor "type" (MIME hint) is replaced by the badge text prop below.
export interface ProjectCardProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "type"> {
  name: ReactNode;
  /** Badge text ("Website"). */
  type?: ReactNode;
  /** Sector / location line. */
  meta?: ReactNode;
  /** Text of the arrow link (default "View project"). */
  more?: ReactNode;
  /** Screenshot URL; without it the preview is a soft tint of the accent color. */
  image?: string;
  /** Accessible description of the screenshot. */
  imageAlt?: string;
  /** Edge-to-edge preview. */
  flat?: boolean;
  /** Shadow under the preview in the accent color (default: neutral). */
  glow?: boolean;
}

/** `<a class="oc-project-card">`: portfolio card with a browser-like preview. */
export const ProjectCard = forwardRef<HTMLAnchorElement, ProjectCardProps>(function ProjectCard(
  { name, type, meta, more = "View project", image: rawImage, imageAlt = "", flat = false, glow = false, className, href, ...rest },
  ref,
) {
  const link = safeHref(href);
  const image = safeHref(rawImage);
  const Tag = (link ? "a" : "span") as "a";
  return (
    <Tag ref={ref} className={cx("oc-project-card", flat && "oc-project-card--flat", glow && "oc-project-card--glow", className)} href={link} {...rest}>
      <span className="oc-project-card__frame">
        <span className="oc-project-card__bar" aria-hidden="true"><i /><i /><i /></span>
        {image ? (
          <img className="oc-project-card__shot" src={image} alt={imageAlt} loading="lazy" />
        ) : (
          <span className="oc-project-card__shot" role="img" aria-label={imageAlt || undefined} aria-hidden={imageAlt ? undefined : true} />
        )}
      </span>
      <span className="oc-project-card__body">
        {type != null && <span className="oc-project-card__type">{type}</span>}
        <span className="oc-project-card__name">{name}</span>
        {meta != null && <span className="oc-project-card__meta">{meta}</span>}
        {more != null && <span className="oc-project-card__more">{more}</span>}
      </span>
    </Tag>
  );
});
