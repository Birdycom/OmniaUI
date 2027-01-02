# Content blocks

Source: https://omniaui.eu/ui/blocks/content-blocks (version 0.19.10)

The editor column of a page, a step or a lesson: every content block is a card you open and close, move up or down, drag by its handle and remove. A closed card shows one line of its content, so a long step stays easy to scan. Install with `npx omniaui add content-blocks`. [All blocks](./blocks.md).

## Examples

Opening and closing are native `<details>`; moving, removing and adding use the small optional script of the snippet.

### Content blocks

Click a card head to open or close it. Use the arrows on the right to move a block and the bin to remove it; drag a block by the dots on the left. With the keyboard: Tab to the dots, press Enter, move with the arrow keys and press Enter again. Add block opens a menu that adds a new card at the end. This demo needs the script at the end of the code (about 70 lines) because moving and adding change the page.

#### Content blocks

HTML:

```html
<section class="oc-block-content-blocks" aria-labelledby="oc-cblocks-title">
  <div class="oc-block-content-blocks-bar">
    <div class="oc-block-content-blocks-nav">
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" aria-label="Previous step"><iconify-icon icon="mdi:chevron-left" aria-hidden="true"></iconify-icon></button>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" aria-label="Next step"><iconify-icon icon="mdi:chevron-right" aria-hidden="true"></iconify-icon></button>
    </div>
    <div class="oc-block-content-blocks-heading">
      <h2 class="oc-block-content-blocks-title" id="oc-cblocks-title">Step 3 · Old gate</h2>
      <p class="oc-block-content-blocks-meta">Route 1 · step 3 of 8 · 5 blocks</p>
    </div>
    <div class="oc-block-content-blocks-actions">
      <button class="oc-btn oc-btn--outline oc-btn--sm" type="button"><iconify-icon icon="mdi:eye-outline" aria-hidden="true"></iconify-icon> Preview</button>
      <button class="oc-btn oc-btn--sm" type="button">Save</button>
    </div>
  </div>

  <ol class="oc-block-content-blocks-list" aria-label="Blocks of this step">
    <li class="oc-block-content-blocks-item" data-id="b1">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Text" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card" open>
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><iconify-icon icon="mdi:text" aria-hidden="true"></iconify-icon>Text</span><span class="oc-block-content-blocks-peek">Walk to the old gate and look up at the clock.</span></summary>
        <div class="oc-block-content-blocks-body">
          <label class="oc-visually-hidden" for="oc-cblocks-text">Text</label>
          <textarea class="oc-input" id="oc-cblocks-text" rows="3">Walk to the old gate and look up at the clock. The gate is older than the town hall.</textarea>
        </div>
      </details>
      <div class="oc-block-content-blocks-tools">
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Text up" disabled><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Text down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Text"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div>
    </li>
    <li class="oc-block-content-blocks-item" data-id="b2">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Image" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card">
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-teal-60)"><iconify-icon icon="mdi:image-outline" aria-hidden="true"></iconify-icon>Image</span><span class="oc-block-content-blocks-peek">old-gate.jpg · 1600 × 1000</span></summary>
        <div class="oc-block-content-blocks-body">
          <label class="oc-dropzone">
            <input type="file" accept="image/*">
            <span><strong>Drop a photo here</strong> or click to choose</span>
            <span class="oc-dropzone-hint">JPG, PNG or WebP, up to 5 MB</span>
          </label>
        </div>
      </details>
      <div class="oc-block-content-blocks-tools">
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Image up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Image down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Image"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div>
    </li>
    <li class="oc-block-content-blocks-item" data-id="b3">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Question" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card" open>
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-purple-60)"><iconify-icon icon="mdi:help-circle-outline" aria-hidden="true"></iconify-icon>Question</span><span class="oc-block-content-blocks-peek">In which year was the gate built?</span></summary>
        <div class="oc-block-content-blocks-body">
          <div class="oc-field">
            <label class="oc-field-label" for="oc-cblocks-q">Question</label>
            <input class="oc-input" id="oc-cblocks-q" value="In which year was the gate built?">
          </div>
          <fieldset class="oc-block-content-blocks-answers">
            <legend class="oc-field-label">Answers (pick the letter of the right one)</legend>
            <div class="oc-block-content-blocks-answer"><label class="oc-block-content-blocks-letter"><input type="radio" name="oc-cblocks-right" value="a" aria-label="A is the right answer">A</label><input class="oc-input" value="1890" aria-label="Answer A"></div>
            <div class="oc-block-content-blocks-answer"><label class="oc-block-content-blocks-letter"><input type="radio" name="oc-cblocks-right" value="b" aria-label="B is the right answer" checked>B</label><input class="oc-input" value="1910" aria-label="Answer B"></div>
            <div class="oc-block-content-blocks-answer"><label class="oc-block-content-blocks-letter"><input type="radio" name="oc-cblocks-right" value="c" aria-label="C is the right answer">C</label><input class="oc-input" value="1930" aria-label="Answer C"></div>
          </fieldset>
        </div>
      </details>
      <div class="oc-block-content-blocks-tools">
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Question up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Question down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Question"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div>
    </li>
    <li class="oc-block-content-blocks-item" data-id="b4">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Note" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card">
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-darkorange-95)"><iconify-icon icon="mdi:alert-circle-outline" aria-hidden="true"></iconify-icon>Note</span><span class="oc-block-content-blocks-peek">Warning · Mind the traffic at the crossing.</span></summary>
        <div class="oc-block-content-blocks-body">
          <div class="oc-segmented oc-segmented--sm" role="radiogroup" aria-label="Tone">
            <label class="oc-segmented-item"><input type="radio" name="oc-cblocks-tone" value="info"> Info</label>
            <label class="oc-segmented-item"><input type="radio" name="oc-cblocks-tone" value="warning" checked> Warning</label>
            <label class="oc-segmented-item"><input type="radio" name="oc-cblocks-tone" value="success"> Success</label>
          </div>
          <label class="oc-visually-hidden" for="oc-cblocks-note">Note text</label>
          <textarea class="oc-input" id="oc-cblocks-note" rows="2">Mind the traffic at the crossing.</textarea>
        </div>
      </details>
      <div class="oc-block-content-blocks-tools">
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Note up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Note down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Note"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div>
    </li>
    <li class="oc-block-content-blocks-item" data-id="b5">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Countdown" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card">
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-crimson-70)"><iconify-icon icon="mdi:timer-outline" aria-hidden="true"></iconify-icon>Countdown</span><span class="oc-block-content-blocks-peek">90 seconds · Time left</span></summary>
        <div class="oc-block-content-blocks-body">
          <div class="oc-block-content-blocks-row">
            <div class="oc-field"><label class="oc-field-label" for="oc-cblocks-sec">Seconds</label><input class="oc-input" id="oc-cblocks-sec" type="number" min="5" max="3600" step="5" value="90"></div>
            <div class="oc-field"><label class="oc-field-label" for="oc-cblocks-label">Label</label><input class="oc-input" id="oc-cblocks-label" value="Time left"></div>
          </div>
          <p class="oc-block-content-blocks-hint">Starts when the step opens. It is shown to the reader only.</p>
        </div>
      </details>
      <div class="oc-block-content-blocks-tools">
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Countdown up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Countdown down" disabled><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Countdown"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div>
    </li>
  </ol>

  <div class="oc-block-content-blocks-foot">
    <button class="oc-block-content-blocks-add" type="button" popovertarget="oc-cblocks-addmenu"><iconify-icon icon="mdi:plus" aria-hidden="true"></iconify-icon> Add block</button>
    <div class="oc-dropdown-menu" id="oc-cblocks-addmenu" popover>
      <button class="oc-dropdown-item" type="button" data-add="text" popovertarget="oc-cblocks-addmenu" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:text"></iconify-icon></span>Text</button>
      <button class="oc-dropdown-item" type="button" data-add="note" popovertarget="oc-cblocks-addmenu" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:alert-circle-outline"></iconify-icon></span>Note</button>
      <button class="oc-dropdown-item" type="button" data-add="link" popovertarget="oc-cblocks-addmenu" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><iconify-icon icon="mdi:link-variant"></iconify-icon></span>Link</button>
    </div>
  </div>

  <template class="oc-block-content-blocks-template" data-type="text">
    <li class="oc-block-content-blocks-item">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Text" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card" open>
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><iconify-icon icon="mdi:text" aria-hidden="true"></iconify-icon>Text</span><span class="oc-block-content-blocks-peek">Empty</span></summary>
        <div class="oc-block-content-blocks-body"><textarea class="oc-input" rows="3" aria-label="Text" placeholder="Write something for the reader"></textarea></div>
      </details>
      <div class="oc-block-content-blocks-tools">
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Text up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Text down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Text"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div>
    </li>
  </template>
  <template class="oc-block-content-blocks-template" data-type="note">
    <li class="oc-block-content-blocks-item">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Note" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card" open>
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-darkorange-95)"><iconify-icon icon="mdi:alert-circle-outline" aria-hidden="true"></iconify-icon>Note</span><span class="oc-block-content-blocks-peek">Empty</span></summary>
        <div class="oc-block-content-blocks-body"><textarea class="oc-input" rows="2" aria-label="Note text" placeholder="Something the reader must not miss"></textarea></div>
      </details>
      <div class="oc-block-content-blocks-tools">
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Note up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Note down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Note"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div>
    </li>
  </template>
  <template class="oc-block-content-blocks-template" data-type="link">
    <li class="oc-block-content-blocks-item">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Link" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card" open>
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-indigo-60)"><iconify-icon icon="mdi:link-variant" aria-hidden="true"></iconify-icon>Link</span><span class="oc-block-content-blocks-peek">Empty</span></summary>
        <div class="oc-block-content-blocks-body"><div class="oc-block-content-blocks-row"><input class="oc-input" aria-label="Button text" placeholder="Button text"><input class="oc-input" type="url" aria-label="Web address" placeholder="https://"></div></div>
      </details>
      <div class="oc-block-content-blocks-tools">
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Link up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Link down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Link"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div>
    </li>
  </template>
  <p class="oc-block-content-blocks-status oc-visually-hidden" aria-live="polite"></p>
</section>
<script>
  // Optional: move (buttons, drag, keyboard on the grip), remove and add blocks in every .oc-block-content-blocks.
  document.querySelectorAll(".oc-block-content-blocks").forEach((root) => {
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
</script>
```

