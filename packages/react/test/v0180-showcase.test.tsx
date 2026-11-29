// File: packages/react/test/v0180-showcase.test.tsx
// Map: BlockShowcase without cardMin -> the snippet's grid (.oc-card-grid--min-20, no style attribute); another cardMin
//      -> --oc-card-min (0.18.0: React, Vue, Blade and the snippet share the 20rem default)

import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlockShowcase } from "../src/blocks/BlockShowcase";

const projects = [{ href: "/p1", name: "Project 1" }];

describe("BlockShowcase card width (0.18.0)", () => {
  it("uses the snippet default 20rem as a modifier class, without a style attribute", () => {
    const { container } = render(<BlockShowcase title="Websites" projects={projects} />);
    const grid = container.querySelector(".oc-card-grid")!;
    expect(grid.className).toBe("oc-card-grid oc-card-grid--min-20");
    expect(grid.hasAttribute("style")).toBe(false);
  });

  it("sets --oc-card-min for another width and drops the default class", () => {
    const { container } = render(<BlockShowcase title="Websites" projects={projects} cardMin="14rem" />);
    const grid = container.querySelector(".oc-card-grid")!;
    expect(grid.className).toBe("oc-card-grid");
    expect(grid.getAttribute("style")).toContain("--oc-card-min: 14rem");
  });
});
