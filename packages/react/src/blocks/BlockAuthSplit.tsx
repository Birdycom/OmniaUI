// File: packages/react/src/blocks/BlockAuthSplit.tsx
// 0.18.1: logoHref, forgotHref, photo and the form action go through safeHref like Href::safe in Blade (no javascript:,
//         vbscript: or data:); without a safe logo link the logo is a <span> with the same class.
import { forwardRef, useId } from "react";
import type { CSSProperties, FormEvent, FormHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cx, safeHref } from "../utils";
import { PasswordInput } from "../components/PasswordInput";

export interface BlockAuthSplitProps extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "onSubmit"> {
  /** Brand link content (icon + name). 0.18.0: the panel shows a brand link only with it. */
  logo?: ReactNode;
  /** Target of the brand link (default "/"). */
  logoHref?: string;
  quote?: ReactNode;
  quoteAuthor?: ReactNode;
  title?: ReactNode;
  /** 0.17.0: heading level of the title (default 1; 2 for a block lower on the page, same look). */
  headingLevel?: 1 | 2;
  subtitle?: ReactNode;
  submitLabel?: ReactNode;
  /** 0.18.0: the forgot-password link is only shown with an href. */
  forgotHref?: string;
  forgotLabel?: ReactNode;
  /** 0.18.0: placeholder of the e-mail field (none by default). */
  emailPlaceholder?: string;
  rememberLabel?: ReactNode;
  onSubmit?: (values: { email: string; password: string; remember: boolean }) => void;
  /** 0.17.0: photo URL for the brand panel (`.oc-block-authsplit-brand--photo`, under a dark layer). */
  photo?: string;
  /** 0.17.0: extra attributes on the form (action, method, data-*, aria-*). */
  formProps?: Omit<FormHTMLAttributes<HTMLFormElement>, "onSubmit" | "className">;
}

/** `.oc-block-authsplit`: brand panel (logo, quote) next to the sign-in form. */
export const BlockAuthSplit = forwardRef<HTMLDivElement, BlockAuthSplitProps>(function BlockAuthSplit(
  {
    logo,
    logoHref = "/",
    quote,
    quoteAuthor,
    title = "Welcome back",
    headingLevel = 1,
    subtitle,
    submitLabel = "Sign in",
    forgotHref,
    forgotLabel = "Forgot password?",
    rememberLabel = "Remember me",
    emailPlaceholder,
    onSubmit,
    photo,
    formProps,
    className,
    ...rest
  },
  ref,
) {
  const Heading = headingLevel === 2 ? "h2" : "h1";
  const id = useId().replace(/:/g, "");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onSubmit?.({
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
      remember: data.get("remember") != null,
    });
  };
  const logoLink = safeHref(logoHref);
  const forgotLink = safeHref(forgotHref);
  // Like Blade: quotes, brackets and backslashes are escaped so the photo URL cannot leave url("…").
  const photoUrl = safeHref(photo)?.replace(/[\r\n]/g, "").replace(/["'()\\]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase());
  const form = formProps && "action" in formProps ? { ...formProps, action: typeof formProps.action === "function" ? formProps.action : safeHref(formProps.action) } : formProps;
  return (
    <div ref={ref} className={cx("oc-block-authsplit", className)} {...rest}>
      <aside className={cx("oc-block-authsplit-brand", photoUrl && "oc-block-authsplit-brand--photo")}
        style={photoUrl ? ({ "--oc-authsplit-photo": `url("${photoUrl}")` } as CSSProperties) : undefined}>
        {logo != null && (logoLink ? <a className="oc-block-authsplit-logo" href={logoLink}>{logo}</a> : <span className="oc-block-authsplit-logo">{logo}</span>)}
        {quote != null && (
          <blockquote className="oc-block-authsplit-quote">
            <p>{quote}</p>
            {quoteAuthor != null && <footer>{quoteAuthor}</footer>}
          </blockquote>
        )}
      </aside>
      <div className="oc-block-authsplit-form">
        <form {...form} className="oc-block-authsplit-card" onSubmit={submit}>
          <Heading className="oc-block-authsplit-title">{title}</Heading>
          {subtitle != null && <p className="oc-block-authsplit-subtitle">{subtitle}</p>}
          <div className="oc-block-authsplit-fields">
            <div className="oc-field">
              <label className="oc-field-label" htmlFor={`${id}-email`}>E-mail</label>
              <input className="oc-input" id={`${id}-email`} name="email" type="email" autoComplete="username" placeholder={emailPlaceholder} required />
            </div>
            <div className="oc-field">
              <label className="oc-field-label" htmlFor={`${id}-password`}>Password</label>
              <PasswordInput id={`${id}-password`} name="password" required />
            </div>
            <div className="oc-block-authsplit-row">
              <label><input className="oc-checkbox" type="checkbox" name="remember" /> {rememberLabel}</label>
              {forgotLink != null && <a className="oc-link" href={forgotLink}>{forgotLabel}</a>}
            </div>
            <button className="oc-btn w-full" type="submit">{submitLabel}</button>
          </div>
        </form>
      </div>
    </div>
  );
});