React:

```tsx
import { useState } from "react";
import { BlockContentBlocks, Button, Dropzone, Textarea, type ContentBlockItem } from "@birdycom/omniaui-react";

export function Example() {
  const [blocks, setBlocks] = useState<ContentBlockItem[]>([
    { id: "b1", type: "Text", icon: "mdi:text", open: true, content: <Textarea defaultValue="Walk to the old gate." /> },
    { id: "b2", type: "Image", icon: "mdi:image-outline", color: "var(--color-teal-60)", peek: "old-gate.jpg", content: <Dropzone /> },
  ]);
  // keep items in the order the block reports (buttons, keyboard or drag)
  const moveTo = (id: string, to: number) => setBlocks((list) => {
    const next = list.filter((b) => b.id !== id);
    next.splice(to, 0, list.find((b) => b.id === id)!);
    return next;
  });
  const add = () => setBlocks((list) => [...list, { id: `b${list.length + 1}`, type: "Text", icon: "mdi:text", open: true, content: <Textarea /> }]);

  return (
    <BlockContentBlocks
      title="Step 3 · Old gate"
      meta="Route 1 · step 3 of 8"
      actions={<Button size="sm">Save</Button>}
      items={blocks}
      onMove={moveTo}
      onRemove={(id) => setBlocks((list) => list.filter((b) => b.id !== id))}
      add={<button className="oc-block-content-blocks-add" type="button" onClick={add}>Add block</button>}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcBlockContentBlocks, OcButton, type ContentBlockItem } from "@birdycom/omniaui-vue";

const blocks = ref<ContentBlockItem[]>([
  { id: "b1", type: "Text", icon: "mdi:text", open: true },
  { id: "b2", type: "Note", icon: "mdi:alert-circle-outline", peek: "Mind the traffic." },
]);
// the fields of each block live next to the list, by id
const texts = ref<Record<string, string>>({ b1: "Walk to the old gate.", b2: "Mind the traffic." });

function move(id: string, to: number) {
  const item = blocks.value.find((b) => b.id === id)!;
  blocks.value = blocks.value.filter((b) => b.id !== id);
  blocks.value.splice(to, 0, item);
}
function remove(id: string) {
  blocks.value = blocks.value.filter((b) => b.id !== id);
}
function add() {
  const id = `b${Date.now()}`;
  blocks.value.push({ id, type: "Text", icon: "mdi:text", open: true });
  texts.value[id] = "";
}
</script>

<template>
  <OcBlockContentBlocks title="Step 3 · Old gate" meta="Route 1 · step 3 of 8" :items="blocks" @move="move" @remove="remove">
    <template #actions><OcButton size="sm">Save</OcButton></template>
    <template #block="{ item }"><textarea v-model="texts[item.id]" class="oc-input" rows="3" :aria-label="item.type"></textarea></template>
    <template #add><button class="oc-block-content-blocks-add" type="button" @click="add">Add block</button></template>
  </OcBlockContentBlocks>
</template>
```

Blade:

