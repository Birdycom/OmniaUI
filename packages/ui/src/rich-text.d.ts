// File: packages/ui/src/rich-text.d.ts
// Types for the rich text script (0.18.0): engine and sanitizer passed in, toolbar, link popover, images, value, events.

/** The engine API this script uses (squire-rte 2.x has all of it). */
export interface RichTextEngine {
  getHTML(): string;
  setHTML(html: string): unknown;
  insertImage(src: string, attributes?: Record<string, string>): unknown;
  makeLink(url: string, attributes?: Record<string, string>): unknown;
  removeLink(): unknown;
  bold(): unknown; removeBold(): unknown;
  italic(): unknown; removeItalic(): unknown;
  underline(): unknown; removeUnderline(): unknown;
  makeUnorderedList(): unknown; makeOrderedList(): unknown; removeList(): unknown;
  removeAllFormatting(): unknown;
  undo(): unknown; redo(): unknown;
  hasFormat(tag: string): boolean;
  getSelection(): Range;
  setSelection(range: Range): unknown;
  focus(): unknown;
  addEventListener(type: string, fn: (event: Event & { detail?: any }) => void): unknown;
  removeEventListener(type: string, fn: (event: Event & { detail?: any }) => void): unknown;
  destroy(): void;
}

/** The engine: the Squire class (`import Squire from "squire-rte"`), or a factory (root, config) => engine. */
export type RichTextEngineSource =
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | (new (root: HTMLElement, config?: any) => RichTextEngine)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  | ((root: HTMLElement, config?: any) => RichTextEngine);

/** The sanitizer: DOMPurify (`import DOMPurify from "dompurify"`) or a function html => clean html. */
export type RichTextSanitizer = { sanitize: (html: string, config?: Record<string, unknown>) => unknown } | ((html: string) => string);

export type RichTextCommand = "bold" | "italic" | "underline" | "bulletList" | "numberedList" | "link" | "image" | "clear" | "undo" | "redo";

export interface RichTextLabels {
  toolbar: string; content: string;
  bold: string; italic: string; underline: string; bulletList: string; numberedList: string;
  link: string; image: string; clear: string; undo: string; redo: string;
  linkUrl: string; linkApply: string; linkRemove: string; linkInvalid: string;
  /** {size} is filled in. */
  imageTooLarge: string;
  imageType: string; imageFailed: string;
  /** {count} is filled in. */
  localImages: string;
  /** 0.18.0: {count} and {size}: data: images in a paste or the value above maxImageSize. */
  largeImages: string;
  missing: string;
}

export interface RichTextNotice {
  type: "warning" | "error";
  message: string;
}

export interface RichTextOptions {
  engine?: RichTextEngineSource;
  sanitize?: RichTextSanitizer;
  /** Initial (or controlled) HTML; sanitized before it is shown. */
  value?: string;
  defaultValue?: string;
  /** The HTML after every change ("" when empty). */
  onChange?: (html: string) => void;
  /** Upload an image and return its URL (https). Without it an image becomes a data: URI up to maxImageSize. */
  onImageUpload?: (file: File) => Promise<string | { url: string }> | string | { url: string };
  /** Largest data: image in bytes (default 256 KB). */
  maxImageSize?: number;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  /** Name of the hidden input that carries the HTML in a form. */
  name?: string;
  labels?: Partial<RichTextLabels>;
  /** Commands in order; "|" starts a new group. */
  toolbar?: Array<RichTextCommand | "|">;
  /** CSS length for --oc-rich-text-min-height (default 10rem). */
  minHeight?: string;
  onNotice?: (notice: RichTextNotice) => void;
}

export interface RichTextApi {
  engine: RichTextEngine;
  getHTML(): string;
  setHTML(html: string): void;
  /** Controlled value: applied now, or once the editor loses focus. */
  setValue(html: string): void;
  focus(): void;
  exec(command: RichTextCommand): boolean;
  setDisabled(disabled: boolean): void;
  setReadOnly(readOnly: boolean): void;
  setPlaceholder(text?: string): void;
  set(options: Pick<RichTextOptions, "onChange" | "onImageUpload" | "onNotice" | "maxImageSize">): void;
  destroy(): void;
}

export const richTextLabels: RichTextLabels;
export const richTextToolbar: Array<RichTextCommand | "|">;
export const richTextIcons: Record<RichTextCommand, string>;
export const RICH_TEXT_IMAGE_TYPES: string[];
export const RICH_TEXT_PURIFY: Record<string, unknown>;

export function richTextTooltip(command: RichTextCommand, label: string, mac?: boolean): string;
export function safeHref(value: string): string | null;
export function safeImageSrc(value: string): { src?: string; local?: boolean };
export function cleanStyle(style: string): string;
export function convertOfficeLists<T extends ParentNode>(root: T): T;
export function sanitizeRichText(html: string, options: { sanitize: RichTextSanitizer; doc?: Document; maxImageSize?: number }): { html: string; fragment: DocumentFragment; localImages: number; largeImages: number };
export function isRichTextEmpty(html: string): boolean;
export function normalizeLink(value: string): string | null;
export function setRichTextDefaults(options: Partial<RichTextOptions>): Partial<RichTextOptions>;
export function bindRichText(root: HTMLElement, options?: RichTextOptions): RichTextApi | undefined;
export function initRichText(scope?: ParentNode, options?: RichTextOptions): RichTextApi[];

/** Detail of "oc-rich-text-change" on the root. */
export interface RichTextChangeDetail { html: string }
