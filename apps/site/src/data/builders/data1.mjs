// File: apps/site/src/data/builders/data1.mjs
// The "build your own" tool for table, table-compact, data-table, fact-list, spec-list.

const NONE = { default: "" };
const tones = (base, names) => Object.fromEntries(names.map((n) => [n, `${base}--${n}`]));

export default {
  "table": {
    wide: true,
    html: `<div class="oc-table-wrap">
  <table class="oc-table" data-b-target>
    <thead><tr><th>Name</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td>User 1</td><td>Active</td></tr>
      <tr><td>User 2</td><td>Active</td></tr>
      <tr><td>User 3</td><td>Inactive</td></tr>
    </tbody>
  </table>
</div>`,
    groups: [
      ["Rows", { ...NONE, ...tones("oc-table", ["striped"]) }],
      ["Density", { ...NONE, ...tones("oc-table", ["compact"]) }],
      ["Lines", { ...NONE, ...tones("oc-table", ["borderless"]) }],
    ],
  },

  "table-compact": {
    wide: true,
    html: `<div class="oc-table-compact" data-b-target>
  <table class="oc-table">
    <thead><tr><th>Name</th><th>Role</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td>User 1</td><td>Admin</td><td>Active</td></tr>
      <tr><td>User 2</td><td>Editor</td><td>Active</td></tr>
      <tr><td>User 3</td><td>Viewer</td><td>Inactive</td></tr>
    </tbody>
  </table>
</div>`,
    groups: [
      ["Lines", { ...NONE, ...tones("oc-table-compact", ["bordered", "plain"]) }],
    ],
  },

  "data-table": {
    wide: true,
    html: `<div class="oc-data-table" data-b-target>
  <div class="oc-data-table-toolbar"><div class="oc-data-table-heading"><span class="oc-data-table-title">Users</span></div></div>
  <div class="oc-data-table-frame"><div class="oc-data-table-scroll">
  <table class="oc-table oc-data-table-table">
    <thead><tr><th>Name</th><th>Role</th><th>Status</th></tr></thead>
    <tbody>
      <tr><td>User 1</td><td>Admin</td><td>Active</td></tr>
      <tr><td>User 2</td><td>Editor</td><td>Active</td></tr>
      <tr><td>User 3</td><td>Viewer</td><td>Inactive</td></tr>
    </tbody>
  </table>
  </div></div>
</div>`,
    groups: [
      ["Lines", { ...NONE, ...tones("oc-data-table", ["bordered", "plain"]) }],
      ["Density", { ...NONE, ...tones("oc-data-table", ["compact"]) }],
    ],
  },

  "fact-list": {
    wide: true,
    html: `<dl class="oc-fact-list" data-b-target>
  <div><dt>Platform</dt><dd>Web, desktop</dd></div>
  <div><dt>License</dt><dd>Subscription</dd></div>
  <div><dt>Status</dt><dd>Live since 2021</dd></div>
</dl>`,
    groups: [
      ["Layout", { ...NONE, ...tones("oc-fact-list", ["stacked"]) }],
      ["Density", { ...NONE, ...tones("oc-fact-list", ["compact"]) }],
      ["Style", { ...NONE, ...tones("oc-fact-list", ["plain", "accent"]) }],
    ],
  },

  "spec-list": {
    wide: true,
    html: `<div class="oc-spec-list" data-b-target>
  <section class="oc-spec-group">
    <h3 class="oc-spec-group__title">Dimensions</h3>
    <dl class="oc-spec-group__rows"><div class="oc-spec-row"><dt>Height</dt><dd>52 cm</dd></div><div class="oc-spec-row"><dt>Weight</dt><dd>2.4 kg</dd></div></dl>
  </section>
  <section class="oc-spec-group">
    <h3 class="oc-spec-group__title">Article</h3>
    <dl class="oc-spec-group__rows"><div class="oc-spec-row"><dt>Number</dt><dd>PRD-0001</dd></div><div class="oc-spec-row"><dt>Warranty</dt><dd>24 months</dd></div></dl>
  </section>
</div>`,
    groups: [
      ["Layout", { ...NONE, ...tones("oc-spec-list", ["stack"]) }],
    ],
  },
};