```blade
{{-- Your own cards go in the default slot (the ol); the script at the end of the snippet comes along once per page. --}}
<x-oc::block.content-blocks>
  <x-slot:title>{{ $step->name }}</x-slot:title>
  <x-slot:meta>{{ $route->name }} · step {{ $step->position }} of {{ $route->steps_count }}</x-slot:meta>
  <x-slot:nav>
      <x-oc::button variant="ghost" size="sm" icon aria-label="Previous step"><x-oc::webicon name="mdi:chevron-left" /></x-oc::button>
      <x-oc::button variant="ghost" size="sm" icon aria-label="Next step"><x-oc::webicon name="mdi:chevron-right" /></x-oc::button>
  </x-slot:nav>
  <x-slot:actions>
      <x-oc::button variant="outline" size="sm"><x-oc::webicon name="mdi:eye-outline" /> Preview</x-oc::button>
      <x-oc::button size="sm">Save</x-oc::button>
  </x-slot:actions>
  {{-- the add row, its menu (data-add) and one template per type: the script adds a copy of the template --}}
  <x-slot:add>
      @php($types = [
          'text' => ['label' => 'Text', 'icon' => 'mdi:text', 'color' => null, 'body' => '<textarea class="oc-input" rows="3" aria-label="Text" placeholder="Write something for the reader"></textarea>'],
          'note' => ['label' => 'Note', 'icon' => 'mdi:alert-circle-outline', 'color' => 'var(--color-darkorange-95)', 'body' => '<textarea class="oc-input" rows="2" aria-label="Note text" placeholder="Something the reader must not miss"></textarea>'],
          'link' => ['label' => 'Link', 'icon' => 'mdi:link-variant', 'color' => 'var(--color-indigo-60)', 'body' => '<div class="oc-block-content-blocks-row"><input class="oc-input" aria-label="Button text" placeholder="Button text"><input class="oc-input" type="url" aria-label="Web address" placeholder="https://"></div>'],
      ])
      <div class="oc-block-content-blocks-foot">
          <button class="oc-block-content-blocks-add" type="button" popovertarget="oc-cblocks-addmenu"><x-oc::webicon name="mdi:plus" /> Add block</button>
          <div class="oc-dropdown-menu" id="oc-cblocks-addmenu" popover>
              @foreach ($types as $type => $t)
                  <button class="oc-dropdown-item" type="button" data-add="{{ $type }}" popovertarget="oc-cblocks-addmenu" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><x-oc::webicon :name="$t['icon']" /></span>{{ $t['label'] }}</button>
              @endforeach
          </div>
      </div>
      @foreach ($types as $type => $t)
          <template class="oc-block-content-blocks-template" data-type="{{ $type }}">
              <li class="oc-block-content-blocks-item">
                  <button class="oc-sortable-row-grip" type="button" aria-label="Move {{ $t['label'] }}" aria-pressed="false"></button>
                  <details class="oc-block-content-blocks-card" open>
                      <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" @if ($t['color']) style="--oc-block-type-color: {{ $t['color'] }}" @endif><x-oc::webicon :name="$t['icon']" />{{ $t['label'] }}</span><span class="oc-block-content-blocks-peek">Empty</span></summary>
                      <div class="oc-block-content-blocks-body">{!! $t['body'] !!}</div>
                  </details>
                  <div class="oc-block-content-blocks-tools">
                      <x-oc::button variant="ghost" size="sm" icon data-action="up" aria-label="Move {{ $t['label'] }} up"><x-oc::webicon name="mdi:arrow-up" /></x-oc::button>
                      <x-oc::button variant="ghost" size="sm" icon data-action="down" aria-label="Move {{ $t['label'] }} down"><x-oc::webicon name="mdi:arrow-down" /></x-oc::button>
                      <x-oc::button variant="ghost" size="sm" icon data-action="remove" aria-label="Remove {{ $t['label'] }}"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button>
                  </div>
              </li>
          </template>
      @endforeach
  </x-slot:add>
  @foreach ($step->blocks as $block)
    <li class="oc-block-content-blocks-item" data-id="{{ $block->id }}">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move {{ $block->label }}" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card" @if ($loop->first) open @endif>
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type">{{ $block->label }}</span><span class="oc-block-content-blocks-peek">{{ $block->peek }}</span></summary>
        <div class="oc-block-content-blocks-body">@include('blocks.edit.'.$block->type, ['block' => $block])</div>
      </details>
      <div class="oc-block-content-blocks-tools">{{-- data-action="up" | "down" | "remove" buttons as in the HTML --}}</div>
    </li>
  @endforeach
</x-oc::block.content-blocks>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class StepBlocks extends Component
{
    public array $blocks = [
        ['id' => 'b1', 'type' => 'Text', 'peek' => 'Walk to the old gate and look up at the clock.', 'text' => 'Walk to the old gate and look up at the clock.'],
        ['id' => 'b2', 'type' => 'Note', 'peek' => 'Mind the traffic.', 'text' => 'Mind the traffic.'],
    ];

    public function move(string $id, int $step): void
    {
        $from = array_search($id, array_column($this->blocks, 'id'), true);
        $to = $from === false ? false : $from + $step;
        if ($to === false || ! isset($this->blocks[$to])) {
            return;
        }
        [$this->blocks[$from], $this->blocks[$to]] = [$this->blocks[$to], $this->blocks[$from]];
    }

    public function remove(string $id): void
    {
        $this->blocks = array_values(array_filter($this->blocks, fn ($b) => $b['id'] !== $id));
    }

    public function save(): void
    {
        // $this->step->blocks()->sync(...)
    }

    public function render()
    {
        return view('livewire.step-blocks');
    }
}

{{-- resources/views/livewire/step-blocks.blade.php --}}
<div>
    <x-oc::block.content-blocks>
        <x-slot:title>Step 3 · Old gate</x-slot:title>
        <x-slot:meta>Route 1 · step 3 of 8 · {{ count($blocks) }} blocks</x-slot:meta>
        <x-slot:nav>
            <x-oc::button variant="ghost" size="sm" icon aria-label="Previous step"><x-oc::webicon name="mdi:chevron-left" /></x-oc::button>
            <x-oc::button variant="ghost" size="sm" icon aria-label="Next step"><x-oc::webicon name="mdi:chevron-right" /></x-oc::button>
        </x-slot:nav>
        <x-slot:actions><x-oc::button size="sm" wire:click="save">Save</x-oc::button></x-slot:actions>
        {{-- the add row, its menu (data-add) and one template per type: the script adds a copy of the template --}}
        <x-slot:add>
            @php($types = [
                'text' => ['label' => 'Text', 'icon' => 'mdi:text', 'color' => null, 'body' => '<textarea class="oc-input" rows="3" aria-label="Text" placeholder="Write something for the reader"></textarea>'],
                'note' => ['label' => 'Note', 'icon' => 'mdi:alert-circle-outline', 'color' => 'var(--color-darkorange-95)', 'body' => '<textarea class="oc-input" rows="2" aria-label="Note text" placeholder="Something the reader must not miss"></textarea>'],
                'link' => ['label' => 'Link', 'icon' => 'mdi:link-variant', 'color' => 'var(--color-indigo-60)', 'body' => '<div class="oc-block-content-blocks-row"><input class="oc-input" aria-label="Button text" placeholder="Button text"><input class="oc-input" type="url" aria-label="Web address" placeholder="https://"></div>'],
            ])
            <div class="oc-block-content-blocks-foot">
                <button class="oc-block-content-blocks-add" type="button" popovertarget="oc-cblocks-addmenu"><x-oc::webicon name="mdi:plus" /> Add block</button>
                <div class="oc-dropdown-menu" id="oc-cblocks-addmenu" popover>
                    @foreach ($types as $type => $t)
                        <button class="oc-dropdown-item" type="button" data-add="{{ $type }}" popovertarget="oc-cblocks-addmenu" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true"><x-oc::webicon :name="$t['icon']" /></span>{{ $t['label'] }}</button>
                    @endforeach
                </div>
            </div>
            @foreach ($types as $type => $t)
                <template class="oc-block-content-blocks-template" data-type="{{ $type }}">
                    <li class="oc-block-content-blocks-item">
                        <button class="oc-sortable-row-grip" type="button" aria-label="Move {{ $t['label'] }}" aria-pressed="false"></button>
                        <details class="oc-block-content-blocks-card" open>
                            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" @if ($t['color']) style="--oc-block-type-color: {{ $t['color'] }}" @endif><x-oc::webicon :name="$t['icon']" />{{ $t['label'] }}</span><span class="oc-block-content-blocks-peek">Empty</span></summary>
                            <div class="oc-block-content-blocks-body">{!! $t['body'] !!}</div>
                        </details>
                        <div class="oc-block-content-blocks-tools">
                            <x-oc::button variant="ghost" size="sm" icon data-action="up" aria-label="Move {{ $t['label'] }} up"><x-oc::webicon name="mdi:arrow-up" /></x-oc::button>
                            <x-oc::button variant="ghost" size="sm" icon data-action="down" aria-label="Move {{ $t['label'] }} down"><x-oc::webicon name="mdi:arrow-down" /></x-oc::button>
                            <x-oc::button variant="ghost" size="sm" icon data-action="remove" aria-label="Remove {{ $t['label'] }}"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button>
                        </div>
                    </li>
                </template>
            @endforeach
        </x-slot:add>
        @foreach ($blocks as $i => $block)
            <li class="oc-block-content-blocks-item" data-id="{{ $block['id'] }}" wire:key="{{ $block['id'] }}">
                <span class="oc-sortable-row-grip" aria-hidden="true"></span>
                <details class="oc-block-content-blocks-card" @if ($loop->first) open @endif>
                    <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type">{{ $block['type'] }}</span><span class="oc-block-content-blocks-peek">{{ $block['peek'] }}</span></summary>
                    <div class="oc-block-content-blocks-body">
                        <textarea class="oc-input" rows="3" aria-label="{{ $block['type'] }}" wire:model.blur="blocks.{{ $i }}.text"></textarea>
                    </div>
                </details>
                <div class="oc-block-content-blocks-tools">
                    <x-oc::button variant="ghost" size="sm" icon aria-label="Move {{ $block['type'] }} up" wire:click="move('{{ $block['id'] }}', -1)" :disabled="$loop->first"><x-oc::webicon name="mdi:arrow-up" /></x-oc::button>
                    <x-oc::button variant="ghost" size="sm" icon aria-label="Move {{ $block['type'] }} down" wire:click="move('{{ $block['id'] }}', 1)" :disabled="$loop->last"><x-oc::webicon name="mdi:arrow-down" /></x-oc::button>
                    <x-oc::button variant="ghost" size="sm" icon aria-label="Remove {{ $block['type'] }}" wire:click="remove('{{ $block['id'] }}')"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button>
                </div>
            </li>
        @endforeach
    </x-oc::block.content-blocks>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:alert-circle-outline mdi:arrow-down mdi:arrow-up mdi:chevron-left mdi:chevron-right mdi:eye-outline mdi:help-circle-outline mdi:image-outline mdi:link-variant mdi:plus mdi:text mdi:timer-outline mdi:trash-can-outline --out icons.blood
// Icons inside <template> are drawn by the iconify-icon script, as in the HTML.
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-content-blocks" aria-labelledby="oc-cblocks-title">
      <div class="oc-block-content-blocks-bar">
        <div class="oc-block-content-blocks-nav">
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" aria-label="Previous step">${my_app.icons.webicon("mdi:chevron-left")}</button>
          <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" aria-label="Next step">${my_app.icons.webicon("mdi:chevron-right")}</button>
        </div>
        <div class="oc-block-content-blocks-heading">
          <h2 class="oc-block-content-blocks-title" id="oc-cblocks-title">Step 3 · Old gate</h2>
          <p class="oc-block-content-blocks-meta">Route 1 · step 3 of 8 · 5 blocks</p>
        </div>
        <div class="oc-block-content-blocks-actions">
          <button class="oc-btn oc-btn--outline oc-btn--sm" type="button">${my_app.icons.webicon("mdi:eye-outline")} Preview</button>
          <button class="oc-btn oc-btn--sm" type="button">Save</button>
        </div>
      </div>

      <ol class="oc-block-content-blocks-list" aria-label="Blocks of this step">
        <li class="oc-block-content-blocks-item" data-id="b1">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Text" aria-pressed="false"></button>
          <details class="oc-block-content-blocks-card" open>
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type">${my_app.icons.webicon("mdi:text")}Text</span><span class="oc-block-content-blocks-peek">Walk to the old gate and look up at the clock.</span></summary>
            <div class="oc-block-content-blocks-body">
              <label class="oc-visually-hidden" for="oc-cblocks-text">Text</label>
              <textarea class="oc-input" id="oc-cblocks-text" rows="3">Walk to the old gate and look up at the clock. The gate is older than the town hall.</textarea>
            </div>
          </details>
          <div class="oc-block-content-blocks-tools">
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Text up" disabled>${my_app.icons.webicon("mdi:arrow-up")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Text down">${my_app.icons.webicon("mdi:arrow-down")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Text">${my_app.icons.webicon("mdi:trash-can-outline")}</button>
          </div>
        </li>
        <li class="oc-block-content-blocks-item" data-id="b2">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Image" aria-pressed="false"></button>
          <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-teal-60)">${my_app.icons.webicon("mdi:image-outline")}Image</span><span class="oc-block-content-blocks-peek">old-gate.jpg · 1600 × 1000</span></summary>
            <div class="oc-block-content-blocks-body">
              <label class="oc-dropzone">
                <input type="file" accept="image/*">
                <span><strong>Drop a photo here</strong> or click to choose</span>
                <span class="oc-dropzone-hint">JPG, PNG or WebP, up to 5 MB</span>
              </label>
            </div>
          </details>
          <div class="oc-block-content-blocks-tools">
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Image up">${my_app.icons.webicon("mdi:arrow-up")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Image down">${my_app.icons.webicon("mdi:arrow-down")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Image">${my_app.icons.webicon("mdi:trash-can-outline")}</button>
          </div>
        </li>
        <li class="oc-block-content-blocks-item" data-id="b3">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Question" aria-pressed="false"></button>
          <details class="oc-block-content-blocks-card" open>
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-purple-60)">${my_app.icons.webicon("mdi:help-circle-outline")}Question</span><span class="oc-block-content-blocks-peek">In which year was the gate built?</span></summary>
            <div class="oc-block-content-blocks-body">
              <div class="oc-field">
                <label class="oc-field-label" for="oc-cblocks-q">Question</label>
                <input class="oc-input" id="oc-cblocks-q" value="In which year was the gate built?">
              </div>
              <fieldset class="oc-block-content-blocks-answers">
                <legend class="oc-field-label">Answers (pick the letter of the right one)</legend>
                <div class="oc-block-content-blocks-answer"><label class="oc-block-content-blocks-letter"><input type="radio" name="oc-cblocks-right" value="a" aria-label="A is the right answer">A</label><input class="oc-input" value="1890" aria-label="Answer A"></div>
                <div class="oc-block-content-blocks-answer"><label class="oc-block-content-blocks-letter"><input type="radio" name="oc-cblocks-right" value="b" aria-label="B is the right answer" checked>B</label><input class="oc-input" value="1910" aria-label="Answer B"></div>
                <div class="oc-block-content-blocks-answer"><label class="oc-block-content-blocks-letter"><input type="radio" name="oc-cblocks-right" value="c" aria-label="C is the right answer">C</label><input class="oc-input" value="1930" aria-label="Answer C"></div>
              </fieldset>
            </div>
          </details>
          <div class="oc-block-content-blocks-tools">
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Question up">${my_app.icons.webicon("mdi:arrow-up")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Question down">${my_app.icons.webicon("mdi:arrow-down")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Question">${my_app.icons.webicon("mdi:trash-can-outline")}</button>
          </div>
        </li>
        <li class="oc-block-content-blocks-item" data-id="b4">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Note" aria-pressed="false"></button>
          <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-darkorange-95)">${my_app.icons.webicon("mdi:alert-circle-outline")}Note</span><span class="oc-block-content-blocks-peek">Warning · Mind the traffic at the crossing.</span></summary>
            <div class="oc-block-content-blocks-body">
              <div class="oc-segmented oc-segmented--sm" role="radiogroup" aria-label="Tone">
                <label class="oc-segmented-item"><input type="radio" name="oc-cblocks-tone" value="info"> Info</label>
                <label class="oc-segmented-item"><input type="radio" name="oc-cblocks-tone" value="warning" checked> Warning</label>
                <label class="oc-segmented-item"><input type="radio" name="oc-cblocks-tone" value="success"> Success</label>
              </div>
              <label class="oc-visually-hidden" for="oc-cblocks-note">Note text</label>
              <textarea class="oc-input" id="oc-cblocks-note" rows="2">Mind the traffic at the crossing.</textarea>
            </div>
          </details>
          <div class="oc-block-content-blocks-tools">
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Note up">${my_app.icons.webicon("mdi:arrow-up")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Note down">${my_app.icons.webicon("mdi:arrow-down")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Note">${my_app.icons.webicon("mdi:trash-can-outline")}</button>
          </div>
        </li>
        <li class="oc-block-content-blocks-item" data-id="b5">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Countdown" aria-pressed="false"></button>
          <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-crimson-70)">${my_app.icons.webicon("mdi:timer-outline")}Countdown</span><span class="oc-block-content-blocks-peek">90 seconds · Time left</span></summary>
            <div class="oc-block-content-blocks-body">
              <div class="oc-block-content-blocks-row">
                <div class="oc-field"><label class="oc-field-label" for="oc-cblocks-sec">Seconds</label><input class="oc-input" id="oc-cblocks-sec" type="number" min="5" max="3600" step="5" value="90"></div>
                <div class="oc-field"><label class="oc-field-label" for="oc-cblocks-label">Label</label><input class="oc-input" id="oc-cblocks-label" value="Time left"></div>
              </div>
              <p class="oc-block-content-blocks-hint">Starts when the step opens. It is shown to the reader only.</p>
            </div>
          </details>
          <div class="oc-block-content-blocks-tools">
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Countdown up">${my_app.icons.webicon("mdi:arrow-up")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Countdown down" disabled>${my_app.icons.webicon("mdi:arrow-down")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Countdown">${my_app.icons.webicon("mdi:trash-can-outline")}</button>
          </div>
        </li>
      </ol>

      <div class="oc-block-content-blocks-foot">
        <button class="oc-block-content-blocks-add" type="button" popovertarget="oc-cblocks-addmenu">${my_app.icons.webicon("mdi:plus")} Add block</button>
        <div class="oc-dropdown-menu" id="oc-cblocks-addmenu" popover>
          <button class="oc-dropdown-item" type="button" data-add="text" popovertarget="oc-cblocks-addmenu" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:text")}</span>Text</button>
          <button class="oc-dropdown-item" type="button" data-add="note" popovertarget="oc-cblocks-addmenu" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:alert-circle-outline")}</span>Note</button>
          <button class="oc-dropdown-item" type="button" data-add="link" popovertarget="oc-cblocks-addmenu" popovertargetaction="hide"><span class="oc-dropdown-icon" aria-hidden="true">${my_app.icons.webicon("mdi:link-variant")}</span>Link</button>
        </div>
      </div>

      <template class="oc-block-content-blocks-template" data-type="text">
        <li class="oc-block-content-blocks-item">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Text" aria-pressed="false"></button>
          <details class="oc-block-content-blocks-card" open>
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><iconify-icon icon="mdi:text" aria-hidden="true"></iconify-icon>Text</span><span class="oc-block-content-blocks-peek">Empty</span></summary>
            <div class="oc-block-content-blocks-body"><textarea class="oc-input" rows="3" aria-label="Text" placeholder="Write something for the reader"></textarea></div>
          </details>
          <div class="oc-block-content-blocks-tools">
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Text up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Text down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Text"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
          </div>
        </li>
      </template>
      <template class="oc-block-content-blocks-template" data-type="note">
        <li class="oc-block-content-blocks-item">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Note" aria-pressed="false"></button>
          <details class="oc-block-content-blocks-card" open>
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-darkorange-95)"><iconify-icon icon="mdi:alert-circle-outline" aria-hidden="true"></iconify-icon>Note</span><span class="oc-block-content-blocks-peek">Empty</span></summary>
            <div class="oc-block-content-blocks-body"><textarea class="oc-input" rows="2" aria-label="Note text" placeholder="Something the reader must not miss"></textarea></div>
          </details>
          <div class="oc-block-content-blocks-tools">
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Note up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Note down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Note"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
          </div>
        </li>
      </template>
      <template class="oc-block-content-blocks-template" data-type="link">
        <li class="oc-block-content-blocks-item">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Link" aria-pressed="false"></button>
          <details class="oc-block-content-blocks-card" open>
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type" style="--oc-block-type-color: var(--color-indigo-60)"><iconify-icon icon="mdi:link-variant" aria-hidden="true"></iconify-icon>Link</span><span class="oc-block-content-blocks-peek">Empty</span></summary>
            <div class="oc-block-content-blocks-body"><div class="oc-block-content-blocks-row"><input class="oc-input" aria-label="Button text" placeholder="Button text"><input class="oc-input" type="url" aria-label="Web address" placeholder="https://"></div></div>
          </details>
          <div class="oc-block-content-blocks-tools">
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Link up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Link down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Link"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
          </div>
        </li>
      </template>
      <p class="oc-block-content-blocks-status oc-visually-hidden" aria-live="polite"></p>
    </section>
    <script>
      // Optional: move (buttons, drag, keyboard on the grip), remove and add blocks in every .oc-block-content-blocks.
      document.querySelectorAll(".oc-block-content-blocks").forEach((root) => {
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
          say(`$${label(li)}: position $${to + 1} of $${all.length}`);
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
            say(`$${label(li)} removed`);
            (next?.querySelector("summary") || root.querySelector(".oc-block-content-blocks-add"))?.focus();
          } else if (btn.dataset.add) {
            const tpl = root.querySelector(`template[data-type="$${btn.dataset.add}"]`);
            if (!tpl) return;
            const li = tpl.content.firstElementChild.cloneNode(true);
            li.dataset.id = `new-$${Date.now()}`;
            list.append(li);
            changed("add", li);
            say(`$${label(li)} added`);
            li.querySelector("textarea, input")?.focus();
          } else if (btn.classList.contains("oc-sortable-row-grip")) {
            btn.setAttribute("aria-pressed", String(btn.getAttribute("aria-pressed") !== "true"));
            if (btn.getAttribute("aria-pressed") === "true") say(`$${label(li)} picked up. Use the arrow keys, then Enter.`);
          }
        });
        root.addEventListener("keydown", (e) => {
          const grip = e.target.closest('.oc-sortable-row-grip[aria-pressed="true"]');
          if (!grip) return;
          const li = grip.closest(".oc-block-content-blocks-item");
          if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); move(li, items().indexOf(li) + (e.key === "ArrowUp" ? -1 : 1), grip); }
          else if (e.key === "Escape" || e.key === "Enter" || e.key === " ") { e.preventDefault(); grip.setAttribute("aria-pressed", "false"); say(`$${label(li)} dropped`); }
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
    </script>
    """
}
```

