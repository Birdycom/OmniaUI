#!/usr/bin/env node
/**
 * measure-cards.mjs — meet de kaarten op de overzichtspagina's (ALLEEN lokaal: https://omniaui.test).
 *
 * Per pagina, breedte (1760/1280/768/360) en thema (licht/donker):
 *   - overflow: elk element in een kaart waarvan de inhoud breder is dan het element zelf (scrollWidth > clientWidth)
 *     zonder bedoelde scroll (overflow-x auto/scroll telt niet), dus afgesneden of met "…";
 *   - outside:  elk element dat links of rechts buiten zijn kaart steekt;
 *   - rows:     per rij in één raster: verschil in kaarthoogte, titelregel, voetregel-lijn en onderkant voetregel (px);
 *               bewuste uitzondering: een hogere (tweeregelige) voetregel mag zijn lijn hoger hebben; alleen de compacte
 *               voetregels moeten onderling gelijk staan, en alle voetregels staan onderaan verankerd;
 *   - footer:   het aantal demo's staat rechts naast het commando, verticaal gecentreerd;
 *   - hscroll:  horizontale scroll van de hele pagina.
 *
 * Gebruik: node scripts/qa/measure-cards.mjs [--out meting.json] [--pages index,ui/components] [--widths 1760,360]
 * Omgeving: PLAYWRIGHT_PATH (standaard de Playwright van D:/webdev/questpost, zoals qa-site.mjs).
 * Weigert elke host die niet op .test eindigt.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const argv = process.argv.slice(2);
const arg = (name, def) => { const i = argv.indexOf(`--${name}`); return i >= 0 && argv[i + 1] ? argv[i + 1] : def; };
const BASE = "https://omniaui.test";
if (!new URL(BASE).hostname.endsWith(".test")) throw new Error("alleen *.test");
const PAGES = arg("pages", "index,ui/components,ui/blocks,ui/starter-kits,ui/pro").split(",");
const WIDTHS = arg("widths", "1760,1280,768,360").split(",").map(Number);
const THEMES = ["light", "dark"];
const OUT = arg("out", "");
const PW = process.env.PLAYWRIGHT_PATH || "D:/webdev/questpost/node_modules/playwright/index.mjs";
const { chromium } = await import(pathToFileURL(PW).href);

// Kaarten op de overzichtspagina's: galerij, startpagina-tegels, stat-kaarten, prijskaarten.
const CARD = ".gx-card, .hm-tile, .oc-stat-card, .oc-price-card";

function measure(CARD) {
  const r = (n) => Math.round(n * 10) / 10;
  const visible = (e) => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && b.width > 0 && b.height > 0; };
  const name = (e) => {
    const card = e.closest(CARD);
    const title = card?.querySelector("b, h2, h3, .hm-tile-label, .oc-price-card__name, .oc-stat-card-label")?.textContent.trim().slice(0, 40) || "";
    const cls = [...e.classList].slice(0, 2).join(".");
    return `${title ? `[${title}] ` : ""}${e.tagName.toLowerCase()}${cls ? `.${cls}` : ""}`;
  };
  const findings = [];
  const cards = [...document.querySelectorAll(CARD)].filter(visible);
  for (const card of cards) {
    const cb = card.getBoundingClientRect();
    for (const e of [card, ...card.querySelectorAll("*")]) {
      if (!visible(e) || e.closest(".gx-shot")) continue;
      const s = getComputedStyle(e);
      if (s.position === "fixed" || s.position === "absolute") continue;
      if (!/^(auto|scroll)$/.test(s.overflowX) && e.scrollWidth > e.clientWidth + 1 && e.clientWidth > 0 && !(e instanceof SVGElement)) {
        findings.push({ kind: "overflow", el: name(e), scrollWidth: e.scrollWidth, clientWidth: e.clientWidth, overflowX: s.overflowX, textOverflow: s.textOverflow, text: e.textContent.trim().slice(0, 60) });
      }
      if (e !== card) {
        const b = e.getBoundingClientRect();
        if (b.right > cb.right + 1 || b.left < cb.left - 1) findings.push({ kind: "outside", el: name(e), byRight: r(b.right - cb.right), byLeft: r(cb.left - b.left), text: e.textContent.trim().slice(0, 60) });
      }
    }
  }
  // Rijen per raster: kaarten met dezelfde top in dezelfde ouder.
  const rows = [];
  const parents = new Set(cards.map((c) => c.parentElement));
  for (const p of parents) {
    const inP = cards.filter((c) => c.parentElement === p);
    const byTop = new Map();
    for (const c of inP) { const t = Math.round(c.getBoundingClientRect().top); (byTop.get(t) || byTop.set(t, []).get(t)).push(c); }
    for (const [, row] of byTop) {
      if (row.length < 2) continue;
      const span = (f) => { const v = row.map(f).filter((x) => x != null); return v.length > 1 ? r(Math.max(...v) - Math.min(...v)) : 0; };
      const first = (c, sel) => { const e = [...c.querySelectorAll(sel)].find(visible); return e ? e.getBoundingClientRect().top : null; };
      const head = (c) => first(c, ":scope > .gx-head, .oc-price-card__head, .hm-tile-label");
      // Galerijkaarten: de voetregel staat onderaan verankerd (onderkanten gelijk). Bewuste uitzondering op de
      // lijnregel: alleen een hogere (tweeregelige) voetregel heeft zijn lijn hoger; de lijnen van de compacte
      // voetregels (de laagste hoogte in de rij) staan onderling op één hoogte. Andere kaarten: lijn op één hoogte.
      const smalls = row.map((c) => c.querySelector(":scope > small")).filter((e) => e && visible(e)).map((e) => e.getBoundingClientRect());
      let foot, footBottom = 0, tallFooters = 0;
      if (smalls.length === row.length) {
        const minH = Math.min(...smalls.map((b) => b.height));
        const compact = smalls.filter((b) => b.height < minH + 1);
        tallFooters = smalls.length - compact.length;
        foot = compact.length > 1 ? r(Math.max(...compact.map((b) => b.top)) - Math.min(...compact.map((b) => b.top))) : 0;
        footBottom = r(Math.max(...smalls.map((b) => b.bottom)) - Math.min(...smalls.map((b) => b.bottom)));
      } else foot = span((c) => first(c, ".oc-price-card__note, .oc-stat-card-trend"));
      const res = { grid: name(p), cards: row.length, height: span((c) => c.getBoundingClientRect().height), head: span(head), foot, footBottom, tallFooters };
      rows.push(res);
    }
  }
  const badRows = rows.filter((x) => x.height > 1 || x.head > 1 || x.foot > 1 || x.footBottom > 1);
  // Voetregel als grid in twee delen: het aantal demo's rechts, verticaal gecentreerd naast het commando (nooit eronder).
  for (const sm of document.querySelectorAll(".gx-card > small")) {
    const i = sm.querySelector(":scope > i"), em = sm.querySelector(":scope > em");
    if (!i || !em || !visible(sm)) continue;
    const bi = i.getBoundingClientRect(), be = em.getBoundingClientRect();
    const off = r((be.top + be.bottom) / 2 - (bi.top + bi.bottom) / 2);
    if (Math.abs(off) > 1 || be.left < bi.right - 1) findings.push({ kind: "footer", el: name(sm), centerOffset: off, demosLeftOfCommand: be.left < bi.right - 1, text: sm.textContent.trim().slice(0, 60) });
  }
  return {
    cards: cards.length,
    rows: rows.length,
    hscroll: document.documentElement.scrollWidth > innerWidth + 1 ? document.documentElement.scrollWidth - innerWidth : 0,
    maxRowDelta: rows.reduce((m, x) => ({ height: Math.max(m.height, x.height), head: Math.max(m.head, x.head), foot: Math.max(m.foot, x.foot), footBottom: Math.max(m.footBottom, x.footBottom) }), { height: 0, head: 0, foot: 0, footBottom: 0 }),
    tallFooters: rows.reduce((n, x) => n + x.tallFooters, 0),
    badRows,
    findings,
  };
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
const results = [];
for (const theme of THEMES) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, colorScheme: theme, deviceScaleFactor: 1, viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript((t) => { try { localStorage.setItem("oc-theme", t); } catch {} }, theme);
  await ctx.route((u) => !u.hostname.endsWith(".test") && /^https?:$/.test(u.protocol), (rt) => rt.abort("blockedbyclient"));
  const page = await ctx.newPage();
  for (const p of PAGES) {
    for (const w of WIDTHS) {
      await page.setViewportSize({ width: w, height: 900 });
      await page.goto(`${BASE}/${p}.html`.replace("/index.html", "/"), { waitUntil: "load" });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(150);
      const m = await page.evaluate(measure, CARD);
      results.push({ page: p, width: w, theme, ...m });
    }
  }
  await ctx.close();
}
await browser.close();

let bad = 0;
for (const x of results) {
  const n = x.findings.length + x.badRows.length + (x.hscroll ? 1 : 0);
  bad += n;
  console.log(`${n ? "FOUT" : "ok  "} ${x.page.padEnd(16)} ${String(x.width).padStart(4)} ${x.theme.padEnd(5)} kaarten ${String(x.cards).padStart(3)}  rijen ${String(x.rows).padStart(3)}  overloop ${x.findings.filter((f) => f.kind === "overflow").length}  buiten ${x.findings.filter((f) => f.kind === "outside").length}  rijverschil h/titel/lijn/onderkant ${x.maxRowDelta.height}/${x.maxRowDelta.head}/${x.maxRowDelta.foot}/${x.maxRowDelta.footBottom} px  hoge voet ${x.tallFooters}  voet-grid ${x.findings.filter((f) => f.kind === "footer").length}  hscroll ${x.hscroll}`);
  for (const f of x.findings.slice(0, 4)) console.log(`       ${f.kind} ${f.el} ${f.kind === "overflow" ? `${f.scrollWidth}>${f.clientWidth}` : `+${f.byRight}px rechts`} "${f.text}"`);
  if (x.findings.length > 4) console.log(`       ... en ${x.findings.length - 4} meer`);
}
console.log(bad ? `\n${bad} bevinding(en)` : "\nGeen bevindingen");
if (OUT) fs.writeFileSync(path.resolve(OUT), JSON.stringify({ base: BASE, measured: new Date().toISOString(), widths: WIDTHS, themes: THEMES, results }, null, 2));
process.exitCode = bad ? 1 : 0;
