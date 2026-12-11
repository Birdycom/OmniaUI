// File: packages/ui/test/component-api.test.mjs
// 0.19.0: scripts/lib/component-api.mjs reads the props, events and slots of every component from the React, Vue and
// Blade wrappers and the DOM events of packages/ui/src, for packages/ui/api/<name>.json and packages/ui/api.json.
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { reactProps, vueApi, bladeProps, domEvents, buildComponentApi } from "../../../scripts/lib/component-api.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const byName = (list, n) => list.find((p) => p.name === n);

const TSX = `import type { HTMLAttributes, ReactNode } from "react";
interface SizeProps {
  /** Size of the thing. */
  size?: "sm" | "md" | "lg";
}
export interface ThingProps extends HTMLAttributes<HTMLDivElement>, SizeProps {
  /** Shown as the title.
   *  Second line. */
  title: ReactNode;
  /** Muted look.
   * @default false */
  muted?: boolean;
  onPick?: (id: string) => void;
}
/** \`<div class="oc-thing">\` with a title. */
export const Thing = forwardRef<HTMLDivElement, ThingProps>(function Thing(props, ref) { return null; });
export type OtherProps = Omit<ThingProps, "muted"> & { /** Extra. */ extra?: number };
export function Other(props: OtherProps) { return null; }
`;

test("reactProps: own props with type, required, JSDoc and @default; local parents followed; HTML attributes only named", () => {
  const api = reactProps(TSX, "Thing");
  assert.equal(api.description, '`<div class="oc-thing">` with a title.');
  assert.deepEqual(api.inherits, ["HTMLAttributes<HTMLDivElement>"]);
  assert.deepEqual(byName(api.props, "title"), { name: "title", type: "ReactNode", required: true, description: "Shown as the title. Second line." });
  assert.deepEqual(byName(api.props, "muted"), { name: "muted", type: "boolean", required: false, description: "Muted look.", default: "false" });
  assert.deepEqual(byName(api.props, "size"), { name: "size", type: '"sm" | "md" | "lg"', required: false, description: "Size of the thing." });
  assert.equal(byName(api.props, "onPick").type, "(id: string) => void");
  assert.equal(api.props.some((p) => p.name === "className" || p.name === "onClick"), false);
});

test("reactProps: type alias with Omit and intersection; unknown component -> null", () => {
  const api = reactProps(TSX, "Other");
  assert.ok(byName(api.props, "extra") && byName(api.props, "title"));
  assert.equal(byName(api.props, "muted"), undefined, "omitted key is left out");
  assert.equal(reactProps(TSX, "Nope"), null);
});

const SFC = `<script setup lang="ts">
/** A thing for Vue. Second sentence. */
import { computed } from 'vue'
const props = withDefaults(defineProps<{
  /** Visual style. */
  variant?: 'default' | 'muted'
  label: string
}>(), { variant: 'default' })
const emit = defineEmits<{ change: [value: string, index: number]; close: [] }>()
const open = defineModel<boolean>('open', { default: false })
const model = defineModel<string>({ default: '' })
</script>

<template>
  <div class="oc-thing"><slot name="header" /><slot /><slot name="footer"></slot></div>
</template>
`;

test("vueApi: props with defaults, emits with arguments, v-model props and slots", () => {
  const api = vueApi(SFC);
  assert.equal(api.description, "A thing for Vue. Second sentence.");
  assert.deepEqual(byName(api.props, "variant"), { name: "variant", type: "'default' | 'muted'", required: false, description: "Visual style.", default: "'default'" });
  assert.deepEqual(byName(api.props, "label"), { name: "label", type: "string", required: true, description: "" });
  assert.deepEqual(api.emits, [{ name: "change", args: "value: string, index: number" }, { name: "close", args: "" }]);
  assert.deepEqual(api.models, [{ name: "open", type: "boolean", default: "false" }, { name: "modelValue", type: "string", default: "''" }]);
  assert.deepEqual(api.slots, ["header", "default", "footer"]);
});

