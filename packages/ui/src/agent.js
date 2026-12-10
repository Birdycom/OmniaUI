// File: packages/ui/src/agent.js
// Map: oc-event block -> refs -> which elements (collect) -> entry per element (describe) -> confirm dialog -> action helpers
//      -> createAgentBridge (snapshot, query, act, destroy) -> WebMCP tools -> initAgentBridge (global, webmcp) -> boot
// An optional bridge for AI agents in the browser: snapshot()/query() read and act() drives only the
// elements a page opts in with data-agent (a root: the element and the controls inside it) or
// data-agent-id (a stable ref). data-agent-hidden hides an element and its subtree; data-agent-secret
// and every password field never show their value; data-agent-confirm="question" asks in an Omnia
// dialog first; data-agent-name sets the name. Events (source "agent"): oc-agent-read (cancelable,
// reason snapshot|query), oc-agent-action (cancelable, reason action), oc-agent-done (detail ok/error).
// Links and forms to another origin are never followed. WebMCP (experimental, opt-in):
// initAgentBridge({ webmcp: true }) registers the tools omniaui_snapshot, omniaui_query and
// omniaui_act on document.modelContext (navigator.modelContext in older builds), only when that API exists.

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

export const AGENT_ACTIONS = Object.freeze(["click", "fill", "select", "toggle"]);

const INTERACTIVE = 'a[href], button, input:not([type="hidden"]), select, textarea, [role="button"], [role="link"], [role="checkbox"], [role="switch"], [role="radio"], [role="tab"], [role="option"], [role="menuitem"], [contenteditable]:not([contenteditable="false"])';

// Clean-up steps per bridge (WebMCP registrations, window.ocAgent), run by destroy().
const CLEANUPS = new WeakMap();

// Stable refs: the same element keeps the same ref, also in a new bridge and in a second copy of this script
// (/js/oc-agent.js and /js/oc-agent.js?v=...): the table lives on a shared global symbol.
const REFS = (globalThis[Symbol.for("oc-agent-refs")] ??= { map: new WeakMap(), next: 0 });

/** True when a data-agent-id in the document already uses this ref. */
function ownIdTaken(doc, ref) {
  for (const node of doc.querySelectorAll("[data-agent-id]")) if (node.getAttribute("data-agent-id") === ref) return true;
  return false;
}

function refOf(el) {
  const own = el.getAttribute("data-agent-id");
  if (own) return own;
  let ref = REFS.map.get(el);
  // An automatic ref never equals a data-agent-id on the page (data-agent-id="e1" next to an automatic e1).
  if (!ref || ownIdTaken(el.ownerDocument, ref)) {
    do ref = "e" + ++REFS.next; while (ownIdTaken(el.ownerDocument, ref));
    REFS.map.set(el, ref);
  }
  return ref;
}

/** Inside a closed <details> (its own <summary> stays reachable) or a closed popover. */
function inClosedPart(el) {
  let node = el;
  while (node) {
    const details = node.closest("details:not([open])");
    if (!details) break;
    const summary = node.closest("summary");
    if (!(summary && summary.parentElement === details)) return true;
    node = details.parentElement;
  }
  const pop = el.closest("[popover]");
  if (pop) {
    try { if (!pop.matches(":popover-open")) return true; } catch { /* no popover support: the panel is always shown */ }
  }
  return false;
}

function isSkipped(el) {
  if (!el || !el.closest) return true;
  return !!(el.closest("[data-agent-hidden]") ||
    el.closest("[hidden], [inert], [aria-hidden='true']") ||
    el.closest("dialog:not([open])") ||
    el.closest("[data-oc-agent-confirm]") ||
    el.matches('input[type="hidden"]') ||
    inClosedPart(el));
}

// Parts of a text that an agent never reads: hidden, secret, or not text at all.
const TEXT_SKIP = "[data-agent-hidden], [data-agent-secret], [hidden], [inert], [aria-hidden='true'], script, style, template";

