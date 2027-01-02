# Route steps

Source: https://omniaui.eu/ui/blocks/route-steps (version 0.19.11)

The ordered list of the steps of a route, a tour or a course in an editor: stops, stations, lessons or tasks. The order numbers are a CSS counter, so they follow the order after every move by themselves. Steps that do not count (intro, photo task, finish) show an icon instead of a number. Install with `npx omniaui add route-steps`. [All blocks](./blocks.md).

## Examples

Selecting and the menus work without script (buttons and popovers); filtering and moving use the optional script.

### Route steps

Click a step to select it. Drag a step by the dots, or open its menu (three dots) and pick Move up or Move down: the numbers follow the new order. Duplicate and Delete work from the same menu. Type _gate_ in the search field or click a kind: the numbers of the steps that stay visible do not change. This demo uses the script at the end of the code.

#### Route steps

HTML:

```html
<section class="oc-block-route-steps" aria-labelledby="oc-rsteps-title">
  <div class="oc-block-route-steps-head">
    <h2 class="oc-block-route-steps-title" id="oc-rsteps-title">Steps of Route 1</h2>
    <span class="oc-block-route-steps-count">7 steps · 4 count</span>
  </div>
  <div class="oc-block-route-steps-tools">
    <div class="oc-input-group oc-input-group--affix">
      <span class="oc-input-addon" aria-hidden="true"><iconify-icon icon="mdi:magnify" aria-hidden="true"></iconify-icon></span>
      <input class="oc-input oc-block-route-steps-search" type="search" placeholder="Search steps" aria-label="Search steps">
    </div>
    <fieldset class="oc-chip-filter oc-chip-filter--sm oc-block-route-steps-kinds" aria-label="Kind">
      <label class="oc-chip-filter-item"><input type="radio" name="oc-rsteps-kind" value="all" checked> All</label>
      <label class="oc-chip-filter-item"><input type="radio" name="oc-rsteps-kind" value="step"> Steps</label>
      <label class="oc-chip-filter-item"><input type="radio" name="oc-rsteps-kind" value="photo"> Photo tasks</label>
      <label class="oc-chip-filter-item"><input type="radio" name="oc-rsteps-kind" value="intro finish"> Start and finish</label>
    </fieldset>
  </div>
  <ol class="oc-block-route-steps-list" aria-label="Steps in route order">
    <li class="oc-block-route-steps-item" data-id="s1" data-kind="intro">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Welcome" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb" style="--oc-step-color: var(--color-indigo-60)"><iconify-icon icon="mdi:play-circle-outline" aria-hidden="true"></iconify-icon></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Welcome</span><span class="oc-block-route-steps-meta"><span>Intro</span><span>does not count</span></span></span>
      </button>
      <span class="oc-badge oc-badge--secondary oc-block-route-steps-status">Ready</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-1" aria-label="Actions for Welcome"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-1" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s2" data-kind="step">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Old gate" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button" aria-current="true">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Old gate</span><span class="oc-block-route-steps-meta"><span>Question</span><span>20 points</span></span></span>
      </button>
      <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-2" aria-label="Actions for Old gate"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-2" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s3" data-kind="step">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Market square" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" class="oc-block-art-sky"/><circle cx="30" cy="11" r="5" class="oc-block-art-sun"/><path d="M0 40V28l10-8 9 7 7-5 14 10v8z" class="oc-block-art-land"/></svg></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Market square</span><span class="oc-block-route-steps-meta"><span>Question</span><span>20 points</span></span></span>
      </button>
      <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-3" aria-label="Actions for Market square"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-3" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s4" data-kind="step">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Town hall" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Town hall</span><span class="oc-block-route-steps-meta"><span>Text only</span></span></span>
      </button>
      <span class="oc-badge oc-badge--warning oc-block-route-steps-status">No question</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-4" aria-label="Actions for Town hall"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-4" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s5" data-kind="step">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move River bridge" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">River bridge</span><span class="oc-block-route-steps-meta"><span>Question</span><span>10 points</span></span></span>
      </button>
      <span class="oc-badge oc-badge--outline oc-block-route-steps-status">Draft</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-5" aria-label="Actions for River bridge"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-5" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s6" data-kind="photo">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Team photo" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb" style="--oc-step-color: var(--color-teal-60)"><iconify-icon icon="mdi:camera-outline" aria-hidden="true"></iconify-icon></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Team photo</span><span class="oc-block-route-steps-meta"><span>Photo task</span><span>does not count</span></span></span>
      </button>
      <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-6" aria-label="Actions for Team photo"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-6" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
    <li class="oc-block-route-steps-item" data-id="s7" data-kind="finish">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Finish" aria-pressed="false"></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb" style="--oc-step-color: var(--color-forestgreen-60)"><iconify-icon icon="mdi:flag-checkered" aria-hidden="true"></iconify-icon></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Finish</span><span class="oc-block-route-steps-meta"><span>Check-in</span></span></span>
      </button>
      <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-7" aria-label="Actions for Finish"><iconify-icon icon="mdi:dots-vertical" aria-hidden="true"></iconify-icon></button>
      <div class="oc-dropdown-menu" id="oc-rsteps-menu-7" popover>
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></span>Move down</button>
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:content-copy" aria-hidden="true"></iconify-icon></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></span>Delete</button>
      </div>
    </li>
  </ol>
  <p class="oc-block-route-steps-empty" data-none-text="No steps yet." data-empty-text="No step matches your search." hidden>No step matches your search.</p>
  <div class="oc-block-route-steps-foot">
    <button class="oc-btn oc-btn--outline oc-btn--sm" type="button"><iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon> Add step</button>
    <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button"><iconify-icon icon="mdi:camera-outline" aria-hidden="true"></iconify-icon> Add photo task</button>
  </div>
  <p class="oc-block-route-steps-status-line oc-visually-hidden" aria-live="polite"></p>
</section>
<script>
  // Optional: filter, select, move (menu, drag, keyboard on the grip), duplicate and remove steps in every .oc-block-route-steps.
  document.querySelectorAll(".oc-block-route-steps").forEach((root) => {
    const list = root.querySelector(".oc-block-route-steps-list");
    const items = () => [...list.children];
    const label = (li) => li.querySelector(".oc-block-route-steps-name")?.textContent.trim() || "Step";
    const say = (text) => { const s = root.querySelector(".oc-block-route-steps-status-line"); if (s) s.textContent = text; };
    const fire = (type, detail) => root.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
    const changed = (action, li) => fire("oc-route-steps-change", { action, id: li?.dataset.id, order: items().map((x) => x.dataset.id) });
    let moving = false;
    const move = (li, to, focus) => {
      const all = items();
      if (to < 0 || to >= all.length || to === all.indexOf(li)) return;
      moving = true;
      to > all.indexOf(li) ? all[to].after(li) : all[to].before(li);
      moving = false;
      changed("move", li);
      say(`${label(li)}: position ${to + 1} of ${all.length}`);
      (focus || li.querySelector(".oc-block-route-steps-main")).focus();
    };
    const filter = () => {
      const q = (root.querySelector(".oc-block-route-steps-search")?.value || "").trim().toLowerCase();
      const kinds = (root.querySelector(".oc-block-route-steps-kinds input:checked")?.value || "all").split(" ");
      let shown = 0;
      items().forEach((li) => {
        const match = (kinds.includes("all") || kinds.includes(li.dataset.kind)) && li.textContent.toLowerCase().includes(q);
        li.classList.toggle("is-filtered", !match);
        if (match) shown++;
      });
      const empty = root.querySelector(".oc-block-route-steps-empty");
      if (!empty) return;
      empty.hidden = shown > 0;
      // 0.18.1: "no steps" without rows, the search message with rows (also after rows were added by your own script)
      const text = items().length ? empty.dataset.emptyText : empty.dataset.noneText;
      if (text) empty.textContent = text;
    };
    // 0.18.1: rows added or removed by your own script update the empty line too
    new MutationObserver(() => { if (!moving) filter(); }).observe(list, { childList: true });
    root.addEventListener("input", (e) => { if (e.target.closest(".oc-block-route-steps-tools")) filter(); });
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      const li = btn.closest(".oc-block-route-steps-item");
      const act = btn.dataset.action;
      if (btn.classList.contains("oc-block-route-steps-main")) {
        root.querySelectorAll(".oc-block-route-steps-main[aria-current]").forEach((b) => b.removeAttribute("aria-current"));
        btn.setAttribute("aria-current", "true");
        fire("oc-route-steps-select", { id: li.dataset.id });
      } else if (act === "up" || act === "down") move(li, items().indexOf(li) + (act === "up" ? -1 : 1));
      else if (act === "duplicate") {
        const copy = li.cloneNode(true);
        const menu = copy.querySelector("[popover]"), id = `${menu.id}-${Date.now()}`;
        copy.querySelectorAll(`[popovertarget="${menu.id}"]`).forEach((b) => b.setAttribute("popovertarget", id));
        menu.id = id;
        copy.dataset.id = `${li.dataset.id}-copy-${Date.now()}`;
        copy.querySelector(".oc-block-route-steps-name").textContent = `${label(li)} (copy)`;
        copy.querySelectorAll("[aria-label]").forEach((el) => el.setAttribute("aria-label", el.getAttribute("aria-label").replace(label(li), label(copy))));
        copy.querySelector(".oc-block-route-steps-main").removeAttribute("aria-current");
        li.after(copy);
        changed("duplicate", copy);
        say(`${label(copy)} added`);
        copy.querySelector(".oc-block-route-steps-main").focus();
      } else if (act === "remove") {
        const next = li.nextElementSibling || li.previousElementSibling;
        li.remove();
        changed("remove", li);
        say(`${label(li)} removed`);
        filter();
        next?.querySelector(".oc-block-route-steps-main")?.focus();
      } else if (btn.classList.contains("oc-sortable-row-grip")) {
        btn.setAttribute("aria-pressed", String(btn.getAttribute("aria-pressed") !== "true"));
        if (btn.getAttribute("aria-pressed") === "true") say(`${label(li)} picked up. Use the arrow keys, then Enter.`);
      }
    });
    root.addEventListener("keydown", (e) => {
      const grip = e.target.closest('.oc-sortable-row-grip[aria-pressed="true"]');
      if (!grip) return;
      const li = grip.closest(".oc-block-route-steps-item");
      if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); move(li, items().indexOf(li) + (e.key === "ArrowUp" ? -1 : 1), grip); }
      else if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); grip.setAttribute("aria-pressed", "false"); say(`${label(li)} dropped`); }
    });
    root.addEventListener("focusout", (e) => { if (!moving && e.target.matches?.(".oc-sortable-row-grip")) e.target.setAttribute("aria-pressed", "false"); });
    // Drag with the mouse, only from the grip.
    let dragged = null;
    const clear = () => items().forEach((x) => x.classList.remove("is-drop-before", "is-drop-after"));
    root.addEventListener("pointerdown", (e) => { const g = e.target.closest(".oc-sortable-row-grip"); if (g) g.parentElement.draggable = true; });
    root.addEventListener("pointerup", () => { if (!dragged) items().forEach((x) => { x.draggable = false; }); });
    list.addEventListener("dragstart", (e) => { dragged = e.target.closest(".oc-block-route-steps-item"); dragged?.classList.add("is-dragging"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", dragged?.dataset.id || ""); });
    list.addEventListener("dragover", (e) => {
      const over = e.target.closest(".oc-block-route-steps-item");
      if (!dragged || !over) return;
      e.preventDefault();
      clear();
      const r = over.getBoundingClientRect();
      if (over !== dragged) over.classList.add(e.clientY < r.top + r.height / 2 ? "is-drop-before" : "is-drop-after");
    });
    list.addEventListener("drop", (e) => {
      const over = list.querySelector(".is-drop-before, .is-drop-after");
      if (!dragged || !over) return;
      e.preventDefault();
      const all = items(), from = all.indexOf(dragged);
      let to = all.indexOf(over) + (over.classList.contains("is-drop-after") ? 1 : 0);
      if (to > from) to--;
      move(dragged, to);
    });
    list.addEventListener("dragend", () => { clear(); dragged?.classList.remove("is-dragging"); if (dragged) dragged.draggable = false; dragged = null; });
  });
</script>
```

