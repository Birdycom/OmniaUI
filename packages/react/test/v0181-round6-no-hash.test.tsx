// File: packages/react/test/v0181-round6-no-hash.test.tsx
// Map: Navmenu link, Topbar brand, BlockFooter links and the BlockAppHeader nav (also the More menu) with a missing or
//      unsafe href -> no href="#", no <a> without href, the label stays (span or button, as Blade)
// Regression (0.18.1, sixth round): these wrote href="#" where Blade writes a span or a button.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NavmenuLink } from "../src/components/Navmenu";
import { Topbar } from "../src/components/Topbar";
import { BlockFooter } from "../src/blocks/BlockFooter";
import { BlockAppHeader } from "../src/blocks/BlockAppHeader";

const BAD = "javascript:alert(1)";
const check = (html: string, keep: string[]) => {
  expect(html).not.toContain('href="#"');
  expect(html).not.toMatch(/javascript/i);
  expect(html).not.toMatch(/<a(?![^>]*href=)[^>]*>/);
  for (const k of keep) expect(html).toContain(k);
};

describe("no dead links without a safe href", () => {
  it("NavmenuLink: span, or a button with an onClick; a safe href stays a link", () => {
    const { container } = render(<ul><li><NavmenuLink href={BAD} current>Link 1</NavmenuLink></li><li><NavmenuLink>Link 2</NavmenuLink></li><li><NavmenuLink onClick={() => {}}>Link 3</NavmenuLink></li><li><NavmenuLink href="/four">Link 4</NavmenuLink></li></ul>);
    check(container.innerHTML, ["Link 1", "Link 2", "Link 3"]);
    expect(container.querySelector('span.oc-navmenu-link[aria-current="page"]')?.textContent).toBe("Link 1");
    expect(container.querySelector('button.oc-navmenu-link[type="button"]')?.textContent).toBe("Link 3");
    expect(container.querySelector('a.oc-navmenu-link[href="/four"]')).not.toBeNull();
  });
  it("Topbar: the brand is a span without a safe brandHref", () => {
    const { container } = render(<Topbar brand="Company 1" brandHref={BAD} />);
    check(container.innerHTML, ["Company 1"]);
    expect(container.querySelector("span.oc-topbar-brand")).not.toBeNull();
    expect(render(<Topbar brand="Company 1" brandHref="/" />).container.querySelector('a.oc-topbar-brand[href="/"]')).not.toBeNull();
  });
  it("Topbar: a link without a safe href is a span (0.19.0)", () => {
    const { container } = render(<Topbar brand="Company 1" links={[{ label: "Link 1", href: BAD, current: true }, { label: "Link 2", href: "" }, { label: "Link 3", href: "/three" }]} />);
    check(container.innerHTML, ["Link 1", "Link 2"]);
    expect(container.querySelector('span.oc-navmenu-link[aria-current="page"]')?.textContent).toBe("Link 1");
    expect(container.querySelector('a.oc-navmenu-link[href="/three"]')).not.toBeNull();
  });
  it("BlockFooter: a link without a safe href is text", () => {
    const { container } = render(<BlockFooter columns={[{ title: "Column 1", links: [{ label: "Link 1", href: BAD }, { label: "Link 2" } as never, { label: "Link 3", href: "/three" }] }]} />);
    check(container.innerHTML, ["Link 1", "Link 2"]);
    expect(container.querySelector('a[href="/three"]')).not.toBeNull();
  });
  it("BlockAppHeader: nav and More menu without href=\"#\"", () => {
    for (const overflow of [false, true]) {
      const { container, unmount } = render(<BlockAppHeader title="Company 1" overflow={overflow} nav={[{ label: "Item 1", href: BAD, current: true }, { label: "Item 2", href: "/two" }]} />);
      check(container.innerHTML, ["Item 1"]);
      unmount();
    }
  });
});
