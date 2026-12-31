// File: packages/ui/test/v0199-blood-tab.test.mjs
// Map: HTML -> Blood function: exact output, icons, escaping, what stays -> names that are refused

import { test } from "node:test";
import assert from "node:assert/strict";
import { bloodIcons, htmlToBlood } from "../bin/lib/blood.mjs";

const body = (html) => htmlToBlood(html).split('html"""\n')[1].split('\n    """')[0].replace(/^ {4}/gm, "");

test("markup without icons: exact output", () => {
  assert.equal(htmlToBlood('\n<div>\n  <button class="oc-btn">Add</button>\n\n</div>\n'),
    'pub fn example() -> html.Html {\n    html"""\n    <div>\n      <button class="oc-btn">Add</button>\n\n    </div>\n    """\n}');
});

test("a webicon becomes a call, with the command that writes it", () => {
  assert.equal(htmlToBlood('<button><iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon> Add</button>', { name: "add_button", namespace: "shop" }),
    '// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:plus --out icons.blood\npub fn add_button() -> html.Html {\n    html"""\n    <button>${shop.icons.webicon("mdi:plus")} Add</button>\n    """\n}');
  assert.equal(body('<iconify-icon icon="mdi:plus" />'), '${my_app.icons.webicon("mdi:plus")}');
});

test("a class or a label of an icon goes on a span around it", () => {
  assert.equal(body('<iconify-icon icon="mdi:a" class="x" aria-hidden="true"></iconify-icon>'), '<span class="x">${my_app.icons.webicon("mdi:a")}</span>');
  assert.equal(body('<iconify-icon icon="mdi:a" aria-label="Costs $5"></iconify-icon>'), '<span role="img" aria-label="Costs $$5">${my_app.icons.webicon("mdi:a")}</span>');
});

test("other icon elements, scripts and comments stay markup", () => {
  for (const html of ['<iconify-icon icon="mdi:a" width="24"></iconify-icon>', '<iconify-icon icon="{name}"></iconify-icon>',
    "<script>x = '<iconify-icon icon=\"mdi:a\"></iconify-icon>'</script>", '<!-- <iconify-icon icon="mdi:a"></iconify-icon> -->']) {
    assert.equal(body(html), html);
    assert.deepEqual(bloodIcons(html), []);
  }
});

test("an icon inside a <template> stays markup, with a note: Blood would leave it out", () => {
  const icon = '<iconify-icon icon="mdi:a"></iconify-icon>';
  const out = htmlToBlood(`<p>${icon}</p><template><i>${icon}</i></template>`);
  assert.ok(out.includes('<p>${my_app.icons.webicon("mdi:a")}</p><template><i><iconify-icon icon="mdi:a"></iconify-icon></i></template>'), out);
  assert.match(out, /^\/\/ Icons inside <template>/m);
  assert.doesNotMatch(htmlToBlood(`<template><p></p></template>${icon}`), /inside <template>/);
});

test("a dollar sign, a backslash and a triple quote are escaped, also in a script", () => {
  assert.equal(body("$5 a\\b"), "$$5 a\\\\b");
  assert.equal(body('"""'), '\\"\\"\\"');
  assert.equal(body("<script>`${x}`</script>"), "<script>`$${x}`</script>");
});

test("Windows line endings, and icon names sorted and once", () => {
  assert.equal(body("<p>\r\n</p>\r\n"), "<p>\n</p>");
  const icon = (n) => `<iconify-icon icon="${n}"></iconify-icon>`;
  assert.deepEqual(bloodIcons(icon("mdi:b") + icon("flag:be-4x3") + icon("mdi:b")), ["flag:be-4x3", "mdi:b"]);
});

test("a name that is not a Blood name is refused", () => {
  assert.throws(() => htmlToBlood("<p></p>", { name: "a-b" }), /function name/);
  assert.throws(() => htmlToBlood("<p></p>", { namespace: 'x"; evil' }), /namespace/);
});
