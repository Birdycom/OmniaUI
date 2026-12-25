// File: public/js/oc-block-measure.js
// Block pages: the measure above each demo is as wide as the block itself and follows the screen buttons (full, tablet,
// phone). apps/site/src/lib/page-parts.mjs writes the lines. The code tabs have no width, so there is no line there.
(function () {
  "use strict";

  document.querySelectorAll(".ocp-measured").forEach(function (box) {
    var line = box.querySelector(":scope > .ocp-measure");
    var out = line && line.querySelector("span");
    var preview = box.querySelector(".oc-demo__preview");
    var block = preview && preview.firstElementChild;
    if (!out || !block) return;

    function draw() {
      var size = block.getBoundingClientRect();
      line.hidden = !size.width;
      if (!size.width) return;
      line.style.setProperty("--ocp-x", size.left - box.getBoundingClientRect().left + "px");
      line.style.setProperty("--ocp-width", size.width + "px");
      out.textContent = Math.round(size.width) + " px";
    }

    var watch = new ResizeObserver(draw);
    [box, preview, block].forEach(function (el) { watch.observe(el); });
  });
})();
