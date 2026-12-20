"use client";

import { Children, Fragment, forwardRef, isValidElement, useEffect, useId, useMemo, useRef, useState } from "react";
import type { HTMLAttributes, KeyboardEvent, ReactElement, ReactNode } from "react";
import { cx } from "../utils";
import { Webicon } from "./Webicon";

export interface CommandItemData {
  id: string;
  label: string;
  /** Right-aligned keyboard hint. */
  shortcut?: string;
  disabled?: boolean;
  /** Extra search terms. */
  keywords?: string[];
}

export interface CommandGroupData {
  label?: string;
  items: CommandItemData[];
}

/** 0.19.0: why onSelect / onQueryChange fired. Same words as detail.reason / detail.source of the oc-* events. */
export interface CommandChangeDetails { reason: "select" | "input" | "clear"; source: "user" | "api" | "system" }

export interface CommandItemProps {
  /** Id reported to `onSelect` (default: the label). */
  value?: string;
  /** Text that is searched (default: the text of the children). */
  label?: string;
  /** Right-aligned keyboard hint. */
  shortcut?: string;
  disabled?: boolean;
  /** Extra search terms. */
  keywords?: string[];
  /** Called with the item when this row is chosen (before the `onSelect` of the Command). */
  onSelect?: (item: CommandItemData, details: CommandChangeDetails) => void;
  /** What the row shows (text, an icon and text …). */
  children?: ReactNode;
}

export interface CommandGroupProps {
  /** Heading above the rows of this group. */
  label?: string;
  children?: ReactNode;
}

/**
 * 0.18.0: one row of a `<Command>` written as JSX (`<CommandItem value="new" shortcut="Ctrl N">New invoice</CommandItem>`).
 * The Command reads it and renders the `li.oc-command-item`; on its own it renders nothing.
 */
export function CommandItem(_props: CommandItemProps): ReactElement | null {
  return null;
}

/** 0.18.0: a group of `<CommandItem>`s with an optional heading, inside `<Command>`. On its own it renders nothing. */
export function CommandGroup(_props: CommandGroupProps): ReactElement | null {
  return null;
}

type Row = CommandItemData & { content?: ReactNode; onPick?: (item: CommandItemData, details: CommandChangeDetails) => void };
type Section = { label?: string; items: Row[] };

/** The plain text of a node (for the search label of a JSX row). */
function textOf(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement(node)) return textOf((node.props as { children?: ReactNode }).children);
  return "";
}

/** An icon at the start of a row: a Webicon, an svg / img / iconify-icon, or an element with "icon" in its class. */
function isIcon(node: ReactNode): boolean {
  if (!isValidElement(node)) return false;
  if (node.type === Webicon) return true;
  if (typeof node.type === "string" && ["svg", "img", "iconify-icon"].includes(node.type)) return true;
  const cls = (node.props as { className?: unknown }).className;
  return typeof cls === "string" && /icon/i.test(cls);
}

/**
 * The content of a JSX row. The row is a flex line with a gap, so loose children (`<strong>New</strong> invoice`) would get
 * that gap between them. Leading icons stay their own flex items (gap after the icon); the rest goes in one span and
 * flows as normal text.
 */
function rowContent(content: ReactNode): ReactNode {
  let nodes = Children.toArray(content);
  while (nodes.length === 1 && isValidElement(nodes[0]) && nodes[0].type === Fragment) {
    nodes = Children.toArray((nodes[0].props as { children?: ReactNode }).children);
  }
  let i = 0;
  while (i < nodes.length && isIcon(nodes[i])) i++;
  const rest = nodes.slice(i);
  if (rest.length <= 1) return nodes;
  return [...nodes.slice(0, i), <span key="oc-command-text">{rest}</span>];
}

