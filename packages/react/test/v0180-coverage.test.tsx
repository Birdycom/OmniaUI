// File: packages/react/test/v0180-coverage.test.tsx
// Map: every wrapper that had no test of its own (0.18.0 completeness round) -> render without props (no crash, root class)
//      -> render with real data (content, attributes) -> menus never write a javascript: href (safeHref)
import { render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import { Avatar, AvatarGroup } from "../src/components/Avatar";
import { Checkbox } from "../src/components/Checkbox";
import { Counter } from "../src/components/Counter";
import { Dropzone } from "../src/components/Dropzone";
import { Heading } from "../src/components/Heading";
import { Icon } from "../src/components/Icon";
import { Pagination } from "../src/components/Pagination";
import { Skeleton } from "../src/components/Skeleton";
import { Switch } from "../src/components/Switch";
import { TagInput } from "../src/components/TagInput";
import { Breadcrumb } from "../src/components/Breadcrumb";
import { Footerbar } from "../src/components/Footerbar";
import { LinkRow } from "../src/components/LinkRow";
import { Toc } from "../src/components/Toc";
import { Topbar } from "../src/components/Topbar";
import { BlockAuth } from "../src/blocks/BlockAuth";
import { BlockCta } from "../src/blocks/BlockCta";
import { BlockDataTable } from "../src/blocks/BlockDataTable";
import { BlockFeatures } from "../src/blocks/BlockFeatures";
import { BlockFooter } from "../src/blocks/BlockFooter";
import { BlockFormPage } from "../src/blocks/BlockFormPage";
import { BlockPageHero } from "../src/blocks/BlockPageHero";
import { BlockProcess } from "../src/blocks/BlockProcess";
import { BlockSpotlight } from "../src/blocks/BlockSpotlight";
import { BlockStats } from "../src/blocks/BlockStats";
import { BlockStatsCounter } from "../src/blocks/BlockStatsCounter";
import { BlockTeamList } from "../src/blocks/BlockTeamList";
import { BlockTwoFactor } from "../src/blocks/BlockTwoFactor";
import { BlockWizardDialog } from "../src/blocks/BlockWizardDialog";
import { safeHref } from "../src/utils";

// Without any props (also leaving out the required ones, as JavaScript callers can): renders, has its root class.
const bare: Array<[string, ComponentType<any>, string]> = [
  ["Avatar", Avatar, ".oc-avatar"], ["AvatarGroup", AvatarGroup, ".oc-avatar-group"], ["Checkbox", Checkbox, "input[type=checkbox]"],
  ["Counter", Counter, ".oc-counter"], ["Dropzone", Dropzone, ".oc-dropzone"], ["Heading", Heading, "h2, h1, h3, h4"],
  ["Icon", Icon, "svg"], ["Pagination", Pagination, "nav"], ["Skeleton", Skeleton, ".oc-skeleton"], ["Switch", Switch, "input[type=checkbox]"],
  ["TagInput", TagInput, ".oc-tag-input"], ["BlockAuth", BlockAuth, "form"], ["BlockCta", BlockCta, ".oc-block-cta"],
  ["BlockDataTable", BlockDataTable, "section, div"], ["BlockFeatures", BlockFeatures, ".oc-block-features"], ["BlockFooter", BlockFooter, "footer, div"],
  ["BlockFormPage", BlockFormPage, "form"], ["BlockPageHero", BlockPageHero, ".oc-hero"], ["BlockProcess", BlockProcess, "section"],
  ["BlockSpotlight", BlockSpotlight, "section"], ["BlockStats", BlockStats, ".oc-block-stats"], ["BlockStatsCounter", BlockStatsCounter, ".oc-block-stats"],
  ["BlockTeamList", BlockTeamList, "div"], ["BlockTwoFactor", BlockTwoFactor, "div"], ["BlockWizardDialog", BlockWizardDialog, "dialog"],
];

describe("wrappers without props (0.18.0)", () => {
  for (const [name, C, selector] of bare) {
    it(`${name} renders without props`, () => {
      const { container } = render(<C />);
      expect(container.querySelector(selector), name).not.toBeNull();
    });
  }
});

describe("wrappers with real data (0.18.0)", () => {
  it("Avatar, Checkbox, Switch, Skeleton, Icon, Heading", () => {
    const { container, getByText } = render(<>
      <AvatarGroup><Avatar size="lg" alt="Customer 1">C1</Avatar><Avatar src="/avatar.png" alt="Customer 2" /></AvatarGroup>
      <Checkbox label="Send the invoice by e-mail" defaultChecked />
      <Switch aria-label="Notifications" defaultChecked />
      <Skeleton variant="circle" />
      <Icon d="M4 4h16v16H4z" />
      <Heading title="Invoices" description="Open and paid invoices of Company 1." level={3} />
    </>);
    expect(container.querySelector(".oc-avatar--lg")?.textContent).toBe("C1");
    expect(container.querySelector("img[src='/avatar.png']")?.getAttribute("alt")).toBe("Customer 2");
    expect(getByText("Send the invoice by e-mail")).toBeTruthy();
    expect((container.querySelector("input[type=checkbox]") as HTMLInputElement).checked).toBe(true);
    expect(container.querySelector(".oc-skeleton--circle")).not.toBeNull();
    expect(container.querySelector("svg path")?.getAttribute("d")).toBe("M4 4h16v16H4z");
    expect(container.querySelector("h3")?.textContent).toBe("Invoices");
    expect(getByText("Open and paid invoices of Company 1.")).toBeTruthy();
  });

  it("Counter, Dropzone, Pagination, TagInput", () => {
    const { container, getByText } = render(<>
      <Counter to={140} suffix="+" />
      <Dropzone hint="PDF or JPG, up to 10 MB">Drop the quote here</Dropzone>
      <Pagination page={2} pageCount={5} hrefFor={(p) => `?page=${p}`} />
      <TagInput label="Tags" defaultValue={["kitchen", "oak"]} />
    </>);
    expect((container.querySelector(".oc-counter") as HTMLElement).style.getPropertyValue("--oc-counter-to")).toBe("140");
    expect(getByText("Drop the quote here")).toBeTruthy();
    expect(getByText("PDF or JPG, up to 10 MB")).toBeTruthy();
    expect(container.querySelector("[aria-current=page]")?.textContent).toBe("2");
    expect(container.querySelector("a[href='?page=3']")).not.toBeNull();
    expect(getByText("kitchen")).toBeTruthy();
    expect(getByText("oak")).toBeTruthy();
  });

  it("marketing and form blocks", () => {
    const { container, getByText } = render(<>
      <BlockPageHero eyebrow="Services" title="Kitchens made to measure" text="One contact person from start to end." />
      <BlockCta title="Ready to start?" description="Plan a visit." actions={<a href="#contact">Contact</a>} />
      <BlockFeatures title="Why Company 1" features={[{ title: "Made to measure", description: "Every kitchen is drawn for your room." }]} />
      <BlockStats stats={[{ value: "12", label: "Years in business" }]} />
      <BlockStatsCounter items={[{ to: 98, suffix: "%", label: "Projects on time" }]} />
      <BlockProcess title="How it works" steps={[{ title: "Visit", text: "We measure the room." }]} />
      <BlockSpotlight title="Company 1 app" tagline="Quotes and invoices" modules={[{ label: "Quotes" }]} />
      <BlockFooter columns={[{ title: "Company", links: [{ label: "About", href: "/about" }, { label: "Bad", href: "javascript:alert(1)" }] }]} copyright="© Company 1" />
      <BlockFormPage actions={<button type="submit">Save</button>}><input aria-label="Name" /></BlockFormPage>
      <BlockAuth title="Sign in" submitLabel="Continue" />
    </>);
    expect(getByText("One contact person from start to end.").className).toBe("oc-hero-text");
    for (const t of ["Ready to start?", "Made to measure", "Years in business", "Projects on time", "We measure the room.", "Quotes and invoices", "© Company 1", "Sign in", "Continue"]) expect(getByText(t)).toBeTruthy();
    expect((container.querySelector(".oc-block-stats .oc-counter") as HTMLElement).style.getPropertyValue("--oc-counter-to")).toBe("98");
    expect(container.querySelector("a[href='/about']")).not.toBeNull();
    expect(container.querySelector("a[href^='javascript']")).toBeNull();
  });

  it("app blocks: data table, team list, two-factor, wizard", () => {
    const { container, getByText } = render(<>
      <BlockDataTable title="Customers" description="All customers of Company 1." actions={<button type="button">New</button>}><table><tbody><tr><td>Customer 1</td></tr></tbody></table></BlockDataTable>
      <BlockTeamList members={[{ name: "Customer 1", email: "info@company1.example", role: "Owner" }]} />
      <BlockTwoFactor setupKey="ABCD EFGH" recoveryCodes={["1111-2222", "3333-4444"]} />
      <BlockWizardDialog open steps={[{ label: "Company", content: <p>Company details</p> }, { label: "Done", content: <p>All set</p> }]} />
    </>);
    for (const t of ["Customers", "All customers of Company 1.", "info@company1.example", "Owner", "1111-2222", "Company details"]) expect(getByText(t)).toBeTruthy();
    expect(container.querySelector(".oc-block-twofactor")?.innerHTML).toContain("ABCD EFGH");
    expect(container.querySelector("dialog")).not.toBeNull();
  });
});

describe("menus never write a javascript: href (0.18.0, also in Blade and Vue)", () => {
  it("safeHref drops script schemes, also hidden ones", () => {
    for (const bad of ["javascript:alert(1)", " JavaScript:alert(1)", "java\tscript:x", "&#106;avascript:x", "vbscript:x", "data:text/html,x", "", null, undefined]) expect(safeHref(bad), String(bad)).toBeUndefined();
    for (const good of ["/invoices", "#top", "https://example.com", "mailto:info@company1.example", "?page=2"]) expect(safeHref(good)).toBe(good);
  });

  it("Breadcrumb, Footerbar, LinkRow, Toc and Topbar items", () => {
    const bad = "javascript:alert(1)";
    const { container } = render(<>
      <Breadcrumb items={[{ label: "Home", href: bad }, { label: "Invoices" }]} />
      <Footerbar links={[{ label: "Terms", href: bad }]} />
      <LinkRow links={[{ label: "Docs", href: bad }]} />
      <Toc items={[{ label: "Intro", href: bad }]} />
      <Topbar brand="Company 1" links={[{ label: "Home", href: bad }]} />
    </>);
    expect(container.innerHTML).not.toMatch(/javascript:/i);
  });
});
