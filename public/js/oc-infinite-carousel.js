// OmniaUI Pro v0.19.11 - commercial software, NOT open source and NOT under the MIT license.
// Copyright (c) 2026 Serge Cools (Birdycom). All rights reserved.
// Use only with a valid OmniaUI Pro license: https://omniaui.eu/legal/pro-license (buy: https://omniaui.eu/ui/pro).
// File: packages/pro/src/infinite-carousel.js
// Map: copy the slides before and after the real ones -> start on the first real slide -> prev/next one slide
//      -> when scrolling stops on a copy, jump (without animation) to the same real slide -> boot
// Continuous loop for .oc-block-carousel: after the last slide the first one slides in from the right (and the other
// way round), there is no rewind. Swipe, wheel and the arrow keys loop too. Copies are aria-hidden and inert.

/** Slide index after a jump: back into the real middle set when `index` is on a copy (n real slides). */
export function wrapIndex(index, n) {
  if (index < n) return index + n;
  if (index >= 2 * n) return index - n;
  return index;
}

/** Make one .oc-block-carousel loop (once). Returns a cleanup function. */
export function bindInfiniteCarousel(root) {
  if (root.hasAttribute("data-oc-infinite")) return () => {};
  const viewport = root.querySelector(".oc-carousel-viewport");
  const real = viewport ? [...viewport.querySelectorAll(":scope > .oc-carousel-item")] : [];
  if (real.length < 2) return () => {};
  const n = real.length;

  // One full set of copies on each side: enough for any number of slides per view.
  const copy = (item) => {
    const clone = item.cloneNode(true);
    clone.removeAttribute("id");
    clone.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    clone.classList.add("oc-carousel-clone");
    clone.setAttribute("aria-hidden", "true");
    clone.inert = true;
    return clone;
  };
  viewport.prepend(...real.map(copy));
  viewport.append(...real.map(copy));
  const items = [...viewport.querySelectorAll(":scope > .oc-carousel-item")];

  const rtl = getComputedStyle(viewport).direction === "rtl";
  const offset = (i) => Math.abs(items[i].offsetLeft - items[0].offsetLeft);
  const step = () => offset(1);
  const current = () => Math.round(Math.abs(viewport.scrollLeft) / (step() || 1));
  const go = (i, behavior) => {
    const left = (rtl ? -1 : 1) * offset(i);
    if (viewport.scrollTo) viewport.scrollTo({ left, behavior });
    else viewport.scrollLeft = left;
  };

  go(n, "instant");
  const settle = () => {
    const i = current();
    const j = wrapIndex(i, n);
    if (j !== i) go(j, "instant");
  };
  // scrollend where supported, otherwise "no scroll event for 150 ms".
  let timer = 0;
  const onScroll = () => { clearTimeout(timer); timer = setTimeout(settle, 150); };
  const scrollEvent = typeof window !== "undefined" && "onscrollend" in window ? "scrollend" : "scroll";
  viewport.addEventListener(scrollEvent, scrollEvent === "scrollend" ? settle : onScroll);

  const prev = root.querySelector(".oc-carousel-prev");
  const next = root.querySelector(".oc-carousel-next");
  const onPrev = () => go(current() - 1);
  const onNext = () => go(current() + 1);
  prev?.addEventListener("click", onPrev);
  next?.addEventListener("click", onNext);
  // Fallback dots (Firefox, Safari: no ::scroll-marker): scroll only the track to the real slide, never the page,
  // and mark the dot of the slide in view with aria-current.
  const dots = [...root.querySelectorAll(".oc-carousel-dot[href^='#']")];
  const dotIndex = dots.map((dot) => real.findIndex((item) => "#" + item.id === decodeURIComponent(dot.getAttribute("href"))));
  const onDot = (event) => {
    const i = dotIndex[dots.indexOf(event.currentTarget)];
    if (i < 0) return;
    event.preventDefault();
    go(n + i);
  };
  const mark = () => {
    const i = ((current() % n) + n) % n;
    dots.forEach((dot, k) => (dotIndex[k] === i ? dot.setAttribute("aria-current", "true") : dot.removeAttribute("aria-current")));
  };
  dots.forEach((dot) => dot.addEventListener("click", onDot));
  viewport.addEventListener("scroll", mark, { passive: true });
  mark();
  // A new width changes the slide width: stay on the same slide.
  const resize = typeof ResizeObserver === "function" ? new ResizeObserver(() => go(wrapIndex(current(), n), "instant")) : null;
  resize?.observe(viewport);
  root.setAttribute("data-oc-infinite", "");

  return () => {
    viewport.removeEventListener(scrollEvent, scrollEvent === "scrollend" ? settle : onScroll);
    prev?.removeEventListener("click", onPrev);
    next?.removeEventListener("click", onNext);
    dots.forEach((dot) => dot.removeEventListener("click", onDot));
    viewport.removeEventListener("scroll", mark);
    resize?.disconnect();
    viewport.querySelectorAll(":scope > .oc-carousel-clone").forEach((el) => el.remove());
    root.removeAttribute("data-oc-infinite");
  };
}

/** Make every .oc-block-carousel under scope loop. */
export function initInfiniteCarousels(scope = document) {
  scope.querySelectorAll(".oc-block-carousel").forEach((root) => bindInfiniteCarousel(root));
}

// Starts on its own when loaded straight from a <script type="module"> tag: as /js/oc-infinite-carousel.js (the docs site,
// `npx omniaui copy-js`), with ?auto in the URL, or with data-oc-auto on the tag. An import from a bundler or a
// wrapper does not scan the page: call the init function yourself there.
function autoStart() {
  if (typeof document === "undefined") return false;
  const url = String(import.meta.url);
  if (url.includes("oc-infinite-carousel") || /[?&]auto(=|&|$)/.test(url)) return true;
  const file = url.split(/[?#]/)[0];
  return [...document.querySelectorAll("script[data-oc-auto][src]")].some((s) => s.src.split(/[?#]/)[0] === file);
}
if (autoStart()) {
  const boot = () => initInfiniteCarousels(document);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
}
