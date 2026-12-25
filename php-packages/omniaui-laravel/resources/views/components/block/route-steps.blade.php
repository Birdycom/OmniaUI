{{-- OmniaUI block: route-steps - Ordered list of the steps of a route or course in an editor: order numbers that follow the order, drag handle, thumb, tags, status and a menu per step. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     File: packages/blocks/blocks/route-steps.html | Map: head -> tools (search + kind chips) -> ol of steps (grip, main button, status, menu popover) -> empty line -> foot -> status line -> optional script
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-route-steps: Frame (container query: status under the name below 26rem, tools side by side from 34rem)
       .oc-block-route-steps-head / -title / -count: Heading and the number of steps
       .oc-block-route-steps-tools: Search (.oc-block-route-steps-search in an .oc-input-group--affix) and kind chips (.oc-chip-filter.oc-block-route-steps-kinds, radios; value = one or more data-kind values)
       .oc-block-route-steps-list: ol; the counter oc-route-step numbers the steps
       .oc-block-route-steps-item[data-id][data-kind]: One step. States: .is-dragging, .is-drop-before, .is-drop-after, .is-filtered (collapsed but still counted)
       .oc-sortable-row-grip: Drag handle (free component). Click it, then the arrow keys move the step; Enter or Escape drops it
       .oc-block-route-steps-main: Button with -thumb, -text (-name, -meta). aria-current="true" = the step open in the editor
       .oc-block-route-steps-thumb: Icon thumb (--oc-step-color tints the icon). Modifier --num: shows the order number (and counts); with an img or svg inside: photo + small number
       .oc-block-route-steps-status: Status badge (.oc-badge--success / --warning / --outline / --secondary)
       .oc-block-route-steps-menu + .oc-dropdown-menu[popover]: Menu with data-action="up" | "down" | "duplicate" | "remove"
       .oc-block-route-steps-foot: Add buttons
       .oc-block-route-steps-status-line: Live region; the script says what moved
     Without the script the steps are plain buttons and the menu opens (popover); nothing moves or filters.
     The script filters, selects, moves, duplicates and removes, and fires "oc-route-steps-change" ({ action, id, order })
     and "oc-route-steps-select" ({ id }) on the frame.
     Blade: <x-oc::block.route-steps> - attributes merge onto the root element. Written by hand (0.17.0), prop names as in the React block.
     Props: title, count, locked (the order cannot change: class --locked, a lock line, grips disabled, no move items), locked-label
       ('Order locked'), steps (array of rows: id, name, meta (list), kind, numbered (default true; false: icon thumb), icon, color,
       image (img or svg in the thumb), status, statusTone, statusTooltip, badges (list of strings or ['label', 'tone']), attributes
       (extra attributes on the main button, e.g. wire:click)), selected (id: aria-current), search (default true),
       search-label, kinds (array of ['value', 'label'], "All" first), actions (menu per step, default true), empty-text, title-id.
       The default slot replaces the rows.
     Blade slots (they win over the props; a plain string works too): title, count, footer (e.g. the add buttons), default.
     0.18.0: no demo content without props or slots (no demo title, count, kinds, steps or add buttons); like React the search
       field stays and the empty line shows when there are no steps; aria-labelledby only with a title.
       Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.1: without steps the empty line shows no-items-text ("No steps yet."); empty-text ("No step matches your search.")
       only shows when steps exist and the search or the kind chips hide them all. The script switches to data-none-text when
       the last step is removed.
     0.18.1: attribute arrays (form, …Attributes, item attributes) go through Attrs::bag: values escaped (no
       attribute break-out with '"><script>'), names checked, href / src / action via Href::safe (no javascript:).
--}}
@props([
    'title' => null, 'count' => null, 'footer' => null, 'locked' => false, 'lockedLabel' => 'Order locked', 'steps' => null,
    'selected' => null, 'search' => null, 'searchLabel' => 'Search steps', 'kinds' => null, 'actions' => true,
    'emptyText' => 'No step matches your search.', 'noItemsText' => 'No steps yet.', 'titleId' => 'oc-rsteps-title',
])
@php
    $rows = is_array($steps);
    $useSearch = $search ?? true;
    $kindList = is_array($kinds) ? $kinds : [];
    $bag = fn ($a) => \Omniacss\Laravel\Attrs::bag($a);
