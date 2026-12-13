// File: packages/react/test/v0190-agent.test.tsx
// Map: useAgentBridge -> snapshot after mount (opt-in form, password secret) -> global window.ocAgent -> destroy on unmount

import { render, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { fireEvent, screen } from "@testing-library/react";
import { useAgentBridge } from "../src/agentBridge";
import { CopyField, PasswordInput } from "../src";
import type { AgentBridge, AgentBridgeOptions } from "../src/agentBridge";

let seen: AgentBridge | null = null;

function Demo({ options }: { options?: AgentBridgeOptions }) {
  seen = useAgentBridge(options);
  return (
    <form data-agent>
      <label htmlFor="agent-c">Customer</label>
      <input id="agent-c" defaultValue="Customer 1" />
      <input type="password" aria-label="Password" defaultValue="hunter2" />
    </form>
  );
}

describe("useAgentBridge 0.19.0", () => {
  it("gives a bridge after mount that shows the opted-in form and keeps the password secret", async () => {
    seen = null;
    const { unmount } = render(<Demo />);
    await waitFor(() => expect(seen).not.toBeNull());
    const snap = seen!.snapshot();
    const customer = snap.elements.find((e) => e.name === "Customer");
    expect(customer?.value).toBe("Customer 1");
    const password = snap.elements.find((e) => e.name === "Password");
    expect(password?.secret).toBe(true);
    expect(JSON.stringify(snap)).not.toContain("hunter2");
    unmount();
  });

  it("global: true sets window.ocAgent while mounted and removes it on unmount", async () => {
    seen = null;
    const { unmount } = render(<Demo options={{ global: true }} />);
    await waitFor(() => expect(window.ocAgent).toBeDefined());
    expect(window.ocAgent).toBe(seen);
    unmount();
    expect(window.ocAgent).toBeUndefined();
  });

  it("a shown PasswordInput stays secret, also with autoComplete=\"off\"", async () => {
    seen = null;
    function Login() {
      seen = useAgentBridge();
      return (
        <form data-agent>
          <PasswordInput aria-label="Password" autoComplete="off" defaultValue="hunter2" />
        </form>
      );
    }
    const { unmount } = render(<Login />);
    await waitFor(() => expect(seen).not.toBeNull());
    fireEvent.click(screen.getByRole("button", { name: "Toggle password visibility" }));
    expect((screen.getByLabelText("Password") as HTMLInputElement).type).toBe("text");
    const snap = seen!.snapshot();
    expect(snap.elements.find((e) => e.name === "Password")?.secret).toBe(true);
    expect(JSON.stringify(snap)).not.toContain("hunter2");
    unmount();
  });

  it("a masked CopyField stays secret after 'Show value'", async () => {
    seen = null;
    function Keys() {
      seen = useAgentBridge();
      return (
        <div data-agent>
          <CopyField label="API key" value="sk_live_company1" masked />
        </div>
      );
    }
    const { unmount } = render(<Keys />);
    await waitFor(() => expect(seen).not.toBeNull());
    fireEvent.click(screen.getByRole("button", { name: "Show value" }));
    expect((document.querySelector(".oc-copy-field-value") as HTMLInputElement).type).toBe("text");
    const snap = seen!.snapshot();
    expect(snap.elements.find((e) => e.name === "API key")?.secret).toBe(true);
    expect(JSON.stringify(snap) + seen!.snapshot({ format: "text" })).not.toContain("sk_live");
    unmount();
  });
});
