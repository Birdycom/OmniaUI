// File: packages/react/test/v0181-fuzz-href.test.tsx
// Map: shared href cases (packages/ui/test/fixtures/href-cases.json) -> safeHref -> fuzz over every export with script URLs
//      in URL props (flat on the component and deep in item data) -> only href props the developer gives himself stay open.
// 0.18.1: React 19 replaces a javascript: href with its own blocked-URL text, but vbscript: and data: still reach the DOM.
// Every component and block whose Blade twin uses Href::safe now uses safeHref too; without a safe href it writes a span or
// button with the same class, as Blade does. img and video sources are not filtered (an image cannot run script).
import * as React from "react";
import { render, cleanup } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import * as Free from "../src";
import { safeHref } from "../src/utils";
import hrefCases from "../../ui/test/fixtures/href-cases.json";

const cases: Array<{ value: string; safe: string | null }> = hrefCases.cases;

describe("safeHref = Href::safe (shared cases)", () => {
  it("every shared case gives the same answer", () => {
    expect(cases.length).toBeGreaterThanOrEqual(30);
    for (const { value, safe } of cases) expect([value, safeHref(value) ?? null]).toEqual([value, safe]);
  });
  // 0.18.1 (fourth round): true, arrays and objects are no link, as in Pro and Href::safe; NaN and Infinity neither.
  it("values that are no text give the same answer", () => {
    const others = (hrefCases as unknown as { others: Array<{ value: unknown; safe: string | null }> }).others;
    expect(others.length).toBeGreaterThanOrEqual(10);
    for (const { value, safe } of others) expect([value, safeHref(value) ?? null]).toEqual([value, safe]);
    for (const value of [NaN, Infinity, -Infinity, undefined]) expect(safeHref(value)).toBeUndefined();
  });
});

const PAY = [
  "javascript:alert(1)",
  " JAVASCRIPT:alert(1)",
  "java\tscript:alert(1)",
  "\u0001javascript:alert(1)",
  "vbscript:msgbox(1)",
  "VBScript:msgbox(1)",
  "data:text/html,<b>x</b>",
  " data:text/html;base64,PGI+eDwvYj4=",
];
const URLK = ["href", "src", "action", "url", "link", "to", "image", "thumb", "poster", "avatar", "logoHref", "brandHref",
  "titleHref", "forgotHref", "policyHref", "download", "preview", "logo", "signupHref", "loginHref", "termsHref",
  "privacyHref", "backHref", "moreHref", "viewAllHref", "actionHref", "homeHref", "cancelHref", "checkoutHref"];
const LISTS = ["items", "children", "links", "actions", "sections", "groups", "rows", "docs", "breadcrumbs", "nav", "social",
  "legal", "lines", "contacts", "products", "tabs", "menus", "entries", "files", "attachments", "shots", "steps", "plans",
  "features", "members", "cards", "projects", "columns"];
const OBJECTS = ["quote", "doc", "newsletter", "user", "brand", "profile", "account"];

function item(pl: string, depth = 0): Record<string, unknown> {
  const u: Record<string, unknown> = { id: "i" + depth, key: "k" + depth, label: "Item 1", title: "Item 1", name: "Item 1",
    text: "Text 1", value: "v1", sender: "Customer 1", icon: "mdi:home", cells: { a: "A" }, values: { a: "A" }, price: 1, quantity: 1 };
  for (const k of URLK) u[k] = pl;
  u.hrefFor = () => pl;
  if (depth < 2) {
    for (const k of LISTS) u[k] = [item(pl, depth + 1)];
    for (const k of OBJECTS) u[k] = item(pl, depth + 1);
  }
  u.columns = [{ key: "a", label: "A" }];
  return u;
}

/** Attributes a browser follows as a link or a frame. img/video/audio sources and posters are not script. */
// An href on a <div> (an unknown prop that falls through to the root) is not a link; only these elements follow one.
const LINKS = new Set(["a", "area", "base", "link", "use", "image"]);
function linkAttr(tag: string, name: string): boolean {
  if (name === "href" || name === "xlink:href") return LINKS.has(tag);
  if (name === "action") return tag === "form";
  if (name === "formaction") return tag === "button" || tag === "input";
  if (name === "data-oc-href") return true; // the row link data-table.js opens
  if (name === "src") return tag === "iframe" || tag === "frame" || tag === "embed" || tag === "script";
  return tag === "object" && name === "data";
}
function scan(root: Element): string[] {
  const bad: string[] = [];
  root.querySelectorAll("*").forEach((el) => {
    const tag = el.tagName.toLowerCase();
    for (const a of Array.from(el.attributes)) {
      if (/^on/i.test(a.name) && /alert|msgbox/.test(a.value)) bad.push(`<${tag} ${a.name}>`);
      if (!linkAttr(tag, a.name.toLowerCase())) continue;
      if (/react has blocked/i.test(a.value)) continue;
      const v = a.value.replace(/[\u0000- \u007f]+/g, "").toLowerCase();
      if (/^(javascript|vbscript|data):/.test(v)) bad.push(`<${tag} ${a.name}>`);
    }
  });
  return [...new Set(bad)];
}