/** Reads the CommandGroup / CommandItem children (also inside fragments and arrays) into sections. */
function collect(children: ReactNode): Section[] {
  const sections: Section[] = [];
  let loose: Section | null = null;
  const row = (props: CommandItemProps): Row => {
    const label = props.label ?? textOf(props.children).trim();
    const data: CommandItemData = { id: props.value ?? label, label };
    if (props.shortcut !== undefined) data.shortcut = props.shortcut;
    if (props.disabled) data.disabled = true;
    if (props.keywords) data.keywords = props.keywords;
    return { ...data, content: props.children, onPick: props.onSelect };
  };
  const items = (nodes: ReactNode, into: Row[]) => {
    Children.forEach(nodes, (child) => {
      if (!isValidElement(child)) return;
      if (child.type === Fragment) items((child.props as { children?: ReactNode }).children, into);
      else if (child.type === CommandItem) into.push(row(child.props as CommandItemProps));
    });
  };
  const walk = (nodes: ReactNode) => {
    Children.forEach(nodes, (child) => {
      if (!isValidElement(child)) return;
      if (child.type === Fragment) walk((child.props as { children?: ReactNode }).children);
      else if (child.type === CommandGroup) {
        const props = child.props as CommandGroupProps;
        const group: Section = { label: props.label, items: [] };
        items(props.children, group.items);
        sections.push(group);
        loose = null;
      } else if (child.type === CommandItem) {
        if (!loose) {
          loose = { items: [] };
          sections.push(loose);
        }
        loose.items.push(row(child.props as CommandItemProps));
      }
    });
  };
  walk(children);
  return sections;
}

export interface CommandProps extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** The rows as data. 0.18.0: optional; `<CommandGroup>` / `<CommandItem>` children work too (after these groups). */
  groups?: CommandGroupData[];
  placeholder?: string;
  emptyText?: ReactNode;
  /** Search value (controlled). */
  query?: string;
  onQueryChange?: (query: string, details: CommandChangeDetails) => void;
  onSelect?: (item: CommandItemData, details: CommandChangeDetails) => void;
  /** 0.18.1: accessible name of the search input (default "Search commands"); an `aria-label` on the Command goes there too. */
  label?: string;
}

/**
 * 0.18.1: a stable row id from the row key (the same row keeps its id when the list is filtered or reordered). Every
 * character other than A-Z, a-z and 0-9 is written as "_<hex>_", so the repeat number after "--" ("x--2") can never come
 * from a value ("x~2" is "x_7e_2", "x--2" is "x_2d__2d_2").
 */
const REPEAT = "\u0000";
const idPart = (key: string) => {
  const [base, n] = key.split(REPEAT);
  return base.replace(/[^A-Za-z0-9]/g, (c) => `_${c.codePointAt(0)!.toString(16)}_`) + (n ? `--${n}` : "");
};

const matches = (item: CommandItemData, q: string) =>
  !q || [item.label, ...(item.keywords ?? [])].some((s) => s.toLowerCase().includes(q));

/**
 * Command palette. The list is filtered by the search input (non-matching rows get `hidden`),
 * the active row carries `aria-selected="true"`; arrow keys move it and Enter selects.
 * Rows come from `groups` and/or `<CommandGroup>` / `<CommandItem>` children (0.18.0).
 * 0.19.0: onSelect and onQueryChange get a second argument { reason, source }.
 */
