// File: packages/react/test/v0180-paper.test.tsx
// Map: a Table, a Badge and a link inside Paper -> all inside the .oc-paper element (the light color scope of the CSS, 0.18.0)

import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Paper } from "../src/components/Paper";
import { Table } from "../src/components/Table";
import { Badge } from "../src/components/Badge";

describe("Paper as a light color scope (0.18.0)", () => {
  it("puts a table, a badge and a link inside .oc-paper", () => {
    const { container } = render(
      <Paper sheet tone="bright" smooth>
        <a className="oc-link" href="#">INV-0001</a>
        <Badge variant="success">Paid</Badge>
        <Table layout="auto"><tbody><tr><td>Product 1</td></tr></tbody></Table>
      </Paper>,
    );
    const paper = container.firstElementChild as HTMLElement;
    expect(paper.className).toBe("oc-paper oc-paper--bright oc-paper--sheet oc-paper--smooth");
    for (const sel of [".oc-table-wrap > table.oc-table.oc-table--auto", ".oc-badge.oc-badge--success", "a.oc-link"]) {
      expect(paper.querySelector(sel)?.closest(".oc-paper")).toBe(paper);
    }
  });
});