@endphp
<section {{ $attributes->merge(['class' => 'oc-block-route-steps'.($locked ? ' oc-block-route-steps--locked' : ''), 'aria-labelledby' => isset($title) && trim((string) $title) !== '' ? $titleId : null]) }}>
  <div class="oc-block-route-steps-head">
    @if (isset($title) && trim((string) $title) !== '')
    <h2 class="oc-block-route-steps-title" id="{{ $titleId }}">{{ $title }}</h2>
    @endif
    @if (isset($count) && trim((string) $count) !== '')
    <span class="oc-block-route-steps-count">{{ $count }}</span>
    @endif
    @if ($locked)
    <span class="oc-block-route-steps-lock">{{ $lockedLabel }}</span>
    @endif
  </div>
  @if ($useSearch || count($kindList) > 0)
  <div class="oc-block-route-steps-tools">
    @if ($useSearch)
    <div class="oc-input-group oc-input-group--affix">
      <span class="oc-input-addon" aria-hidden="true"><x-oc::webicon name="mdi:magnify" bare fallback="iconify" /></span>
      <input class="oc-input oc-block-route-steps-search" type="search" placeholder="{{ $searchLabel }}" aria-label="{{ $searchLabel }}">
    </div>
    @endif
    @if (count($kindList) > 0)
    <fieldset class="oc-chip-filter oc-chip-filter--sm oc-block-route-steps-kinds" aria-label="Kind">
      @foreach ([['value' => 'all', 'label' => 'All'], ...$kindList] as $k)
      <label class="oc-chip-filter-item"><input type="radio" name="{{ $titleId }}-kind" value="{{ $k['value'] }}" @checked($loop->first)> {{ $k['label'] }}</label>
      @endforeach
    </fieldset>
    @endif
  </div>
  @endif
  <ol class="oc-block-route-steps-list" aria-label="Steps in route order">
      @if (! $slot->isEmpty())
          {{ $slot }}
      @elseif ($rows)
          @foreach ($steps as $i => $s)
              @php
                  $n = (string) ($s['name'] ?? '');
                  $menuId = $titleId.'-menu-'.$loop->iteration;
                  $tone = $s['statusTone'] ?? $s['tone'] ?? null;
                  $image = $s['image'] ?? null;
              @endphp
    <li class="oc-block-route-steps-item" data-id="{{ $s['id'] ?? $i }}" @isset($s['kind']) data-kind="{{ $s['kind'] }}" @endisset>
      <button class="oc-sortable-row-grip" type="button" aria-label="Move {{ $n }}" @if ($locked) disabled @else aria-pressed="false" @endif></button>
      <button {{ $bag($s['attributes'] ?? [])->merge(['class' => 'oc-block-route-steps-main', 'type' => 'button', 'aria-current' => $selected !== null && (string) $selected === (string) ($s['id'] ?? $i) ? 'true' : null]) }}>
        @if ($s['numbered'] ?? true)
        <span class="oc-block-route-steps-thumb oc-block-route-steps-thumb--num">{{ $image }}</span>
        @else
        <span class="oc-block-route-steps-thumb" @isset($s['color']) style="--oc-step-color: {{ \Omniacss\Laravel\Attrs::css($s['color']) }}" @endisset>@if ($image){{ $image }}@elseif (isset($s['icon']))<x-oc::webicon :name="$s['icon']" bare fallback="iconify" />@endif</span>
        @endif
        <span class="oc-block-route-steps-text"><span class="oc-block-route-steps-name">{{ $n }}</span>@if (! empty($s['meta']))<span class="oc-block-route-steps-meta">@foreach ($s['meta'] as $m)<span>{{ $m }}</span>@endforeach</span>@endif @if (! empty($s['badges']))<span class="oc-block-route-steps-badges">@foreach ($s['badges'] as $b)<span @ocClass(['oc-badge', 'oc-badge--'.(is_array($b) ? ($b['tone'] ?? 'outline') : 'outline')])>{{ is_array($b) ? $b['label'] : $b }}</span>@endforeach</span>@endif</span>
      </button>
      @isset($s['status'])
      @if (! empty($s['statusTooltip']))
      <span class="oc-block-route-steps-status oc-tooltip oc-tooltip--left" data-tooltip="{{ $s['statusTooltip'] }}" tabindex="0"><span @ocClass(['oc-badge', 'oc-badge--'.$tone => $tone])>{{ $s['status'] }}</span></span>
      @else
      <span @ocClass(['oc-badge', 'oc-badge--'.$tone => $tone, 'oc-block-route-steps-status'])>{{ $s['status'] }}</span>
      @endif
      @endisset
      @if ($actions)
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm oc-block-route-steps-menu" type="button" popovertarget="{{ $menuId }}" aria-label="Actions for {{ $n }}"><x-oc::webicon name="mdi:dots-vertical" bare fallback="iconify" /></button>
      <div class="oc-dropdown-menu" id="{{ $menuId }}" popover>
        @unless ($locked)
        <button class="oc-dropdown-item" type="button" data-action="up" popovertarget="{{ $menuId }}" popovertargetaction="hide" @disabled($loop->first)><span class="oc-dropdown-icon" aria-hidden="true"><x-oc::webicon name="mdi:arrow-up" bare fallback="iconify" /></span>Move up</button>
        <button class="oc-dropdown-item" type="button" data-action="down" popovertarget="{{ $menuId }}" popovertargetaction="hide" @disabled($loop->last)><span class="oc-dropdown-icon" aria-hidden="true"><x-oc::webicon name="mdi:arrow-down" bare fallback="iconify" /></span>Move down</button>
        @endunless
        <button class="oc-dropdown-item" type="button" data-action="duplicate" popovertarget="{{ $menuId }}" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><x-oc::webicon name="mdi:content-copy" bare fallback="iconify" /></span>Duplicate</button>
        <div class="oc-dropdown-separator"></div>
        <button class="oc-dropdown-item oc-dropdown-item--destructive" type="button" data-action="remove" popovertarget="{{ $menuId }}" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><x-oc::webicon name="mdi:trash-can-outline" bare fallback="iconify" /></span>Delete</button>
      </div>
      @endif
    </li>
          @endforeach
      @endif
  </ol>
  @if (($rows && count($steps) > 0) || ! $slot->isEmpty())
  <p class="oc-block-route-steps-empty" data-none-text="{{ $noItemsText }}" data-empty-text="{{ $emptyText }}" hidden>{{ $emptyText }}</p>
  @else
  <p class="oc-block-route-steps-empty" data-none-text="{{ $noItemsText }}" data-empty-text="{{ $emptyText }}">{{ $noItemsText }}</p>
  @endif
  @if (isset($footer) && trim((string) $footer) !== '')
  <div class="oc-block-route-steps-foot">{{ $footer }}</div>
  @endif
  <p class="oc-block-route-steps-status-line oc-visually-hidden" aria-live="polite"></p>
</section>
@once
    <script>
      // 0.19.1: bound on DOMContentLoaded, so a second block further down the page works too.
      // Optional: filter, select, move (menu, drag, keyboard on the grip), duplicate and remove steps in every .oc-block-route-steps.
      (() => {
      const bind = () => {
      document.querySelectorAll(".oc-block-route-steps").forEach((root) => {
        if (root.dataset.ocBound) return;
        root.dataset.ocBound = "1";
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
      };
      document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", bind) : bind();
      })();
    </script>
@endonce
