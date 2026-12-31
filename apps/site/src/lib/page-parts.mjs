// File: apps/site/src/lib/page-parts.mjs
// Build time: the fixed top of every component page. Under the title come the badges, then the builder (left) with the
// facts (right); a page without a builder shows its facts in a row. The title keeps its own full-width row.
// Block pages: badges under the title, a measure above each demo, Installation before the reference, the full width.
// Map: escape -> badges -> facts -> builder -> variant table -> componentHead -> blockHead -> jump list
import { BUILDERS } from "../data/builders.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const list = (names) => (names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0]);

// The badges of the demo section move to the line under the page title.
function moveBadges(body, h1) {
  const header = body.querySelector("#demo > .oc-section-header");
  const badges = header ? [...header.children].filter((c) => /badge/.test(c.className)) : [];
  if (badges.length) {
    h1.insertAdjacentHTML("afterend", `<div class="ocp-badges"></div>`);
    h1.nextElementSibling.append(...badges);
  }
  const title = header?.querySelector(".oc-section-header__title");
  if (title?.textContent.trim() === "Demo") title.textContent = body.querySelectorAll("#demo .oc-demo").length > 1 ? "Examples" : "Example";
}

// Pages whose reference does not open with their main class; "" = a page about many classes, no single one.
const MAIN_CLASS = { "dropdown-menu": ".oc-dropdown-menu", chart: "", theming: "", "module-color": "", showcase: "", forms: "", "form-density": "", backgrounds: "", "hover-effects": "" };

function facts(body, slug, { js, inline, snippet }, row) {
  const rows = [];
  // The class with the name of the page, else the first class of the reference without its modifier or part.
  const classes = [...body.querySelectorAll("#reference table td code")].map((c) => c.textContent.trim().match(/^[a-z]*(\.oc-[\w-]+)/)?.[1].replace(/(--|__).*$/, "")).filter(Boolean);
  const base = MAIN_CLASS[slug] ?? (classes.find((c) => c === `.oc-${slug}`) ?? classes[0]);
  if (base) rows.push(["Main class", `<code>${esc(base)}</code>`]);
  rows.push(["JavaScript", js.length ? `Used in the demos: ${list(js.map((f) => `<code>${esc(f)}</code>`))}` : inline ? "A few lines in a demo" : "None, 0 KB"]);
  const tabs = new Set([...body.querySelectorAll(".oc-demo__tablist label")].map((l) => l.textContent.trim()));
  rows.push(["Frameworks", list(["HTML", ...["React", "Vue", "Blade", "Livewire"].filter((n) => tabs.has(n)), ...(tabs.has("Blood") ? ["Blood (experimental)"] : [])])]);
  if (snippet) rows.push(["Add it", `<code>npx omniaui add ${esc(slug)}</code>`]);
  return `<dl class="ocp-facts${row ? " ocp-facts--row" : ""}">${rows.map(([dt, dd]) => `<div><dt>${dt}</dt><dd>${dd}</dd></div>`).join("")}</dl>`;
}

function builder(cfg, name) {
  const text = cfg.text
    ? `<div class="ocp-row"><label class="ocp-name" for="b-text">${esc(cfg.text[0])}</label><input class="oc-input oc-input--sm" id="b-text" data-b-text value="${esc(cfg.text[1])}" maxlength="28" spellcheck="false" autocomplete="off"></div>`
    : "";
  const groups = cfg.groups.map(([label, chips], i) => {
    const entries = Object.entries(chips);
    const first = entries.some(([, v]) => v === "") ? "" : entries[0][1];
    const buttons = entries.map(([chip, v]) => `<button type="button" data-b-group="g${i}" data-value="${esc(v)}" aria-pressed="${v === first}">${esc(chip)}</button>`).join("");
    return `<div class="ocp-row"><span class="ocp-name" id="b-g${i}">${esc(label)}</span><div class="ocp-chips" role="group" aria-labelledby="b-g${i}">${buttons}</div></div>`;
  }).join("");
  const title = `Build your ${esc(name.toLowerCase())}`;
  return `<div class="ocp-box" data-oc-builder role="group" aria-label="${title}"><div class="ocp-bar"><span>${title}</span><span aria-hidden="true">live</span></div>${text}${groups}<div class="ocp-stage${cfg.wide ? " ocp-stage--wide" : ""}"><div class="ocp-item" data-b-stage>${cfg.html}</div><span class="ocp-w" data-b-w aria-hidden="true"></span><span class="ocp-h" data-b-h aria-hidden="true"></span></div><div class="ocp-out"><pre class="ocp-code" data-b-code tabindex="0" aria-label="HTML of the ${esc(name.toLowerCase())}">${esc(cfg.html.replace(/ data-b-(target|label)/g, ""))}</pre><button type="button" class="oc-btn oc-btn--sm" data-b-copy>Copy HTML</button></div></div>`;
}