/** The text of an element without its hidden or secret children, whitespace collapsed. */
function visibleText(el) {
  let out = "";
  for (const node of el.childNodes) {
    if (node.nodeType === 3) out += node.data;
    else if (node.nodeType === 1 && !node.matches(TEXT_SKIP)) out += visibleText(node);
  }
  return out;
}

/** visibleText, trimmed and with the whitespace collapsed. */
function textOf(el) {
  return visibleText(el).replace(/\s+/g, " ").trim();
}

function roleOf(el) {
  const explicit = el.getAttribute("role");
  if (explicit) return explicit;
  const tag = el.tagName.toLowerCase();
  if (tag === "a") return "link";
  if (tag === "button") return "button";
  if (tag === "select") return "combobox";
  if (tag === "textarea" || (el.isContentEditable ?? (el.hasAttribute("contenteditable") && el.getAttribute("contenteditable") !== "false"))) return "textbox";
  if (tag === "input") {
    const type = (el.getAttribute("type") || "text").toLowerCase();
    if (type === "button" || type === "submit" || type === "reset" || type === "image") return "button";
    if (type === "checkbox") return "checkbox";
    if (type === "radio") return "radio";
    if (type === "range") return "slider";
    if (type === "number") return "spinbutton";
    if (type === "search") return "searchbox";
    // A file field never shows its value (the browser's fake path or a file name).
    if (type === "file") return "file";
    return "textbox";
  }
  return "text";
}

function isButtonish(el) {
  const tag = el.tagName.toLowerCase();
  if (tag === "a" || tag === "button") return true;
  if (tag === "input") {
    const type = (el.getAttribute("type") || "text").toLowerCase();
    return type === "button" || type === "submit" || type === "reset" || type === "image";
  }
  const role = el.getAttribute("role");
  return role === "button" || role === "link";
}

/** The label an input button shows: its value, or the browser's own word when it has none. */
function inputButtonText(el) {
  const type = (el.getAttribute("type") || "").toLowerCase();
  if (type === "image") return el.getAttribute("alt") || "";
  if (el.hasAttribute("value")) return el.value || "";
  return type === "submit" ? "Submit" : type === "reset" ? "Reset" : "";
}

function nameOf(el) {
  const doc = el.ownerDocument;
  let name = el.getAttribute("data-agent-name") || "";
  if (!name.trim()) name = el.getAttribute("aria-label") || "";
  // A secret link or button is named only by data-agent-name or aria-label, never by the text it shows.
  if (isButtonish(el) && isSecret(el)) return name.trim().replace(/\s+/g, " ").slice(0, 120);
  if (!name.trim()) {
    const ids = (el.getAttribute("aria-labelledby") || "").split(/\s+/).filter(Boolean);
    const parts = ids
      .map((id) => doc.getElementById(id))
      // A label target that is itself hidden or secret never names anything.
      .filter((target) => target && !target.matches(TEXT_SKIP) && !target.closest("[data-agent-hidden]") && !isSecret(target))
      .map((target) => textOf(target))
      .filter(Boolean);
    if (parts.length) name = parts.join(" ");
  }
  if (!name.trim() && el.labels?.[0]) name = textOf(el.labels[0]);
  if (!name.trim()) name = el.getAttribute("placeholder") || "";
  if (!name.trim() && isButtonish(el)) name = el.tagName.toLowerCase() === "input" ? inputButtonText(el) : textOf(el);
  if (!name.trim()) name = el.getAttribute("title") || "";
  if (!name.trim()) name = el.getAttribute("name") || "";
  return name.trim().replace(/\s+/g, " ").slice(0, 120);
}

