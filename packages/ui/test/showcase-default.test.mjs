// File: packages/ui/test/showcase-default.test.mjs
// Map: the showcase block in every layer (snippet, React, Vue, Blade) -> the same default card width (0.18.0: 20rem,
//      the snippet's .oc-card-grid--min-20; 26rem in React / Vue was a leftover of 0.11.0)

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");

test("showcase: snippet, React, Vue and Blade share the 20rem default card width", () => {
  assert.match(read("packages/blocks/blocks/showcase.html"), /class="oc-card-grid oc-card-grid--min-20"/, "snippet");
  assert.match(read("packages/ui/src/showcase.css"), /\.oc-card-grid--min-20 \{ --oc-card-min: 20rem; \}/, "the class is 20rem");
  assert.match(read("packages/react/src/blocks/BlockShowcase.tsx"), /cardMin = "20rem"/, "React default");
  assert.match(read("packages/vue/src/blocks/OcBlockShowcase.vue"), /cardMin: '20rem'/, "Vue default");
  assert.match(read("php-packages/omniaui-laravel/resources/views/components/block/showcase.blade.php"), /'cardMin' => '20rem'/, "Blade default");
  for (const f of ["packages/react/src/blocks/BlockShowcase.tsx", "packages/vue/src/blocks/OcBlockShowcase.vue", "php-packages/omniaui-laravel/resources/views/components/block/showcase.blade.php"]) {
    assert.doesNotMatch(read(f), /26rem/, `${f}: no 26rem left`);
    assert.match(read(f), /oc-card-grid--min-20/, `${f}: the default renders the snippet class`);
  }
});