function variantTable({ html, table }) {
  const plain = html.replace(/ data-b-(target|label)/g, "").replace(/>[^<]*<\//, `>${esc(table.text)}</`);
  const base = html.match(/class="([\w-]+)/)[1];
  const apply = (markup, value) => {
    const attr = value.match(/^\[([^\]=]+)(?:=([^\]]*))?\]$/);
    if (attr) return markup.replace(/>/, ` ${attr[1]}${attr[2] ? `="${attr[2]}"` : ""}>`);
    return value ? markup.replace(/class="([^"]*)"/, `class="$1 ${value}"`) : markup;
  };
  const head = `<th scope="col">Class</th><th scope="col">Use it for</th>${table.columns.map(([t]) => `<th scope="col" data-md-skip>${esc(t)}</th>`).join("")}`;
  const rows = table.rows.map(([value, use]) => `<tr><th scope="row"><code>.${value || base}</code></th><td>${esc(use)}</td>${table.columns.map(([, v]) => `<td data-md-skip>${apply(apply(plain, value), v)}</td>`).join("")}</tr>`).join("");
  return `<section class="oc-docs-section ocp" id="variants"><div class="oc-section-header"><h2 class="oc-section-header__title">All variants, side by side</h2></div><div class="oc-section-content"><div class="oc-table-wrap"><table class="oc-table ocp-variants"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div></div></section>`;
}

/** Builds the top of a component page in place. js: the script files the page needs; inline: a demo has its own script; snippet: "omniaui add" knows it. */
export function componentHead(body, route, { js = [], inline = false, snippet = false } = {}) {
  const slug = route.match(/^ui\/components\/([a-z0-9-]+)\.html$/)?.[1];
  const hero = slug && body.querySelector("section.oc-hero#overview");
  const h1 = hero && hero.querySelector("h1");
  if (!h1) return false;
  moveBadges(body, h1);
  const cfg = BUILDERS[slug];
  const name = [...h1.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("").trim();
  hero.classList.add("ocp");
  hero.insertAdjacentHTML("beforeend", `<div class="ocp-lead" data-md-skip>${cfg ? `<div class="ocp-tool">${builder(cfg, name)}${facts(body, slug, { js, inline, snippet }, false)}</div>` : facts(body, slug, { js, inline, snippet }, true)}</div>`);
  if (cfg?.table) hero.insertAdjacentHTML("afterend", variantTable(cfg));
  return true;
}

/** Builds the top of a block page in place. frameworks: the "omniaui add" flavours of a free block, [] = no Installation. */
export function blockHead(body, route, { code, frameworks = [] } = {}) {
  const slug = route.match(/^ui\/blocks\/([a-z0-9-]+)\.html$/)?.[1];
  const hero = slug && body.querySelector("section.oc-hero#overview");
  const h1 = hero && hero.querySelector("h1");
  if (!h1) return false;
  moveBadges(body, h1);
  hero.classList.add("ocp");
  hero.insertAdjacentHTML("beforeend", `<nav class="ocp-toc" aria-label="On this page" data-md-skip></nav>`);
  for (const demo of body.querySelectorAll(".oc-demo")) {
    // A block that opens from a button (a dialog) has no width of its own to show.
    if (demo.querySelector(".oc-demo__preview")?.firstElementChild?.localName === "button") continue;
    demo.insertAdjacentHTML("beforebegin", `<div class="ocp ocp-measured"></div>`);
    const box = demo.previousElementSibling;
    box.innerHTML = `<div class="ocp-measure" aria-hidden="true" data-md-skip hidden><span></span></div>`;
    box.append(demo);
  }
  const reference = body.querySelector("#reference");
  if (frameworks.length && reference && !body.querySelector("#installation")) {
    const lines = ["# plain HTML", `npx omniaui add ${slug}`, ...frameworks.map((f) => `npx omniaui add ${slug} -f ${f}`)];
    if (frameworks.length) lines.splice(2, 0, `# ${list(frameworks.map((f) => ({ react: "React", vue: "Vue", blade: "Blade" })[f]))}`);
    reference.insertAdjacentHTML("beforebegin", `<section class="oc-docs-section" id="installation"><div class="oc-section-header"><h2 class="oc-section-header__title">Installation</h2><p class="oc-section-header__desc">The command writes the file into your project; the code is yours from then on.</p></div><div class="oc-section-content">${code(lines.join("\n"), "bash")}</div></section>`);
  }
  return true;
}

/** Block pages: the headings of the page under the title, because these pages have no right column. */
export function fillJumpList(body, toc) {
  const nav = body.querySelector(".ocp-toc");
  if (nav) nav.innerHTML = `<b>On this page</b>${toc.map((t) => `<a href="#${esc(t.id)}">${esc(t.text)}</a>`).join("")}`;
}