function isSecret(el) {
  if (el.matches('input[type="password"]')) return true;
  if (el.closest("[data-agent-secret]")) return true;
  // The field of a password input (.oc-input-reveal, every layer) stays secret after "show", whatever its autocomplete.
  if (el.matches("input, textarea") && el.closest(".oc-input-reveal")) return true;
  // The value of a masked CopyField (it has a show/hide toggle, every layer) stays secret after "Show value" (type=text).
  if (el.matches(".oc-copy-field-value")) {
    const field = el.closest(".oc-copy-field");
    if (field && field.querySelector(".oc-copy-field-toggle")) return true;
  }
  // autocomplete is a token list ("section-a billing cc-number"); a PasswordInput stays secret after "show" (type=text).
  const tokens = (el.getAttribute("autocomplete") || "").toLowerCase().split(/\s+/);
  return tokens.some((t) => t.startsWith("cc-") || t === "one-time-code" || t === "current-password" || t === "new-password");
}

// The longest value or text a snapshot shows; a longer one is cut and flagged as truncated.
const VALUE_MAX = 500;

function describe(el) {
  const role = roleOf(el);
  const entry = { ref: refOf(el), role, name: nameOf(el) };
  const secret = isSecret(el);
  if (secret) entry.secret = true;
  const confirm = el.closest("[data-agent-confirm]");
  if (confirm) entry.confirm = true;
  const disabled = !!(el.disabled || el.getAttribute("aria-disabled") === "true" || el.closest("fieldset[disabled]"));
  if (disabled) entry.disabled = true;
  if (el.required) entry.required = true;
  if (isReadOnly(el)) entry.readonly = true;
  if (role === "checkbox" || role === "radio" || role === "switch") {
    entry.checked = el.tagName.toLowerCase() === "input" ? !!el.checked : el.getAttribute("aria-checked") === "true";
  } else if (role === "text" || role === "textbox" || role === "searchbox" || role === "spinbutton" || role === "slider" || role === "combobox") {
    if (!secret) {
      const full = role !== "text" && "value" in el ? String(el.value ?? "") : textOf(el);
      entry.value = full.slice(0, VALUE_MAX);
      if (full.length > VALUE_MAX) entry.truncated = true;
    }
  }
  if (el.tagName.toLowerCase() === "select" && !secret) {
    entry.options = [...el.options].map((o) => ({ value: o.value, label: o.label.trim() || o.textContent.trim(), selected: o.selected }));
  }
  return entry;
}

function collect(root) {
  const out = [];
  const seen = new Set();
  const OPT_IN = "[data-agent], [data-agent-id]";
  const roots = [...(root.matches?.(OPT_IN) ? [root] : []), ...root.querySelectorAll(OPT_IN)];
  for (const r of roots) {
    if (isSkipped(r)) continue;
    let list;
    if (r.matches(INTERACTIVE)) list = [r];
    else {
      const inner = [...r.querySelectorAll(INTERACTIVE)];
      // A root without any control inside is readable as text (a total, a status line).
      list = inner.length ? inner.filter((el) => !isSkipped(el)) : [r];
    }
    for (const el of list) {
      if (seen.has(el)) continue;
      seen.add(el);
      out.push(el);
    }
  }
  out.sort((a, b) => (a.compareDocumentPosition(b) & 4 ? -1 : 1));
  return out;
}

function textLine(entry) {
  let line = `[${entry.ref}] ${entry.role} "${entry.name}"`;
  if (entry.value !== undefined) line += ` value="${entry.value}"`;
  if (entry.truncated) line += " truncated";
  if (entry.checked) line += " checked";
  if (entry.disabled) line += " disabled";
  if (entry.required) line += " required";
  if (entry.readonly) line += " readonly";
  if (entry.secret) line += " secret";
  if (entry.confirm) line += " confirm";
  if (entry.options) line += " options=" + entry.options.map((o) => o.label).join("|");
  return line;
}

// Omnia confirm dialog for data-agent-confirm; resolves true on the ok button, false on cancel/Escape/close.
let confirmCount = 0;