export const Command = forwardRef<HTMLDivElement, CommandProps>(function Command(
  { groups: groupData, children, placeholder = "Type a command or search...", emptyText = "No results found.", query, onQueryChange, onSelect, label, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledby, className, ...rest },
  ref,
) {
  const listId = useId();
  const [innerQuery, setInnerQuery] = useState("");
  const q = (query ?? innerQuery).trim().toLowerCase();
  const [activeId, setActiveId] = useState<string | null>(null);
  const groups: Section[] = useMemo(() => [...(groupData ?? []), ...collect(children)], [groupData, children]);
  // 0.18.0: a unique key per row; two rows with the same label (= the same default id) get a repeat number, so React keys
  // and the active row stay apart (0.18.1: after a separator no value can contain, so a value "x~2" never meets a repeat)
  const keyOf = useMemo(() => {
    const seen = new Map<string, number>();
    const keys = new Map<Row, string>();
    groups.flatMap((g) => g.items).forEach((item) => {
      const n = (seen.get(item.id) ?? 0) + 1;
      seen.set(item.id, n);
      keys.set(item, n === 1 ? item.id : `${item.id}${REPEAT}${n}`);
    });
    return keys;
  }, [groups]);
  const choose = (item: Row) => {
    // Data rows go out as they came in (same object); JSX rows without their render-only fields.
    const details: CommandChangeDetails = { reason: "select", source: "user" };
    if (!("onPick" in item)) return onSelect?.(item, details);
    const { content: _content, onPick, ...data } = item;
    onPick?.(data, details);
    onSelect?.(data, details);
  };

  const visible = useMemo(
    () => groups.flatMap((g) => g.items).filter((i) => !i.disabled && matches(i, q)),
    [groups, q],
  );
  const active = visible.find((i) => keyOf.get(i) === activeId) ?? visible[0];
  // 0.18.1: every row has an id; the input points at the active one (aria-activedescendant) and the list scrolls it into
  // view (only the list, never the page)
  const optionId = useMemo(() => {
    const ids = new Map<Row, string>();
    groups.flatMap((g) => g.items).forEach((item) => ids.set(item, `${listId}-option-${idPart(keyOf.get(item) ?? "")}`));
    return ids;
  }, [groups, keyOf, listId]);
  const activeOptionId = active ? optionId.get(active) : undefined;
  const listRef = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const list = listRef.current;
    const row = activeOptionId ? list?.querySelector<HTMLElement>(`[id="${activeOptionId}"]`) : null;
    if (!list || !row) return;
    const l = list.getBoundingClientRect();
    const r = row.getBoundingClientRect();
    if (r.top < l.top) list.scrollTop -= l.top - r.top;
    else if (r.bottom > l.bottom) list.scrollTop += r.bottom - l.bottom;
    // 0.18.1: also after typing (the same row can stay active while the rows above it are filtered away)
  }, [activeOptionId, q]);

  const move = (delta: number) => {
    if (!visible.length) return;
    const idx = Math.max(0, visible.findIndex((i) => i === active));
    setActiveId(keyOf.get(visible[(idx + delta + visible.length) % visible.length]) ?? null);
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter" && active) { e.preventDefault(); choose(active); }
  };

  return (
    <div ref={ref} className={cx("oc-command", className)} {...rest}>
      {/* 0.18.1: the input is the combobox (ARIA 1.2): it keeps the focus and points at the active row */}
      <input
        className="oc-command-input"
        type="search"
        role="combobox"
        aria-expanded="true"
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={activeOptionId}
        placeholder={placeholder}
        aria-label={ariaLabelledby ? undefined : (label || ariaLabel || "Search commands")}
        aria-labelledby={ariaLabelledby}
        value={query ?? innerQuery}
        onChange={(e) => {
          setInnerQuery(e.target.value);
          setActiveId(null);
          onQueryChange?.(e.target.value, { reason: e.target.value ? "input" : "clear", source: "user" });
        }}
        onKeyDown={onKeyDown}
      />
      <ul ref={listRef} className="oc-command-list" role="listbox" tabIndex={-1} id={listId}>
        {groups.map((group, gi) => {
          const anyVisible = group.items.some((i) => matches(i, q));
          return [
            gi > 0 && (
              <li key={`sep-${gi}`} className="oc-command-separator" role="presentation" aria-hidden="true" hidden={!anyVisible} />
            ),
            group.label && (
              <li key={`label-${gi}`} className="oc-command-group-label" role="presentation" hidden={!anyVisible}>{group.label}</li>
            ),
            ...group.items.map((item) => (
              <li
                key={keyOf.get(item)}
                id={optionId.get(item)}
                className="oc-command-item"
                role="option"
                hidden={!matches(item, q)}
                aria-selected={active === item ? true : undefined}
                aria-disabled={item.disabled ? true : undefined}
                onMouseMove={() => !item.disabled && setActiveId(keyOf.get(item) ?? null)}
                onClick={() => !item.disabled && choose(item)}
              >
                {item.content !== undefined ? rowContent(item.content) : item.label}
                {item.shortcut && <> <span className="oc-command-shortcut">{item.shortcut}</span></>}
              </li>
            )),
          ];
        })}
      </ul>
      <div className="oc-command-empty" hidden={groups.some((g) => g.items.some((i) => matches(i, q)))}>
        {emptyText}
      </div>
    </div>
  );
});
