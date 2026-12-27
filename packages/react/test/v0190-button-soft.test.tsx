// File: packages/react/test/v0190-button-soft.test.tsx | Map: Button / ButtonLink / buttonClass variant="soft" (0.19.0)
import type { CSSProperties } from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button, ButtonLink, buttonClass } from "../src/components/Button";

describe('Button variant="soft" (0.19.0)', () => {
  it("adds .oc-btn--soft with every size and as an icon button", () => {
    const { container } = render(
      <>
        <Button variant="soft" size="xs">Extra small</Button>
        <Button variant="soft" size="lg">Large</Button>
        <Button variant="soft" icon aria-label="Add to favorites">*</Button>
      </>,
    );
    const [xs, lg, icon] = container.querySelectorAll("button");
    expect(xs.className).toBe("oc-btn oc-btn--soft oc-btn--xs");
    expect(lg.className).toBe("oc-btn oc-btn--soft oc-btn--lg");
    expect(icon.className).toBe("oc-btn oc-btn--soft oc-btn--icon");
  });
  it("keeps loading and disabled on the soft variant", () => {
    const { container } = render(<Button variant="soft" loading>Saving</Button>);
    const b = container.querySelector("button")!;
    expect(b.getAttribute("aria-busy")).toBe("true");
    expect(b.disabled).toBe(true);
  });
  it("works on ButtonLink and in buttonClass; it is not a soft tone", () => {
    const { container } = render(<ButtonLink variant="soft" href="/customers">Customers</ButtonLink>);
    expect(container.querySelector("a")!.className).toBe("oc-btn oc-btn--soft");
    expect(buttonClass({ variant: "soft", size: "sm" })).toBe("oc-btn oc-btn--soft oc-btn--sm");
    expect(buttonClass({ variant: "soft" })).not.toMatch(/oc-btn--soft-/);
  });
  it("tone colours the gradient: .oc-btn--soft-{tone} next to .oc-btn--soft, only with variant soft", () => {
    expect(buttonClass({ variant: "soft", tone: "success" })).toBe("oc-btn oc-btn--soft oc-btn--soft-success");
    expect(buttonClass({ variant: "soft", tone: "destructive", size: "sm" })).toBe("oc-btn oc-btn--soft oc-btn--soft-destructive oc-btn--sm");
    expect(buttonClass({ variant: "outline", tone: "success" })).toBe("oc-btn oc-btn--outline");
  });
  it("module and the --oc-btn-tone variable reach the button", () => {
    const own = { "--oc-btn-tone": "var(--color-coral-60)" } as CSSProperties;
    const { container } = render(
      <>
        <Button variant="soft" module="green">Module green</Button>
        <Button variant="soft" style={own}>Own colour</Button>
      </>,
    );
    const [mod, mine] = container.querySelectorAll("button");
    expect(mod.getAttribute("data-module")).toBe("green");
    expect(mine.style.getPropertyValue("--oc-btn-tone")).toBe("var(--color-coral-60)");
  });
});
describe('Button variant="outline-destructive" (0.19.7)', () => {
  it("adds its class, also with a size", () => {
    expect(buttonClass({ variant: "outline-destructive", size: "sm" })).toBe("oc-btn oc-btn--outline-destructive oc-btn--sm");
  });
});