function confirmDialog(doc, message, labels) {
  return new Promise((resolve) => {
    const id = "oc-agent-confirm-" + ++confirmCount;
    const dialog = doc.createElement("dialog");
    dialog.className = "oc-modal";
    dialog.setAttribute("data-oc-agent-confirm", "");
    dialog.setAttribute("aria-labelledby", id + "-title");
    dialog.setAttribute("aria-describedby", id + "-text");
    const content = doc.createElement("div");
    content.className = "oc-modal-content oc-modal-content--sm oc-alert-dialog oc-alert-dialog--question";
    const icon = doc.createElement("span");
    icon.className = "oc-alert-dialog-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "?";
    const title = doc.createElement("h2");
    title.className = "oc-modal-title";
    title.id = id + "-title";
    title.textContent = labels.title;
    const body = doc.createElement("div");
    body.className = "oc-modal-body";
    body.id = id + "-text";
    body.textContent = message;
    const footer = doc.createElement("div");
    footer.className = "oc-modal-footer";
    const cancel = doc.createElement("button");
    cancel.className = "oc-btn oc-btn--outline";
    cancel.type = "button";
    cancel.setAttribute("data-oc-agent-cancel", "");
    cancel.textContent = labels.cancel;
    const ok = doc.createElement("button");
    ok.className = "oc-btn";
    ok.type = "button";
    ok.setAttribute("data-oc-agent-ok", "");
    ok.textContent = labels.ok;
    footer.append(cancel, ok);
    content.append(icon, title, body, footer);
    dialog.append(content);
    doc.body.append(dialog);
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      try { dialog.close?.(); } catch { /* not open */ }
      dialog.remove();
      resolve(result);
    };
    ok.addEventListener("click", () => finish(true));
    cancel.addEventListener("click", () => finish(false));
    dialog.addEventListener("cancel", () => finish(false));
    dialog.addEventListener("close", () => finish(false));
    try { dialog.showModal(); } catch { dialog.setAttribute("open", ""); }
  });
}

function isDisabledEl(el) {
  return !!(el.disabled || el.getAttribute("aria-disabled") === "true" || el.closest("fieldset[disabled]"));
}

function isReadOnly(el) {
  return !!((("readOnly" in el) && el.readOnly) || el.getAttribute("aria-readonly") === "true");
}

function actionAllowed(el, action) {
  const role = roleOf(el);
  const tag = el.tagName.toLowerCase();
  if (action === "click") return role !== "text";
  if (action === "fill") {
    // A file field only takes files from the user's own picker, never a typed value.
    if (tag === "input" && (el.getAttribute("type") || "").toLowerCase() === "file") return false;
    return ["textbox", "searchbox", "spinbutton", "slider"].includes(role) || el.hasAttribute("contenteditable");
  }
  if (action === "select") return tag === "select" || (tag === "input" && !!el.closest(".oc-combobox"));
  if (action === "toggle") return ["checkbox", "radio", "switch"].includes(role);
  return false;
}

function crossOriginError(el) {
  const doc = el.ownerDocument;
  const win = doc.defaultView ?? globalThis;
  const origin = win.location?.origin;
  const base = doc.baseURI || win.location?.href;
  const elsewhere = (url) => {
    try { return new URL(url, base).origin !== origin; } catch { return true; }
  };
  // A link, also a control inside one (the click bubbles to the link).
  const link = el.closest("a[href], area[href]");
  if (link && elsewhere(link.getAttribute("href"))) return true;
  // A submit button sends its form to formaction on the button when it has one, otherwise to the form's action.
  const submits = el.form && el.matches('button:not([type]), button[type="submit"], input[type="submit"], input[type="image"]');
  if (submits) {
    const target = el.hasAttribute("formaction") ? el.getAttribute("formaction") : el.form.getAttribute("action");
    if (target && elsewhere(target)) return true;
  }
  return false;
}

