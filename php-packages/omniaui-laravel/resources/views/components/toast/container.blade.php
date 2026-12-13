{{-- OmniaCSS toast container. Props: top (stack at the top), static (in-flow, for docs). Slot: <x-oc::toast> entries.
     0.19.0: popover (opt-in, needs JavaScript): the container sits on popover="manual" in the top layer, above an open modal
     dialog. A small script shows it while it holds toasts (also toasts your own script appends) and, because a modal dialog
     makes everything outside it inert (also a popover drawn above it), moves it into the modal dialog opened last (not the last one in the page)
     and back to its own place when no modal dialog is open; every dialog that opens or closes moves it again, also while
     a toast is showing: the toasts stay clickable. During a Livewire morph the container waits at its own place (so what
     the server adds to the dialog is kept) and moves in again afterwards; a dialog that leaves the page gives it back to
     its own place. Without the prop the container stays pure CSS. --}}
@props(['top' => false, 'static' => false, 'popover' => false])
@php($layer = $popover && ! $static)
<div {{ $attributes->class(['oc-toast-container', 'oc-toast-container--top' => $top, 'oc-toast-container--static' => $static])->merge($layer ? ['popover' => 'manual', 'data-oc-toast-layer' => ''] : []) }}>
    {{ $slot }}
</div>
@if ($layer)
@once
    <script>
        (() => {
            // The modal dialog on top is the one opened last, wherever it sits in the page: keep the opening order.
            const opened = [];
            const topModal = () => {
                let open;
                try { open = [...document.querySelectorAll('dialog:modal')]; } catch { return null; }
                open.sort((a, b) => opened.indexOf(a) - opened.indexOf(b));
                return open[open.length - 1] || null;
            };
            const isOpen = (box) => { try { return box.matches(':popover-open'); } catch { return false; } };
            const homes = new WeakMap();
            const boxes = new Set();
            // A Livewire morph of the dialog (or a dialog that leaves the page) takes the container out of the document:
            // put it back at its own place (or at the end of the body), unless the page now has another container.
            const restore = (box) => {
                if (box.isConnected) return true;
                const mark = homes.get(box);
                if (!mark || (!mark.isConnected && document.querySelector('[data-oc-toast-layer]'))) { boxes.delete(box); return false; }
                if (mark.isConnected) mark.after(box); else document.body.append(box);
                return true;
            };
            // In a Livewire page, Livewire compares the children of a morphed dialog in order, so a container inside it would take
            // the place of what the server adds at the end of the dialog. Before a morph the container goes back to its own place;
            // after it, it moves in again.
            // A morph that fails never reports `morphed`: the next task ends the wait anyway.
            const morphing = new Set();
            const settle = (el) => {
                if (!morphing.delete(el)) return;
                new Set([...boxes, ...document.querySelectorAll('[data-oc-toast-layer]')]).forEach(place);
            };
            const keep = () => {
                // The server HTML of a morphed dialog does not hold the container: Livewire must not remove it.
                window.Livewire.hook('morph.removing', ({ el, skip }) => { if (el.matches && el.matches('[data-oc-toast-layer]')) skip(); });
                window.Livewire.hook('morph', ({ el }) => {
                    if (!el) return;
                    morphing.add(el);
                    setTimeout(() => settle(el));
                    boxes.forEach((box) => {
                        if (!(box.parentNode instanceof HTMLDialogElement) || !el.contains(box)) return;
                        if (isOpen(box)) box.hidePopover();
                        const mark = homes.get(box);
                        if (mark && mark.isConnected) mark.after(box); else document.body.append(box);
                    });
                });
                window.Livewire.hook('morphed', ({ el }) => settle(el));
            };
            if (window.Livewire && window.Livewire.hook) keep(); else document.addEventListener('livewire:init', keep, { once: true });
            const place = (box) => {
                if (!box.showPopover) return; // no popover support: the container stays a plain fixed corner
                if (!restore(box)) return;
                boxes.add(box);
                if (!homes.has(box)) { const mark = document.createComment('oc-toast-layer'); box.before(mark); homes.set(box, mark); }
                const filled = box.querySelector('.oc-toast') !== null;
                const dialog = filled && !morphing.size ? topModal() : null;
                if (isOpen(box)) box.hidePopover();
                if (dialog && box.parentNode !== dialog) {
                    dialog.append(box);
                } else if (!dialog) {
                    const mark = homes.get(box);
                    if (mark.isConnected) { if (box.previousSibling !== mark) mark.after(box); } else if (box.parentNode instanceof HTMLDialogElement) document.body.append(box);
                }
                if (filled) box.showPopover();
            };
            const watch = (box) => {
                if (box.dataset.ocToastLayerReady !== undefined) return;
                box.dataset.ocToastLayerReady = '';
                new MutationObserver(() => place(box)).observe(box, { childList: true });
                place(box);
            };
            // Every dialog that opens or closes places the containers again (also while a toast is showing).
            new MutationObserver((records) => {
                let changed = false;
                for (const record of records) {
                    if (record.type === 'attributes') {
                        if (record.target.localName !== 'dialog') continue;
                        const at = opened.indexOf(record.target);
                        if (at > -1) opened.splice(at, 1);
                        if (record.target.hasAttribute('open')) opened.push(record.target);
                        changed = true;
                    } else if (opened.some((dialog) => !dialog.isConnected) || [...boxes].some((box) => !box.isConnected)) {
                        opened.splice(0, opened.length, ...opened.filter((dialog) => dialog.isConnected));
                        changed = true;
                    }
                }
                if (changed) new Set([...boxes, ...document.querySelectorAll('[data-oc-toast-layer]')]).forEach(place);
            }).observe(document.documentElement, { attributes: true, attributeFilter: ['open'], subtree: true, childList: true });
            const start = () => document.querySelectorAll('[data-oc-toast-layer]').forEach(watch);
            if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
        })();
    </script>
@endonce
@endif