React:

```tsx
import { BlockRouteSteps, Button } from "@birdycom/omniaui-react";
import { useState } from "react";

import type { RouteStep } from "@birdycom/omniaui-react";

const initial: RouteStep[] = [
  { id: "s1", name: "Welcome", kind: "intro", numbered: false, icon: "mdi:play-circle-outline", meta: ["Intro", "does not count"], status: "Ready", statusTone: "secondary" },
  { id: "s2", name: "Old gate", kind: "step", meta: ["Question", "20 points"], status: "Ready", statusTone: "success" },
  { id: "s4", name: "Town hall", kind: "step", meta: ["Text only"], status: "No question", statusTone: "warning" },
];

export function Example() {
  const [steps, setSteps] = useState(initial);
  const [current, setCurrent] = useState("s2");

  const moveStep = (id: string, toIndex: number) =>
    setSteps((list) => {
      const next = list.filter((s) => s.id !== id);
      next.splice(toIndex, 0, list.find((s) => s.id === id)!);
      return next;
    });
  const duplicateStep = (id: string) =>
    setSteps((list) => list.flatMap((s) => (s.id === id ? [s, { ...s, id: `${id}-copy` }] : [s])));
  const removeStep = (id: string) => setSteps((list) => list.filter((s) => s.id !== id));

  return (
    <BlockRouteSteps
      title="Steps of Route 1"
      count="7 steps · 4 count"
      kinds={[{ value: "step", label: "Steps" }, { value: "photo", label: "Photo tasks" }, { value: "intro finish", label: "Start and finish" }]}
      steps={steps}
      selected={current}
      onSelect={setCurrent}
      onMove={moveStep}
      onDuplicate={duplicateStep}
      onRemove={removeStep}
      footer={<Button type="button" variant="outline" size="sm">Add step</Button>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockRouteSteps, OcButton } from "@birdycom/omniaui-vue";
import { ref } from "vue";

import type { RouteStep } from "@birdycom/omniaui-vue";

const current = ref("s2");
const steps = ref<RouteStep[]>([
  { id: "s1", name: "Welcome", kind: "intro", numbered: false, icon: "mdi:play-circle-outline", meta: ["Intro", "does not count"], status: "Ready", statusTone: "secondary" },
  { id: "s2", name: "Old gate", kind: "step", meta: ["Question", "20 points"], status: "Ready", statusTone: "success" },
  { id: "s4", name: "Town hall", kind: "step", meta: ["Text only"], status: "No question", statusTone: "warning" },
]);

function moveStep(id: string, toIndex: number) {
  const step = steps.value.find((s) => s.id === id)!;
  const next = steps.value.filter((s) => s.id !== id);
  next.splice(toIndex, 0, step);
  steps.value = next;
}
function duplicateStep(id: string) {
  steps.value = steps.value.flatMap((s) => (s.id === id ? [s, { ...s, id: `${id}-copy` }] : [s]));
}
function removeStep(id: string) {
  steps.value = steps.value.filter((s) => s.id !== id);
}
</script>

<template>
  <OcBlockRouteSteps
    title="Steps of Route 1"
    count="7 steps · 4 count"
    :steps="steps"
    :selected="current"
    :kinds="[{ value: 'step', label: 'Steps' }, { value: 'photo', label: 'Photo tasks' }, { value: 'intro finish', label: 'Start and finish' }]"
    @select="(id) => (current = id)"
    @move="moveStep"
    @duplicate="duplicateStep"
    @remove="removeStep"
  >
    <template #footer><OcButton variant="outline" size="sm">Add step</OcButton></template>
  </OcBlockRouteSteps>
</template>
```