function setNativeValue(el, value, win) {
  const tag = el.tagName.toLowerCase();
  const proto = tag === "textarea" ? win.HTMLTextAreaElement?.prototype : win.HTMLInputElement?.prototype;
  const setter = proto && Object.getOwnPropertyDescriptor(proto, "value")?.set;
  if (setter) setter.call(el, value);
  else el.value = value;
}

/** True when a range, color or number input holds another value than the one asked for (the browser sanitized it). */
function replacedValue(el, wanted) {
  if (el.tagName.toLowerCase() !== "input") return false;
  const type = (el.getAttribute("type") || "").toLowerCase();
  const asked = wanted.trim();
  if (type === "color") return el.value.toLowerCase() !== asked.toLowerCase();
  if (type === "range" || (type === "number" && asked !== "")) {
    return asked === "" || !Number.isFinite(Number(asked)) || Number(el.value) !== Number(asked);
  }
  return false;
}

function fireInput(el, win) {
  el.dispatchEvent(new win.Event("input", { bubbles: true }));
  el.dispatchEvent(new win.Event("change", { bubbles: true }));
}

function perform(el, action, value, doc, win) {
  if (action === "click") {
    el.click();
    return null;
  }
  if (action === "fill") {
    let wanted = String(value ?? "");
    // Spaces around a value are no part of a number, slider or color (' 60 ', ' #112233 '): trim them there, like every
    // browser trims typed input in those fields. Text fields keep what was asked, spaces included.
    if (el.tagName.toLowerCase() === "input" && ["range", "number", "color"].includes((el.getAttribute("type") || "").toLowerCase())) wanted = wanted.trim();
    if (el.hasAttribute("contenteditable")) el.textContent = wanted;
    else {
      const before = el.value;
      setNativeValue(el, wanted, win);
      // The field threw the value away (text in type=number, a wrong date): keep the old value and say so.
      // A range, color or number field puts another value in its place ('abc' in a slider becomes the middle, 'red'
      // in a color field becomes #000000, 150 in a slider up to 100 becomes 100): that is no fill either.
      if ((wanted.trim() !== "" && el.value === "") || replacedValue(el, wanted)) {
        setNativeValue(el, before, win);
        return "invalid-value";
      }
    }
    fireInput(el, win);
    return null;
  }
  if (action === "select") {
    const wanted = String(value);
    if (el.tagName.toLowerCase() === "select") {
      const options = [...el.options];
      const o = options.find((option) => option.value === wanted) ||
        options.find((option) => (option.label || option.textContent).trim().toLowerCase() === wanted.trim().toLowerCase());
      if (!o) return "no-option";
      if (o.disabled || o.closest("optgroup[disabled]")) return "disabled-option";
      el.value = o.value;
      fireInput(el, win);
      return null;
    }
    const list = doc.getElementById(el.getAttribute("aria-controls") || "");
    const options = list ? [...list.querySelectorAll('[role="option"]')] : [];
    const option = options.find((o) => o.dataset.value === wanted) ||
      options.find((o) => (o.textContent ?? "").trim().toLowerCase() === wanted.trim().toLowerCase());
    if (!option) return "no-option";
    if (option.getAttribute("aria-disabled") === "true" || option.hasAttribute("data-disabled")) return "disabled-option";
    option.click();
    return null;
  }
  if (action === "toggle") {
    const current = el.tagName.toLowerCase() === "input" ? !!el.checked : el.getAttribute("aria-checked") === "true";
    if (typeof value === "boolean" && value === current) return null;
    el.click();
    return null;
  }
  return "unsupported-action";
}

