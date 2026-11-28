// File: packages/react/src/components/RichText.tsx
// Map: props -> div.oc-rich-text (toolbar of toggle groups with Webicons + tooltips, content, link popover, file input, hidden value,
//      notice) -> bindRichText (engine + sanitizer from props) -> value (useControllable; not written back while the text has focus)
// Rich text (0.18.0): a small editor for mail texts and signatures. Pass the engine and the sanitizer yourself, so they are only in
// the bundles that use them:  import Squire from "squire-rte"; import DOMPurify from "dompurify";
//   <RichText engine={Squire} sanitize={DOMPurify} value={html} onChange={setHtml} />
// Without either the editor shows why and stays read-only. Sanitize the HTML on the server too before you store or send it.
"use client";

import { forwardRef, useEffect, useId, useImperativeHandle, useRef } from "react";
import type { HTMLAttributes, Ref } from "react";
import { bindRichText, richTextIcons, richTextLabels, richTextToolbar, richTextTooltip, RICH_TEXT_IMAGE_TYPES } from "../../../ui/src/rich-text.js";
import type {
  RichTextApi, RichTextCommand, RichTextEngineSource, RichTextLabels, RichTextNotice, RichTextSanitizer,
} from "../../../ui/src/rich-text.js";
import { useControllable } from "../hooks";
import { cx } from "../utils";
import { Webicon } from "./Webicon";

export type { RichTextApi, RichTextCommand, RichTextEngineSource, RichTextLabels, RichTextNotice, RichTextSanitizer };

const PRESSABLE = new Set<RichTextCommand>(["bold", "italic", "underline", "bulletList", "numberedList", "link"]);

export interface RichTextProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue" | "children"> {
  /** The editing engine: `import Squire from "squire-rte"`. */
  engine: RichTextEngineSource;
  /** The sanitizer: `import DOMPurify from "dompurify"`, or a function html => clean html. */
  sanitize: RichTextSanitizer;
  /** Controlled HTML. Not written into the editor while it has focus (applied on blur). */
  value?: string;
  defaultValue?: string;
  /** The HTML after every change ("" when empty). */
  onChange?: (html: string) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Text can be read and selected, not changed; the toolbar is hidden. */
  readOnly?: boolean;
  /** Hidden input with the HTML, for a plain form post. */
  name?: string;
  /** Accessible name of the text box (default labels.content, "Message"). */
  label?: string;
  /** Texts of the toolbar, the link field and the notices (English by default). */
  labels?: Partial<RichTextLabels>;
  /** Commands in order; "|" starts a new group. */
  toolbar?: Array<RichTextCommand | "|">;
  /** Minimum height of the text (CSS length, default 10rem). */
  minHeight?: string;
  /** Upload an image and return its https URL. Without it an image becomes a data: URI up to maxImageSize. */
  onImageUpload?: (file: File) => Promise<string | { url: string }> | string | { url: string };
  /** Largest data: image in bytes (default 256 KB). */
  maxImageSize?: number;
  /** A pasted local image, an image that is too large, an upload that failed. */
  onNotice?: (notice: RichTextNotice) => void;
  /** A light canvas in both themes, as the message looks in a mail program. */
  paper?: boolean;
  /** Red border (validation). */
  invalid?: boolean;
  /** The editor API (getHTML, setHTML, focus, exec, engine ...). */
  apiRef?: Ref<RichTextApi | null>;
}

function setRef<T>(ref: Ref<T> | undefined, value: T) {
  if (typeof ref === "function") ref(value);
  else if (ref) (ref as React.MutableRefObject<T>).current = value;
}

