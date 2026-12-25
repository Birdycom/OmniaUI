// File: public/js/oc-icons-search.js
// Category pages of the icon catalog: the filter box look (magnifier, clear button, Escape clears) for every .oci-search
// and the active category in the sidebar. The search over all sets is part of public/js/oc-webicons.js.
// Map: search box (clear) -> sidebar category
(function () {
  "use strict";

  /* ---- Search box: the clear button shows while there is text; Escape clears ---- */
  function wireBox(box) {
    var input = box.querySelector("input");
    var clear = box.querySelector(".oci-search__clear");
    if (!input || !clear || box.hasAttribute("data-wired")) return;
    box.setAttribute("data-wired", "");
    var sync = function () { clear.hidden = input.value === ""; };
    input.addEventListener("input", sync);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && input.value) { e.preventDefault(); reset(); }
    });
    clear.addEventListener("click", reset);
    function reset() {
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus();
    }
    sync();
  }
  document.querySelectorAll(".oci-search").forEach(wireBox);

  /* ---- Sidebar: every category page is category.html?c=<slug>, so mark the link of this slug ---- */
  var slug = new URLSearchParams(location.search).get("c");
  if (slug && /\/icons\/catalog\/category/.test(location.pathname)) {
    document.querySelectorAll('.oc-sidebar a[href*="category?c="], .oc-sidebar a[href*="category.html?c="]').forEach(function (a) {
      var match = new URL(a.href, location.href).searchParams.get("c") === slug;
      if (match) {
        a.setAttribute("aria-current", "page");
        a.setAttribute("data-ocd-active", "true");
        // Scroll only the sidebar (not the page) so the active category is in view.
        var box = a.parentElement;
        while (box && box !== document.body && !(box.scrollHeight > box.clientHeight && /auto|scroll/.test(getComputedStyle(box).overflowY))) box = box.parentElement;
        if (box && box !== document.body) box.scrollTop += a.getBoundingClientRect().top - box.getBoundingClientRect().top - box.clientHeight / 2;
      } else if (a.getAttribute("data-ocd-active") === "true") {
        a.removeAttribute("aria-current");
        a.removeAttribute("data-ocd-active");
      }
    });
  }
})();
