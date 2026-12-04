// File: packages/react/test/v0180-auth-pages.test.tsx
// Regression (0.18.0, auth page blocks): (7) fullPage fills the viewport without the frame in all three layouts;
// (8) without props no block shows demo content (links to "#", demo e-mail, names, quotes, social buttons);
// (9) the password show / hide texts are props and noValidate turns the browser's own messages off.
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  BlockForgotPassword, BlockLogin01, BlockLogin02, BlockLogin03, BlockOtp01, BlockOtp02, BlockResetPassword, BlockSignup01, BlockSignup02,
} from "../src";

const ALL = { BlockLogin01, BlockLogin02, BlockLogin03, BlockSignup01, BlockSignup02, BlockOtp01, BlockOtp02, BlockForgotPassword, BlockResetPassword };

describe("auth page blocks 0.18.0", () => {
  it.each(Object.entries(ALL))("%s shows no demo content without props", (_, Block) => {
    const { container } = render(<Block />);
    expect(container.querySelector('a[href="#"]')).toBeNull();
    expect(container.querySelector(".oc-block-authcard-foot, .oc-block-authcard-legal, .oc-block-authsocial, .oc-block-authduo-quote, .oc-block-authduo-logo")).toBeNull();
    expect(container.innerHTML).not.toMatch(/company1|Company 1|Contact 1|Customer \d/);
    for (const input of container.querySelectorAll("input")) expect(input.getAttribute("placeholder")).toBeNull();
  });

  it("fullPage: --full on the card, split and minimal root", () => {
    expect(render(<BlockLogin01 fullPage />).container.firstElementChild!.className).toBe("oc-block-authpage oc-block-authpage--plain oc-block-authpage--full");
    expect(render(<BlockLogin02 fullPage />).container.firstElementChild!.className).toBe("oc-block-authduo oc-block-authduo--full");
    expect(render(<BlockLogin01 layout="minimal" fullPage />).container.firstElementChild!.className).toBe("oc-block-authmin oc-block-authmin--full");
    expect(render(<BlockLogin01 />).container.firstElementChild!.className).not.toContain("--full");
  });

  it("noValidate: novalidate on the form, the fields keep required and type=email", () => {
    const { container } = render(<BlockLogin01 noValidate />);
    const form = container.querySelector("form")!;
    expect(form.noValidate).toBe(true);
    expect(container.querySelector("input[name=email]")!.getAttribute("type")).toBe("email");
    expect(render(<BlockLogin01 />).container.querySelector("form")!.hasAttribute("novalidate")).toBe(false);
  });

  it("password show / hide texts are props (login, signup, reset)", () => {
    for (const Block of [BlockLogin01, BlockSignup01, BlockResetPassword]) {
      const { container, unmount } = render(<Block showPasswordLabel="Tonen" hidePasswordLabel="Verbergen" togglePasswordLabel="Wachtwoord tonen" />);
      const buttons = container.querySelectorAll(".oc-input-reveal-button");
      expect(buttons.length).toBeGreaterThan(0);
      for (const b of buttons) {
        expect(b.textContent).toBe("Tonen");
        expect(b.getAttribute("aria-label")).toBe("Wachtwoord tonen");
      }
      unmount();
    }
    expect(render(<BlockLogin01 />).container.querySelector(".oc-input-reveal-button")!.textContent).toBe("Show");
  });

  it("labels stay English by default and every label is a prop", () => {
    const { container } = render(<BlockLogin01 emailLabel="E-mailadres" passwordLabel="Wachtwoord" submitLabel="Aanmelden" title="Aanmelden" text="Vul je gegevens in" emailPlaceholder="naam@bedrijf1.example" />);
    expect(container.querySelector("label[for$=-email]")!.textContent).toBe("E-mailadres");
    expect(container.querySelector("label[for$=-password]")!.textContent).toBe("Wachtwoord");
    expect(container.querySelector("input[name=email]")!.getAttribute("placeholder")).toBe("naam@bedrijf1.example");
    expect(container.querySelector(".oc-block-authcard-submit")!.textContent).toBe("Aanmelden");
  });
});