### Fixed places, problems and a drop from the drawer

Some blocks have a fixed place: the arrival text stays first, the way to the next step stays last. `pinned` shows a pin instead of the grip, leaves out the move buttons, and no move or drop pushes such a block away (Question cannot move up, Image cannot move down). A block your check found a problem in gets `issue="error"` or `"warning"`: the card edge takes that color, also while closed, and `issues` puts the number in the head. With `acceptDrop` (a drag type such as `application/x-block`) a new block dragged in from the [type picker](./type-picker.md#action) shows the same drop line, and `onDropNew(data, index)` gets it.

#### Content blocks - fixed places and problems

HTML:

```html
<section class="oc-block-content-blocks" aria-labelledby="oc-cblocks-pin-title">
  <div class="oc-block-content-blocks-bar">
    <div class="oc-block-content-blocks-heading">
      <h2 class="oc-block-content-blocks-title" id="oc-cblocks-pin-title">Step 3 · Old gate</h2>
      <p class="oc-block-content-blocks-meta">4 blocks · 2 problems</p>
    </div>
  </div>
  <ol class="oc-block-content-blocks-list" aria-label="Blocks">
    <li class="oc-block-content-blocks-item" data-id="p1">
      <span class="oc-block-content-blocks-pin" role="img" aria-label="Arrival stays in its place"></span>
      <details class="oc-block-content-blocks-card">
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><iconify-icon icon="mdi:map-marker-outline" aria-hidden="true"></iconify-icon>Arrival</span><span class="oc-block-content-blocks-peek">You are at the old gate.</span></summary>
        <div class="oc-block-content-blocks-body"><p class="m-0">You are at the old gate.</p></div>
      </details>
      <div class="oc-block-content-blocks-tools">
        
      </div>
    </li>
    <li class="oc-block-content-blocks-item" data-id="p2" data-issue="error">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Question" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card">
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><iconify-icon icon="mdi:help-circle-outline" aria-hidden="true"></iconify-icon>Question</span><span class="oc-block-content-blocks-peek">Which year is on the clock?</span><span class="oc-block-content-blocks-count" role="img" aria-label="2 errors">2</span></summary>
        <div class="oc-block-content-blocks-body"><p class="m-0">Which year is on the clock?</p></div>
      </details>
      <div class="oc-block-content-blocks-tools">
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Question up" disabled><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Question down"><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Question"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div>
    </li>
    <li class="oc-block-content-blocks-item" data-id="p3" data-issue="warning">
      <button class="oc-sortable-row-grip" type="button" aria-label="Move Image" aria-pressed="false"></button>
      <details class="oc-block-content-blocks-card">
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><iconify-icon icon="mdi:image-outline" aria-hidden="true"></iconify-icon>Image</span><span class="oc-block-content-blocks-peek">The gate seen from the square</span><span class="oc-block-content-blocks-count" role="img" aria-label="1 warning">1</span></summary>
        <div class="oc-block-content-blocks-body"><p class="m-0">The gate seen from the square</p></div>
      </details>
      <div class="oc-block-content-blocks-tools">
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Image up"><iconify-icon icon="mdi:arrow-up" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Image down" disabled><iconify-icon icon="mdi:arrow-down" aria-hidden="true"></iconify-icon></button>
        <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Image"><iconify-icon icon="mdi:trash-can-outline" aria-hidden="true"></iconify-icon></button>
      </div>
    </li>
    <li class="oc-block-content-blocks-item" data-id="p4">
      <span class="oc-block-content-blocks-pin" role="img" aria-label="Next step stays in its place"></span>
      <details class="oc-block-content-blocks-card">
        <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><iconify-icon icon="mdi:flag-checkered" aria-hidden="true"></iconify-icon>Next step</span><span class="oc-block-content-blocks-peek">Walk on to the town hall.</span></summary>
        <div class="oc-block-content-blocks-body"><p class="m-0">Walk on to the town hall.</p></div>
      </details>
      <div class="oc-block-content-blocks-tools">
        
      </div>
    </li>
  </ol>
</section>
```

React:

```tsx
import { useState } from "react";
import { BlockContentBlocks, type ContentBlockItem } from "@birdycom/omniaui-react";

export function Example() {
  // pinned: a fixed place (a pin, no move buttons); locked: no remove button; issue + issues: your check's result
  const [blocks, setBlocks] = useState<ContentBlockItem[]>([
    { id: "p1", type: "Arrival", icon: "mdi:map-marker-outline", peek: "You are at the old gate.", content: <p className="m-0">You are at the old gate.</p>, pinned: true, locked: true },
    { id: "p2", type: "Question", icon: "mdi:help-circle-outline", peek: "Which year is on the clock?", content: <p className="m-0">Which year is on the clock?</p>, issue: "error", issues: 2 },
    { id: "p3", type: "Image", icon: "mdi:image-outline", peek: "The gate seen from the square", content: <p className="m-0">The gate seen from the square</p>, issue: "warning", issues: 1 },
    { id: "p4", type: "Next step", icon: "mdi:flag-checkered", peek: "Walk on to the town hall.", content: <p className="m-0">Walk on to the town hall.</p>, pinned: true, locked: true },
  ]);
  const moveBlock = (id: string, to: number) => setBlocks((list) => {
    const next = list.filter((b) => b.id !== id);
    next.splice(to, 0, list.find((b) => b.id === id)!);
    return next;
  });
  const addBlock = (type: string, index: number) => setBlocks((list) => {
    const next = [...list];
    next.splice(index, 0, { id: `n${Date.now()}`, type, content: <p className="m-0">New {type}</p>, open: true });
    return next;
  });

  return (
    <BlockContentBlocks
      title="Step 3 · Old gate"
      meta="4 blocks · 2 problems"
      items={blocks}
      onMove={moveBlock}
      onRemove={(id) => setBlocks((list) => list.filter((b) => b.id !== id))}
      acceptDrop="application/x-block"
      onDropNew={addBlock}
    />
  );
}
```

Vue:

```vue
<script setup lang="ts">
import { ref } from "vue";
import { OcBlockContentBlocks, type ContentBlockItem } from "@birdycom/omniaui-vue";

// pinned: a fixed place (a pin, no move buttons); locked: no remove button; issue + issues: your check's result
const blocks = ref<ContentBlockItem[]>([
  { id: "p1", type: "Arrival", icon: "mdi:map-marker-outline", peek: "You are at the old gate.", pinned: true, locked: true },
  { id: "p2", type: "Question", icon: "mdi:help-circle-outline", peek: "Which year is on the clock?", issue: "error", issues: 2 },
  { id: "p3", type: "Image", icon: "mdi:image-outline", peek: "The gate seen from the square", issue: "warning", issues: 1 },
  { id: "p4", type: "Next step", icon: "mdi:flag-checkered", peek: "Walk on to the town hall.", pinned: true, locked: true },
]);
function moveBlock(id: string, to: number) {
  const item = blocks.value.find((b) => b.id === id)!;
  blocks.value = blocks.value.filter((b) => b.id !== id);
  blocks.value.splice(to, 0, item);
}
function addBlock(type: string, index: number) {
  blocks.value.splice(index, 0, { id: `n${Date.now()}`, type, open: true });
}
</script>

<template>
  <OcBlockContentBlocks title="Step 3 · Old gate" meta="4 blocks · 2 problems" :items="blocks" accept-drop="application/x-block"
    @move="moveBlock" @remove="(id) => (blocks = blocks.filter((b) => b.id !== id))" @drop-new="addBlock">
    <template #block="{ item }"><p class="m-0">{{ item.peek }}</p></template>
  </OcBlockContentBlocks>
</template>
```

Blade:

```blade
{{-- the slot holds your own <li> cards; the snippet script moves and removes them (data-action) and fires "oc-content-blocks-change" --}}
<x-oc::block.content-blocks title-id="oc-cblocks-pin-title">
    <x-slot:title>Step 3 · Old gate</x-slot:title>
    <x-slot:meta>4 blocks · 2 problems</x-slot:meta>
    <li class="oc-block-content-blocks-item" data-id="p1">
        <span class="oc-block-content-blocks-pin" role="img" aria-label="Arrival stays in its place"></span>
        <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><x-oc::webicon name="mdi:map-marker-outline" />Arrival</span><span class="oc-block-content-blocks-peek">You are at the old gate.</span></summary>
            <div class="oc-block-content-blocks-body"><p class="m-0">You are at the old gate.</p></div>
        </details>
        <div class="oc-block-content-blocks-tools"></div>
    </li>
    <li class="oc-block-content-blocks-item" data-id="p2" data-issue="error">
        <button class="oc-sortable-row-grip" type="button" aria-label="Move Question" aria-pressed="false"></button>
        <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><x-oc::webicon name="mdi:help-circle-outline" />Question</span><span class="oc-block-content-blocks-peek">Which year is on the clock?</span><span class="oc-block-content-blocks-count" role="img" aria-label="2 errors">2</span></summary>
            <div class="oc-block-content-blocks-body"><p class="m-0">Which year is on the clock?</p></div>
        </details>
        <div class="oc-block-content-blocks-tools">
            <x-oc::button variant="ghost" size="sm" icon data-action="up" aria-label="Move Question up" disabled><x-oc::webicon name="mdi:arrow-up" /></x-oc::button>
            <x-oc::button variant="ghost" size="sm" icon data-action="down" aria-label="Move Question down"><x-oc::webicon name="mdi:arrow-down" /></x-oc::button>
            <x-oc::button variant="ghost" size="sm" icon data-action="remove" aria-label="Remove Question"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button>
        </div>
    </li>
    <li class="oc-block-content-blocks-item" data-id="p3" data-issue="warning">
        <button class="oc-sortable-row-grip" type="button" aria-label="Move Image" aria-pressed="false"></button>
        <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><x-oc::webicon name="mdi:image-outline" />Image</span><span class="oc-block-content-blocks-peek">The gate seen from the square</span><span class="oc-block-content-blocks-count" role="img" aria-label="1 warning">1</span></summary>
            <div class="oc-block-content-blocks-body"><p class="m-0">The gate seen from the square</p></div>
        </details>
        <div class="oc-block-content-blocks-tools">
            <x-oc::button variant="ghost" size="sm" icon data-action="up" aria-label="Move Image up"><x-oc::webicon name="mdi:arrow-up" /></x-oc::button>
            <x-oc::button variant="ghost" size="sm" icon data-action="down" aria-label="Move Image down" disabled><x-oc::webicon name="mdi:arrow-down" /></x-oc::button>
            <x-oc::button variant="ghost" size="sm" icon data-action="remove" aria-label="Remove Image"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button>
        </div>
    </li>
    <li class="oc-block-content-blocks-item" data-id="p4">
        <span class="oc-block-content-blocks-pin" role="img" aria-label="Next step stays in its place"></span>
        <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><x-oc::webicon name="mdi:flag-checkered" />Next step</span><span class="oc-block-content-blocks-peek">Walk on to the town hall.</span></summary>
            <div class="oc-block-content-blocks-body"><p class="m-0">Walk on to the town hall.</p></div>
        </details>
        <div class="oc-block-content-blocks-tools"></div>
    </li>
</x-oc::block.content-blocks>
```

Livewire:

```livewire
<?php

namespace App\Livewire;

use Livewire\Component;

class ContentBlocksFixedPlacesAndProblems extends Component
{
    public function render()
    {
        return view('livewire.content-blocks-fixed-places-and-problems');
    }
}

{{-- resources/views/livewire/content-blocks-fixed-places-and-problems.blade.php --}}
<div>
    {{-- the slot holds your own <li> cards; the snippet script moves and removes them (data-action) and fires "oc-content-blocks-change" --}}
    <x-oc::block.content-blocks title-id="oc-cblocks-pin-title">
        <x-slot:title>Step 3 · Old gate</x-slot:title>
        <x-slot:meta>4 blocks · 2 problems</x-slot:meta>
        <li class="oc-block-content-blocks-item" data-id="p1">
            <span class="oc-block-content-blocks-pin" role="img" aria-label="Arrival stays in its place"></span>
            <details class="oc-block-content-blocks-card">
                <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><x-oc::webicon name="mdi:map-marker-outline" />Arrival</span><span class="oc-block-content-blocks-peek">You are at the old gate.</span></summary>
                <div class="oc-block-content-blocks-body"><p class="m-0">You are at the old gate.</p></div>
            </details>
            <div class="oc-block-content-blocks-tools"></div>
        </li>
        <li class="oc-block-content-blocks-item" data-id="p2" data-issue="error">
            <button class="oc-sortable-row-grip" type="button" aria-label="Move Question" aria-pressed="false"></button>
            <details class="oc-block-content-blocks-card">
                <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><x-oc::webicon name="mdi:help-circle-outline" />Question</span><span class="oc-block-content-blocks-peek">Which year is on the clock?</span><span class="oc-block-content-blocks-count" role="img" aria-label="2 errors">2</span></summary>
                <div class="oc-block-content-blocks-body"><p class="m-0">Which year is on the clock?</p></div>
            </details>
            <div class="oc-block-content-blocks-tools">
                <x-oc::button variant="ghost" size="sm" icon data-action="up" aria-label="Move Question up" disabled><x-oc::webicon name="mdi:arrow-up" /></x-oc::button>
                <x-oc::button variant="ghost" size="sm" icon data-action="down" aria-label="Move Question down"><x-oc::webicon name="mdi:arrow-down" /></x-oc::button>
                <x-oc::button variant="ghost" size="sm" icon data-action="remove" aria-label="Remove Question"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button>
            </div>
        </li>
        <li class="oc-block-content-blocks-item" data-id="p3" data-issue="warning">
            <button class="oc-sortable-row-grip" type="button" aria-label="Move Image" aria-pressed="false"></button>
            <details class="oc-block-content-blocks-card">
                <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><x-oc::webicon name="mdi:image-outline" />Image</span><span class="oc-block-content-blocks-peek">The gate seen from the square</span><span class="oc-block-content-blocks-count" role="img" aria-label="1 warning">1</span></summary>
                <div class="oc-block-content-blocks-body"><p class="m-0">The gate seen from the square</p></div>
            </details>
            <div class="oc-block-content-blocks-tools">
                <x-oc::button variant="ghost" size="sm" icon data-action="up" aria-label="Move Image up"><x-oc::webicon name="mdi:arrow-up" /></x-oc::button>
                <x-oc::button variant="ghost" size="sm" icon data-action="down" aria-label="Move Image down" disabled><x-oc::webicon name="mdi:arrow-down" /></x-oc::button>
                <x-oc::button variant="ghost" size="sm" icon data-action="remove" aria-label="Remove Image"><x-oc::webicon name="mdi:trash-can-outline" /></x-oc::button>
            </div>
        </li>
        <li class="oc-block-content-blocks-item" data-id="p4">
            <span class="oc-block-content-blocks-pin" role="img" aria-label="Next step stays in its place"></span>
            <details class="oc-block-content-blocks-card">
                <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type"><x-oc::webicon name="mdi:flag-checkered" />Next step</span><span class="oc-block-content-blocks-peek">Walk on to the town hall.</span></summary>
                <div class="oc-block-content-blocks-body"><p class="m-0">Walk on to the town hall.</p></div>
            </details>
            <div class="oc-block-content-blocks-tools"></div>
        </li>
    </x-oc::block.content-blocks>
</div>
```

Blood:

```blood
// npx -p @birdycom/omniaui -p @iconify-json/mdi omniaui webicons mdi:arrow-down mdi:arrow-up mdi:flag-checkered mdi:help-circle-outline mdi:image-outline mdi:map-marker-outline mdi:trash-can-outline --out icons.blood
pub fn example() -> html.Html {
    html"""
    <section class="oc-block-content-blocks" aria-labelledby="oc-cblocks-pin-title">
      <div class="oc-block-content-blocks-bar">
        <div class="oc-block-content-blocks-heading">
          <h2 class="oc-block-content-blocks-title" id="oc-cblocks-pin-title">Step 3 · Old gate</h2>
          <p class="oc-block-content-blocks-meta">4 blocks · 2 problems</p>
        </div>
      </div>
      <ol class="oc-block-content-blocks-list" aria-label="Blocks">
        <li class="oc-block-content-blocks-item" data-id="p1">
          <span class="oc-block-content-blocks-pin" role="img" aria-label="Arrival stays in its place"></span>
          <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type">${my_app.icons.webicon("mdi:map-marker-outline")}Arrival</span><span class="oc-block-content-blocks-peek">You are at the old gate.</span></summary>
            <div class="oc-block-content-blocks-body"><p class="m-0">You are at the old gate.</p></div>
          </details>
          <div class="oc-block-content-blocks-tools">

          </div>
        </li>
        <li class="oc-block-content-blocks-item" data-id="p2" data-issue="error">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Question" aria-pressed="false"></button>
          <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type">${my_app.icons.webicon("mdi:help-circle-outline")}Question</span><span class="oc-block-content-blocks-peek">Which year is on the clock?</span><span class="oc-block-content-blocks-count" role="img" aria-label="2 errors">2</span></summary>
            <div class="oc-block-content-blocks-body"><p class="m-0">Which year is on the clock?</p></div>
          </details>
          <div class="oc-block-content-blocks-tools">
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Question up" disabled>${my_app.icons.webicon("mdi:arrow-up")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Question down">${my_app.icons.webicon("mdi:arrow-down")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Question">${my_app.icons.webicon("mdi:trash-can-outline")}</button>
          </div>
        </li>
        <li class="oc-block-content-blocks-item" data-id="p3" data-issue="warning">
          <button class="oc-sortable-row-grip" type="button" aria-label="Move Image" aria-pressed="false"></button>
          <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type">${my_app.icons.webicon("mdi:image-outline")}Image</span><span class="oc-block-content-blocks-peek">The gate seen from the square</span><span class="oc-block-content-blocks-count" role="img" aria-label="1 warning">1</span></summary>
            <div class="oc-block-content-blocks-body"><p class="m-0">The gate seen from the square</p></div>
          </details>
          <div class="oc-block-content-blocks-tools">
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="up" aria-label="Move Image up">${my_app.icons.webicon("mdi:arrow-up")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="down" aria-label="Move Image down" disabled>${my_app.icons.webicon("mdi:arrow-down")}</button>
            <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" data-action="remove" aria-label="Remove Image">${my_app.icons.webicon("mdi:trash-can-outline")}</button>
          </div>
        </li>
        <li class="oc-block-content-blocks-item" data-id="p4">
          <span class="oc-block-content-blocks-pin" role="img" aria-label="Next step stays in its place"></span>
          <details class="oc-block-content-blocks-card">
            <summary class="oc-block-content-blocks-head"><span class="oc-block-content-blocks-type">${my_app.icons.webicon("mdi:flag-checkered")}Next step</span><span class="oc-block-content-blocks-peek">Walk on to the town hall.</span></summary>
            <div class="oc-block-content-blocks-body"><p class="m-0">Walk on to the town hall.</p></div>
          </details>
          <div class="oc-block-content-blocks-tools">

          </div>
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
npx omniaui add content-blocks
# React, Vue and Blade
npx omniaui add content-blocks -f react
npx omniaui add content-blocks -f vue
npx omniaui add content-blocks -f blade
```

## Reference

Styles live in `packages/blocks/src/parts/app-content-blocks.css`. Save the order from the `oc-content-blocks-change` event (`{ action, id, order }`) that the script fires on the frame.

| Class / attribute | Description |
| --- | --- |
| `.oc-block-content-blocks-pin` | A block with a fixed place: a pin where the grip is, no move buttons (`pinned`) |
| `.oc-block-content-blocks-item[data-issue=error\|warning]` + `.oc-block-content-blocks-count` | Problems in a block: card edge in that color, the number in the head (`issue`, `issues`) |
| `.oc-block-content-blocks-list.is-drop-target` | A new block from a drawer is being dragged over the list (`acceptDrop`, `onDropNew`); an empty list shows a dashed drop area |
| `.oc-block-content-blocks` | Frame. Container query: two fields side by side from 36rem, no peek text below 30rem |
| `.oc-block-content-blocks-bar` | Top bar: `-nav` (previous / next), `-heading` (`-title`, `-meta`) and `-actions` |
| `ol.oc-block-content-blocks-list` | The blocks |
| `li.oc-block-content-blocks-item[data-id]` | One block. States set by the script: `.is-dragging`, `.is-drop-before`, `.is-drop-after` |
| `.oc-sortable-row-grip` | Drag handle (the free sortable-row component). `aria-pressed="true"` = picked up with the keyboard |
| `details.oc-block-content-blocks-card` | The card; `open` shows the body |
| `summary.oc-block-content-blocks-head` | `-type` (icon + name; `--oc-block-type-color` tints the icon) and `-peek` (one line, only while closed) |
| `.oc-block-content-blocks-tools` | Buttons with `data-action="up"`, `"down"` or `"remove"` |
| `.oc-block-content-blocks-body` | Fields. Helpers: `-row` (two fields), `-answers` / `-answer` / `-letter` (radio = the right answer), `-hint` |
| `.oc-block-content-blocks-foot > .oc-block-content-blocks-add` | Dashed add row; here it opens a popover menu with `data-add="text"` items |
| `template.oc-block-content-blocks-template[data-type]` | Markup of a new block of that type (used by the script) |
| `.oc-block-content-blocks-status` | Live region: says what moved, for screen readers |

## Framework wrappers

The same markup and classes as React, Vue and Blade components. Their props follow the class modifiers on this page; see the source files below.

```html
<!-- React -->
import { BlockContentBlocks } from "@birdycom/omniaui-react";
<BlockContentBlocks />
<!-- Vue -->
import { OcBlockContentBlocks } from "@birdycom/omniaui-vue";
<OcBlockContentBlocks />
<!-- Laravel Blade -->
<x-oc::block.content-blocks />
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
| `packages/blocks/src/parts/app-content-blocks.css` | Styles |
| `packages/blocks/blocks/content-blocks.html` | Copy-paste markup |
| `packages/react/src/blocks/BlockContentBlocks.tsx` / `packages/vue/src/blocks/OcBlockContentBlocks.vue` | Wrappers |
| `resources/views/components/block/content-blocks.blade.php` | Laravel: `<x-oc::block.content-blocks>` |