Blade:

```blade
<x-oc::block.route-steps :title="'Steps of '.$route->name" :count="$route->steps->count().' steps'" :selected="$current->id"
    :kinds="[['value' => 'step', 'label' => 'Steps'], ['value' => 'photo', 'label' => 'Photo tasks'], ['value' => 'intro finish', 'label' => 'Start and finish']]"
    :steps="$route->steps->map(fn ($step) => [
        'id' => $step->id,
        'name' => $step->name,
        'kind' => $step->kind,
        'numbered' => $step->counts,
        'meta' => [$step->type, $step->points.' points'],
        'status' => $step->status,
        'statusTone' => $step->ready ? 'success' : 'warning',
    ])->all()">
    <x-slot:footer>
        <x-oc::button variant="outline" size="sm" href="/routes/{{ $route->id }}/steps/create"><x-oc::webicon name="mdi:plus" /> Add step</x-oc::button>
        <x-oc::button variant="ghost" size="sm" href="/routes/{{ $route->id }}/steps/create?kind=photo"><x-oc::webicon name="mdi:camera-outline" /> Add photo task</x-oc::button>
    </x-slot:footer>
</x-oc::block.route-steps>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RouteSteps extends Component
{
    public string $current = 's2';

    public array $steps = [
        ['id' => 's1', 'name' => 'Welcome', 'kind' => 'intro', 'numbered' => false, 'icon' => 'mdi:play-circle-outline', 'meta' => ['Intro', 'does not count'], 'status' => 'Ready', 'statusTone' => 'secondary'],
        ['id' => 's2', 'name' => 'Old gate', 'kind' => 'step', 'meta' => ['Question', '20 points'], 'status' => 'Ready', 'statusTone' => 'success'],
        ['id' => 's4', 'name' => 'Town hall', 'kind' => 'step', 'meta' => ['Text only'], 'status' => 'No question', 'statusTone' => 'warning'],
    ];

    public function select(string $id): void
    {
        $this->current = $id;
    }

    public function add(string $kind = 'step'): void
    {
        $this->steps[] = ['id' => 's'.(count($this->steps) + 10), 'name' => $kind === 'photo' ? 'New photo task' : 'New step', 'kind' => $kind, 'meta' => ['Text only'], 'status' => 'No question', 'statusTone' => 'warning'];
    }

    /** The steps with a wire:click on the main button of each row. */
    public function rows(): array
    {
        return array_map(fn (array $step) => $step + ['attributes' => ['wire:click' => "select('{$step['id']}')"]], $this->steps);
    }

    public function render()
    {
        return view('livewire.route-steps');
    }
}

{{-- resources/views/livewire/route-steps.blade.php --}}
<div>
    <x-oc::block.route-steps title="Steps of Route 1" :count="count($steps).' steps'" :steps="$this->rows()" :selected="$current"
        :kinds="[['value' => 'step', 'label' => 'Steps'], ['value' => 'photo', 'label' => 'Photo tasks'], ['value' => 'intro finish', 'label' => 'Start and finish']]">
        <x-slot:footer>
            <x-oc::button variant="outline" size="sm" wire:click="add"><x-oc::webicon name="mdi:plus" /> Add step</x-oc::button>
            <x-oc::button variant="ghost" size="sm" wire:click="add('photo')"><x-oc::webicon name="mdi:camera-outline" /> Add photo task</x-oc::button>
        </x-slot:footer>
    </x-oc::block.route-steps>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:arrow-down mdi:arrow-up mdi:camera-outline mdi:content-copy mdi:dots-vertical mdi:flag-checkered mdi:magnify mdi:play-circle-outline mdi:plus mdi:trash-can-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-route-steps" aria-labelledby="oc-rsteps-title">
      <div class="oc-block-route-steps-head">
        <h2 class="oc-block-route-steps-title" id="oc-rsteps-title">Steps of Route 1</h2>
        <span class="oc-block-route-steps-count">7 steps · 4 count</span>
      </div>
      <div class="oc-block-route-steps-tools">
        <div class="oc-input-group oc-input-group--affix">
          <span class="oc-input-addon" aria-hidden="true">${my_app.icons.webicon("mdi:magnify")}</span>
          <input class="oc-input oc-block-route-steps-search" type="search" placeholder="Search steps" aria-label="Search steps">
        </div>
        <fieldset class="oc-chip-filter oc-chip-filter--sm oc-block-route-steps-kinds" aria-label="Kind">
          <label class="oc-chip-filter-item"><input type="radio" name="oc-rsteps-kind" value="all" checked> All</label>
          <label class="oc-chip-filter-item"><input type="radio" name="oc-rsteps-kind" value="step"> Steps</label>
          <label class="oc-chip-filter-item"><input type="radio" name="oc-rsteps-kind" value="photo"> Photo tasks</label>
          <label class="oc-chip-filter-item"><input type="radio" name="oc-rsteps-kind" value="intro finish"> Start and finish</label>
        </fieldset>
      </div>
      <ol class="oc-block-route-steps-list" aria-label="Steps in route order">
        <li class="oc-block-route-steps-item" data-id="s1" data-kind="intro">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Welcome" aria-pressed="false"></button>
          <button class="oc-block-route-steps-main" type="button">
            <span class="oc-block-route-steps-thumb" style="--oc-step-color: var(--color-indigo-60)">${my_app.icons.webicon("mdi:play-circle-outline")}</span>
            <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Welcome</span><span class="oc-block-route-steps-meta"><span>Intro</span><span>does not count</span></span></span>
          </button>
          <span class="oc-badge oc-badge--secondary oc-block-route-steps-status">Ready</span>
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-1" aria-label="Actions for Welcome">${my_app.icons.webicon("mdi:dots-vertical")}</button>
          <div class="oc-dropdown-menu" id="oc-rsteps-menu-1" popover>
            <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-up")}</span>Move up</button>
            <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-down")}</span>Move down</button>
            <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:content-copy")}</span>Duplicate</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-1" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:trash-can-outline")}</span>Delete</button>
          </div>
        </li>
        <li class="oc-block-route-steps-item" data-id="s2" data-kind="step">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Old gate" aria-pressed="false"></button>
          <button class="oc-block-route-steps-main" type="button" aria-current="true">
            <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
            <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Old gate</span><span class="oc-block-route-steps-meta"><span>Question</span><span>20 points</span></span></span>
          </button>
          <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-2" aria-label="Actions for Old gate">${my_app.icons.webicon("mdi:dots-vertical")}</button>
          <div class="oc-dropdown-menu" id="oc-rsteps-menu-2" popover>
            <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-up")}</span>Move up</button>
            <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-down")}</span>Move down</button>
            <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:content-copy")}</span>Duplicate</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-2" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:trash-can-outline")}</span>Delete</button>
          </div>
        </li>
        <li class="oc-block-route-steps-item" data-id="s3" data-kind="step">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Market square" aria-pressed="false"></button>
          <button class="oc-block-route-steps-main" type="button">
            <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"><svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" class="oc-block-art-sky"/><circle cx="30" cy="11" r="5" class="oc-block-art-sun"/><path d="M0 40V28l10-8 9 7 7-5 14 10v8z" class="oc-block-art-land"/></svg></span>
            <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Market square</span><span class="oc-block-route-steps-meta"><span>Question</span><span>20 points</span></span></span>
          </button>
          <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-3" aria-label="Actions for Market square">${my_app.icons.webicon("mdi:dots-vertical")}</button>
          <div class="oc-dropdown-menu" id="oc-rsteps-menu-3" popover>
            <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-up")}</span>Move up</button>
            <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-down")}</span>Move down</button>
            <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:content-copy")}</span>Duplicate</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-3" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:trash-can-outline")}</span>Delete</button>
          </div>
        </li>
        <li class="oc-block-route-steps-item" data-id="s4" data-kind="step">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Town hall" aria-pressed="false"></button>
          <button class="oc-block-route-steps-main" type="button">
            <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
            <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Town hall</span><span class="oc-block-route-steps-meta"><span>Text only</span></span></span>
          </button>
          <span class="oc-badge oc-badge--warning oc-block-route-steps-status">No question</span>
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-4" aria-label="Actions for Town hall">${my_app.icons.webicon("mdi:dots-vertical")}</button>
          <div class="oc-dropdown-menu" id="oc-rsteps-menu-4" popover>
            <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-up")}</span>Move up</button>
            <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-down")}</span>Move down</button>
            <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:content-copy")}</span>Duplicate</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-4" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:trash-can-outline")}</span>Delete</button>
          </div>
        </li>
        <li class="oc-block-route-steps-item" data-id="s5" data-kind="step">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move River bridge" aria-pressed="false"></button>
          <button class="oc-block-route-steps-main" type="button">
            <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
            <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">River bridge</span><span class="oc-block-route-steps-meta"><span>Question</span><span>10 points</span></span></span>
          </button>
          <span class="oc-badge oc-badge--outline oc-block-route-steps-status">Draft</span>
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-5" aria-label="Actions for River bridge">${my_app.icons.webicon("mdi:dots-vertical")}</button>
          <div class="oc-dropdown-menu" id="oc-rsteps-menu-5" popover>
            <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-up")}</span>Move up</button>
            <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-down")}</span>Move down</button>
            <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:content-copy")}</span>Duplicate</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-5" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:trash-can-outline")}</span>Delete</button>
          </div>
        </li>
        <li class="oc-block-route-steps-item" data-id="s6" data-kind="photo">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Team photo" aria-pressed="false"></button>
          <button class="oc-block-route-steps-main" type="button">
            <span class="oc-block-route-steps-thumb" style="--oc-step-color: var(--color-teal-60)">${my_app.icons.webicon("mdi:camera-outline")}</span>
            <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Team photo</span><span class="oc-block-route-steps-meta"><span>Photo task</span><span>does not count</span></span></span>
          </button>
          <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-6" aria-label="Actions for Team photo">${my_app.icons.webicon("mdi:dots-vertical")}</button>
          <div class="oc-dropdown-menu" id="oc-rsteps-menu-6" popover>
            <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-up")}</span>Move up</button>
            <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-down")}</span>Move down</button>
            <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:content-copy")}</span>Duplicate</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-6" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:trash-can-outline")}</span>Delete</button>
          </div>
        </li>
        <li class="oc-block-route-steps-item" data-id="s7" data-kind="finish">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Finish" aria-pressed="false"></button>
          <button class="oc-block-route-steps-main" type="button">
            <span class="oc-block-route-steps-thumb" style="--oc-step-color: var(--color-forestgreen-60)">${my_app.icons.webicon("mdi:flag-checkered")}</span>
            <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Finish</span><span class="oc-block-route-steps-meta"><span>Check-in</span></span></span>
          </button>
          <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="oc-rsteps-menu-7" aria-label="Actions for Finish">${my_app.icons.webicon("mdi:dots-vertical")}</button>
          <div class="oc-dropdown-menu" id="oc-rsteps-menu-7" popover>
            <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-up")}</span>Move up</button>
            <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:arrow-down")}</span>Move down</button>
            <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:content-copy")}</span>Duplicate</button>
            <div class="oc-dropdown-separator"></div>
            <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="oc-rsteps-menu-7" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:trash-can-outline")}</span>Delete</button>
          </div>
        </li>
      </ol>
      <p class="oc-block-route-steps-empty" data-none-text="No steps yet." data-empty-text="No step matches your search." hidden>No step matches your search.</p>
      <div class="oc-block-route-steps-foot">
        <button class="oc-btn oc-btn--outline oc-btn--sm" type="button">${my_app.icons.webicon("mdi:plus")} Add step</button>
        <button class="oc-btn oc-btn--ghost oc-btn--sm" type="button">${my_app.icons.webicon("mdi:camera-outline")} Add photo task</button>
      </div>
      <p class="oc-block-route-steps-status-line oc-visually-hidden" aria-live="polite"></p>
    </section>
    <script>
      // Optional: filter, select, move (menu, drag, keyboard on the grip), duplicate and remove steps in every .oc-block-route-steps.
      document.querySelectorAll(".oc-block-route-steps").forEach((root) => {
        const list = root.querySelector(".oc-block-route-steps-list");
        const items = () => [...list.children];
        const label = (li) => li.querySelector(".oc-block-route-steps-name")?.textContent.trim() || "Step";
        const say = (text) => { const s = root.querySelector(".oc-block-route-steps-status-line"); if (s) s.textContent = text; };
        const fire = (type, detail) => root.dispatchEvent(new CustomEvent(type, { bubbles: true, detail }));
        const changed = (action, li) => fire("oc-route-steps-change", { action, id: li?.dataset.id, order: items().map((x) => x.dataset.id) });
        let moving = false;
        const move = (li, to, focus) => {
          const all = items();
          if (to < 0 || to >= all.length || to === all.indexOf(li)) return;
          moving = true;
          to > all.indexOf(li) ? all[to].after(li) : all[to].before(li);
          moving = false;
          changed("move", li);
          say(`$${label(li)}: position $${to + 1} of $${all.length}`);
          (focus || li.querySelector(".oc-block-route-steps-main")).focus();
        };
        const filter = () => {
          const q = (root.querySelector(".oc-block-route-steps-search")?.value || "").trim().toLowerCase();
          const kinds = (root.querySelector(".oc-block-route-steps-kinds input:checked")?.value || "all").split(" ");
          let shown = 0;
          items().forEach((li) => {
            const match = (kinds.includes("all") || kinds.includes(li.dataset.kind)) && li.textContent.toLowerCase().includes(q);
            li.classList.toggle("is-filtered", !match);
            if (match) shown++;
          });
          const empty = root.querySelector(".oc-block-route-steps-empty");
          if (!empty) return;
          empty.hidden = shown > 0;
          // 0.18.1: "no steps" without rows, the search message with rows (also after rows were added by your own script)
          const text = items().length ? empty.dataset.emptyText : empty.dataset.noneText;
          if (text) empty.textContent = text;
        };
        // 0.18.1: rows added or removed by your own script update the empty line too
        new MutationObserver(() => { if (!moving) filter(); }).observe(list, { childList: true });
        root.addEventListener("input", (e) => { if (e.target.closest(".oc-block-route-steps-tools")) filter(); });
        root.addEventListener("click", (e) => {
          const btn = e.target.closest("button");
          if (!btn) return;
          const li = btn.closest(".oc-block-route-steps-item");
          const act = btn.dataset.action;
          if (btn.classList.contains("oc-block-route-steps-main")) {
            root.querySelectorAll(".oc-block-route-steps-main[aria-current]").forEach((b) => b.removeAttribute("aria-current"));
            btn.setAttribute("aria-current", "true");
            fire("oc-route-steps-select", { id: li.dataset.id });
          } else if (act === "up" || act === "down") move(li, items().indexOf(li) + (act === "up" ? -1 : 1));
          else if (act === "duplicate") {
            const copy = li.cloneNode(true);
            const menu = copy.querySelector("[popover]"), id = `$${menu.id}-$${Date.now()}`;
            copy.querySelectorAll(`[popovertarget="$${menu.id}"]`).forEach((b) => b.setAttribute("popovertarget", id));
            menu.id = id;
            copy.dataset.id = `$${li.dataset.id}-copy-$${Date.now()}`;
            copy.querySelector(".oc-block-route-steps-name").textContent = `$${label(li)} (copy)`;
            copy.querySelectorAll("[aria-label]").forEach((el) => el.setAttribute("aria-label", el.getAttribute("aria-label").replace(label(li), label(copy))));
            copy.querySelector(".oc-block-route-steps-main").removeAttribute("aria-current");
            li.after(copy);
            changed("duplicate", copy);
            say(`$${label(copy)} added`);
            copy.querySelector(".oc-block-route-steps-main").focus();
          } else if (act === "remove") {
            const next = li.nextElementSibling || li.previousElementSibling;
            li.remove();
            changed("remove", li);
            say(`$${label(li)} removed`);
            filter();
            next?.querySelector(".oc-block-route-steps-main")?.focus();
          } else if (btn.classList.contains("oc-sortable-row-grip")) {
            btn.setAttribute("aria-pressed", String(btn.getAttribute("aria-pressed") !== "true"));
            if (btn.getAttribute("aria-pressed") === "true") say(`$${label(li)} picked up. Use the arrow keys, then Enter.`);
          }
        });
        root.addEventListener("keydown", (e) => {
          const grip = e.target.closest('.oc-sortable-row-grip[aria-pressed="true"]');
          if (!grip) return;
          const li = grip.closest(".oc-block-route-steps-item");
          if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); move(li, items().indexOf(li) + (e.key === "ArrowUp" ? -1 : 1), grip); }
          else if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); grip.setAttribute("aria-pressed", "false"); say(`$${label(li)} dropped`); }
        });
        root.addEventListener("focusout", (e) => { if (!moving && e.target.matches?.(".oc-sortable-row-grip")) e.target.setAttribute("aria-pressed", "false"); });
        // Drag with the mouse, only from the grip.
        let dragged = null;
        const clear = () => items().forEach((x) => x.classList.remove("is-drop-before", "is-drop-after"));
        root.addEventListener("pointerdown", (e) => { const g = e.target.closest(".oc-sortable-row-grip"); if (g) g.parentElement.draggable = true; });
        root.addEventListener("pointerup", () => { if (!dragged) items().forEach((x) => { x.draggable = false; }); });
        list.addEventListener("dragstart", (e) => { dragged = e.target.closest(".oc-block-route-steps-item"); dragged?.classList.add("is-dragging"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", dragged?.dataset.id || ""); });
        list.addEventListener("dragover", (e) => {
          const over = e.target.closest(".oc-block-route-steps-item");
          if (!dragged || !over) return;
          e.preventDefault();
          clear();
          const r = over.getBoundingClientRect();
          if (over !== dragged) over.classList.add(e.clientY < r.top + r.height / 2 ? "is-drop-before" : "is-drop-after");
        });
        list.addEventListener("drop", (e) => {
          const over = list.querySelector(".is-drop-before, .is-drop-after");
          if (!dragged || !over) return;
          e.preventDefault();
          const all = items(), from = all.indexOf(dragged);
          let to = all.indexOf(over) + (over.classList.contains("is-drop-after") ? 1 : 0);
          if (to > from) to--;
          move(dragged, to);
        });
        list.addEventListener("dragend", () => { clear(); dragged?.classList.remove("is-dragging"); if (dragged) dragged.draggable = false; dragged = null; });
      });
    </script>
    """
}
```

