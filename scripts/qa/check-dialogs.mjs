#!/usr/bin/env node
/**
 * check-dialogs.mjs — layoutcontrole van elke modal / sheet / dialog op de lokale docs-site (ALLEEN lokaal: https://omniaui.test).
 *
 * Per pagina en per dialog (dialog.oc-modal[id], dialog.oc-sheet[id]): openen (showModal), 450 ms wachten, meten, sluiten.
 *   R1 ondermarge:     de laagste tekst of knop in het laatste deel eindigt >= 16 px boven de onderkant; een sheet over
 *                       de volle hoogte met meer dan 100 px lege ruimte onderaan is in orde.
 *   R2 sluitknop:       een [class*="-close"]-kind van de content zit in de hoek: bovenrand tot bovenrand van de content
 *                       en (bij dir="rtl": linkerrand tot linkerrand) rechterrand tot rechterrand <= 14 px.
 *   R3 lijnen rond de inhoud: als de content een .oc-modal-body/.oc-sheet-body heeft (en geen .oc-alert-dialog): lijn
 *                       boven de body als er een header vóór staat, lijn onder de body als er een footer na staat.
 *
 * Gebruik: node scripts/qa/check-dialogs.mjs [--pages a,b] [--width 1280] [--theme light|dark] [--headed]
 *   --pages: paden onder https://omniaui.test (standaard: ui/components/modal,ui/components/sheet,
 *            ui/components/alert-dialog,ui/components/confirm-dialog).
 * Omgeving: PLAYWRIGHT_PATH (standaard de Playwright van D:/webdev/questpost, zoals qa-site.mjs).
 * NOOIT op .eu/.be/.com draaien: het script weigert elke host die niet op .test eindigt.
 */
import path from "node:path";
import { pathToFileURL } from "node:url";

const argv = process.argv.slice(2);
const arg = (name, def) => { const i = argv.indexOf(`--${name}`); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : def; };
const flag = (name) => argv.includes(`--${name}`);
const BASE = "https://omniaui.test";
if (!new URL(BASE).hostname.endsWith(".test")) throw new Error("alleen *.test");
const PAGES = arg("pages", "ui/components/modal,ui/components/sheet,ui/components/alert-dialog,ui/components/confirm-dialog").split(",").map((s) => s.trim().replace(/^\/|\.html$/g, "")).filter(Boolean);
const WIDTH = Number(arg("width", 1280));
const THEME = arg("theme", "light");
const HEADED = flag("headed");
if (!["light", "dark"].includes(THEME)) { console.error(`--theme: alleen light of dark (${THEME})`); process.exit(1); }

const PW = process.env.PLAYWRIGHT_PATH || "D:/webdev/questpost/node_modules/playwright/index.mjs";
const { chromium } = await import(pathToFileURL(PW).href);

