// File: packages/react/test/v0192-radial.test.tsx
// Map: Radial (rings, clamping, legend, center, size) -> ChartLine (fade, isolate, controlled selected)
import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Radial, radialValue } from "../src/components/Radial";
import { ChartLine } from "../src/components/ChartLine";

describe("Radial", () => {
  it("draws nothing without rings", () => {
    const { container } = render(<Radial />);
    expect(container.querySelector(".oc-radial__svg")).toBeNull();
    expect(container.querySelector(".oc-radial__legend")).toBeNull();
  });
  it("draws one ring per value on shrinking radii, at most five", () => {
    const rings = Array.from({ length: 7 }, (_, i) => ({ label: `Resource ${i + 1}`, value: 10 * (i + 1) }));
    const { container } = render(<Radial rings={rings} />);
    const arcs = [...container.querySelectorAll(".oc-radial__arc")];
    expect(arcs.map((a) => a.getAttribute("r"))).toEqual(["46", "37", "28", "19", "10"]);
    expect(container.querySelectorAll(".oc-radial__legend li").length).toBe(5);
  });
  it("clamps the value and flags an empty ring", () => {
    expect(radialValue(140)).toBe(100);
    expect(radialValue(-5)).toBe(0);
    expect(radialValue(Number.NaN)).toBe(0);
    const { container } = render(<Radial rings={[{ label: "Resource 1", value: 0 }, { label: "Resource 2", value: 250 }]} />);
    const rings = container.querySelectorAll<HTMLElement>(".oc-radial__ring");
    expect(rings[0].hasAttribute("data-empty")).toBe(true);
    expect(rings[1].style.getPropertyValue("--oc-radial-value")).toBe("100");
  });
  it("shows the text, center, caption, live and size", () => {
    const { container } = render(<Radial live size="8rem" center="72%" caption="Resource 1" rings={[{ label: "Resource 1", value: 72, text: "72 of 100" }]} />);
    const fig = container.querySelector<HTMLElement>("figure.oc-radial")!;
    expect(fig.className).toContain("oc-radial--live");
    expect(fig.style.getPropertyValue("--oc-radial-size")).toBe("8rem");
    expect(fig.getAttribute("aria-label")).toBe("Resource 1 72%");
    expect(container.querySelector(".oc-radial__value")!.textContent).toBe("72%");
    expect(container.querySelector(".oc-radial__amount")!.textContent).toBe("72 of 100");
  });
  it("ignores an unsafe size", () => {
    const { container } = render(<Radial size="1rem; color: red" rings={[{ label: "Resource 1", value: 5 }]} />);
    expect(container.querySelector<HTMLElement>("figure")!.style.getPropertyValue("--oc-radial-size")).toBe("");
  });
});

describe("ChartLine fade and isolate", () => {
  const series = [{ name: "Series 1", values: [1, 3, 2] }, { name: "Series 2", values: [2, 1, 4] }];
  it("adds the fade class", () => {
    const { container } = render(<ChartLine series={series} fade />);
    expect(container.querySelector("figure")!.className).toContain("oc-chart-line--fade");
  });
  it("has a plain legend without isolate", () => {
    const { container } = render(<ChartLine series={series} />);
    expect(container.querySelector(".oc-chart-legend button")).toBeNull();
    expect(container.querySelector("figure")!.hasAttribute("data-selected")).toBe(false);
  });
  it("isolates a series by a click on its legend button and shows all again on a second click", () => {
    const onSelectedChange = vi.fn();
    const { container } = render(<ChartLine series={series} isolate onSelectedChange={onSelectedChange} />);
    const buttons = container.querySelectorAll<HTMLButtonElement>(".oc-chart-legend button");
    expect(buttons.length).toBe(2);
    fireEvent.click(buttons[1]);
    expect(container.querySelector("figure")!.getAttribute("data-selected")).toBe("2");
    expect(buttons[1].getAttribute("aria-pressed")).toBe("true");
    expect(onSelectedChange).toHaveBeenLastCalledWith(1);
    fireEvent.click(buttons[1]);
    expect(container.querySelector("figure")!.hasAttribute("data-selected")).toBe(false);
    expect(onSelectedChange).toHaveBeenLastCalledWith(null);
  });
  it("follows a controlled selected and ignores an out of range index", () => {
    const { container, rerender } = render(<ChartLine series={series} isolate selected={0} />);
    expect(container.querySelector("figure")!.getAttribute("data-selected")).toBe("1");
    rerender(<ChartLine series={series} isolate selected={9} />);
    expect(container.querySelector("figure")!.hasAttribute("data-selected")).toBe(false);
  });
});