export function createAgentBridge(options = {}) {
  const root = options.root ?? document;
  const doc = root.ownerDocument ?? root;
  const win = doc.defaultView ?? globalThis;
  const stats = { reads: 0, actions: 0, refused: 0 };
  const labels = { title: "Confirm agent action", question: "Allow this action?", ok: "Allow", cancel: "Cancel", ...options.labels };

  function readEvent(kind) {
    stats.reads++;
    const event = emitOcEvent(doc.documentElement, "oc-agent-read", { kind }, { reason: kind, source: "agent", cancelable: true });
    return event.defaultPrevented;
  }

  function snapshot(opts = {}) {
    const cancelled = readEvent("snapshot");
    const elements = cancelled ? [] : collect(root).map(describe);
    if (opts.format === "text") {
      const lines = [`# ${doc.title ?? ""} (${win.location?.href ?? ""})`];
      for (const entry of elements) lines.push(textLine(entry));
      return lines.join("\n");
    }
    return { url: win.location?.href ?? "", title: doc.title ?? "", elements };
  }

  function query(filter = {}) {
    const f = typeof filter === "string" ? { name: filter } : filter;
    const cancelled = readEvent("query");
    if (cancelled) return [];
    return collect(root)
      .map(describe)
      .filter((entry) => {
        if (f.role !== undefined && entry.role !== f.role) return false;
        if (f.ref !== undefined && entry.ref !== f.ref) return false;
        if (f.name !== undefined && !entry.name.toLowerCase().includes(String(f.name).toLowerCase())) return false;
        return true;
      });
  }

  /** Runs one action on an exposed element; the result and the events never carry the value of a secret field. */
  async function act(ref, action, value) {
    stats.actions++;
    const matches = collect(root).filter((node) => refOf(node) === String(ref));
    const el = matches[0] ?? null;
    const secret = el ? isSecret(el) : false;
    const finish = (error) => {
      const ok = !error;
      if (!ok) stats.refused++;
      emitOcEvent(el ?? doc.documentElement, "oc-agent-done", error ? { ref, action, ok, error } : { ref, action, ok }, { reason: "action", source: "agent" });
      return error ? { ok, ref, action, error } : { ok, ref, action };
    };
    if (!el) return finish("not-found");
    // Two elements with the same data-agent-id: never guess which one is meant.
    if (matches.length > 1) return finish("ambiguous-ref");
    if (!AGENT_ACTIONS.includes(action) || !actionAllowed(el, action)) return finish("unsupported-action");
    if (isDisabledEl(el)) return finish("disabled");
    if (action === "fill" && isReadOnly(el)) return finish("readonly");
    if (action === "click" && crossOriginError(el)) return finish("cross-origin");
    const detail = secret ? { ref, action } : { ref, action, value };
    if (emitOcEvent(el, "oc-agent-action", detail, { reason: "action", source: "agent", cancelable: true }).defaultPrevented) return finish("cancelled");
    const asker = el.closest("[data-agent-confirm]");
    if (asker) {
      const message = asker.getAttribute("data-agent-confirm") || labels.question;
      let yes = false;
      try {
        yes = typeof options.confirm === "function" ? await options.confirm(message, el) : await confirmDialog(doc, message, labels);
      } catch {
        yes = false;
      }
      if (!yes) return finish("declined");
      // The page may have changed while the dialog was open: the element must still be exposed and enabled.
      if (!collect(root).includes(el)) return finish("not-found");
      if (isDisabledEl(el)) return finish("disabled");
      if (action === "fill" && isReadOnly(el)) return finish("readonly");
      if (action === "click" && crossOriginError(el)) return finish("cross-origin");
    }
    let error;
    try {
      error = perform(el, action, value, doc, win);
    } catch {
      // The element refused the action (for example a value it cannot take): report it, oc-agent-done still fires.
      error = "failed";
    }
    return finish(error);
  }

  const cleanups = [];
  function destroy() {
    while (cleanups.length) {
      try { cleanups.pop()(); } catch { /* already gone */ }
    }
  }

  const bridge = { snapshot, query, act, stats, webmcp: false, destroy };
  CLEANUPS.set(bridge, cleanups);
  return bridge;
}

