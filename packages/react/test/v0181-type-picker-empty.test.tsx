// File: packages/react/test/v0181-type-picker-empty.test.tsx
// Map: BlockTypePicker without options -> renders the "no items" text
// Regression (0.18.1): without demo content BlockTypePicker crashed when options was left out.
import { render } from "@testing-library/react";
import type { ComponentType } from "react";
import { describe, expect, it } from "vitest";
import { BlockTypePicker } from "../src";

describe("0.18.1 BlockTypePicker without options", () => {
  it("renders the empty text instead of crashing", () => {
    const Picker = BlockTypePicker as unknown as ComponentType<Record<string, unknown>>;
    const { container } = render(<Picker />);
    expect(container.querySelector(".oc-block-type-picker-empty")?.textContent).toBe("No block types yet.");
    expect(container.querySelector('[role="radio"], input[type="radio"]')).toBeNull();
  });
});