// Eén open dialog meten; content = .oc-modal-content of .oc-sheet-content binnen de dialog.
function measureDialog(id) {
  const r = (n) => Math.round(n * 10) / 10;
  const visible = (e) => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && b.width > 0 && b.height > 0; };
  const bw = (e) => { const s = getComputedStyle(e); return Math.max(parseFloat(s.borderTopWidth) || 0, parseFloat(s.borderBottomWidth) || 0); };
  const errors = [];
  const dlg = document.getElementById(id);
  const content = dlg.querySelector(".oc-modal-content, .oc-sheet-content");
  if (!content) return { id, errors };
  const cb = content.getBoundingClientRect();
  const isSheet = !!dlg.querySelector(".oc-sheet-content");
  const sheetFull = isSheet && parseFloat(getComputedStyle(content).blockSize) >= innerHeight - 1;
  const rtl = content.dir === "rtl" || getComputedStyle(content).direction === "rtl";

  // R1 ondermarge: de onderkant van de laagste zichtbare inhoud in het laatste deel (tekstknopen + knoppen/velden).
  const kinds = [...content.children].filter((e) => visible(e) && !e.className.toString().includes("-close"));
  const last = kinds[kinds.length - 1];
  if (last) {
    let maxBottom = -Infinity;
    for (const node of last.querySelectorAll("*")) {
      if (!visible(node)) continue;
      if (!node.matches("button, input, select, textarea, img, svg, video, iconify-icon, [role=button]")) continue;
      const b = node.getBoundingClientRect();
      if (b.height > 0) maxBottom = Math.max(maxBottom, b.bottom);
    }
    const walker = document.createTreeWalker(last, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.textContent.trim()) continue;
      const rg = document.createRange();
      rg.selectNodeContents(n);
      const b = rg.getBoundingClientRect();
      if (b.height > 0) maxBottom = Math.max(maxBottom, b.bottom);
    }
    if (maxBottom > -Infinity) {
      const gap = cb.bottom - maxBottom;
      if (sheetFull && gap > 100) { /* sheet over de volle hoogte met lege ruimte onderaan: in orde */ }
      else if (gap < 16) errors.push(`R1: ondermarge ${r(gap)} px < 16 px bij ${last.tagName.toLowerCase()}.${[...last.classList].slice(0, 2).join(".")}`);
    }
  }

  // R2 sluitknop in de hoek: bovenrand tot bovenrand van de content en rand (rechts, of links bij rtl) <= 14 px.
  const close = [...content.children].find((e) => e.className.toString().includes("-close") && visible(e));
  if (close) {
    const kb = close.getBoundingClientRect();
    const top = kb.top - cb.top;
    const side = rtl ? kb.left - cb.left : cb.right - kb.right;
    if (top > 14) errors.push(`R2: sluitknop ${r(top)} px onder de bovenrand van de content (> 14 px)`);
    if (side > 14) errors.push(`R2: sluitknop ${r(side)} px van de ${rtl ? "linker" : "rechter"}rand van de content (> 14 px)`);
  }

  // R3 lijnen rond de inhoud: lijn boven de body (header ervoor) en onder de body (footer erna), behalve alert-dialogs.
  const body = content.querySelector(":scope > .oc-modal-body, :scope > .oc-sheet-body");
  if (body && !content.className.toString().includes("oc-alert-dialog")) {
    const kids = [...content.children];
    const i = kids.indexOf(body);
    const prev = i > 0 ? kids[i - 1] : null;
    const next = i >= 0 && i < kids.length - 1 ? kids[i + 1] : null;
    const hasHeader = prev && visible(prev) && /header|title/i.test(prev.className.toString());
    const hasFooter = next && visible(next) && /footer/i.test(next.className.toString());
    if (hasHeader && bw(body) <= 0 && bw(prev) <= 0) errors.push("R3: geen lijn boven de body (geen border op de body en geen border op de header ervoor)");
    if (hasFooter && bw(body) <= 0 && bw(next) <= 0) errors.push("R3: geen lijn onder de body (geen border op de body en geen border op de footer erna)");
  }
  return { id, errors };
}

const browser = await chromium.launch({ channel: "chrome", headless: !HEADED });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, colorScheme: THEME, deviceScaleFactor: 1, viewport: { width: WIDTH, height: 900 } });
await ctx.addInitScript((t) => { try { localStorage.setItem("oc-theme", t); } catch {} }, THEME);
// nooit live hosts benaderen: alles wat niet *.test is, afbreken
await ctx.route((u) => !u.hostname.endsWith(".test") && /^https?:$/.test(u.protocol), (rt) => rt.abort("blockedbyclient"));
const page = await ctx.newPage();

let checked = 0;
const badDialogs = new Set();
let errors = 0;
for (const p of PAGES) {
  await page.goto(`${BASE}/${p}.html`.replace("/index.html", "/"), { waitUntil: "networkidle" });
  await page.evaluate((t) => { document.documentElement.dataset.theme = t; }, THEME);
  await page.evaluate(() => document.fonts.ready);
  const ids = await page.evaluate(() => [...document.querySelectorAll("dialog.oc-modal[id], dialog.oc-sheet[id]")].map((d) => d.id));
  for (const id of ids) {
    await page.evaluate((i) => document.getElementById(i).showModal(), id);
    await page.waitForTimeout(450);
    const { errors: errs } = await page.evaluate(measureDialog, id);
    await page.evaluate((i) => document.getElementById(i).close(), id);
    checked++;
    for (const e of errs) { errors++; badDialogs.add(id); console.log(`ROOD ${p} #${id} ${e}`); }
  }
}
await browser.close();
console.log(errors ? `ROOD: ${errors} fouten in ${badDialogs.size} dialogen` : `GROEN: ${checked} dialogen gecontroleerd`);
process.exitCode = errors ? 1 : 0;
