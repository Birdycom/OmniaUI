// File: packages/ui/src/rich-text.js
// Map: labels + icons -> sanitizing (office lists, tag / attribute / style / URL allowlist, notices) -> markup parts (made when missing)
//      -> bind (engine + sanitizer required, toolbar commands, roving focus, link popover, images, value, controlled, events)
//      -> init (data-oc-rich-text, page defaults) -> boot
// Rich text (0.18.0): a small editor for mail texts and signatures. The editing engine and the sanitizer are passed in by the app,
// so neither ends up in a bundle that does not use them:
//   import Squire from "squire-rte";            // MIT, optional peer
//   import DOMPurify from "dompurify";          // optional peer
//   bindRichText(el, { engine: Squire, sanitize: DOMPurify, onChange: (html) => ... });
// Without an engine or a sanitizer the editor does not start (a clear message, never an unfiltered contenteditable).
// Everything that enters the editor (the value, a paste, a drop) goes through the sanitizer and then through an allowlist of tags,
// attributes, styles and URL schemes here. The HTML still has to be sanitized on the server before it is stored or sent.
// Events on the root: "oc-rich-text-change" ({ html }), "oc-rich-text-notice" ({ type, message }), "oc-rich-text-ready", "oc-rich-text-error".
// 0.19.0: oc-* events carry detail.reason, detail.source and detail.cancel() (see events.js).

// <oc-event>
/** 0.19.0: dispatch an oc-* CustomEvent; detail gets reason, source and cancel() (existing detail keys win). */
function emitOcEvent(target, name, detail, { reason = "change", source = "user", cancelable = false, bubbles = true } = {}) {
  const win = target.ownerDocument?.defaultView ?? globalThis;
  let event;
  const cancel = () => {
    if (event.cancelable) event.preventDefault();
    else win.console?.warn?.(`${name} cannot be cancelled; cancel() does nothing here.`);
  };
  event = new win.CustomEvent(name, { bubbles, cancelable, detail: { reason, source, ...detail, cancel } });
  target.dispatchEvent(event);
  return event;
}
// </oc-event>

/** Default texts (English). Pass `labels` to override any of them. {size} and {count} are filled in. */
export const richTextLabels = {
  toolbar: "Formatting",
  content: "Message",
  bold: "Bold",
  italic: "Italic",
  underline: "Underline",
  bulletList: "Bulleted list",
  numberedList: "Numbered list",
  link: "Link",
  image: "Image",
  clear: "Clear formatting",
  undo: "Undo",
  redo: "Redo",
  linkUrl: "Link address",
  linkApply: "Apply",
  linkRemove: "Remove link",
  linkInvalid: "Use an address that starts with https://, http://, mailto: or tel:.",
  imageTooLarge: "The image is larger than {size}. Use a smaller image.",
  imageType: "Only PNG, JPEG, GIF and WebP images can be added.",
  imageFailed: "The image could not be uploaded.",
  localImages: "{count} pasted image(s) are local files and were left out. Add them with the image button.",
  largeImages: "{count} image(s) were larger than {size} and were left out. Use smaller images.",
  missing: "The editor cannot start: pass an engine (squire-rte) and a sanitizer (DOMPurify).",
};

/** Toolbar commands in order; "|" starts a new group. */
export const richTextToolbar = ["bold", "italic", "underline", "|", "bulletList", "numberedList", "|", "link", "image", "|", "clear", "|", "undo", "redo"];

/** Omnia webicon per command. */
export const richTextIcons = {
  bold: "mdi:format-bold",
  italic: "mdi:format-italic",
  underline: "mdi:format-underline",
  bulletList: "mdi:format-list-bulleted",
  numberedList: "mdi:format-list-numbered",
  link: "mdi:link-variant",
  image: "mdi:image-outline",
  clear: "mdi:format-clear",
  undo: "mdi:undo",
  redo: "mdi:redo",
};

/** Commands that show a pressed state. */
const PRESSABLE = new Set(["bold", "italic", "underline", "bulletList", "numberedList", "link"]);
const SHORTCUTS = { bold: "B", italic: "I", underline: "U", link: "K", undo: "Z", redo: "Y" };

/** Tooltip text: the label and the shortcut ("Bold (Ctrl+B)", on a Mac "Bold (Cmd+B)"). */
export function richTextTooltip(command, label, mac = isMac()) {
  const key = SHORTCUTS[command];
  return key ? `${label} (${mac ? "Cmd" : "Ctrl"}+${key})` : label;
}

function isMac() {
  const nav = globalThis.navigator;
  return !!nav && /Mac|iPhone|iPad/.test(nav.platform || nav.userAgent || "");
}

export const RICH_TEXT_IMAGE_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp"];
const DEFAULT_MAX_IMAGE = 256 * 1024;

// ---------------------------------------------------------------------------------------------------------------------------
// Sanitizing
// ---------------------------------------------------------------------------------------------------------------------------

/** Tags that stay. Everything else is unwrapped (its content stays), except DROP: removed with its content. */
const KEEP = new Set(("A B STRONG I EM U S STRIKE SUB SUP SMALL SPAN FONT BR P DIV H1 H2 H3 H4 H5 H6 BLOCKQUOTE PRE CODE HR " +
  "UL OL LI TABLE THEAD TBODY TFOOT TR TD TH CAPTION COLGROUP COL IMG CENTER").split(" "));
const DROP = new Set(("SCRIPT STYLE TEMPLATE IFRAME FRAME FRAMESET OBJECT EMBED APPLET NOSCRIPT NOEMBED NOFRAMES XML TITLE META LINK BASE HEAD " +
  "SVG MATH FORM INPUT BUTTON SELECT TEXTAREA OPTION OPTGROUP DATALIST AUDIO VIDEO SOURCE TRACK CANVAS PORTAL DIALOG MAP AREA PARAM").split(" "));