/** `div.oc-rich-text`: toolbar (bold, italic, underline, lists, link, image, clear, undo, redo) over a sanitized rich text field. */
export const RichText = forwardRef<HTMLDivElement, RichTextProps>(function RichText(
  {
    engine, sanitize, value, defaultValue, onChange, placeholder, disabled, readOnly, name, label, labels, toolbar = richTextToolbar,
    minHeight, onImageUpload, maxImageSize, onNotice, paper, invalid, apiRef, className, id, style, ...rest
  },
  ref,
) {
  const root = useRef<HTMLDivElement>(null);
  const api = useRef<RichTextApi | null>(null);
  useImperativeHandle(ref, () => root.current as HTMLDivElement);
  const [current, setCurrent] = useControllable<string>(value, defaultValue ?? "", onChange);
  const text = { ...richTextLabels, ...labels };
  const reactId = useId();
  const uid = id || `oc-rt-${reactId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const latest = useRef({ setCurrent, onImageUpload, onNotice, current });
  latest.current = { setCurrent, onImageUpload, onNotice, current };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    api.current = bindRichText(el, {
      engine, sanitize, value: latest.current.current, placeholder, disabled, readOnly, labels, maxImageSize,
      onChange: (html: string) => latest.current.setCurrent(html),
      onImageUpload: latest.current.onImageUpload ? (file: File) => latest.current.onImageUpload!(file) : undefined,
      onNotice: (n: RichTextNotice) => latest.current.onNotice?.(n),
    }) ?? null;
    setRef(apiRef, api.current);
    return () => { api.current?.destroy(); api.current = null; setRef(apiRef, null); };
    // engine and sanitizer are read once; the editor keeps its binding for its life
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => { api.current?.setValue(current); }, [current]);
  useEffect(() => { api.current?.setDisabled(!!disabled); }, [disabled]);
  useEffect(() => { api.current?.setReadOnly(!!readOnly); }, [readOnly]);
  useEffect(() => { api.current?.setPlaceholder(placeholder); }, [placeholder]);
  useEffect(() => { api.current?.set({ maxImageSize }); }, [maxImageSize]);

  let groups: RichTextCommand[][] = [[]];
  for (const cmd of toolbar) {
    if (cmd === "|") groups.push([]);
    else if (richTextIcons[cmd]) groups[groups.length - 1].push(cmd);
  }
  groups = groups.filter((g) => g.length);

  return (
    <div
      ref={root}
      id={id}
      className={cx("oc-rich-text", paper && "oc-rich-text--paper", invalid && "oc-rich-text--error", className)}
      aria-invalid={invalid || undefined}
      style={minHeight ? ({ "--oc-rich-text-min-height": minHeight, ...style } as React.CSSProperties) : style}
      {...rest}
    >
      <div className="oc-rich-text__toolbar" role="toolbar" aria-label={text.toolbar} aria-controls={`${uid}-content`}>
        {groups.map((group, g) => (
          <div key={g} className="oc-toggle-group oc-toggle-group--spaced" role="group">
            {group.map((cmd) => (
              <button
                key={cmd}
                type="button"
                className="oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom"
                data-oc-rt={cmd}
                aria-label={text[cmd]}
                data-tooltip={richTextTooltip(cmd, text[cmd], false)}
                aria-pressed={PRESSABLE.has(cmd) ? false : undefined}
                popoverTarget={cmd === "link" ? `${uid}-link` : undefined}
                disabled={disabled || readOnly || undefined}
              >
                <Webicon name={richTextIcons[cmd]} />
              </button>
            ))}
          </div>
        ))}
      </div>
      <div className="oc-rich-text__content" id={`${uid}-content`} aria-label={label ?? text.content} data-placeholder={placeholder} suppressContentEditableWarning />
      {toolbar.includes("link") && (
        <div className="oc-popover oc-rich-text__link" id={`${uid}-link`} popover="auto">
          <label className="oc-field-label" htmlFor={`${uid}-link-url`}>{text.linkUrl}</label>
          <input className="oc-input" id={`${uid}-link-url`} type="text" inputMode="url" autoComplete="off" spellCheck={false} placeholder="https://" aria-describedby={`${uid}-link-error`} />
          <p className="oc-field-error oc-rich-text__link-error" id={`${uid}-link-error`} />
          <div className="oc-rich-text__link-actions">
            <button type="button" className="oc-btn oc-btn--sm" data-oc-rt-link="apply">{text.linkApply}</button>
            <button type="button" className="oc-btn oc-btn--ghost oc-btn--sm" data-oc-rt-link="remove">{text.linkRemove}</button>
          </div>
        </div>
      )}
      {toolbar.includes("image") && (
        <input type="file" className="oc-rich-text__file" accept={RICH_TEXT_IMAGE_TYPES.join(",")} hidden tabIndex={-1} aria-hidden="true" />
      )}
      {name && <input type="hidden" className="oc-rich-text__value" name={name} defaultValue={current} />}
      <p className="oc-rich-text__notice" id={`${uid}-notice`} role="status" aria-live="polite" />
    </div>
  );
});
