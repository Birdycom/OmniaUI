{{-- OmniaUI block: app-shell - Application layout: sidebar, header bar, breadcrumb strip and scrolling content. Needs @birdycom/omniaui-blocks + @birdycom/omniaui CSS.
     Class API (modifiers are extra classes / attributes on the same element):
       .oc-block-shell: Grid root. Height via --oc-block-shell-height (default 100dvh). Modifiers: --h-30 (the 30rem demo frame
         below; leave it off for a full-height app), --h-auto. The Blade / React / Vue height prop sets the custom property.
       .oc-block-shell-toggle: Hidden checkbox (label for it in the header bar): wide = fold to icons, narrow/small screen = sidebar as overlay
       .oc-sidebar: Sidebar component (first grid child)
       .oc-block-shell-main: Column holding the header bar, breadcrumbs and content
       .oc-block-shell-breadcrumbs: Strip under the header bar
       .oc-block-shell-content: Scrolling page content (the only scroll container)
       .oc-block-shell-menu-button: Shown below 48rem to open the sidebar sheet
     Slots: sidebar, header bar (see App header), breadcrumbs, content (default)
     Blade: <x-oc::block.app-shell> - attributes merge onto the root element. Written by hand (MANUAL in tools/build-blocks.mjs). Props: height => null, toggleId => oc-shell-toggle,
       toggleLabel => Toggle sidebar (0.18.0: accessible name of the hidden checkbox).
     0.18.0: below 48rem (or in a narrow shell) a link in the open sidebar and Escape close it: the script at the end
       (the same code as @birdycom/omniaui/app-shell.js, once per page).
     Blade slots (a plain string works too): sidebar, header, breadcrumbs, default.
     0.18.0: sidebar, header and breadcrumbs (a slot, or an array: [['label' => …, 'href' => …, 'icon' => 'mdi:…']]) only when you
       pass them; main holds the default slot: no demo menu, app bar or page.
     0.18.1: breadcrumb hrefs go through Href::safe (no javascript:, vbscript: or data:); a crumb without a safe href is plain
       text (aria-current="page" only on the last one), a non-array crumb is skipped and a non-scalar label is empty text.
--}}
@props(['height' => null, 'toggleId' => 'oc-shell-toggle', 'toggleLabel' => 'Toggle sidebar', 'sidebar' => null, 'header' => null, 'breadcrumbs' => null])
@php
    $ocFilled = fn ($v) => isset($v) && ! is_array($v) && trim((string) $v) !== '';
    $ocCrumbs = is_array($breadcrumbs) ? array_values(array_filter($breadcrumbs, 'is_array')) : [];
    $ocText = fn ($v) => is_scalar($v) || $v instanceof \Stringable ? $v : '';
@endphp
<div {{ $attributes->merge(['class' => 'oc-block-shell', 'style' => $height ? '--oc-block-shell-height: '.\Omniacss\Laravel\Attrs::css($height) : null]) }}>
  <input class="oc-block-shell-toggle" type="checkbox" id="{{ $toggleId }}" aria-label="{{ $toggleLabel }}">
  @if ($ocFilled($sidebar))
  {{ $sidebar }}
  @endif
  <div class="oc-block-shell-main">
    @if ($ocFilled($header))
    {{ $header }}
    @endif
    @if ($ocFilled($breadcrumbs))
    <div class="oc-block-shell-breadcrumbs">{{ $breadcrumbs }}</div>
    @elseif ($ocCrumbs !== [])
    <div class="oc-block-shell-breadcrumbs">
      <nav aria-label="Breadcrumb">
        <ol class="oc-breadcrumb oc-breadcrumb--chevron">
          @foreach ($ocCrumbs as $ocCrumb)
          @php($ocCrumbHref = $loop->last ? null : \Omniacss\Laravel\Href::safe($ocCrumb['href'] ?? null))
          @php($ocCrumbIcon = is_string($ocCrumb['icon'] ?? null) && $ocCrumb['icon'] !== '' ? $ocCrumb['icon'] : null)
          @if ($ocCrumbHref !== null)
          <li class="oc-breadcrumb-item"><a href="{{ $ocCrumbHref }}">@if ($ocCrumbIcon)<x-oc::webicon :name="$ocCrumbIcon" bare fallback="iconify" />@endif{{ $ocText($ocCrumb['label'] ?? '') }}</a></li>
          @elseif ($loop->last)
          <li class="oc-breadcrumb-item" aria-current="page">@if ($ocCrumbIcon)<x-oc::webicon :name="$ocCrumbIcon" bare fallback="iconify" />@endif{{ $ocText($ocCrumb['label'] ?? '') }}</li>
          @else
          <li class="oc-breadcrumb-item">@if ($ocCrumbIcon)<x-oc::webicon :name="$ocCrumbIcon" bare fallback="iconify" />@endif{{ $ocText($ocCrumb['label'] ?? '') }}</li>
          @endif
          @endforeach
        </ol>
      </nav>
    </div>
    @endif
    <main class="oc-block-shell-content">
      {{ $slot }}
    </main>
  </div>
</div>
@once
    <script>
      (() => {
      // <oc-app-shell-core>
      const OC_SHELL_SMALL = "(max-width: 47.99rem)";
      const OC_SHELL_NARROW_REM = 44;

      /** True when the open sidebar of this shell lies over the page (small screen or narrow shell), not folded to icons. */
      function ocShellIsOverlay(shell) {
        if (typeof window.matchMedia === "function" && window.matchMedia(OC_SHELL_SMALL).matches) return true;
        const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        return shell.getBoundingClientRect().width <= OC_SHELL_NARROW_REM * rem;
      }

      /** Uncheck the toggle (a change event keeps a Vue v-model or Livewire binding in step) and return the focus to it. */
      function ocShellClose(toggle, focus) {
        toggle.checked = false;
        toggle.dispatchEvent(new Event("change", { bubbles: true }));
        if (focus) toggle.focus({ preventScroll: true });
      }

      function ocShellOpenToggle(shell) {
        const toggle = shell.querySelector(":scope > .oc-block-shell-toggle");
        return toggle && toggle.checked && ocShellIsOverlay(shell) ? toggle : null;
      }

      /** An open popover or dialog (an older browser without :popover-open only checks dialogs). */
      function ocShellLayerOpen() {
        try {
          return !!document.querySelector(":popover-open, dialog[open]");
        } catch {
          return !!document.querySelector("dialog[open]");
        }
      }

      function ocShellListen() {
        if (window.__ocAppShell) return;
        window.__ocAppShell = true;
        // A link in the overlay sidebar: close it (the visit itself goes on; a <summary> or button does not close it).
        document.addEventListener("click", (event) => {
          const link = event.target.closest?.(".oc-block-shell > .oc-sidebar a[href]");
          const toggle = link && ocShellOpenToggle(link.closest(".oc-block-shell"));
          if (toggle) ocShellClose(toggle, false);
        });
        // Escape closes the overlay sidebar, unless an open popover or dialog takes that Escape first.
        document.addEventListener("keydown", (event) => {
          if (event.key !== "Escape" || event.defaultPrevented) return;
          if (ocShellLayerOpen()) return;
          for (const shell of document.querySelectorAll(".oc-block-shell")) {
            const toggle = ocShellOpenToggle(shell);
            if (toggle) { ocShellClose(toggle, true); event.preventDefault(); }
          }
        });
      }
      // </oc-app-shell-core>
      ocShellListen();
      })();
    </script>
@endonce
