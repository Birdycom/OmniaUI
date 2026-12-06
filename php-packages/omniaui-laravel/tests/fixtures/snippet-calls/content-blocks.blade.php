<x-oc::block.content-blocks>
<x-slot:title>
Step 3 · Old gate
</x-slot:title>
<x-slot:meta>
Route 1 · step 3 of 8 · 5 blocks
</x-slot:meta>
<x-slot:actions>
      <button class="oc-btn oc-btn--outline oc-btn--sm" type="button"><iconify-icon icon="mdi:eye-outline" aria-hidden="true"></iconify-icon> Preview</button>
      <button class="oc-btn oc-btn--sm" type="button">Save</button>
</x-slot:actions>
<x-slot:nav>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" aria-label="Previous step"><iconify-icon icon="mdi:chevron-left" aria-hidden="true"></iconify-icon></button>
      <button class="oc-btn oc-btn--ghost oc-btn--icon oc-btn--sm" type="button" aria-label="Next step"><iconify-icon icon="mdi:chevron-right" aria-hidden="true"></iconify-icon></button>
</x-slot:nav>
<x-slot:add>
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
</x-slot:add>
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
</x-oc::block.content-blocks>