### Problems, badges and a locked order

A step with problems gets a red status (`statusTone: "destructive"`) and the messages behind it as a tooltip (`statusTooltip`; hover it or Tab to it). Small badges under the name show what a step is (`badges`). While a round is live, `locked` keeps the order: no grips, no dragging, no move items in the menu, and a lock line in the head.

#### Route steps - problems and locked

HTML:

```html
<section class="oc-block-route-steps oc-block-route-steps--locked max-inline-size-30" aria-labelledby="oc-rsteps-live-title">
  <div class="oc-block-route-steps-head">
    <h2 class="oc-block-route-steps-title" id="oc-rsteps-live-title">Steps of Route 1</h2>
    <span class="oc-block-route-steps-count">3 steps</span>
    <span class="oc-block-route-steps-lock">Order locked during the live round</span>
  </div>
  <ol class="oc-block-route-steps-list" aria-label="Steps in route order">
    <li class="oc-block-route-steps-item" data-id="l1">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Old gate" disabled></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Old gate</span><span class="oc-block-route-steps-meta"><span>Question</span><span>20 points</span></span><span class="oc-block-route-steps-badges"><span class="oc-badge oc-badge--outline">Counts</span><span class="oc-badge oc-badge--outline">Team</span></span></span>
      </button>
      <span class="oc-block-route-steps-status oc-tooltip oc-tooltip--left" data-tooltip="No location set. The photo is missing." tabindex="0"><span class="oc-badge oc-badge--destructive">2 problems</span></span>
    </li>
    <li class="oc-block-route-steps-item" data-id="l2">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Town hall clock" disabled></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Town hall clock</span><span class="oc-block-route-steps-meta"><span>Scan</span><span>10 points</span></span><span class="oc-block-route-steps-badges"><span class="oc-badge oc-badge--outline">Counts</span></span></span>
      </button>
      <span class="oc-block-route-steps-status oc-tooltip oc-tooltip--left" data-tooltip="The text is longer than 600 characters." tabindex="0"><span class="oc-badge oc-badge--warning">1 warning</span></span>
    </li>
    <li class="oc-block-route-steps-item" data-id="l3">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Market square" disabled></button>
      <button class="oc-block-route-steps-main" type="button">
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Market square</span><span class="oc-block-route-steps-meta"><span>Text</span></span></span>
      </button>
      <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
    </li>
  </ol>
</section>
```

