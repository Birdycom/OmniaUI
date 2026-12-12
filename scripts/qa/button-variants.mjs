// File: scripts/qa/button-variants.mjs
// Map: button page on omniaui.test (light and dark) -> computed styles of the showcase and soft demos -> every variant
//      its own values (gradient ends differ, glass blurs, pill rounds, accents differ, soft tones differ) -> soft label
//      and icon contrast at rest, hover and pressed (after sRGB clipping) -> glass button = glass bar and "Now playing"
//      sheet of the glass page (same computed glass) -> size cards start their buttons on one line -> exit 1 on any miss
// Usage: node scripts/qa/button-variants.mjs [--zichtbaar]   (only https://*.test; PLAYWRIGHT_PATH points to playwright)

import { pathToFileURL } from "node:url";

const BASE = "https://omniaui.test/ui/components/button";
const GLASS = "https://omniaui.test/ui/components/glass";
for (const u of [BASE, GLASS]) if (!new URL(u).hostname.endsWith(".test")) throw new Error("only *.test");
const PW = process.env.PLAYWRIGHT_PATH || "D:/webdev/questpost/node_modules/playwright/index.mjs";
const { chromium } = await import(pathToFileURL(PW).href);
const headless = !process.argv.includes("--zichtbaar");
const browser = await chromium.launch({ channel: "chrome", headless });
const errors = [];

// the glass of one element: its ::after layer (tint, inner light, blur) and its own edge and drop shadow
const glassOf = (el) => {
  const a = getComputedStyle(el, "::after");
  const c = getComputedStyle(el);
  return { tint: a.backgroundColor, inner: a.boxShadow, filter: a.backdropFilter, edge: c.borderTopColor, shadow: c.boxShadow };
};

