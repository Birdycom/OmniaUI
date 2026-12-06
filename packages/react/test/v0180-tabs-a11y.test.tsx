// File: packages/react/test/v0180-tabs-a11y.test.tsx
// Regression (0.18.0): a compound tab pointed aria-controls at its panel id even when no TabsContent for that value was
// rendered (a panel that is not in the DOM). aria-controls now only appears while the panel is mounted; the content mount
// behaviour (forceMount) is unchanged.
import { act, fireEvent, render } from "@testing-library/react";
import { useState } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src";

function OnlyActive() {
  const [tab, setTab] = useState("a");
  return (
    <Tabs name="t" value={tab} onValueChange={setTab}>
      <TabsList>
        <TabsTrigger value="a">A</TabsTrigger>
        <TabsTrigger value="b">B</TabsTrigger>
      </TabsList>
      {tab === "a" && <TabsContent value="a">Panel A</TabsContent>}
      {tab === "b" && <TabsContent value="b">Panel B</TabsContent>}
    </Tabs>
  );
}

describe("compound Tabs aria-controls", () => {
  it("only points at panels that are in the DOM, also after switching", () => {
    const { container } = render(<OnlyActive />);
    const tab = (v: string) => container.querySelector<HTMLButtonElement>(`#t-tab-${v}`)!;
    expect(tab("a").getAttribute("aria-controls")).toBe("t-a");
    expect(tab("b").hasAttribute("aria-controls")).toBe(false);
    for (const t of container.querySelectorAll("[aria-controls]")) {
      expect(container.querySelector(`#${t.getAttribute("aria-controls")}`)).not.toBeNull();
    }

    act(() => { fireEvent.click(tab("b")); });
    expect(tab("b").getAttribute("aria-controls")).toBe("t-b");
    expect(tab("a").hasAttribute("aria-controls")).toBe(false);
  });

  it("keeps aria-controls for every panel when all panels are rendered (forceMount behaviour unchanged)", () => {
    const { container } = render(
      <Tabs name="u" defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">A</TabsTrigger>
          <TabsTrigger value="b">B</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Panel A</TabsContent>
        <TabsContent value="b" forceMount={false}>Panel B</TabsContent>
      </Tabs>,
    );
    expect(container.querySelector("#u-tab-b")?.getAttribute("aria-controls")).toBe("u-b");
    expect(container.querySelector("#u-b")).not.toBeNull();
    expect(container.querySelector("#u-b")?.textContent).toBe("");
    expect(container.querySelector("#u-a")?.textContent).toBe("Panel A");
  });

  it("the props API (radio and buttons) is unchanged", () => {
    const tabs = [{ value: "a", label: "A", content: "Panel A" }, { value: "b", label: "B", content: "Panel B" }];
    const { container } = render(<Tabs name="v" mode="buttons" tabs={tabs} />);
    expect(container.querySelector("#v-tab-2")?.getAttribute("aria-controls")).toBe("v-2");
    expect(container.querySelector("#v-2")).not.toBeNull();
  });
  it("counts panels per value: two panels with one value, one removed, still points at the other", () => {
    function Two({ both }: { both: boolean }) {
      return (
        <Tabs name="w" defaultValue="a">
          <TabsList><TabsTrigger value="a">A</TabsTrigger></TabsList>
          <TabsContent value="a">One</TabsContent>
          {both && <TabsContent value="a">Two</TabsContent>}
        </Tabs>
      );
    }
    const { container, rerender } = render(<Two both />);
    rerender(<Two both={false} />);
    expect(container.querySelector("#w-tab-a")?.getAttribute("aria-controls")).toBe("w-a");
  });

  it("the server render keeps aria-controls (no effects there), so hydration matches", () => {
    const html = renderToString(
      <Tabs name="s" defaultValue="a">
        <TabsList><TabsTrigger value="a">A</TabsTrigger><TabsTrigger value="b">B</TabsTrigger></TabsList>
        <TabsContent value="a">A</TabsContent>
        <TabsContent value="b">B</TabsContent>
      </Tabs>,
    );
    expect(html).toContain('aria-controls="s-a"');
    expect(html).toContain('aria-controls="s-b"');
  });
});
