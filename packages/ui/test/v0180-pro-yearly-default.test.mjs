// File: packages/ui/test/v0180-pro-yearly-default.test.mjs
// Pro page (0.18.0): every paid price card opens on the yearly license, which says "2 months free" (Pro 99 against
// 12 x 9.90 = 118.80, Team 249 against 12 x 24.90 = 298.80: two months of the monthly price, so the claim is true).
// Monthly and lifetime stay one click away (CSS-only toggle, no script); prices, notes and checkout links stay as they are.

import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
const page = fs.readFileSync(path.join(ROOT, "apps/site/src/content/ui/pro.html"), "utf8");
const cards = [...page.matchAll(/<article class="oc-price-card[^"]*">([\s\S]*?)<\/article>/g)].map((m) => m[1]).filter((c) => c.includes("oc-price-card__toggle"));
const euro = (s) => Number(s.replace(/&euro;/, ""));

const EXPECT = [
  { name: "Pro", monthly: 9.9, yearly: 99, lifetime: 249 },
  { name: "Pro Team", monthly: 24.9, yearly: 249, lifetime: 599 },
];

test("pro page: two paid cards with a license toggle", () => {
  assert.equal(cards.length, 2);
});

for (const [i, e] of EXPECT.entries()) {
  test(`pro page, ${e.name}: yearly is the default, monthly and lifetime stay selectable`, () => {
    const c = cards[i];
    assert.match(c, new RegExp(`<h3 class="oc-price-card__name">${e.name}</h3>`));
    const radios = [...c.matchAll(/<input type="radio" name="([^"]+)" value="(\w+)"( checked)?>/g)];
    assert.deepEqual(radios.map((r) => r[2]), ["monthly", "yearly", "lifetime"]);
    assert.deepEqual(radios.filter((r) => r[3]).map((r) => r[2]), ["yearly"], "only yearly is checked");
    assert.equal(new Set(radios.map((r) => r[1])).size, 1, "one radio group per card");
  });

  test(`pro page, ${e.name}: "2 months free" on the yearly price only, and it is true`, () => {
    const c = cards[i];
    const price = (k) => c.match(new RegExp(`oc-price-card__price--${k}"><span class="oc-price-card__amount">([^<]+)<`))?.[1];
    assert.equal(euro(price("monthly")), e.monthly);
    assert.equal(euro(price("yearly")), e.yearly);
    assert.equal(euro(price("lifetime")), e.lifetime);
    const yearly = c.match(/<p class="oc-price-card__price oc-price-card__price--yearly">[\s\S]*?<\/p>/)[0];
    assert.match(yearly, /<span class="oc-badge oc-badge--success">2 months free<\/span>/);
    assert.equal((c.match(/2 months free/g) || []).length, 1, "the saving is shown once, on the yearly price");
    // two months of the monthly price: 12 x monthly - yearly = 2 x monthly
    assert.ok(Math.abs(12 * e.monthly - e.yearly - 2 * e.monthly) < 0.01);
  });

  test(`pro page, ${e.name}: one checkout button, to the store, with the launch code`, () => {
    const links = [...cards[i].matchAll(/<a class="oc-btn oc-price-card__cta" href="([^"]+)"/g)].map((m) => new URL(m[1]));
    assert.equal(links.length, 1);
    assert.equal(links[0].hostname, "buy.polar.sh");
    assert.ok(links[0].searchParams.get("discount_code"), "the launch code is filled in");
  });
}

test("price card CSS: the toggle needs no script (yearly and lifetime prices follow the checked radio)", () => {
  const css = fs.readFileSync(path.join(ROOT, "packages/ui/src/parts/site-price-card.css"), "utf8");
  assert.match(css, /\.oc-price-card:has\(\.oc-price-card__toggle input\[value="yearly"\]:checked\) \.oc-price-card__price--yearly/);
  assert.match(css, /\.oc-price-card:has\(\.oc-price-card__toggle input\[value="lifetime"\]:checked\) \.oc-price-card__price--lifetime/);
  assert.doesNotMatch(page, /<script[^>]*>[^<]*oc-price/);
});

test("pro page: each card has its own checkout", () => {
  const targets = cards.map((c) => c.match(/<a class="oc-btn oc-price-card__cta" href="([^"]+)"/)?.[1]);
  assert.equal(new Set(targets).size, targets.length);
});
