{{-- OmniaUI block: type-picker - Gallery of content types to add (text, image, question, note, link, countdown, tip, video, code to scan), each card with a small real preview, picked by click or arrow keys. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     File: packages/blocks/blocks/type-picker.html | Map: head -> tools (search + category chips) -> fieldset of type cards -> empty line -> foot -> optional filter script
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-type-picker: Frame (container query: tools side by side from 40rem)
       .oc-block-type-picker-head / -title / -text: Heading and one line of help
       .oc-block-type-picker-tools: Search field (.oc-input-group--affix with .oc-block-type-picker-search) and category chips (.oc-chip-filter.oc-block-type-picker-cats, radios)
       .oc-block-type-picker-grid: fieldset (radiogroup) with the cards; equal heights in every row
       .oc-block-type-picker-item[data-category]: label around one radio (.oc-block-type-picker-input). States: :checked (primary frame + check mark), :focus-visible, :disabled (faded), [hidden] (filtered out)
       .oc-block-type-picker-preview: Small real preview (aria-hidden), parts .oc-block-type-picker-art-* (img, option, option--on, note, btn, time, bar, row, video, code)
       .oc-block-type-picker-name / -hint: Name and one short line
       .oc-block-type-picker-empty: Shown by the script when nothing matches
       .oc-block-type-picker-foot: Cancel / Add buttons
     Picking works without JavaScript (native radios). The script at the end only filters by search text and category; leave it out when your framework filters.
     Blade: <x-oc::block.type-picker> - attributes merge onto the root element. Written by hand (0.17.0), prop names as in the React block.
     Props: title, text, options (array of cards: value, label, hint, preview (Htmlable: a view or HtmlString),
       category, disabled, disabledReason, attributes (extra attributes on the radio, or in action mode on an available card:
       wire:click, data-*)), categories (array of
       ['value', 'label'], "All" first), value (picked value; default the first card that is not disabled), name (radio group),
       search (default true), search-label, all-label, category-label, type-label, empty-text, title-id,
       mode ('pick': radio cards | 'action': every card is a button, a click adds that type), draggable (action mode).
       The default slot replaces the cards, also in action mode.
     Blade slots (they win over the props; a plain string works too): title, text, footer (e.g. Cancel / Add buttons), default.
     0.18.0: no demo content without props or slots (no demo title, help line, categories, cards or buttons); like React the
       search field stays and the empty line shows when there are no cards; aria-labelledby only with a title.
       Written by hand (MANUAL in tools/build-blocks.mjs).
     0.18.1: without cards the empty line shows no-items-text ("No block types yet."); empty-text ("No block matches your
       search.") only shows when cards exist and the search or the category chips hide them all.
     0.18.1: attribute arrays (form, …Attributes, item attributes) go through Attrs::bag: values escaped (no
       attribute break-out with '"><script>'), names checked, href / src / action via Href::safe (no javascript:).
--}}
@props([
    'title' => null, 'text' => null, 'footer' => null, 'options' => null, 'categories' => null, 'value' => null, 'name' => null,
    'search' => null, 'searchLabel' => 'Search blocks', 'allLabel' => 'All', 'categoryLabel' => 'Category', 'typeLabel' => 'Block type',
    'emptyText' => 'No block matches your search.', 'noItemsText' => 'No block types yet.', 'mode' => 'pick', 'draggable' => false, 'titleId' => 'oc-picker-title',
])
@php
    $action = $mode === 'action';
    $cards = is_array($options);
    $useSearch = $search ?? true;
    $cats = is_array($categories) ? $categories : [];
    $group = $name ?? $titleId.'-type';
    $picked = $value ?? ($cards ? (collect($options)->first(fn ($o) => empty($o['disabled']))['value'] ?? null) : null);
    $bag = fn ($a) => \Omniacss\Laravel\Attrs::bag($a);
@endphp
<section {{ $attributes->merge(['class' => 'oc-block-type-picker'.($action ? ' oc-block-type-picker--action' : ''), 'aria-labelledby' => isset($title) && trim((string) $title) !== '' ? $titleId : null]) }}>
  <div class="oc-block-type-picker-head">
    @if (isset($title) && trim((string) $title) !== '')
    <h2 class="oc-block-type-picker-title" id="{{ $titleId }}">{{ $title }}</h2>
    @endif
    @if (isset($text) && $text !== false && trim((string) $text) !== '')
    <p class="oc-block-type-picker-text">{{ $text }}</p>
    @endif
  </div>
  @if ($useSearch || count($cats) > 0)
  <div class="oc-block-type-picker-tools">
    @if ($useSearch)
    <div class="oc-input-group oc-input-group--affix">
      <span class="oc-input-addon" aria-hidden="true"><x-oc::webicon name="mdi:magnify" bare fallback="iconify" /></span>
      <input class="oc-input oc-block-type-picker-search" type="search" placeholder="{{ $searchLabel }}" aria-label="{{ $searchLabel }}">
    </div>
    @endif
    @if (count($cats) > 0)
    <fieldset class="oc-chip-filter oc-chip-filter--sm oc-block-type-picker-cats" aria-label="{{ $categoryLabel }}">
      @foreach ([['value' => 'all', 'label' => $allLabel], ...$cats] as $c)
      <label class="oc-chip-filter-item"><input type="radio" name="{{ $group }}-cat" value="{{ $c['value'] }}" @checked($loop->first)> {{ $c['label'] }}</label>
      @endforeach
    </fieldset>
    @endif
  </div>
  @endif
  @if ($action)
  <div class="oc-block-type-picker-grid" role="group" aria-label="{{ $typeLabel }}">
      @if (! $slot->isEmpty())
          {{ $slot }}
      @else
          @foreach ($cards ? $options : [] as $o)
              @php
                  $reason = $o['disabledReason'] ?? $o['disabled-reason'] ?? null;
                  $off = ! empty($o['disabled']) || $reason !== null;
                  $reasonId = $reason !== null ? $group.'-'.$o['value'].'-reason' : null;
              @endphp
    <button {{ $bag($off ? [] : ($o['attributes'] ?? []))->merge(array_filter([
        'type' => 'button', 'class' => 'oc-block-type-picker-item', 'data-category' => $o['category'] ?? null, 'data-value' => $o['value'],
        'aria-disabled' => $off ? 'true' : null, 'aria-describedby' => $reasonId, 'draggable' => $draggable && ! $off ? 'true' : null,
    ], fn ($v) => $v !== null)) }}>
      @isset($o['preview'])<span class="oc-block-type-picker-preview" aria-hidden="true">{{ $o['preview'] }}</span>@endisset
      <span class="oc-block-type-picker-name">{{ $o['label'] ?? '' }}</span>
      @isset($o['hint'])<span class="oc-block-type-picker-hint">{{ $o['hint'] }}</span>@endisset
      @if ($reason !== null)<span class="oc-block-type-picker-reason" id="{{ $reasonId }}">{{ $reason }}</span>@endif
    </button>
          @endforeach
    @if ($cards && count($options) > 0)
    <p class="oc-block-type-picker-empty" hidden>{{ $emptyText }}</p>
    @else
    <p class="oc-block-type-picker-empty">{{ $noItemsText }}</p>
    @endif
      @endif
  </div>
  @else
  <fieldset class="oc-block-type-picker-grid">
      @if (! $slot->isEmpty())
          {{ $slot }}
      @else
    <legend class="oc-visually-hidden">{{ $typeLabel }}</legend>
          @foreach ($cards ? $options : [] as $o)
    <label class="oc-block-type-picker-item" @isset($o['category']) data-category="{{ $o['category'] }}" @endisset>
      <input {{ $bag($o['attributes'] ?? [])->merge(['class' => 'oc-block-type-picker-input', 'type' => 'radio', 'name' => $group, 'value' => $o['value']]) }} @checked($picked !== null && (string) $picked === (string) $o['value']) @disabled(! empty($o['disabled']))>
      @isset($o['preview'])<span class="oc-block-type-picker-preview" aria-hidden="true">{{ $o['preview'] }}</span>@endisset
      <span class="oc-block-type-picker-name">{{ $o['label'] ?? '' }}</span>
      @isset($o['hint'])<span class="oc-block-type-picker-hint">{{ $o['hint'] }}</span>@endisset
    </label>
          @endforeach
    @if ($cards && count($options) > 0)
    <p class="oc-block-type-picker-empty" hidden>{{ $emptyText }}</p>
    @else
    <p class="oc-block-type-picker-empty">{{ $noItemsText }}</p>
    @endif
      @endif
  </fieldset>
  @endif
  @if (isset($footer) && trim((string) $footer) !== '')
  <div class="oc-block-type-picker-foot">{{ $footer }}</div>
  @endif
</section>
@if ($action)
@once
    <script>
      // Action mode: the arrow keys move the focus between the cards (Home / End: first / last); a card with aria-disabled does nothing.
      document.addEventListener("keydown", (e) => {
        const grid = e.target.closest?.(".oc-block-type-picker--action .oc-block-type-picker-grid");
        if (!grid || !["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(e.key)) return;
        const items = [...grid.querySelectorAll(".oc-block-type-picker-item:not([hidden])")];
        const at = items.indexOf(document.activeElement);
        if (at < 0) return;
        e.preventDefault();
        const next = e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : at + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1);
        items[(next + items.length) % items.length]?.focus();
      });
    </script>
@endonce
@endif
@once
    <script>
      // 0.19.1: bound on DOMContentLoaded, so a second block further down the page works too.
      // Optional: filter the cards of every .oc-block-type-picker by search text and category. Without it all cards stay visible.
      (() => {
      const bind = () => {
      document.querySelectorAll(".oc-block-type-picker").forEach((picker) => {
        if (picker.dataset.ocBound) return;
        picker.dataset.ocBound = "1";
        const filter = () => {
          const q = (picker.querySelector(".oc-block-type-picker-search")?.value || "").trim().toLowerCase();
          const cat = picker.querySelector(".oc-block-type-picker-cats input:checked")?.value || "all";
          let shown = 0;
          picker.querySelectorAll(".oc-block-type-picker-item").forEach((item) => {
            item.hidden = !((cat === "all" || item.dataset.category === cat) && item.textContent.toLowerCase().includes(q));
            if (!item.hidden) shown++;
          });
          const empty = picker.querySelector(".oc-block-type-picker-empty");
          if (empty) empty.hidden = shown > 0;
        };
        picker.addEventListener("input", (e) => { if (e.target.closest(".oc-block-type-picker-tools")) filter(); });
      });
      };
      document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", bind) : bind();
      })();
    </script>
@endonce
