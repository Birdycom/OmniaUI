// File: packages/react/test/v0181-href-parity.test.tsx
// Map: DataTable row link -> sidebar blocks (no "#" any more) -> site header / footer -> app shell / app header ->
//      profile tabs -> auth blocks (logo, forgot, action) -> combobox manage link -> shot grid -> safe links still work
// Regression (0.18.1, third round): these parts wrote an href, action or iframe src from props or item data without
// safeHref, while their Blade twin uses Href::safe. React 19 only blocks javascript:, so vbscript: and data: reached the
// DOM. The fuzz test (v0181-fuzz-href) cannot reach the ones that need their own required props; these cases do.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  BlockAppHeader, BlockAppShell, BlockLogin02, BlockProfileHeader, BlockSidebar01, BlockSiteFooter, BlockSiteHeader,
  DataTable, LiveFrame, ShotGrid,
} from "../src";

const BAD = ["vbscript:msgbox(1)", "data:text/html,<b>x</b>", " JAVASCRIPT:alert(1)", "&#106avascript:alert(1)"];

/** Links, form actions, frames and row links that would run a script URL. */
function scriptUrls(root: ParentNode): string[] {
  const out: string[] = [];
  root.querySelectorAll("[href], form[action], iframe[src], [data-oc-href]").forEach((el) => {
    for (const name of ["href", "action", "src", "data-oc-href"]) {
      const v = el.getAttribute(name);
      if (v == null || /react has blocked/i.test(v)) continue;
      if (/^(javascript|vbscript|data):/.test(v.replace(/[\u0000- \u007f]+/g, "").toLowerCase())) out.push(`${el.tagName.toLowerCase()} ${name}`);
      if (/^&#/.test(v)) out.push(`${el.tagName.toLowerCase()} ${name} (entity)`);
    }
  });
  return out;
}

describe("0.18.1: no script URL from item data (parity with Href::safe)", () => {
  it("DataTable writes no unsafe data-oc-href; a safe row link stays", () => {
    for (const bad of BAD) {
      const { container, unmount } = render(
        <DataTable columns={[{ key: "name", header: "Name" }]} rows={[{ key: "1", cells: { name: "Customer 1" }, href: bad }, { key: "2", cells: { name: "Customer 2" }, href: "/customers/2" }]} />,
      );
      expect(scriptUrls(container)).toEqual([]);
      expect(container.querySelector('[data-oc-key="2"]')?.getAttribute("data-oc-href")).toBe("/customers/2");
      unmount();
    }
  });

  it("BlockSidebar01: an unsafe or missing href gives a button / span / plain crumb, never href=\"#\"", () => {
    for (const bad of BAD) {
      const { container, unmount } = render(
        <BlockSidebar01
          brand={{ title: "Company 1", href: bad }}
          groups={[{ label: "Main", items: [{ label: "Item 1", href: bad, items: [{ label: "Sub 1", href: bad }] }, { label: "Item 2" }, { label: "Item 3", href: "/items/3" }] }]}
          breadcrumbs={[{ label: "Home", href: bad }, { label: "Page 1" }]}
        />,
      );
      expect(scriptUrls(container)).toEqual([]);
      expect(container.querySelector('a[href="#"]')).toBeNull();
      expect(container.querySelector("span.oc-sidebar-menu-button--lg")).not.toBeNull();
      expect(container.querySelectorAll("button.oc-sidebar-menu-button").length).toBeGreaterThanOrEqual(3);
      expect(container.querySelector('a.oc-sidebar-menu-button[href="/items/3"]')).not.toBeNull();
      unmount();
    }
  });

  it("BlockSiteHeader and BlockSiteFooter: brand, links, social and newsletter action", () => {
    for (const bad of BAD) {
      const header = render(<BlockSiteHeader brand="Company 1" brandHref={bad} links={[{ label: "Link 1", href: bad }, { label: "Link 2", href: "/two" }]} />);
      expect(scriptUrls(header.container)).toEqual([]);
      expect(header.container.querySelector("span.oc-site-header__brand")).not.toBeNull();
      expect(header.container.querySelector('a[href="/two"]')).not.toBeNull();
      header.unmount();
      const footer = render(
        <BlockSiteFooter
          brand="Company 1" brandHref={bad}
          columns={[{ title: "Column 1", links: [{ label: "Link 1", href: bad }], more: [{ title: "More", links: [{ label: "Link 2", href: bad }] }] }]}
          social={[{ label: "Social 1", icon: "mdi:home", href: bad }]}
          newsletter={{ action: bad }}
          legal={[{ label: "Terms", href: bad }, { label: "Privacy", href: "/privacy" }]}
        />,
      );
      expect(scriptUrls(footer.container)).toEqual([]);
      expect(footer.container.querySelector("form.oc-site-footer__signup")?.hasAttribute("action")).toBe(false);
      expect(footer.container.querySelector('a[href="/privacy"]')).not.toBeNull();
      footer.unmount();
    }
  });

  it("BlockAppShell crumbs, BlockAppHeader nav and BlockProfileHeader tabs", () => {
    for (const bad of BAD) {
      const shell = render(<BlockAppShell sidebar={null} breadcrumbs={[{ label: "Home", href: bad }, { label: "Page 1" }]} />);
      expect(scriptUrls(shell.container)).toEqual([]);
      shell.unmount();
      const bar = render(<BlockAppHeader nav={[{ label: "Item 1", href: bad }, { label: "Item 2", href: "/two" }]} />);
      expect(scriptUrls(bar.container)).toEqual([]);
      expect(bar.container.querySelector('a[href="/two"]')).not.toBeNull();
      bar.unmount();
      const profile = render(<BlockProfileHeader name="Customer 1" avatar="C1" tabs={[{ label: "Tab 1", href: bad }]} />);
      expect(scriptUrls(profile.container)).toEqual([]);
      profile.unmount();
    }
  });

  it("auth blocks: logo, forgot link and form action", () => {
    for (const bad of BAD) {
      const { container, unmount } = render(
        <BlockLogin02 action={bad} panel={{ logo: "Company 1", logoHref: bad, photo: bad }} forgot={{ label: "Forgot?", href: bad }} />,
      );
      expect(scriptUrls(container)).toEqual([]);
      expect(container.querySelector("form")?.hasAttribute("action")).toBe(false);
      unmount();
    }
  });

  it("LiveFrame renders no iframe and ShotGrid leaves out a shot without a safe src", () => {
    for (const bad of BAD) {
      const frame = render(<LiveFrame src={bad} />);
      expect(frame.container.querySelector("iframe")).toBeNull();
      frame.unmount();
      const shots = render(<ShotGrid items={[{ src: bad, alt: "Shot 1" }, { src: "/shot-2.png", alt: "Shot 2", href: bad }]} />);
      expect(scriptUrls(shots.container)).toEqual([]);
      expect(shots.container.querySelectorAll("figure.oc-shot")).toHaveLength(1);
      expect(shots.container.querySelector("figure.oc-shot a")).toBeNull();
      shots.unmount();
    }
  });
});