for (const theme of ["light", "dark"]) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, colorScheme: theme, viewport: { width: 1280, height: 900 } });
  await ctx.addInitScript((t) => { try { localStorage.setItem("oc-theme", t); } catch {} }, theme);
  const page = await ctx.newPage();
  const t = theme;

  // glass page: the bar and the "Now playing" sheet of the liquid demo, without glass-lens.js (the button page does not
  // load the lens either; with it, sheet, bar and button take the same lens: LENS_SELECTOR, unit test)
  await page.route(/glass-lens/, (route) => route.abort());
  await page.goto(GLASS, { waitUntil: "networkidle" });
  await page.unroute(/glass-lens/);
  const ref = await page.evaluate(`(() => {
    const glassOf = ${glassOf.toString()};
    const demo = [...document.querySelectorAll(".oc-demo")].find((d) => d.querySelector(".oc-demo__title")?.textContent.trim() === "Glass - liquid menu bar");
    // --clear / --frost still change the blur per sheet (--oc-liquid-blur on the element itself)
    const blur = (sel) => { const e = document.querySelector(sel); return e ? getComputedStyle(e, "::after").backdropFilter : "missing"; };
    const out = { bar: glassOf(demo.querySelector("nav.oc-glass-bar:not(.oc-glass-bar--icons)")), sheet: glassOf(demo.querySelector(".oc-glass--liquid")), round: glassOf(demo.querySelector(".oc-glass-bar--round")),
      clear: blur(".oc-glass--liquid.oc-glass--clear"), frost: blur(".oc-glass--liquid.oc-glass--frost") };
    // a blur set on a parent reaches the bar (tokens resolve where the glass is drawn)
    demo.style.setProperty("--oc-liquid-blur", "3px");
    out.parent = getComputedStyle(demo.querySelector("nav.oc-glass-bar:not(.oc-glass-bar--icons)"), "::after").backdropFilter;
    demo.style.removeProperty("--oc-liquid-blur");
    return out;
  })()`);

  await page.goto(BASE, { waitUntil: "networkidle" });
  const r = await page.evaluate(`(() => {
    const glassOf = ${glassOf.toString()};
    const demo = (t) => [...document.querySelectorAll(".oc-demo")].find((d) => d.querySelector(".oc-demo__title")?.textContent.trim() === t);
    const cs = (el) => { const c = getComputedStyle(el); return { bgi: c.backgroundImage, bgc: c.backgroundColor, radius: c.borderRadius }; };
    const show = demo("Button - showcase");
    const pick = (sel) => cs(show.querySelector(sel));
    const stops = (bgi) => bgi.match(/(oklch|oklab|rgb|color)\\([^)]*\\)/g) || [];
    const sizes = [...demo("Button - sizes").querySelectorAll(".oc-eg__panel")].map((p) => ({ row: Math.round(p.getBoundingClientRect().top), top: p.querySelector("button").getBoundingClientRect().top }));
    const colours = demo("Button - soft gradient colours");
    const soft = [...colours.querySelectorAll(".scheme-light > div:first-child .oc-btn--soft")].map((b) => getComputedStyle(b).backgroundImage);

    // contrast after sRGB clipping: the canvas draws each colour in sRGB
    const cv = document.createElement("canvas"); cv.width = cv.height = 1; const x = cv.getContext("2d", { willReadFrequently: true });
    const rgb = (c) => { x.clearRect(0, 0, 1, 1); x.fillStyle = "#000"; x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data]; };
    const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; const [R, G, B] = rgb(c); return 0.2126 * f(R) + 0.7152 * f(G) + 0.0722 * f(B); };
    const cr = (a, b) => { const A = lum(a), B = lum(b); return (Math.max(A, B) + 0.05) / (Math.min(A, B) + 0.05); };
    const low = [];
    const iconOff = [];
    const all = [...document.querySelectorAll(".oc-btn--soft:not([disabled])")];
    for (const b of all) {
      const name = (b.textContent.trim() || b.getAttribute("aria-label")) + (b.closest(".scheme-dark") ? " (dark)" : " (light)");
      // hover and pressed through the same rules: aria-expanded = hover, aria-pressed = :active
      for (const [state, attr] of [["rest", null], ["hover", "aria-expanded"], ["pressed", "aria-pressed"]]) {
        if (attr) b.setAttribute(attr, "true");
        const c = getComputedStyle(b);
        const st = stops(c.backgroundImage);
        const min = st.length === 2 ? Math.min(...st.map((s) => cr(c.color, s))) : 0;
        if (min < 4.5) low.push(name + " " + state + " " + min.toFixed(2));
        // the site renders webicons as inline svg (fill currentColor); iconify-icon where the script has not run yet
        for (const i of b.querySelectorAll("svg, iconify-icon")) {
          const paint = i.matches("svg") ? getComputedStyle(i.querySelector("path") || i).fill : getComputedStyle(i).color;
          if (getComputedStyle(i).color !== c.color || (i.matches("svg") && paint !== c.color)) iconOff.push(name + " " + state);
        }
        if (attr) b.removeAttribute(attr);
      }
    }
    // every colour token as an own colour (--oc-btn-tone), light and dark, at rest, hover and pressed
    const tokens = new Set();
    const walk = (rules) => { for (const ru of rules) { if (ru.style) for (const n of ru.style) if (/^--color-[a-z]+-[0-9]+$/.test(n)) tokens.add(n); if (ru.cssRules) walk(ru.cssRules); } };
    for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch {} }
    const probe = document.createElement("button");
    probe.className = "oc-btn oc-btn--soft"; probe.textContent = "Probe";
    for (const sc of ["scheme-light", "scheme-dark"]) {
      const host = colours.querySelector(".oc-eg__stage." + sc);
      host.append(probe);
      for (const tk of tokens) {
        probe.style.setProperty("--oc-btn-tone", "var(" + tk + ")");
        for (const [state, attr] of [["rest", null], ["hover", "aria-expanded"], ["pressed", "aria-pressed"]]) {
          if (attr) probe.setAttribute(attr, "true");
          const c = getComputedStyle(probe);
          const st = stops(c.backgroundImage);
          const min = st.length === 2 ? Math.min(...st.map((s) => cr(c.color, s))) : 0;
          if (min < 4.5) low.push("own colour " + tk + " " + sc + " " + state + " " + min.toFixed(2));
          if (attr) probe.removeAttribute(attr);
        }
      }
    }
    probe.remove();
    return {
      tokens: tokens.size,
      def: pick(".oc-btn:not([class*='--'])"),
      grad: pick(".oc-btn--gradient:not([class*='oc-accent'])"),
      accents: ["green", "orange", "violet"].map((a) => pick(".oc-accent--" + a).bgi),
      glass: glassOf(show.querySelector(".oc-btn--glass")),
      pill: pick(".oc-btn--pill"),
      gradStops: stops(pick(".oc-btn--gradient:not([class*='oc-accent'])").bgi),
      sizes, soft, low, iconOff, checked: all.length,
    };
  })()`);

  if (r.gradStops.length !== 2 || r.gradStops[0] === r.gradStops[1]) errors.push(`${t}: gradient has one colour (${r.grad.bgi})`);
  if (r.def.bgi !== "none" || r.grad.bgi === "none") errors.push(`${t}: gradient not different from the flat default`);
  if (new Set(r.accents).size !== r.accents.length) errors.push(`${t}: two accents look the same`);
  if (!/blur\(/.test(r.glass.filter)) errors.push(`${t}: glass does not blur (${r.glass.filter})`);
  for (const name of ["bar", "sheet", "round"]) {
    const g = ref[name];
    for (const k of ["tint", "inner", "filter", "edge"]) if (g[k] !== r.glass[k]) errors.push(`${t}: glass button ${k} differs from the ${name}: ${r.glass[k]} vs ${g[k]}`);
  }
  if (!/^blur\(3px\)/.test(ref.parent)) errors.push(`${t}: --oc-liquid-blur on a parent does not reach the bar: ${ref.parent}`);
  if (!/^blur\(2px\)/.test(ref.clear)) errors.push(`${t}: --clear sheet does not blur 2px: ${ref.clear}`);
  if (!/^blur\(18px\)/.test(ref.frost)) errors.push(`${t}: --frost sheet does not blur 18px: ${ref.frost}`);
  if (r.tokens < 100) errors.push(`${t}: only ${r.tokens} colour tokens found for the own-colour sweep`);
  if (ref.bar.shadow !== r.glass.shadow) errors.push(`${t}: glass button shadow differs from the bar: ${r.glass.shadow} vs ${ref.bar.shadow}`);
  if (r.pill.radius !== "999px") errors.push(`${t}: pill radius ${r.pill.radius}`);
  if (new Set(r.soft).size !== r.soft.length) errors.push(`${t}: two soft colours look the same`);
  for (const l of r.low) errors.push(`${t}: soft contrast under 4.5:1: ${l}`);
  for (const l of r.iconOff) errors.push(`${t}: soft icon not in the label colour: ${l}`);
  const rows = {};
  for (const s of r.sizes) (rows[s.row] ||= []).push(s.top);
  for (const tops of Object.values(rows)) if (Math.max(...tops) - Math.min(...tops) > 1) errors.push(`${t}: size cards, buttons ${Math.max(...tops) - Math.min(...tops)} px apart`);
  console.log(`${t}: gradient ${r.gradStops.join(" -> ")}; glass ${r.glass.filter} tint ${r.glass.tint}; pill ${r.pill.radius}; ${r.soft.length} soft colours; ${r.checked} soft buttons + ${r.tokens} own colours x 2 schemes x 3 states checked`);
  await ctx.close();
}
await browser.close();
if (errors.length) { console.log("ROOD\n" + errors.join("\n")); process.exit(1); }
console.log("GROEN");
