// File: packages/react/test/v0180-fixc.test.tsx
// Map: ChartLine axisWidth -> CardGrid subgrid -> ToggleField align -> Dropdown menu pattern (roles, toggle mode keyboard)
//      -> BlockAppHeader tooltip instead of a native title (0.18.0 fix round, part C)
import { act, fireEvent, render, waitFor } from "@testing-library/react";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { ChartLine, axisWidthValue } from "../src/components/ChartLine";
import { CardGrid } from "../src/components/Card";
import { ToggleField } from "../src/components/ToggleField";
import { Dropdown, DropdownItem, DropdownSeparator, DropdownSub } from "../src/components/Dropdown";
import { BlockAppHeader } from "../src/blocks/BlockAppHeader";

const series = [{ name: "Orders", values: [40, 65, 52, 74] }];

describe("ChartLine axisWidth (0.18.0)", () => {
  it("sets --oc-chart-line-axis-width: a number is pixels, a string a CSS length; the own style stays", () => {
    const { container, rerender } = render(<ChartLine series={series} axisWidth={48} style={{ maxInlineSize: "40rem" }} />);
    const fig = container.querySelector<HTMLElement>("figure.oc-chart-line")!;
    expect(fig.style.getPropertyValue("--oc-chart-line-axis-width")).toBe("48px");
    expect(fig.style.maxInlineSize).toBe("40rem");
    rerender(<ChartLine series={series} axisWidth="3rem" />);
    expect(container.querySelector<HTMLElement>("figure")!.style.getPropertyValue("--oc-chart-line-axis-width")).toBe("3rem");
    const plain = render(<ChartLine series={series} />);
    expect(plain.container.querySelector<HTMLElement>("figure")!.getAttribute("style")).toBeNull();
  });
  it("ignores a value that is no length (negative, NaN, a semicolon or quote)", () => {
    expect(axisWidthValue(-4)).toBeUndefined();
    expect(axisWidthValue(Number.NaN)).toBeUndefined();
    expect(axisWidthValue("")).toBeUndefined();
    expect(axisWidthValue("3rem; color: red")).toBeUndefined();
    expect(axisWidthValue('3rem"')).toBeUndefined();
    expect(axisWidthValue("-2rem")).toBeUndefined();
    expect(axisWidthValue("40")).toBe("40px");
    expect(axisWidthValue("calc(2rem + 4px)")).toBe("calc(2rem + 4px)");
    expect(axisWidthValue("var(--w)")).toBe("var(--w)");
  });
});

describe("CardGrid subgrid and ToggleField align (0.18.0)", () => {
  it("subgrid adds .oc-card-grid--subgrid", () => {
    const { container } = render(<CardGrid subgrid min="14rem"><div /></CardGrid>);
    expect(container.firstElementChild!.className).toBe("oc-card-grid oc-card-grid--subgrid");
    const tracks = render(<CardGrid subgrid tracks="auto 1fr"><div /></CardGrid>);
    expect((tracks.container.firstElementChild as HTMLElement).style.getPropertyValue("--oc-card-tracks")).toBe("auto 1fr");
    const plain = render(<CardGrid><div /></CardGrid>);
    expect(plain.container.firstElementChild!.className).toBe("oc-card-grid");
  });
  it('align="start" adds .oc-toggle-field--start, the default does not', () => {
    const { container } = render(<ToggleField label="Auto backup" description="Every night." card align="start" />);
    expect(container.querySelector("label")!.className).toBe("oc-toggle-field oc-toggle-field--card oc-toggle-field--start");
    const plain = render(<ToggleField label="Auto backup" />);
    expect(plain.container.querySelector("label")!.className).toBe("oc-toggle-field");
  });
});

describe("Dropdown: WAI-ARIA menu button pattern (0.18.0)", () => {
  it("menu, items, separator and sub-menu get their roles; the trigger aria-haspopup", () => {
    const { container } = render(
      <Dropdown trigger="Actions">
        <DropdownItem>Edit</DropdownItem>
        <DropdownItem checked>Archived</DropdownItem>
        <DropdownItem role="option">Own role</DropdownItem>
        <DropdownSeparator />
        <DropdownSub label="Share"><DropdownItem>Copy link</DropdownItem></DropdownSub>
      </Dropdown>,
    );
    const menu = container.querySelector(".oc-dropdown-menu")!;
    expect(menu.getAttribute("role")).toBe("menu");
    const roles = [...menu.querySelectorAll(".oc-dropdown-item")].map((b) => b.getAttribute("role"));
    expect(roles).toEqual(["menuitem", "menuitemcheckbox", "option", "menuitem", "menuitem"]);
    expect(menu.querySelector(".oc-dropdown-separator")!.getAttribute("role")).toBe("separator");
    expect(menu.querySelector(".oc-dropdown-sub > button")!.getAttribute("aria-expanded")).toBe("false");
    const trigger = container.querySelector("button[popovertarget]")!;
    expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
  });

  it("toggle mode: the first item gets the focus on open, arrows go round, Escape closes and focuses the trigger", async () => {
    function Demo() {
      const [open, setOpen] = useState(false);
      return (
        <Dropdown mode="toggle" trigger="Options" open={open} onOpenChange={setOpen}>
          <DropdownItem>Rename</DropdownItem>
          <DropdownItem>Duplicate</DropdownItem>
          <DropdownItem>Delete</DropdownItem>
        </Dropdown>
      );
    }
    const { container } = render(<Demo />, { container: document.body.appendChild(document.createElement("div")) });
    const trigger = container.querySelector<HTMLButtonElement>("button[aria-controls]")!;
    expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
    trigger.focus();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    await waitFor(() => expect(container.querySelector(".oc-dropdown")!.classList.contains("is-open")).toBe(true));
    await waitFor(() => expect(document.activeElement?.textContent).toBe("Rename"));
    fireEvent.keyDown(document.activeElement!, { key: "ArrowUp" });
    expect(document.activeElement?.textContent).toBe("Delete");
    fireEvent.keyDown(document.activeElement!, { key: "ArrowDown" });
    expect(document.activeElement?.textContent).toBe("Rename");
    await act(async () => { fireEvent.keyDown(document.activeElement!, { key: "Escape" }); });
    expect(container.querySelector(".oc-dropdown")!.classList.contains("is-open")).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });
});

describe("BlockAppHeader sidebar toggle (0.18.0)", () => {
  it("an Omnia tooltip (data-tooltip) instead of a native title", () => {
    const { container } = render(<BlockAppHeader toggleFor="shell-toggle" />);
    const label = container.querySelector("label[for='shell-toggle']")!;
    expect(label.hasAttribute("title")).toBe(false);
    expect(label.getAttribute("data-tooltip")).toBe("Toggle sidebar");
    expect(label.classList.contains("oc-tooltip")).toBe(true);
  });
});