React:

```tsx
import { Badge, BlockRouteSteps } from "@birdycom/omniaui-react";

<BlockRouteSteps
  title="Steps of Route 1"
  count="3 steps"
  locked={round.live}
  lockedLabel="Order locked during the live round"
  search={false}
  className="max-inline-size-30"
  steps={[
    { id: "l1", name: "Old gate", meta: ["Question", "20 points"], badges: [<Badge key="counts" variant="outline">Counts</Badge>, <Badge key="team" variant="outline">Team</Badge>],
      status: "2 problems", statusTone: "destructive", statusTooltip: "No location set. The photo is missing." },
    { id: "l2", name: "Town hall clock", meta: ["Scan", "10 points"], badges: [<Badge key="counts" variant="outline">Counts</Badge>],
      status: "1 warning", statusTone: "warning", statusTooltip: "The text is longer than 600 characters." },
    { id: "l3", name: "Market square", meta: ["Text"], status: "Ready", statusTone: "success" },
  ]}
/>
```

Vue:

```vue
<script setup lang="ts">
import { OcBlockRouteSteps, type RouteStep } from '@birdycom/omniaui-vue'

defineProps<{ live: boolean }>()

const steps: RouteStep[] = [
  { id: 'l1', name: 'Old gate', meta: ['Question', '20 points'], badges: [{ label: 'Counts', tone: 'outline' }, { label: 'Team', tone: 'outline' }],
    status: '2 problems', statusTone: 'destructive', statusTooltip: 'No location set. The photo is missing.' },
  { id: 'l2', name: 'Town hall clock', meta: ['Scan', '10 points'], badges: [{ label: 'Counts', tone: 'outline' }],
    status: '1 warning', statusTone: 'warning', statusTooltip: 'The text is longer than 600 characters.' },
  { id: 'l3', name: 'Market square', meta: ['Text'], status: 'Ready', statusTone: 'success' },
]
</script>

<template>
  <OcBlockRouteSteps title="Steps of Route 1" count="3 steps" :locked="live" locked-label="Order locked during the live round"
    :search="false" :actions="false" :steps="steps" class="max-inline-size-30" />
</template>
```

