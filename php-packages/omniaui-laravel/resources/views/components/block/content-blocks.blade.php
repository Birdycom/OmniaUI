{{-- OmniaUI block: content-blocks - Editor column with the content blocks of a page or step: cards you open and close, move up or down, drag, remove and add. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     File: packages/blocks/blocks/content-blocks.html | Map: top bar -> ol of blocks (li: grip, details card with head + body, tools) -> add row + menu -> templates -> status line -> optional script
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-content-blocks: Frame (container query: two fields per row from 36rem, no peek text below 30rem)
       .oc-block-content-blocks-bar: Top bar with -nav (previous / next), -heading (-title, -meta) and -actions
       .oc-block-content-blocks-list: ol of blocks
       .oc-block-content-blocks-item[data-id]: One block (li). States from the script: .is-dragging, .is-drop-before, .is-drop-after
       .oc-sortable-row-grip: Drag handle (free component). Click it, then the arrow keys move the block; Enter or Escape drops it
       details.oc-block-content-blocks-card: The card; [open] shows the body
       summary.oc-block-content-blocks-head: -type (icon + name; --oc-block-type-color tints the icon) and -peek (one line, only while closed)
       .oc-block-content-blocks-tools: Buttons with data-action="up" | "down" | "remove"
       .oc-block-content-blocks-body: Fields of the block; -row (two fields side by side), -answers / -answer / -letter (radio: the right answer), -hint
       .oc-block-content-blocks-foot > .oc-block-content-blocks-add: Dashed add row (opens a menu with data-add="<type>" items)
       template.oc-block-content-blocks-template[data-type]: Markup of a new block of that type
       .oc-block-content-blocks-status: Live region; the script says what moved
     Opening and closing need no JavaScript. The script moves, removes and adds blocks and fires "oc-content-blocks-change"
     ({ action, id, order }) on the frame: save the order from there.
     Blade: <x-oc::block.content-blocks> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs).
     Blade slots (a plain string works too): title, meta, nav, actions, add, default.
     0.18.0: the list (ol, aria-label list-label, default "Blocks of this step") holds the default slot; title, meta,
       nav (previous / next buttons), actions and add (the add row, its menu and the block templates) only when you pass them.
     Props: title-id (default oc-cblocks-title; id of the title, also used for aria-labelledby, only with a title).
--}}
@props(['title' => null, 'meta' => null, 'nav' => null, 'actions' => null, 'add' => null, 'listLabel' => 'Blocks of this step', 'titleId' => 'oc-cblocks-title'])
<section {{ $attributes->merge(['class' => 'oc-block-content-blocks', 'aria-labelledby' => isset($title) && trim((string) $title) !== '' ? $titleId : null]) }}>
  <div class="oc-block-content-blocks-bar">
    @if (isset($nav) && trim((string) $nav) !== '')
    <div class="oc-block-content-blocks-nav">{{ $nav }}</div>
    @endif
    <div class="oc-block-content-blocks-heading">
      @if (isset($title) && trim((string) $title) !== '')
      <h2 class="oc-block-content-blocks-title" id="{{ $titleId }}">{{ $title }}</h2>
      @endif
      @if (isset($meta) && trim((string) $meta) !== '')
      <p class="oc-block-content-blocks-meta">{{ $meta }}</p>
      @endif
    </div>
    @if (isset($actions) && trim((string) $actions) !== '')
    <div class="oc-block-content-blocks-actions">{{ $actions }}</div>
    @endif
  </div>

  <ol class="oc-block-content-blocks-list" aria-label="{{ $listLabel }}">{{ $slot }}</ol>

  @if (isset($add) && trim((string) $add) !== '')
    {{ $add }}
  @endif
  <p class="oc-block-content-blocks-status oc-visually-hidden" aria-live="polite"></p>