/** Attributes per tag ("*" = every kept tag). Values are checked by ATTR_CHECK. */
const ATTRS = {
  "*": ["style", "dir", "title"],
  A: ["href", "target"],
  IMG: ["src", "alt", "width", "height"],
  TABLE: ["width", "border", "cellpadding", "cellspacing", "bgcolor", "align"],
  TD: ["colspan", "rowspan", "width", "height", "valign", "align", "bgcolor"],
  TH: ["colspan", "rowspan", "width", "height", "valign", "align", "bgcolor"],
  TR: ["valign", "align", "bgcolor"],
  COL: ["span", "width"],
  FONT: ["color", "face", "size"],
  OL: ["start", "type"],
  P: ["align"],
  DIV: ["align"],
  SPAN: ["class"],
};
const NUM = /^\d{1,4}$/;
const SIZE = /^\d{1,4}(?:\.\d+)?(?:%|px)?$/;
const COLOR = /^(?:#[0-9a-f]{3,8}|[a-z]{3,20})$/i;
const ATTR_CHECK = {
  dir: /^(?:ltr|rtl|auto)$/i,
  width: SIZE, height: SIZE,
  border: NUM, cellpadding: NUM, cellspacing: NUM, colspan: NUM, rowspan: NUM, span: NUM, start: NUM, size: /^[1-7]$/,
  bgcolor: COLOR, color: COLOR,
  align: /^(?:left|right|center|justify)$/i,
  valign: /^(?:top|middle|bottom|baseline)$/i,
  face: /^[\w\s,'"-]{1,120}$/,
  type: /^[1aAiI]$/,
  target: /^_blank$/,
  class: /^(?:font|size|color|highlight)$/,
};

/** CSS properties that may stay in a style attribute (no position, no url(), no expressions). */
const STYLE_PROPS = new Set([
  "color", "background-color", "font-family", "font-size", "font-weight", "font-style", "font-variant",
  "text-decoration", "text-decoration-line", "text-decoration-color", "text-decoration-style", "text-align", "text-indent", "text-transform",
  "vertical-align", "line-height", "letter-spacing", "white-space",
  "width", "height", "min-width", "max-width", "min-height", "max-height",
  "margin", "margin-top", "margin-right", "margin-bottom", "margin-left",
  "padding", "padding-top", "padding-right", "padding-bottom", "padding-left",
  "border", "border-top", "border-right", "border-bottom", "border-left", "border-color", "border-style", "border-width",
  "border-top-color", "border-right-color", "border-bottom-color", "border-left-color",
  "border-top-style", "border-right-style", "border-bottom-style", "border-left-style",
  "border-top-width", "border-right-width", "border-bottom-width", "border-left-width",
  "border-radius", "border-collapse", "border-spacing", "table-layout", "list-style-type",
]);
const STYLE_BAD = /url\s*\(|expression|javascript|vbscript|behavior|binding|@import|\\|var\s*\(|attr\s*\(|env\s*\(|image-set|image\s*\(|[<>]/i;
const COLORISH = /^(?:#[0-9a-f]{3,8}|[a-z]{3,20}|(?:rgb|rgba|hsl|hsla)\([\d\s.,%/]+\))$/i;

/** Allowed link targets: http(s), mailto and tel, or a whole template token such as {unsubscribe_url}. */
export function safeHref(value) {
  // 0.18.0: control characters go, spaces inside are kept as %20 ("a b.pdf" stays the same address)
  const v = String(value ?? "").replace(/[\u0000-\u001f\u007f-\u009f]/g, "").trim().replace(/ /g, "%20");
  if (/^(?:https?:\/\/|mailto:|tel:)/i.test(v)) return v;
  if (/^\{[\w.-]{1,60}\}$/.test(v)) return v;
  return null;
}

const DATA_IMAGE = /^data:image\/(?:png|jpeg|jpg|gif|webp);base64,[a-z0-9+/=\s]+$/i;

/** Allowed image sources: http(s) and data: PNG, JPEG, GIF or WebP. "local" for file:, cid: and blob: (left out with a notice). */
export function safeImageSrc(value) {
  const v = String(value ?? "").trim();
  if (/^https?:\/\//i.test(v) && !/[\u0000- ]/.test(v)) return { src: v };
  if (DATA_IMAGE.test(v)) return { src: v.replace(/\s+/g, "") };
  if (/^(?:file:|cid:|blob:)/i.test(v) || /^[a-z]:\\/i.test(v)) return { local: true };
  return {};
}

/** Keep only the allowed declarations of a style attribute; mso-*, position, url() and the like go. */
export function cleanStyle(style) {
  const out = [];
  for (const part of splitDeclarations(String(style ?? ""))) {
    const i = part.indexOf(":");
    if (i < 1) continue;
    let prop = part.slice(0, i).trim().toLowerCase();
    let value = part.slice(i + 1).trim().replace(/\s*!important$/i, "");
    if (!value || STYLE_BAD.test(value) || /[\u0000-\u001f]/.test(value)) continue;
    // Outlook writes "background:#DEEAF6": keep it as a colour only
    if (prop === "background") {
      if (!COLORISH.test(value)) continue;
      prop = "background-color";
    }
    if (!STYLE_PROPS.has(prop)) continue;
    out.push(`${prop}: ${value}`);
  }
  return out.join("; ");
}

/** Split "a: b; c: 'd;e'" at the semicolons outside quotes and brackets. */
function splitDeclarations(style) {
  const parts = [];
  let cur = "", quote = "", depth = 0;
  for (const ch of style) {
    if (quote) { if (ch === quote) quote = ""; cur += ch; continue; }
    if (ch === '"' || ch === "'") { quote = ch; cur += ch; continue; }
    if (ch === "(") depth++;
    else if (ch === ")") depth = Math.max(0, depth - 1);
    if (ch === ";" && !depth) { parts.push(cur); cur = ""; continue; }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur);
  return parts;
}

const MSO_LIST = /mso-list\s*:\s*(l\d+)\s+level(\d+)/i;
const isListPara = (el) => el.nodeType === 1 && /^(?:P|DIV|H[1-6])$/.test(el.nodeName) &&
  (MSO_LIST.test(el.getAttribute("style") || "") || /\bMsoListParagraph/i.test(el.getAttribute("class") || ""));

/** The next element sibling, skipping whitespace text and comments (the parts Word puts between list paragraphs). */
function nextListSibling(el) {
  let n = el.nextSibling;
  while (n && ((n.nodeType === 3 && !n.nodeValue.trim()) || n.nodeType === 8)) n = n.nextSibling;
  return n && n.nodeType === 1 ? n : null;
}

/** Word / Outlook list paragraphs (MsoListParagraph, mso-list: l1 level2) become real ul / ol lists, nested by level. */
export function convertOfficeLists(root) {
  const doc = root.ownerDocument || root;
  const firsts = [...root.querySelectorAll("p, div, h1, h2, h3, h4, h5, h6")].filter((el) => isListPara(el));
  const done = new Set();
  for (const first of firsts) {
    if (done.has(first) || !first.parentNode) continue;
    const run = [];
    for (let el = first; el && isListPara(el); el = nextListSibling(el)) { run.push(el); done.add(el); }
    const stack = []; // { level, ordered, list }
    for (const p of run) {
      const level = Number((p.getAttribute("style") || "").match(MSO_LIST)?.[2] || 1);
      // the bullet or number Word draws itself, in a span with mso-list: Ignore (inside <![if !supportLists]>)
      let ordered = false;
      const marker = [...p.querySelectorAll("[style]")].find((n) => /mso-list\s*:\s*ignore/i.test(n.getAttribute("style")));
      if (marker) {
        const text = marker.textContent.replace(/ /g, " ").trim();
        ordered = /^\(?(?:\d{1,3}|[a-z]|[ivxlcdm]{1,6})[.)]$/i.test(text);
        let gone = marker;
        // the empty wrappers around the marker (a Symbol font span) go too
        while (gone.parentNode && gone.parentNode !== p && gone.parentNode.textContent.trim() === gone.textContent.trim()) gone = gone.parentNode;
        gone.remove();
      }
      while (stack.length && stack[stack.length - 1].level > level) stack.pop();
      let top = stack[stack.length - 1];
      if (top && top.level === level && top.ordered !== ordered) { stack.pop(); top = stack[stack.length - 1]; if (top && top.level === level) top = null; }
      if (!top || top.level < level) {
        const list = doc.createElement(ordered ? "ol" : "ul");
        if (top) {
          const lastLi = top.list.lastElementChild || top.list.appendChild(doc.createElement("li"));
          lastLi.append(list);
        } else {
          p.before(list);
        }
        top = { level, ordered, list };
        stack.push(top);
      }
      const li = doc.createElement("li");
      while (p.firstChild) li.append(p.firstChild);
      // the leading spaces Word puts after the marker
      while (li.firstChild && li.firstChild.nodeType === 3 && !li.firstChild.nodeValue.replace(/ /g, " ").trim()) li.firstChild.remove();
      top.list.append(li);
      p.remove();
    }
  }
  return root;
}

/** Walk the parsed tree: drop / unwrap tags, keep allowed attributes, check URLs and styles. Returns { localImages,
 *  largeImages } (0.18.0: data: images above maxDataImage bytes are left out). */
function applyAllowlist(root, { maxDataImage = 0 } = {}) {
  let localImages = 0;
  let largeImages = 0;
  const walk = (parent) => {
    for (let node = parent.firstChild; node;) {
      const next = node.nextSibling;
      if (node.nodeType === 8 || node.nodeType === 7 || node.nodeType === 10) { node.remove(); node = next; continue; }
      if (node.nodeType !== 1) { if (node.nodeType !== 3) node.remove(); node = next; continue; }
      const tag = node.nodeName.toUpperCase();
      // namespaced Office tags: v:shape / w:* go with their content, o:p keeps its (empty paragraph) content
      if (tag.includes(":") && !/^O:P$/.test(tag)) { node.remove(); node = next; continue; }
      if (DROP.has(tag)) { node.remove(); node = next; continue; }
      if (!KEEP.has(tag)) {
        const first = node.firstChild;
        node.replaceWith(...node.childNodes);
        node = first || next;
        continue;
      }
      const allowed = new Set([...ATTRS["*"], ...(ATTRS[tag] || [])]);
      for (const attr of [...node.attributes]) {
        const name = attr.name.toLowerCase();
        const value = attr.value;
        if (!allowed.has(name)) { node.removeAttribute(attr.name); continue; }
        if (name === "style") {
          const style = cleanStyle(value);
          if (style) node.setAttribute("style", style); else node.removeAttribute("style");
        } else if (name === "href") {
          const href = safeHref(value);
          if (href) node.setAttribute("href", href); else node.removeAttribute("href");
        } else if (name === "src") {
          const img = safeImageSrc(value);
          // a data: image holds its bytes in base64 (4 characters per 3 bytes)
          const bytes = img.src?.startsWith("data:") ? Math.floor((img.src.length - img.src.indexOf(",") - 1) * 0.75) : 0;
          if (img.src && maxDataImage > 0 && bytes > maxDataImage) { node.removeAttribute("src"); node.setAttribute("data-oc-large", ""); }
          else if (img.src) node.setAttribute("src", img.src);
          else { node.removeAttribute("src"); if (img.local) node.setAttribute("data-oc-local", ""); }
        } else if (name === "class") {
          const keep = value.split(/\s+/).filter((c) => ATTR_CHECK.class.test(c));
          if (keep.length) node.setAttribute("class", keep.join(" ")); else node.removeAttribute("class");
        } else if (ATTR_CHECK[name] && !ATTR_CHECK[name].test(value.trim())) {
          node.removeAttribute(attr.name);
        }
      }
      if (tag === "A") {
        if (node.hasAttribute("href")) node.setAttribute("rel", "noopener noreferrer");
        else { const first = node.firstChild; node.replaceWith(...node.childNodes); node = first || next; continue; }
      }
      if (tag === "IMG" && !node.hasAttribute("src")) {
        if (node.hasAttribute("data-oc-local")) localImages++;
        if (node.hasAttribute("data-oc-large")) largeImages++;
        node.remove(); node = next; continue;
      }
      walk(node);
      node = next;
    }
  };
  walk(root);
  return { localImages, largeImages };
}

/** DOMPurify settings: an allowlist of its own before ours (class and style stay for the Office list step). */
export const RICH_TEXT_PURIFY = {
  ALLOWED_TAGS: [...KEEP].map((t) => t.toLowerCase()),
  ALLOWED_ATTR: [...new Set(Object.values(ATTRS).flat()), "class"],
  ALLOW_DATA_ATTR: false,
  // DOMPurify tests every attribute value without a scheme against this too (widths, colours): the last two branches keep those.
  // file:, cid: and blob: pass here so the allowlist below can count the local images it leaves out.
  ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel|file|cid|blob):|data:image\/(?:png|jpe?g|gif|webp);base64,|[^a-z]|[a-z+.-]+(?:[^a-z+.:-]|$))/i,
  KEEP_CONTENT: true,
  WHOLE_DOCUMENT: false,
};

/** A sanitizer from the option: a DOMPurify instance (or factory with .sanitize), or a function html => html. */
function resolveSanitizer(sanitize, win) {
  if (!sanitize) return null;
  if (typeof sanitize === "function" && typeof sanitize.sanitize !== "function") {
    // a DOMPurify factory without a window (server import) has no sanitize; a plain function is used as it is
    return (html) => String(sanitize(html) ?? "");
  }
  let purify = sanitize;
  if (typeof purify.sanitize !== "function") return null;
  if (purify.isSupported === false && typeof purify === "function" && win) purify = purify(win);
  if (purify.isSupported === false) return null;
  return (html) => String(purify.sanitize(html, RICH_TEXT_PURIFY));
}

/**
 * Clean HTML for the editor: the sanitizer first, then the Office list step and the allowlist of this file.
 * Returns { html, fragment, localImages, largeImages }; the fragment belongs to `doc`. 0.18.0: maxImageSize (bytes)
 * leaves out data: images above it (a paste or a value with a big inline image), counted in largeImages.
 */
export function sanitizeRichText(html, { sanitize, doc = globalThis.document, maxImageSize = 0 } = {}) {
  const win = doc?.defaultView || globalThis.window;
  const clean = resolveSanitizer(sanitize, win);
  if (!clean) throw new Error(richTextLabels.missing);
  const purified = clean(String(html ?? ""));
  // parse in an inert document: nothing loads or runs while the tree is checked
  const Parser = win?.DOMParser || globalThis.DOMParser;
  const parsed = new Parser().parseFromString(`<!doctype html><html><body>${purified}</body></html>`, "text/html");
  const body = parsed.body;
  convertOfficeLists(body);
  const { localImages, largeImages } = applyAllowlist(body, { maxDataImage: maxImageSize });
  const fragment = doc.createDocumentFragment();
  for (const child of [...body.childNodes]) fragment.append(doc.importNode(child, true));
  return { html: body.innerHTML, fragment, localImages, largeImages };
}

/** True when the editor holds no text, image, table or rule. */
export function isRichTextEmpty(html) {
  const s = String(html ?? "");
  if (/<(?:img|table|hr|li)\b/i.test(s)) return false;
  return !s.replace(/<[^>]*>/g, "").replace(/&nbsp;| |​|\s/g, "");
}

// ---------------------------------------------------------------------------------------------------------------------------
// Markup parts (made when the markup does not have them, e.g. a bare <div data-oc-rich-text>)
// ---------------------------------------------------------------------------------------------------------------------------

let uid = 0;
const create = (doc, tag, attrs = {}, cls) => {
  const el = doc.createElement(tag);
  if (cls) el.className = cls;
  for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) el.setAttribute(k, v === true ? "" : String(v));
  return el;
};

function buildToolbar(doc, labels, commands, contentId) {
  const bar = create(doc, "div", { role: "toolbar", "aria-label": labels.toolbar, "aria-controls": contentId }, "oc-rich-text__toolbar");
  let group = null;
  const mac = isMac();
  for (const cmd of commands) {
    if (cmd === "|") { group = null; continue; }
    if (!richTextIcons[cmd]) continue;
    if (!group) group = bar.appendChild(create(doc, "div", { role: "group" }, "oc-toggle-group oc-toggle-group--spaced"));
    const btn = create(doc, "button", {
      type: "button",
      "data-oc-rt": cmd,
      "aria-label": labels[cmd],
      "data-tooltip": richTextTooltip(cmd, labels[cmd], mac),
      "aria-pressed": PRESSABLE.has(cmd) ? "false" : null,
      "aria-keyshortcuts": SHORTCUTS[cmd] ? `${mac ? "Meta" : "Control"}+${SHORTCUTS[cmd]}` : null,
    }, "oc-toggle oc-toggle--sm oc-toggle--icon oc-tooltip oc-tooltip--bottom");
    const icon = create(doc, "iconify-icon", { icon: richTextIcons[cmd], "aria-hidden": "true" });
    btn.append(icon);
    group.append(btn);
  }
  return bar;
}

function buildLinkPopover(doc, labels, id) {
  const pop = create(doc, "div", { id, popover: "auto" }, "oc-popover oc-rich-text__link");
  const label = create(doc, "label", { for: `${id}-url` }, "oc-field-label");
  label.textContent = labels.linkUrl;
  const input = create(doc, "input", { id: `${id}-url`, type: "text", inputmode: "url", autocomplete: "off", spellcheck: "false", placeholder: "https://" }, "oc-input");
  const error = create(doc, "p", { id: `${id}-error` }, "oc-field-error oc-rich-text__link-error");
  input.setAttribute("aria-describedby", error.id);
  const actions = create(doc, "div", {}, "oc-rich-text__link-actions");
  const apply = create(doc, "button", { type: "button", "data-oc-rt-link": "apply" }, "oc-btn oc-btn--sm");
  apply.textContent = labels.linkApply;
  const remove = create(doc, "button", { type: "button", "data-oc-rt-link": "remove" }, "oc-btn oc-btn--ghost oc-btn--sm");
  remove.textContent = labels.linkRemove;
  actions.append(apply, remove);
  pop.append(label, input, error, actions);
  return pop;
}

// ---------------------------------------------------------------------------------------------------------------------------
// Bind
// ---------------------------------------------------------------------------------------------------------------------------

/** Page-wide defaults for initRichText (and bindRichText): { engine, sanitize, onImageUpload, ... }. */
const defaults = {};
export function setRichTextDefaults(options = {}) {
  Object.assign(defaults, options);
  return { ...defaults };
}

/** Normalize what the link field holds: www. gets https://, an e-mail address mailto:. null when not allowed. */
export function normalizeLink(value) {
  const v = String(value ?? "").trim();
  if (!v) return null;
  if (/^www\./i.test(v)) return safeHref(`https://${v}`);
  // a bare domain (company1.example/path) gets https://
  if (/^[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}(?:[/?#]\S*)?$/i.test(v)) return safeHref(`https://${v}`);
  if (/^[^\s@:/]+@[^\s@:/]+\.[a-z]{2,}$/i.test(v)) return safeHref(`mailto:${v}`);
  if (/^\+?[\d\s().-]{6,}$/.test(v)) return safeHref(`tel:${v.replace(/[\s().-]/g, "")}`);
  return safeHref(v);
}

const readFileAsDataUrl = (file, win) => new Promise((resolve, reject) => {
  const reader = new win.FileReader();
  reader.onload = () => resolve(String(reader.result));
  reader.onerror = () => reject(reader.error);
  reader.readAsDataURL(file);
});

/** Upload to data-oc-upload-url: POST FormData("file"), the Laravel CSRF token when the page has one; JSON { url } back. */
function urlUploader(url, win) {
  return async (file) => {
    const doc = win.document;
    const body = new win.FormData();
    body.append("file", file);
    const token = doc.querySelector('meta[name="csrf-token"]')?.getAttribute("content");
    const res = await win.fetch(url, { method: "POST", body, headers: { Accept: "application/json", ...(token ? { "X-CSRF-TOKEN": token } : {}) }, credentials: "same-origin" });
    if (!res.ok) throw new Error(`Upload failed (${res.status})`);
    const data = await res.json();
    return data?.url;
  };
}

/**
 * Bind one editor root (.oc-rich-text). Options: engine (the Squire class), sanitize (DOMPurify or html => html), value,
 * defaultValue, onChange(html), onImageUpload(file) => url, maxImageSize (bytes, default 256 KB for data: images), placeholder,
 * disabled, readOnly, name (hidden input), labels, toolbar, minHeight, onNotice({ type, message }).
 * Returns the API ({ getHTML, setHTML, setValue, focus, setDisabled, setReadOnly, setPlaceholder, set, exec, destroy, engine }),
 * or undefined when the engine or the sanitizer is missing (the root then shows why).
 */
export function bindRichText(root, options = {}) {
  if (!root) return undefined;
  if (root._ocRichText) return root._ocRichText;
  const doc = root.ownerDocument;
  const win = doc.defaultView;
  const data = root.dataset;
  const opts = {
    ...defaults,
    placeholder: data.placeholder,
    name: data.name,
    maxImageSize: data.ocMaxImageSize ? Number(data.ocMaxImageSize) : undefined,
    disabled: "ocDisabled" in data || undefined,
    readOnly: "ocReadonly" in data || undefined,
    minHeight: data.ocMinHeight,
    ...stripUndefined(options),
  };
  if (!opts.onImageUpload && data.ocUploadUrl) opts.onImageUpload = urlUploader(data.ocUploadUrl, win);
  let dataLabels = {};
  try { dataLabels = data.ocLabels ? JSON.parse(data.ocLabels) : {}; } catch { /* not JSON: the defaults */ }
  const labels = { ...richTextLabels, ...dataLabels, ...(opts.labels || {}) };
  const made = []; // parts this script added (removed again by destroy)
  const id = root.id && doc.getElementById(root.id) === root ? root.id : `oc-rich-text-${++uid}`;
  root.classList.add("oc-rich-text");
  // 0.18.0: the same markup twice on a page (a snippet copied for two editors) has the same ids: the link button of the
  // second editor would open the popover of the first. Ids inside this editor that another element already has get a
  // prefix, and the references inside the editor (for, aria-*, popovertarget) follow.
  const renamed = new Map();
  root.querySelectorAll("[id]").forEach((el) => {
    if (doc.getElementById(el.id) !== el) { renamed.set(el.id, `${id}-${el.id}`); el.id = `${id}-${el.id}`; }
  });
  if (renamed.size) {
    const refs = ["for", "aria-describedby", "aria-labelledby", "aria-controls", "popovertarget", "list"];
    root.querySelectorAll(refs.map((a) => `[${a}]`).join(",")).forEach((el) => {
      for (const a of refs) {
        const v = el.getAttribute(a);
        if (v) el.setAttribute(a, v.split(/\s+/).map((t) => renamed.get(t) ?? t).join(" "));
      }
    });
  }

  // parts: content, notice, hidden value, toolbar, link popover, file input
  let content = root.querySelector(".oc-rich-text__content");
  if (!content) { content = create(doc, "div", {}, "oc-rich-text__content"); root.append(content); made.push(content); }
  if (!content.id) content.id = `${id}-content`;
  let notice = root.querySelector(".oc-rich-text__notice");
  if (!notice) { notice = create(doc, "p", { role: "status", "aria-live": "polite" }, "oc-rich-text__notice"); root.append(notice); made.push(notice); }
  let hidden = root.querySelector("input.oc-rich-text__value");
  if (!hidden && opts.name) { hidden = create(doc, "input", { type: "hidden", name: opts.name }, "oc-rich-text__value"); root.append(hidden); made.push(hidden); }

  const fail = (message, error) => {
    root.classList.add("oc-rich-text--unavailable");
    notice.dataset.type = "error";
    notice.textContent = message;
    content.removeAttribute("contenteditable");
    // eslint-disable-next-line no-console
    console.error(`[OmniaUI rich-text] ${message}`, error ?? "");
    emitOcEvent(root, "oc-rich-text-error", { message, error }, { reason: "error", source: "system" });
    return undefined;
  };

  const sanitizer = resolveSanitizer(opts.sanitize, win);
  const Engine = opts.engine;
  if (!Engine || !sanitizer) return fail(labels.missing);

  let toolbar = root.querySelector(".oc-rich-text__toolbar");
  if (!toolbar) {
    toolbar = buildToolbar(doc, labels, opts.toolbar || richTextToolbar, content.id);
    root.prepend(toolbar);
    made.push(toolbar);
  }
  const buttons = () => [...toolbar.querySelectorAll("[data-oc-rt]")];
  // server-rendered markup says Ctrl: on a Mac the shortcuts use Cmd
  if (isMac()) for (const b of buttons()) { const t = b.getAttribute("data-tooltip"); if (t) b.setAttribute("data-tooltip", t.replace("(Ctrl+", "(Cmd+")); }
  const btn = (cmd) => toolbar.querySelector(`[data-oc-rt="${cmd}"]`);
  let linkPop = root.querySelector(".oc-rich-text__link[popover]");
  if (!linkPop && btn("link")) { linkPop = buildLinkPopover(doc, labels, `${id}-link`); root.append(linkPop); made.push(linkPop); }
  if (linkPop && !linkPop.id) linkPop.id = `${id}-link`;
  if (linkPop && btn("link")) {
    btn("link").setAttribute("popovertarget", linkPop.id);
    btn("link").setAttribute("aria-haspopup", "dialog");
    btn("link").setAttribute("aria-expanded", "false");
  }
  let fileInput = root.querySelector("input.oc-rich-text__file");
  if (!fileInput && btn("image")) {
    fileInput = create(doc, "input", { type: "file", accept: RICH_TEXT_IMAGE_TYPES.join(","), hidden: true, tabindex: "-1", "aria-hidden": "true" }, "oc-rich-text__file");
    root.append(fileInput);
    made.push(fileInput);
  }

  // content: a labelled multi-line text box
  content.setAttribute("role", "textbox");
  content.setAttribute("aria-multiline", "true");
  if (!content.hasAttribute("aria-label") && !content.hasAttribute("aria-labelledby")) content.setAttribute("aria-label", labels.content);
  if (!notice.id) notice.id = `${id}-notice`;
  const described = new Set((content.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean));
  described.add(notice.id);
  content.setAttribute("aria-describedby", [...described].join(" "));
  if (opts.minHeight) root.style.setProperty("--oc-rich-text-min-height", String(opts.minHeight));

  // notices: the status line under the editor + an event (+ onNotice)
  let noticeTimer = 0;
  const say = (type, message) => {
    notice.dataset.type = type;
    notice.textContent = message;
    win.clearTimeout(noticeTimer);
    if (type !== "error") noticeTimer = win.setTimeout(() => { if (notice.textContent === message) notice.textContent = ""; }, 10000);
    opts.onNotice?.({ type, message });
    emitOcEvent(root, "oc-rich-text-notice", { type, message }, { reason: "notice", source: "system" });
  };

  const maxImage = () => (Number.isFinite(opts.maxImageSize) && opts.maxImageSize > 0 ? opts.maxImageSize : DEFAULT_MAX_IMAGE);
  const clean = (html) => {
    // 0.18.0: the size limit of data: images also holds for pasted HTML and the value, not only for picked files
    const result = sanitizeRichText(html, { sanitize: sanitizer, doc, maxImageSize: maxImage() });
    if (result.localImages) say("warning", labels.localImages.replace("{count}", String(result.localImages)));
    if (result.largeImages) say("warning", labels.largeImages.replace("{count}", String(result.largeImages)).replace("{size}", `${Math.round(maxImage() / 1024)} KB`));
    return result;
  };

  // the initial value, before the engine owns the content (markup in the content is sanitized like everything else)
  const initial = opts.value ?? opts.defaultValue ?? (hidden?.value || content.innerHTML);
  content.innerHTML = "";

  let engine;
  try {
    const config = {
      blockTag: "DIV",
      tagAttributes: { a: { rel: "noopener noreferrer" } },
      sanitizeToDOMFragment: (html) => clean(html).fragment,
      didError: (error) => console.error("[OmniaUI rich-text]", error), // eslint-disable-line no-console
    };
    engine = typeof Engine === "function" && Engine.prototype && typeof Engine.prototype.setHTML === "function" ? new Engine(content, config) : Engine(content, config);
  } catch (error) {
    return fail(labels.missing, error);
  }

  // value: emitted on change; a value from outside is not written back while the editor has focus (the caret would jump)
  let focused = false;
  let lastHtml = "";
  let pending = null;
  const normalize = (html) => (isRichTextEmpty(html) ? "" : html);
  const read = () => normalize(engine.getHTML());
  const updateEmpty = (html) => content.toggleAttribute("data-empty", html === "");
  const write = (html) => {
    engine.setHTML(String(html ?? ""));
    lastHtml = read();
    if (hidden) hidden.value = lastHtml;
    updateEmpty(lastHtml);
  };
  const emit = () => {
    const html = read();
    updateEmpty(html);
    if (html === lastHtml) return;
    lastHtml = html;
    if (hidden) {
      hidden.value = html;
      hidden.dispatchEvent(new win.Event("input", { bubbles: true }));
    }
    opts.onChange?.(html);
    emitOcEvent(root, "oc-rich-text-change", { html }, { reason: "input", source: "user" });
  };

  // toolbar state
  const inLink = (range) => {
    let n = range?.startContainer;
    while (n && n !== content) { if (n.nodeName === "A") return n; n = n.parentNode; }
    return null;
  };
  const state = {
    bold: () => engine.hasFormat("B") || engine.hasFormat("STRONG"),
    italic: () => engine.hasFormat("I") || engine.hasFormat("EM"),
    underline: () => engine.hasFormat("U"),
    bulletList: () => engine.hasFormat("UL"),
    numberedList: () => engine.hasFormat("OL"),
    link: () => !!inLink(engine.getSelection()),
  };
  let canUndo = false, canRedo = false;
  let locked = false; // disabled or read-only
  const refresh = () => {
    for (const b of buttons()) {
      const cmd = b.dataset.ocRt;
      if (state[cmd]) {
        let on = false;
        try { on = focused || content.contains(doc.activeElement) || cmd === "link" ? !!state[cmd]() : false; } catch { on = false; }
        b.setAttribute("aria-pressed", String(on));
      }
      b.disabled = locked || (cmd === "undo" && !canUndo) || (cmd === "redo" && !canRedo);
    }
    rove();
  };

  // roving focus in the toolbar: one tab stop, arrows / Home / End move
  let active = null;
  function rove(target) {
    const list = buttons().filter((b) => !b.disabled);
    if (target) active = target;
    if (!active || !list.includes(active)) active = list[0] || null;
    for (const b of buttons()) b.tabIndex = b === active ? 0 : -1;
  }
  const onToolbarKey = (e) => {
    const list = buttons().filter((b) => !b.disabled);
    const i = list.indexOf(e.target.closest?.("[data-oc-rt]"));
    if (i < 0) return;
    let to = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") to = (i + 1) % list.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") to = (i - 1 + list.length) % list.length;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = list.length - 1;
    else if (e.key === "Escape") { e.preventDefault(); engine.focus(); return; }
    if (to < 0) return;
    e.preventDefault();
    rove(list[to]);
    list[to].focus();
  };
  // keep the selection in the editor: a toolbar button must not take the focus on mousedown
  const onToolbarDown = (e) => { if (e.target.closest?.("[data-oc-rt]")) e.preventDefault(); };

  const commands = {
    bold: () => (state.bold() ? engine.removeBold() : engine.bold()),
    italic: () => (state.italic() ? engine.removeItalic() : engine.italic()),
    underline: () => (state.underline() ? engine.removeUnderline() : engine.underline()),
    bulletList: () => (state.bulletList() ? engine.removeList() : engine.makeUnorderedList()),
    numberedList: () => (state.numberedList() ? engine.removeList() : engine.makeOrderedList()),
    clear: () => engine.removeAllFormatting(),
    undo: () => engine.undo(),
    redo: () => engine.redo(),
    image: () => pickImage(),
    link: () => {}, // the button opens the link popover (popovertarget)
  };
  const exec = (cmd) => {
    if (locked || !commands[cmd]) return false;
    if (cmd !== "link" && cmd !== "image" && !content.contains(doc.activeElement)) engine.focus();
    commands[cmd]();
    refresh();
    emit();
    return true;
  };
  const onToolbarClick = (e) => {
    const b = e.target.closest?.("[data-oc-rt]");
    if (!b || b.disabled || !toolbar.contains(b)) return;
    rove(b);
    if (b.dataset.ocRt !== "link") exec(b.dataset.ocRt);
  };

  // link popover: remembers the selection when it opens, applies or removes the link on that selection
  let linkRange = null;
  const linkInput = linkPop?.querySelector("input");
  const linkError = linkPop?.querySelector(".oc-rich-text__link-error");
  const setLinkError = (message) => {
    if (linkError) linkError.textContent = message || "";
    if (message) linkInput?.setAttribute("aria-invalid", "true");
    else linkInput?.removeAttribute("aria-invalid");
  };
  const onLinkToggle = (e) => {
    const open = e.newState === "open";
    btn("link")?.setAttribute("aria-expanded", String(open));
    if (open) {
      if (locked) { linkPop.hidePopover?.(); return; }
      linkRange = engine.getSelection().cloneRange();
      const a = inLink(linkRange);
      if (linkInput) linkInput.value = a?.getAttribute("href") || "";
      setLinkError("");
      win.requestAnimationFrame?.(() => linkInput?.focus());
      if (!win.requestAnimationFrame) linkInput?.focus();
    } else if (!doc.activeElement || doc.activeElement === doc.body || linkPop.contains(doc.activeElement)) {
      // closed with Escape or from inside: back to the text; a click elsewhere keeps its own focus
      restoreSelection();
    }
  };
  const restoreSelection = () => {
    engine.focus();
    if (linkRange) { try { engine.setSelection(linkRange); } catch { /* the range left the document */ } }
  };
  const selectWholeLink = () => {
    const range = engine.getSelection();
    const a = inLink(range);
    if (a && range.collapsed) {
      const r = doc.createRange();
      r.selectNodeContents(a);
      engine.setSelection(r);
    }
  };
  const applyLink = () => {
    const url = normalizeLink(linkInput?.value);
    if (!url) { setLinkError(labels.linkInvalid); linkInput?.focus(); return; }
    linkPop.hidePopover?.();
    restoreSelection();
    selectWholeLink();
    engine.makeLink(url, { rel: "noopener noreferrer" });
    refresh();
    emit();
  };
  const removeLink = () => {
    linkPop.hidePopover?.();
    restoreSelection();
    selectWholeLink();
    engine.removeLink();
    refresh();
    emit();
  };
  const onLinkClick = (e) => {
    const action = e.target.closest?.("[data-oc-rt-link]")?.dataset.ocRtLink;
    if (action === "apply") applyLink();
    else if (action === "remove") removeLink();
  };
  const onLinkKey = (e) => {
    if (e.key === "Enter" && e.target === linkInput) { e.preventDefault(); applyLink(); }
  };

  // images: upload hook (onImageUpload / data-oc-upload-url) or a data: URI up to maxImageSize
  let imageRange = null;
  function pickImage() {
    if (!fileInput || locked) return;
    imageRange = engine.getSelection().cloneRange();
    fileInput.value = "";
    fileInput.click();
  }
  async function insertImages(files, range) {
    for (const file of files) {
      if (!RICH_TEXT_IMAGE_TYPES.includes(file.type)) { say("error", labels.imageType); continue; }
      let src = null;
      try {
        if (opts.onImageUpload) {
          root.setAttribute("aria-busy", "true");
          const result = await opts.onImageUpload(file);
          src = typeof result === "string" ? result : result?.url;
        } else {
          if (file.size > maxImage()) { say("error", labels.imageTooLarge.replace("{size}", `${Math.round(maxImage() / 1024)} KB`)); continue; }
          src = await readFileAsDataUrl(file, win);
        }
      } catch (error) {
        say("error", labels.imageFailed);
        console.error("[OmniaUI rich-text]", error); // eslint-disable-line no-console
        continue;
      } finally {
        root.removeAttribute("aria-busy");
      }
      // 0.18.0: an upload may answer with a relative address ("/storage/1.png"): resolve it against the page
      if (typeof src === "string" && src && !/^(?:[a-z][a-z0-9+.-]*:)/i.test(src)) {
        try { src = new win.URL(src, win.location.href).href; } catch { /* not a URL */ }
      }
      const ok = safeImageSrc(src).src;
      if (!ok) { say("error", labels.imageFailed); continue; }
      engine.focus();
      if (range) { try { engine.setSelection(range); } catch { /* gone */ } }
      engine.insertImage(ok, { alt: file.name.replace(/\.[^.]+$/, "") });
      range = null;
      emit();
    }
  }
  const onFile = () => {
    const files = [...(fileInput.files || [])];
    if (files.length) insertImages(files, imageRange);
  };
  // a pasted image (no HTML with it) and dropped image files
  const onPasteImage = (e) => {
    if (locked) return;
    const items = [...(e.detail?.clipboardData?.items || [])];
    const files = items.filter((i) => i.kind === "file" && /^image\//.test(i.type)).map((i) => i.getAsFile()).filter(Boolean);
    if (files.length) insertImages(files, engine.getSelection());
  };
  const onDrop = (e) => {
    const files = [...(e.dataTransfer?.files || [])];
    if (!files.length) return;
    e.preventDefault();
    e.stopPropagation();
    if (locked) return;
    const pos = doc.caretRangeFromPoint?.(e.clientX, e.clientY) || (() => {
      const p = doc.caretPositionFromPoint?.(e.clientX, e.clientY);
      if (!p) return null;
      const r = doc.createRange();
      r.setStart(p.offsetNode, p.offset);
      return r;
    })();
    // every dropped file goes in: one that is not an image (a pdf) gets the "not an image" notice instead of nothing
    insertImages(files, pos && content.contains(pos.startContainer) ? pos : engine.getSelection());
  };

  // Ctrl/Cmd+K opens the link popover
  const onContentKey = (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k") {
      e.preventDefault();
      // the editor owns Ctrl+K here: a page-wide shortcut (a site search) must not open as well
      e.stopPropagation();
      if (!locked) btn("link")?.click();
    }
  };

  const onEngineInput = () => emit();
  const onEngineState = () => refresh();
  const onUndoState = (e) => { canUndo = !!e.detail?.canUndo; canRedo = !!e.detail?.canRedo; refresh(); };
  const onFocus = () => { focused = true; root.classList.add("oc-rich-text--focus"); refresh(); };
  const onBlur = () => {
    focused = false;
    root.classList.remove("oc-rich-text--focus");
    emit();
    if (pending !== null) { const next = pending; pending = null; if (normalize(next) !== lastHtml) write(next); }
    refresh();
  };

  engine.addEventListener("input", onEngineInput);
  engine.addEventListener("pathChange", onEngineState);
  engine.addEventListener("select", onEngineState);
  engine.addEventListener("cursor", onEngineState);
  engine.addEventListener("undoStateChange", onUndoState);
  engine.addEventListener("focus", onFocus);
  engine.addEventListener("blur", onBlur);
  engine.addEventListener("pasteImage", onPasteImage);
  content.addEventListener("keydown", onContentKey);
  content.addEventListener("drop", onDrop, true);
  toolbar.addEventListener("mousedown", onToolbarDown);
  toolbar.addEventListener("click", onToolbarClick);
  toolbar.addEventListener("keydown", onToolbarKey);
  linkPop?.addEventListener("toggle", onLinkToggle);
  linkPop?.addEventListener("click", onLinkClick);
  linkPop?.addEventListener("keydown", onLinkKey);
  fileInput?.addEventListener("change", onFile);

  const setLocked = () => {
    locked = !!(opts.disabled || opts.readOnly);
    content.setAttribute("contenteditable", locked ? "false" : "true");
    if (opts.readOnly) content.setAttribute("aria-readonly", "true"); else content.removeAttribute("aria-readonly");
    if (opts.disabled) content.setAttribute("aria-disabled", "true"); else content.removeAttribute("aria-disabled");
    root.classList.toggle("oc-rich-text--disabled", !!opts.disabled);
    root.classList.toggle("oc-rich-text--readonly", !!opts.readOnly && !opts.disabled);
    if (hidden) hidden.disabled = !!opts.disabled;
    if (locked && linkPop?.matches?.(":popover-open")) linkPop.hidePopover();
    refresh();
  };
  const setPlaceholder = (text) => {
    if (text) content.setAttribute("data-placeholder", text); else content.removeAttribute("data-placeholder");
  };

  write(initial);
  setPlaceholder(opts.placeholder);
  setLocked();

  const api = {
    engine,
    /** The current HTML ("" when empty). */
    getHTML: () => read(),
    /** Replace the content (sanitized); no change event. */
    setHTML: (html) => write(html),
    /** A controlled value: applied now, or after the editor loses focus. */
    setValue(html) {
      const next = String(html ?? "");
      if (normalize(next) === lastHtml) { pending = null; return; }
      if (focused) { pending = next; return; }
      write(next);
    },
    focus: () => engine.focus(),
    exec,
    setDisabled(on) { opts.disabled = !!on; setLocked(); },
    setReadOnly(on) { opts.readOnly = !!on; setLocked(); },
    setPlaceholder(text) { opts.placeholder = text; setPlaceholder(text); },
    /** Swap callbacks (onChange, onImageUpload, onNotice) or maxImageSize. */
    set(next) { Object.assign(opts, stripUndefined(next)); },
    destroy() {
      engine.removeEventListener("input", onEngineInput);
      engine.removeEventListener("pathChange", onEngineState);
      engine.removeEventListener("select", onEngineState);
      engine.removeEventListener("cursor", onEngineState);
      engine.removeEventListener("undoStateChange", onUndoState);
      engine.removeEventListener("focus", onFocus);
      engine.removeEventListener("blur", onBlur);
      engine.removeEventListener("pasteImage", onPasteImage);
      content.removeEventListener("keydown", onContentKey);
      content.removeEventListener("drop", onDrop, true);
      toolbar.removeEventListener("mousedown", onToolbarDown);
      toolbar.removeEventListener("click", onToolbarClick);
      toolbar.removeEventListener("keydown", onToolbarKey);
      linkPop?.removeEventListener("toggle", onLinkToggle);
      linkPop?.removeEventListener("click", onLinkClick);
      linkPop?.removeEventListener("keydown", onLinkKey);
      fileInput?.removeEventListener("change", onFile);
      win.clearTimeout(noticeTimer);
      try { engine.destroy(); } catch { /* already gone */ }
      content.removeAttribute("contenteditable");
      for (const el of made) el.remove();
      delete root._ocRichText;
    },
  };
  root._ocRichText = api;
  refresh();
  emitOcEvent(root, "oc-rich-text-ready", { api }, { reason: "init", source: "system" });
  return api;
}

function stripUndefined(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj || {})) if (v !== undefined) out[k] = v;
  return out;
}

/**
 * Bind every [data-oc-rich-text] under scope (once each). The engine and sanitizer come from options, setRichTextDefaults() or
 * the page globals window.Squire and window.DOMPurify (plain script tags).
 */
export function initRichText(scope = globalThis.document, options = {}) {
  const win = (scope?.ownerDocument || scope)?.defaultView || globalThis.window;
  const base = { engine: defaults.engine || win?.Squire, sanitize: defaults.sanitize || win?.DOMPurify, ...stripUndefined(options) };
  const out = [];
  scope?.querySelectorAll?.("[data-oc-rich-text]").forEach((el) => { const api = bindRichText(el, base); if (api) out.push(api); });
  return out;
}

// Starts on its own as /js/oc-rich-text.js (`npx omniaui copy-js rich-text`), with ?auto or data-oc-auto on the tag.
function autoStart() {
  if (typeof document === "undefined") return false;
  const url = String(import.meta.url);
  if (url.includes("oc-rich-text") || /[?&]auto(=|&|$)/.test(url)) return true;
  const file = url.split(/[?#]/)[0];
  return [...document.querySelectorAll("script[data-oc-auto][src]")].some((s) => s.src.split(/[?#]/)[0] === file);
}
if (autoStart()) {
  const run = () => initRichText(document);
  const boot = () => {
    // the engine and the sanitizer may come from script tags after this one: wait for the page load once
    const ready = (defaults.engine || window.Squire) && (defaults.sanitize || window.DOMPurify);
    if (!ready && document.readyState !== "complete") window.addEventListener("load", run, { once: true });
    else run();
    document.addEventListener("livewire:navigated", run);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
}