Blade:

```blade
<x-oc::block.route-steps title="Steps of Route 1" count="3 steps" locked locked-label="Order locked during the live round"
    :search="false" :actions="false" title-id="oc-rsteps-live-title" class="max-inline-size-30"
    :steps="[
        ['id' => 'l1', 'name' => 'Old gate', 'meta' => ['Question', '20 points'], 'badges' => ['Counts', 'Team'],
            'status' => '2 problems', 'statusTone' => 'destructive', 'statusTooltip' => 'No location set. The photo is missing.'],
        ['id' => 'l2', 'name' => 'Town hall clock', 'meta' => ['Scan', '10 points'], 'badges' => ['Counts'],
            'status' => '1 warning', 'statusTone' => 'warning', 'statusTooltip' => 'The text is longer than 600 characters.'],
        ['id' => 'l3', 'name' => 'Market square', 'meta' => ['Text'], 'status' => 'Ready', 'statusTone' => 'success'],
    ]" />
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class RouteStepsProblemsAndLocked extends Component
{
    public bool $live = true;

    public ?string $current = null;

    public array $steps = [
        ['id' => 'l1', 'name' => 'Old gate', 'meta' => ['Question', '20 points'], 'badges' => ['Counts', 'Team'],
            'status' => '2 problems', 'statusTone' => 'destructive', 'statusTooltip' => 'No location set. The photo is missing.'],
        ['id' => 'l2', 'name' => 'Town hall clock', 'meta' => ['Scan', '10 points'], 'badges' => ['Counts'],
            'status' => '1 warning', 'statusTone' => 'warning', 'statusTooltip' => 'The text is longer than 600 characters.'],
        ['id' => 'l3', 'name' => 'Market square', 'meta' => ['Text'], 'status' => 'Ready', 'statusTone' => 'success'],
    ];

    public function select(string $id): void
    {
        $this->current = $id;
    }

    public function rows(): array
    {
        return array_map(fn (array $step) => $step + ['attributes' => ['wire:click' => "select('{$step['id']}')"]], $this->steps);
    }

    public function render()
    {
        return view('livewire.route-steps-problems-and-locked');
    }
}

{{-- resources/views/livewire/route-steps-problems-and-locked.blade.php --}}
<div>
    <x-oc::block.route-steps title="Steps of Route 1" :count="count($steps).' steps'" :locked="$live" locked-label="Order locked during the live round"
        :search="false" :actions="false" :selected="$current" title-id="oc-rsteps-live-title" class="max-inline-size-30" :steps="$this->rows()" />
</div>
```