</section>
@once
    <script>
      // 0.19.1: bound on DOMContentLoaded, so a second block further down the page works too.
      // Optional: move (buttons, drag, keyboard on the grip), remove and add blocks in every .oc-block-content-blocks.
      (() => {
      const bind = () => {
      document.querySelectorAll(".oc-block-content-blocks").forEach((root) => {
        if (root.dataset.ocBound) return;
        root.dataset.ocBound = "1";
        const list = root.querySelector("ol.oc-block-content-blocks-list");
        const items = () => [...list.children];
        const label = (li) => li.querySelector(".oc-block-content-blocks-type")?.textContent.trim() || "Block";
        const say = (text) => { const s = root.querySelector(".oc-block-content-blocks-status"); if (s) s.textContent = text; };
        const changed = (action, li) => {
          items().forEach((x, i, all) => {
            x.querySelector('[data-action="up"]').disabled = i === 0;
            x.querySelector('[data-action="down"]').disabled = i === all.length - 1;
          });
          root.dispatchEvent(new CustomEvent("oc-content-blocks-change", { bubbles: true, detail: { action, id: li?.dataset.id, order: items().map((x) => x.dataset.id) } }));
        };
        let moving = false;
        const move = (li, to, focus) => {
          const all = items();
          if (to < 0 || to >= all.length || to === all.indexOf(li)) return;
          moving = true;
          to > all.indexOf(li) ? all[to].after(li) : all[to].before(li);
          moving = false;
          changed("move", li);
          say(`${label(li)}: position ${to + 1} of ${all.length}`);
          (focus?.disabled ? li.querySelector(".oc-sortable-row-grip") : focus)?.focus();
        };
        root.addEventListener("click", (e) => {
          const btn = e.target.closest("button");
          if (!btn) return;
          const li = btn.closest(".oc-block-content-blocks-item");
          const act = btn.dataset.action;
          if (act === "up" || act === "down") move(li, items().indexOf(li) + (act === "up" ? -1 : 1), btn);
          else if (act === "remove") {
            const next = li.nextElementSibling || li.previousElementSibling;
            li.remove();
            changed("remove", li);
            say(`${label(li)} removed`);
            (next?.querySelector("summary") || root.querySelector(".oc-block-content-blocks-add"))?.focus();
          } else if (btn.dataset.add) {
            const tpl = root.querySelector(`template[data-type="${btn.dataset.add}"]`);
            if (!tpl) return;
            const li = tpl.content.firstElementChild.cloneNode(true);
            li.dataset.id = `new-${Date.now()}`;
            list.append(li);
            changed("add", li);
            say(`${label(li)} added`);
            li.querySelector("textarea, input")?.focus();
          } else if (btn.classList.contains("oc-sortable-row-grip")) {
            btn.setAttribute("aria-pressed", String(btn.getAttribute("aria-pressed") !== "true"));
            if (btn.getAttribute("aria-pressed") === "true") say(`${label(li)} picked up. Use the arrow keys, then Enter.`);
          }
        });
        root.addEventListener("keydown", (e) => {
          const grip = e.target.closest('.oc-sortable-row-grip[aria-pressed="true"]');
          if (!grip) return;
          const li = grip.closest(".oc-block-content-blocks-item");
          if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); move(li, items().indexOf(li) + (e.key === "ArrowUp" ? -1 : 1), grip); }
          else if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); grip.setAttribute("aria-pressed", "false"); say(`${label(li)} dropped`); }
        });
        root.addEventListener("focusout", (e) => { if (!moving && e.target.matches?.(".oc-sortable-row-grip")) e.target.setAttribute("aria-pressed", "false"); });
        // Drag with the mouse: only the grip starts a drag, so text in the fields can still be selected.
        let dragged = null;
        const clear = () => items().forEach((x) => x.classList.remove("is-drop-before", "is-drop-after"));
        root.addEventListener("pointerdown", (e) => { const g = e.target.closest(".oc-sortable-row-grip"); if (g) g.parentElement.draggable = true; });
        root.addEventListener("pointerup", () => { if (!dragged) items().forEach((x) => { x.draggable = false; }); });
        list.addEventListener("dragstart", (e) => { dragged = e.target.closest(".oc-block-content-blocks-item"); dragged?.classList.add("is-dragging"); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", dragged?.dataset.id || ""); });
        list.addEventListener("dragover", (e) => {
          const over = e.target.closest(".oc-block-content-blocks-item");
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