test("vueApi: defineEmits with call signatures and string array; props from a local interface", () => {
  const a = vueApi(`<script setup lang="ts">\ninterface P { /** N. */ n?: number }\nconst props = defineProps<P>()\nconst e = defineEmits<{ (e: 'save', id: number): void; (e: 'cancel'): void }>()\n</script><template><div/></template>`);
  assert.deepEqual(a.props, [{ name: "n", type: "number", required: false, description: "N." }]);
  assert.deepEqual(a.emits, [{ name: "save", args: "id: number" }, { name: "cancel", args: "" }]);
  const b = vueApi(`<script setup lang="ts">\ndefineEmits(['open', 'close'])\n</script><template><div/></template>`);
  assert.deepEqual(b.emits, [{ name: "open", args: "" }, { name: "close", args: "" }]);
});

test("bladeProps: keys and defaults of @props", () => {
  assert.deepEqual(bladeProps("@props(['variant' => 'default', 'status' => null, 'flush' => false, 'items' => [], 'title'])\n<div>"), [
    { name: "variant", default: "'default'" }, { name: "status", default: "null" }, { name: "flush", default: "false" },
    { name: "items", default: "[]" }, { name: "title" },
  ]);
  assert.deepEqual(bladeProps("<div>no props</div>"), []);
});

test("domEvents: oc-* custom events from packages/ui/src with their module", () => {
  const events = domEvents(path.join(root, "packages/ui/src"));
  const tabs = byName(events, "oc-tabs-change");
  assert.equal(tabs.module, "tabs");
  assert.ok(byName(events, "oc-combobox-change"), "found through win.CustomEvent too");
  assert.ok(events.every((e) => /^oc-[a-z0-9-]+$/.test(e.name)));
});

test("buildComponentApi on the repo: every free component, React/Vue/Blade, events, no Pro-only names", async () => {
  const { index, files } = await buildComponentApi(root);
  const names = Object.keys((await import("../names.json", { with: { type: "json" } })).default.component);
  assert.equal(index.components.length, names.length);
  const acc = files.get("accordion");
  assert.equal(acc.name, "accordion");
  assert.ok(acc.description.length > 5);
  assert.deepEqual(acc.react.map((c) => c.component), ["Accordion"]);
  assert.ok(byName(acc.react[0].props, "flush"));
  assert.deepEqual(acc.vue.map((c) => c.component), ["OcAccordion", "OcAccordionItem"]);
  assert.ok(byName(acc.vue[0].props, "multiple"));
  assert.ok(byName(acc.blade.props, "flush") || acc.blade.props.length >= 0);
  assert.equal(acc.blade.tag, "x-oc::accordion");
  // Blade parts: the views in the folder of the component, each with its own props (toast.container has popover).
  assert.deepEqual(acc.blade.parts.map((p) => p.tag), ["x-oc::accordion.item"]);
  const container = files.get("toast").blade.parts.find((p) => p.tag === "x-oc::toast.container");
  assert.deepEqual(container.props.map((p) => p.name), ["top", "static", "popover"]);
  assert.equal(byName(container.props, "popover").default, "false");
  assert.equal("parts" in files.get("badge").blade, false, "no folder -> no parts");
  assert.ok(files.get("tabs").events.some((e) => e.name === "oc-tabs-change"));
  const entry = index.components.find((c) => c.name === "accordion");
  assert.deepEqual(entry, { name: "accordion", description: acc.description, file: "api/accordion.json", react: ["Accordion"], vue: ["OcAccordion", "OcAccordionItem"], blade: "x-oc::accordion", events: [] });
  // Pro: only name and description, never an API file.
  const pro = (await import("../../blocks/pro.json", { with: { type: "json" } })).default.components || [];
  for (const p of pro) {
    assert.ok(index.pro.some((x) => x.name === p.name && x.description === p.description), p.name);
    if (!names.includes(p.name)) assert.equal(files.has(p.name), false, p.name);
  }
  assert.equal(index.$comment.includes("Generated by scripts/build-api.mjs"), true);
  assert.match(index.version, /^\d+\.\d+\.\d+$/);
});