Blood:

```blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-route-steps oc-block-route-steps--locked max-inline-size-30" aria-labelledby="oc-rsteps-live-title">
      <div class="oc-block-route-steps-head">
        <h2 class="oc-block-route-steps-title" id="oc-rsteps-live-title">Steps of Route 1</h2>
        <span class="oc-block-route-steps-count">3 steps</span>
        <span class="oc-block-route-steps-lock">Order locked during the live round</span>
      </div>
      <ol class="oc-block-route-steps-list" aria-label="Steps in route order">
        <li class="oc-block-route-steps-item" data-id="l1">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Old gate" disabled></button>
          <button class="oc-block-route-steps-main" type="button">
            <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
            <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Old gate</span><span class="oc-block-route-steps-meta"><span>Question</span><span>20 points</span></span><span class="oc-block-route-steps-badges"><span class="oc-badge oc-badge--outline">Counts</span><span class="oc-badge oc-badge--outline">Team</span></span></span>
          </button>
          <span class="oc-block-route-steps-status oc-tooltip oc-tooltip--left" data-tooltip="No location set. The photo is missing." tabindex="0"><span class="oc-badge oc-badge--destructive">2 problems</span></span>
        </li>
        <li class="oc-block-route-steps-item" data-id="l2">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Town hall clock" disabled></button>
          <button class="oc-block-route-steps-main" type="button">
            <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
            <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Town hall clock</span><span class="oc-block-route-steps-meta"><span>Scan</span><span>10 points</span></span><span class="oc-block-route-steps-badges"><span class="oc-badge oc-badge--outline">Counts</span></span></span>
          </button>
          <span class="oc-block-route-steps-status oc-tooltip oc-tooltip--left" data-tooltip="The text is longer than 600 characters." tabindex="0"><span class="oc-badge oc-badge--warning">1 warning</span></span>
        </li>
        <li class="oc-block-route-steps-item" data-id="l3">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Market square" disabled></button>
          <button class="oc-block-route-steps-main" type="button">
            <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num"></span>
            <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">Market square</span><span class="oc-block-route-steps-meta"><span>Text</span></span></span>
          </button>
          <span class="oc-badge oc-badge--success oc-block-route-steps-status">Ready</span>
        </li>
      </ol>
    </section>
    """
}
```

