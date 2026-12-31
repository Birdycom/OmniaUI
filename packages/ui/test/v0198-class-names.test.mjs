// The examples use OmniaCSS names: `items-center` does not exist there, it is `align-items-center`.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../../apps/site/src/content/", import.meta.url));

test("no items-center & co. in the examples", () => {
  const wrong = [];
  for (const file of fs.readdirSync(root, { recursive: true })) {
    if (!String(file).endsWith(".html")) continue;
    const text = fs.readFileSync(root + file, "utf8");
    for (const m of text.matchAll(/(?<=["'` ])items-(?:center|start|end|baseline|stretch)(?=["'` ])/g)) wrong.push(`${file}: ${m[0]}`);
  }
  assert.deepEqual(wrong, []);
});
