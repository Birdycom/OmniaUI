// File: packages/react/test/v0180-demo-cleanup.test.tsx
// Regression (0.18.0, demo clean-up): BlockAuth and BlockAuthSplit show no demo content without props: no demo e-mail in
// the placeholder, no "forgot password" link to "#" and no logo link; the props fill them.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BlockAuth, BlockAuthSplit } from "../src";

describe("auth blocks without demo content", () => {
  it("BlockAuth: no placeholder or link to # without props; emailPlaceholder fills the field", () => {
    const bare = render(<BlockAuth />).container;
    expect(bare.querySelector('input[type="email"]')?.hasAttribute("placeholder")).toBe(false);
    expect(bare.querySelector('a[href="#"]')).toBeNull();

    const own = render(<BlockAuth emailPlaceholder="name@company1.example" />).container;
    expect(own.querySelector('input[type="email"]')?.getAttribute("placeholder")).toBe("name@company1.example");
  });

  it("BlockAuthSplit: the forgot link and the logo only render when given", () => {
    const bare = render(<BlockAuthSplit />).container;
    expect(bare.querySelector(".oc-link")).toBeNull();
    expect(bare.querySelector(".oc-block-authsplit-logo")).toBeNull();
    expect(bare.querySelector('a[href="#"]')).toBeNull();
    expect(bare.querySelector('input[type="email"]')?.hasAttribute("placeholder")).toBe(false);

    const own = render(<BlockAuthSplit forgotHref="/forgot" logo="Company 1" emailPlaceholder="name@company1.example" />).container;
    expect(own.querySelector(".oc-link")?.getAttribute("href")).toBe("/forgot");
    expect(own.querySelector(".oc-link")?.textContent).toBe("Forgot password?");
    expect(own.querySelector(".oc-block-authsplit-logo")?.getAttribute("href")).toBe("/");
    expect(own.querySelector('input[type="email"]')?.getAttribute("placeholder")).toBe("name@company1.example");
  });
});