/**
 * Coordinator decision 0.18.1: these components keep the href the developer passes on the component itself (the same
 * value in Blade is not filtered either). Only that own href (Toast: actionHref) is exempt, only on the component's <a>.
 * ButtonLink is the link form of Button. AlphaTabs and Pagination build their links from the developer's own href/hrefFor, not from item data.
 */
const OWN_HREF = new Set(["Button", "ButtonLink", "LinkCard", "LinkArrow", "LauncherCard", "NextTeaser", "BackLink", "Item",
  "ProductCard", "StatCard", "TableSort", "SortHeader", "Toast", "AlphaTabs", "Pagination", "VersionBanner"]);
const exempt = (name: string, finding: string) => OWN_HREF.has(name) && finding === "<a href>";

describe("no script URL from props or item data (all React exports)", () => {
  it("fuzz", () => {
    const out: Record<string, string[]> = {};
    let rendered = 0; // a guard against a fuzz that renders nothing
    const err = console.error;
    const warn = console.warn;
    console.error = () => {};
    console.warn = () => {};
    // jsdom has no canvas; the particle field asks for one. Not about links.
    const getContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = (() => null) as never;
    try {
      for (const [name, C] of Object.entries(Free)) {
        if (!/^[A-Z]/.test(name)) continue;
        const isComp = typeof C === "function" || (C && typeof C === "object" && "$$typeof" in (C as object));
        if (!isComp) continue;
        for (const pl of PAY) {
          for (const mode of ["flat", "deep"]) {
            const props: Record<string, unknown> = mode === "flat" ? Object.fromEntries(URLK.map((k) => [k, pl])) : item(pl);
            delete props.key;
            try {
              render(React.createElement(C as React.ElementType, props, "Slot 1"));
              rendered++;
            } catch {
              cleanup();
              continue; // a component that needs other props: not about links
            }
            for (const finding of scan(document.body)) {
              if (!exempt(name, finding)) (out[name] ??= []).includes(`${mode} ${finding}`) || out[name].push(`${mode} ${finding}`);
            }
            cleanup();
          }
        }
      }
    } finally {
      console.error = err;
      console.warn = warn;
      HTMLCanvasElement.prototype.getContext = getContext;
    }
    expect(out).toEqual({});
    expect(rendered).toBeGreaterThan(2000);
  }, 600000);
});

// 0.18.1 (fourth round): the generic fuzz cannot render BlockPricing (plan features must be text), so its plans get their
// own run: a script href becomes a button with the same classes, a safe href stays a link.
describe("BlockPricing: plans[].href through safeHref", () => {
  const plan = (href: unknown) => ({ name: "Plan 1", price: "€ 10", features: ["Feature 1"], action: "Choose", href: href as string });
  it("a script href becomes a button with the same classes", () => {
    for (const pl of PAY) {
      const { container } = render(<Free.BlockPricing plans={[plan(pl), plan(true)]} />);
      expect(scan(container)).toEqual([]);
      expect(container.querySelector("a")).toBeNull();
      const buttons = container.querySelectorAll("button.oc-btn.w-full");
      expect(buttons.length).toBe(2);
      cleanup();
    }
  });
  it("a safe href stays a link", () => {
    const { container } = render(<Free.BlockPricing plans={[plan("/plans/1")]} />);
    const a = container.querySelector("a.oc-btn.w-full");
    expect(a?.getAttribute("href")).toBe("/plans/1");
    cleanup();
  });
});

// 0.18.1 (fourth round): Toc writes no <a> without href; an unsafe or missing href is a span with the same class.
describe("Toc: no link without a safe href", () => {
  it("span.oc-toc-link for an unsafe or missing href, a.oc-toc-link for a safe one", () => {
    const items = [{ href: "#install", label: "Install" }, { href: "javascript:alert(1)", label: "Bad", current: true },
      { href: undefined as unknown as string, label: "None" }];
    const { container } = render(<Free.Toc items={items} groups={[{ label: "Group 1", items }]} spy={false} />);
    expect(container.querySelectorAll("a.oc-toc-link").length).toBe(2);
    expect(container.querySelectorAll("a:not([href])").length).toBe(0);
    expect(container.querySelectorAll("span.oc-toc-link").length).toBe(4);
    expect(container.querySelector("span.oc-toc-link[aria-current='true']")?.textContent).toBe("Bad");
    cleanup();
  });
});
