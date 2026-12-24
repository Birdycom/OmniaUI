// File: public/js/oc-webicons.js
// Icon workbench: search or pick a set, click a tile; the drawing, the real size and the code follow.
// Map: state -> names per set (loaded once) -> search -> tiles -> drawing on the icon's own grid -> code -> events
(() => {
  const $ = (id) => document.getElementById(id);
  const FILES = { mdi: "mdi-collection", "mdi-light": "mdi-light-icons", "material-symbols": "material-symbols-collection", "svg-spinners": "svg-spinners-collection", flag: "flag-collection", "vscode-icons": "vscode-icons-collection" };
  const OWN_COLORS = ["flag", "vscode-icons"];
  const LIMIT = 120;
  const state = { icon: "mdi:home", size: "1.5", color: "", code: "html", set: "" };
  const grid = $("ib-grid"), start = [...grid.children], chips = [...document.querySelectorAll("[data-ib-set]")];
  const totals = chips.map((c) => c.querySelector("i").textContent);
  const setOf = (icon) => icon.split(":")[0];

  function icon(name, className) {
    const el = document.createElement("iconify-icon");
    el.setAttribute("icon", name);
    el.setAttribute("height", "unset");
    el.setAttribute("aria-hidden", "true");
    if (className) el.className = className;
    return el;
  }

  let loading;
  const load = () => (loading ??= Promise.all(Object.entries(FILES).map(async ([id, file]) => {
    const res = await fetch(`/data/${file}.json`);
    if (!res.ok) throw new Error(file);
    const data = await res.json();
    // Second names (aliases) are only found by a search, so the counts are those of the icons themselves.
    const names = Array.isArray(data) ? data : [...new Set([...(data.uncategorized || []), ...Object.values(data.categories || {}).flat()])];
    return { id, names, aliases: Object.keys(data.aliases || {}) };
  })).catch((e) => { loading = undefined; throw e; }));

  // Exact name first, then names that start with the text, then a word that does, then the rest.
  const rank = (name, q, words) => !words.every((w) => name.includes(w)) ? -1 : name === q ? 0 : name.startsWith(q) ? 1 : name.includes(`-${words[0]}`) ? 2 : 3;

  let run = 0;
  async function search() {
    const id = ++run, text = $("ib-q").value.trim(), q = text.toLowerCase().replace(/\s+/g, "-"), words = q.split("-").filter(Boolean);
    if (!words.length && !state.set) {
      grid.replaceChildren(...start);
      chips.forEach((c, i) => { c.querySelector("i").textContent = totals[i]; });
      $("ib-status").textContent = "A few to start with, from all six sets.";
      return draw();
    }
    let sets;
    try { sets = await load(); } catch { $("ib-status").textContent = "The icon names could not be loaded. Try again."; return; }
    if (id !== run) return;
    const hits = [], count = {};
    for (const { id: set, names, aliases = [] } of sets) {
      count[set] = 0;
      for (const name of words.length ? new Set([...names, ...aliases]) : names) {
        const r = words.length ? rank(name, q, words) : 0;
        if (r < 0) continue;
        count[set]++;
        if (!state.set || state.set === set) hits.push({ set, name, r });
      }
    }
    if (words.length) hits.sort((a, b) => a.r - b.r || a.name.length - b.name.length || a.name.localeCompare(b.name));
    const all = Object.values(count).reduce((a, b) => a + b, 0);
    chips.forEach((c, i) => { c.querySelector("i").textContent = words.length ? (c.dataset.ibSet ? count[c.dataset.ibSet] : all).toLocaleString("en") : totals[i]; });
    grid.replaceChildren(...hits.slice(0, LIMIT).map(({ set, name }) => {
      const b = document.createElement("button"), label = document.createElement("span");
      b.type = "button";
      b.className = "ib-tile";
      b.dataset.icon = `${set}:${name}`;
      label.textContent = name;
      b.append(icon(b.dataset.icon, "size-2.5"), label);
      return b;
    }));
    $("ib-status").textContent = !hits.length ? `No webicon matches “${text}”.`
      : hits.length > LIMIT ? `Showing ${LIMIT} of ${hits.length.toLocaleString("en")} icons; type more to narrow it down.`
      : `${hits.length} ${hits.length === 1 ? "icon" : "icons"}`;
    draw();
  }

  function code() {
    const own = OWN_COLORS.includes(setOf(state.icon)), cls = `size-${state.size}${state.color && !own ? ` ${state.color}` : ""}`;
    return {
      html: `<iconify-icon icon="${state.icon}" class="${cls}" height="unset" aria-hidden="true"></iconify-icon>`,
      react: `<Webicon name="${state.icon}" bare className="${cls}" />`,
      vue: `<OcWebicon name="${state.icon}" bare class="${cls}" />`,
      blade: `<x-oc::webicon name="${state.icon}" bare class="${cls}" />`,
      name: state.icon,
    }[state.code];
  }

  let drawn = "";
  function draw() {
    const own = OWN_COLORS.includes(setOf(state.icon)), color = own ? "" : state.color;
    for (const t of grid.children) t.setAttribute("aria-pressed", String(t.dataset.icon === state.icon));
    $("ib-name").textContent = state.icon;
    $("ib-code").textContent = code();
    for (const b of $("ib-colors").querySelectorAll("button")) b.disabled = own;
    $("ib-own").hidden = !own;
    const real = document.createElement("span");
    real.textContent = `${state.size}rem · ${state.size * 16}px`;
    $("ib-real").replaceChildren(icon(state.icon, `size-${state.size} ${color}`.trim()), real);
    if (drawn === state.icon) { $("ib-draw").firstElementChild.className = color; return; }
    drawn = state.icon;
    const big = icon(state.icon, color);
    big.setAttribute("mode", "svg"); // moving icons too, so the drawing has a viewBox to read
    $("ib-draw").replaceChildren(big);
    measure(state.icon, 40);
  }

  // The icon arrives a moment later; its viewBox is the grid it was drawn on.
  function measure(name, tries) {
    if (name !== state.icon) return;
    const box = $("ib-draw").firstElementChild?.shadowRoot?.querySelector("svg")?.viewBox.baseVal;
    if (!box?.width) { if (tries) setTimeout(measure, 50, name, tries - 1); return; }
    const step = box.width > 64 ? box.width / 32 : 1; // a flag is 640 units wide: one line per 20 units
    $("ib-draw").style.setProperty("--w", box.width / step);
    $("ib-draw").style.setProperty("--h", box.height / step);
    $("ib-w").textContent = `${box.width} units`;
    $("ib-h").textContent = `${box.height} units`;
  }

  let timer;
  $("ib-q").addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(search, 120); });
  $("ib-q").addEventListener("focus", () => { load().catch(() => {}); }, { once: true });
  document.addEventListener("click", (e) => {
    const tile = e.target.closest(".ib-tile"), chip = e.target.closest("[data-ib-set], [data-ib-size], [data-ib-color], [data-ib-code]");
    if (tile) {
      state.icon = tile.dataset.icon;
      draw();
      // On a phone the drawing sits above the tiles: bring it into view when it is not.
      const bench = document.querySelector(".ib-bench"), r = bench.getBoundingClientRect();
      if (r.bottom < 200 || r.top > innerHeight) bench.scrollIntoView({ block: "start" });
      return;
    }
    if (!chip) return;
    for (const c of chip.parentElement.children) c.setAttribute("aria-pressed", String(c === chip));
    const key = Object.keys(chip.dataset)[0], value = chip.dataset[key];
    state[key.slice(2).toLowerCase()] = value;
    if (key === "ibSet") search(); else draw();
  });
  $("ib-copy").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(code()); b.textContent = "Copied"; } catch { b.textContent = "Select it"; }
    setTimeout(() => { b.textContent = "Copy"; }, 1500);
  });
  draw();
})();
