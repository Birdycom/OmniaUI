// Regression (0.19.1): href props a developer passes directly go through safeHref (no javascript: link).
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AlphaTabs, BackLink, Item, LauncherCard, Pagination, ProductCard, StatCard, VersionBanner } from "../src";

const EVIL = "javascript:alert(1)";
const links = (el: HTMLElement) => Array.from(el.querySelectorAll("a"));

describe("direct href props", () => {
  it("drops a script href", () => {
    const { container } = render(
      <div>
        <Item href={EVIL} title="Item" />
        <ProductCard name="P" href={EVIL} />
        <StatCard value="1" label="L" href={EVIL} />
        <VersionBanner version="1.0" href={EVIL} />
        <LauncherCard title="L" href={EVIL} />
        <BackLink href={EVIL}>Back</BackLink>
        <Pagination page={1} pageCount={2} hrefFor={() => EVIL} />
        <AlphaTabs href={() => EVIL} />
      </div>,
    );
    expect(container.innerHTML).not.toContain("javascript:");
  });

  it("keeps a normal href", () => {
    const { container } = render(
      <div>
        <Item href="/a" title="Item" />
        <ProductCard name="P" href="/b" />
        <StatCard value="1" label="L" href="/c" />
        <LauncherCard title="L" href="/d" />
      </div>,
    );
    expect(links(container).map((a) => a.getAttribute("href"))).toEqual(["/a", "/b", "/c", "/d"]);
  });
});

describe("no href=\"#\" leftovers (D23)", () => {
  it("HoverCard without href and a SidebarMenuButton with a script href render buttons, not links to #", async () => {
    const { HoverCard, SidebarMenuButton } = await import("../src");
    const { container } = render(
      <div>
        <HoverCard label="Hover">Card</HoverCard>
        <SidebarMenuButton href={EVIL}>Item</SidebarMenuButton>
      </div>,
    );
    expect(container.innerHTML).not.toContain('href="#"');
    expect(container.querySelectorAll("a[href]").length).toBe(0);
    expect(container.querySelectorAll("button").length).toBeGreaterThanOrEqual(2);
  });
});

describe("hero code without a title (D21)", () => {
  it("writes no empty heading", async () => {
    const { BlockHeroCode } = await import("../src");
    const { container } = render(<BlockHeroCode title={undefined as never} lead="Lead" code="" />);
    expect(container.querySelector("h1, h2")).toBeNull();
  });
});