## Installation

The command writes the file into your project; the code is yours from then on.

```bash
# plain HTML
npx omniaui add route-steps
# React, Vue and Blade
npx omniaui add route-steps -f react
npx omniaui add route-steps -f vue
npx omniaui add route-steps -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/app-route-steps.css`. The script fires `oc-route-steps-change` (`{ action, id, order }`) and `oc-route-steps-select` (`{ id }`) on the frame: save from there.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-route-steps` | Frame. Container query: the status goes under the name below 26rem; search and chips side by side from 34rem |
| `.oc-block-route-steps-head / -title / -count` | Heading and the number of steps |
| `.oc-block-route-steps-tools` | Search (`.oc-block-route-steps-search`) and kind chips (`.oc-block-route-steps-kinds`, radios; a value can hold several kinds: `"intro finish"`) |
| `ol.oc-block-route-steps-list` | The steps; the counter `oc-route-step` numbers them |
| `li.oc-block-route-steps-item[data-id][data-kind]` | One step. States: `.is-dragging`, `.is-drop-before`, `.is-drop-after`, `.is-filtered` (filtered out: collapsed but still counted, so the numbers stay true; not `hidden`, which would drop the step from the count) |
| `.oc-sortable-row-grip` | Drag handle. Click it (or Enter), move with the arrow keys, Enter or Escape drops |
| `button.oc-block-route-steps-main` | Thumb + name + meta. `aria-current="true"` = the step open in the editor |
| `.oc-block-route-steps-thumb` | Icon thumb (`--oc-step-color` tints the icon). `--num`: the order number, and the step counts; an img or svg inside: photo with a small number |
| `.oc-block-route-steps-name / -meta` | Name (one line, ellipsis) and short facts separated by a dot |
| `.oc-block-route-steps-status` | Status badge: `.oc-badge--success`, `--warning`, `--destructive`, `--outline`, `--secondary`. With a tooltip: a `span.oc-block-route-steps-status.oc-tooltip[tabindex=0]` around the badge (`statusTooltip`) |
| `.oc-block-route-steps-badges` | Small badges under the name (`badges`) |
| `.oc-block-route-steps--locked` + `.oc-block-route-steps-lock` | The order cannot change: grips hidden and disabled, a lock line in the head (`locked`, `lockedLabel`) |
| `.oc-block-route-steps-menu + .oc-dropdown-menu[popover]` | Row menu; items with `data-action="up"`, `"down"`, `"duplicate"`, `"remove"` |
| `.oc-block-route-steps-empty / -foot / -status-line` | Empty line (`data-none-text` without steps, `data-empty-text` when nothing matches), add buttons, live region |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockRouteSteps } from "@birdycom/omniaui-react";
<BlockRouteSteps />
<!-- Vue -->
import { OcBlockRouteSteps } from "@birdycom/omniaui-vue";
<OcBlockRouteSteps />
<!-- Laravel Blade -->
<x-oc::block.route-steps />
```

## Browser support

| Feature | Chrome | Edge | Firefox | Safari | Opera | Chrome Android | Firefox Android | Safari iOS | Samsung Internet | Opera Android |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [`popover`](https://developer.mozilla.org/docs/Web/HTML/Reference/Global_attributes/popover) | ✓ 114 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 100 | ✓ 114 | ✓ 125 | ✓ 17 | ✓ 23.0 | ✓ 76 |
| [`position-area`](https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/position-area) | ✓ 129 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 115 | ✓ 129 | ✓ 147 | ✓ 26 | ✓ 28.0 | ✓ 86 |
| [`light-dark()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/light-dark) | ✓ 123 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 109 | ✓ 123 | ✓ 120 | ✓ 17.5 | ✓ 27.0 | ✓ 82 |
| [`color-mix()`](https://developer.mozilla.org/docs/Web/CSS/Reference/Values/color_value/color-mix) | ✓ 111 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 97 | ✓ 111 | ✓ 113 | ✓ 16.2 | ✓ 22.0 | ✓ 75 |

Notes:

- position-area, Chrome: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Edge: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Chrome Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Samsung Internet: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.
- position-area, Opera Android: The position-area property changes the position of absolutely positioned elements that do not find an anchor. See bug 388575663.

- ✓ Supported
- ◐ Partial support
- ◷ Coming: in preview / beta
- ⚑ Behind a flag
- ✕ Not supported

Version = first release with support. Data: [MDN browser-compat-data](https://github.com/mdn/browser-compat-data) 8.1.5 (2026-10-08).

## Source & Further Reading

### Source files

| File | Contains |
| --- | --- |
| `packages/blocks/src/parts/app-route-steps.css` | Styles |
| `packages/blocks/blocks/route-steps.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockRouteSteps.tsx` / `packages/vue/src/blocks/OcBlockRouteSteps.vue` | Wrappers |
| `resources/views/components/block/route-steps.blade.php` | Laravel: `<x-oc::block.route-steps>` |