/** WebMCP tool definitions of a bridge (name, description, JSON Schema input, annotations, execute). */
function webmcpTools(bridge) {
  return [
    {
      name: "omniaui_snapshot",
      title: "Page snapshot",
      description: "Lists the controls this page exposes to agents: ref, role, name and state (value, checked, options). Secret fields never show a value.",
      inputSchema: { type: "object", properties: { format: { type: "string", enum: ["json", "text"] } } },
      annotations: { readOnlyHint: true },
      execute: async (input) => bridge.snapshot({ format: input?.format }),
    },
    {
      name: "omniaui_query",
      title: "Find controls",
      description: "Finds exposed controls by role (exact), name (part, any case) or ref.",
      inputSchema: { type: "object", properties: { role: { type: "string" }, name: { type: "string" }, ref: { type: "string" } } },
      annotations: { readOnlyHint: true },
      execute: async (input) => bridge.query(input ?? {}),
    },
    {
      name: "omniaui_act",
      title: "Use a control",
      description: "Clicks, fills, selects or toggles one exposed control by its ref. Some actions ask the user to confirm first; the page can refuse any action.",
      inputSchema: {
        type: "object",
        properties: { ref: { type: "string" }, action: { type: "string", enum: [...AGENT_ACTIONS] }, value: {} },
        required: ["ref", "action"],
      },
      annotations: { readOnlyHint: false },
      execute: async (input) => bridge.act(input?.ref, input?.action, input?.value),
    },
  ];
}

/**
 * The bridge plus the optional extras: global (window.ocAgent) and webmcp (experimental: registers the tools with
 * document.modelContext, or navigator.modelContext in older builds, only where that API exists).
 */
export function initAgentBridge(options = {}) {
  const bridge = createAgentBridge(options);
  const cleanups = CLEANUPS.get(bridge);
  const root = options.root ?? document;
  const doc = root.ownerDocument ?? root;
  const win = doc.defaultView ?? globalThis;
  bridge.webmcp = false;
  if (options.global) {
    win.ocAgent = bridge;
    cleanups.push(() => { if (win.ocAgent === bridge) delete win.ocAgent; });
  }
  if (options.webmcp === true) {
    const mc = doc.modelContext ?? win.navigator?.modelContext;
    if (mc && typeof mc.registerTool === "function") {
      const Controller = win.AbortController ?? globalThis.AbortController;
      const controller = new Controller();
      const warn = (err) => win.console?.warn?.("OmniaUI agent bridge: WebMCP registerTool failed.", err);
      const tools = webmcpTools(bridge);
      for (const tool of tools) {
        try {
          const pending = mc.registerTool(tool, { signal: controller.signal });
          pending?.catch?.(warn);
        } catch (err) {
          warn(err);
        }
      }
      bridge.webmcp = true;
      cleanups.push(() => {
        controller.abort();
        if (typeof mc.unregisterTool === "function") for (const tool of tools) { try { mc.unregisterTool(tool.name); } catch { /* gone */ } }
        bridge.webmcp = false;
      });
    }
  }
  return bridge;
}

// Starts on its own as /js/oc-agent.js (`npx omniaui copy-js agent`), with ?auto in the URL or data-oc-auto on the tag:
// window.ocAgent, and the WebMCP tools when <html> has data-agent-webmcp.
function autoStart() {
  if (typeof document === "undefined") return false;
  const url = String(import.meta.url);
  if (url.includes("oc-agent") || /[?&]auto(=|&|$)/.test(url)) return true;
  const file = url.split(/[?#]/)[0];
  return [...document.querySelectorAll("script[data-oc-auto][src]")].some((s) => s.src.split(/[?#]/)[0] === file);
}
if (autoStart() && !globalThis.ocAgent) {
  initAgentBridge({ root: document, global: true, webmcp: document.documentElement.hasAttribute("data-agent-webmcp") });
}
