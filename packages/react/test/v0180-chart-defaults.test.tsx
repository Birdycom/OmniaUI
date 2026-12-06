// File: packages/react/test/v0180-chart-defaults.test.tsx
// Map: ChartLine without props (nothing invented) -> own data without labels (no demo months) -> variant spark (no axes, legend)
// Regression 0.18.0: missing props used to fall back to demo text, demo months and demo data; spark drew axes that overflowed a tile.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChartLine } from "../src";

const DEMO_TEXT = /Visitors|January|June 2026|\bJan\b|Desktop|Mobile|186|305/;

describe("ChartLine shows only what is passed (0.18.0)", () => {
  it("renders no demo title, labels, legend or data without props", () => {
    const { container } = render(<ChartLine />);
    const fig = container.firstChild as HTMLElement;
    expect(fig.textContent).not.toMatch(DEMO_TEXT);
    expect(fig.querySelector(".oc-chart-line__head")).toBeNull();
    expect(fig.querySelector(".oc-chart-line__y")).toBeNull();
    expect(fig.querySelector(".oc-chart-line__x")).toBeNull();
    expect(fig.querySelector(".oc-chart-legend")).toBeNull();
    expect(fig.querySelector(".oc-chart-line__cols")).toBeNull();
    expect(fig.querySelectorAll(".oc-chart-line__series")).toHaveLength(0);
  });

  it("own data without labels gets no demo months, no tooltip heading and no aria-label on the list", () => {
    const { container } = render(<ChartLine series={[{ name: "Orders", values: [3, 5, 4, 8, 6, 7, 9, 2, 4, 6] }]} />);
    const fig = container.firstChild as HTMLElement;
    expect(fig.textContent).not.toMatch(DEMO_TEXT);
    expect(fig.querySelector(".oc-chart-line__x")).toBeNull();
    expect(fig.querySelector(".oc-chart-line__tip strong")).toBeNull();
    expect(fig.querySelector(".oc-chart-line__cols")).not.toHaveAttribute("aria-label");
    expect(fig.querySelector(".oc-chart-line__col")).toHaveAttribute("aria-label", "Orders 3");
    expect(fig.querySelectorAll(".oc-chart-line__col")).toHaveLength(10);
    expect(fig.querySelector(".oc-chart-legend")).toHaveTextContent("Orders");
  });

  it("empty strings render nothing", () => {
    const { container } = render(<ChartLine title="" sub="" value="" series={[{ name: "A", values: [1, 2] }]} />);
    expect(container.querySelector(".oc-chart-line__head")).toBeNull();
  });

  it("variant spark draws no axes, axis labels or legend, even when labels are given", () => {
    const { container } = render(
      <ChartLine variant="spark" sub="Weekly sign-ups" value="74" series={[{ name: "Sign-ups", values: [42, 48, 45, 51] }]}
        labels={["Week 1", "Week 2", "Week 3", "Week 4"]} xLabels={["W1", "W2", "W3", "W4"]} />,
    );
    const fig = container.firstChild as HTMLElement;
    expect(fig).toHaveClass("oc-chart-line--spark");
    expect(fig.querySelector(".oc-chart-line__y")).toBeNull();
    expect(fig.querySelector(".oc-chart-line__x")).toBeNull();
    expect(fig.querySelector(".oc-chart-legend")).toBeNull();
    expect(fig.querySelector(".oc-chart-line__title")).toBeNull();
    expect(fig.querySelector(".oc-chart-line__tip strong")).toHaveTextContent("Week 1");
  });
});
