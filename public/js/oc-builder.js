// File: public/js/oc-builder.js
// The "build your own" tool at the top of a component page (apps/site/src/lib/page-parts.mjs writes its HTML).
// The chips put a class or an attribute on the component; the code and the measured size follow.
// Map: values -> code -> size -> events -> start
(function () {
  "use strict";

  function initBuilder(root) {
    var stage = root.querySelector("[data-b-stage]");
    var code = root.querySelector("[data-b-code]");
    var copyButton = root.querySelector("[data-b-copy]");
    var widthOutput = root.querySelector("[data-b-w]");
    var heightOutput = root.querySelector("[data-b-h]");
    var textInput = root.querySelector("[data-b-text]");

    if (!stage || !code) return;

    function getTarget() {
      return stage.querySelector("[data-b-target]");
    }

    function getLabel() {
      return stage.querySelector("[data-b-label]");
    }

    // "" = nothing, "oc-btn--lg" = classes, "[disabled]" or "[data-status=paid]" = an attribute.
    function setValue(target, value, on) {
      var match = value.match(/^\[([^\]=]+)(?:=([^\]]*))?\]$/);
      if (match) {
        if (on) target.setAttribute(match[1], match[2] || "");
        else target.removeAttribute(match[1]);
        return;
      }
      value.split(" ").filter(Boolean).forEach(function (name) {
        target.classList.toggle(name, on);
      });
    }

    function updateCode() {
      var clone = stage.cloneNode(true);
      var target = clone.querySelector("[data-b-target]");
      var label = clone.querySelector("[data-b-label]");

      if (target) {
        target.removeAttribute("data-b-target");
      }

      if (label) {
        label.removeAttribute("data-b-label");
      }

      var html = clone.innerHTML.trim();
      html = html.replace(/ disabled=""/g, " disabled");
      html = html.replace(/ checked=""/g, " checked");
      html = html.replace(/ required=""/g, " required");
      html = html.replace(/ hidden=""/g, " hidden");
      html = html.replace(/ open=""/g, " open");
      html = html.replace(/ selected=""/g, " selected");

      code.textContent = html;
    }

    // The whole example, so the numbers belong to the lines drawn next to it (a ribbon: its card, a code field: with label).
    function updateDimensions() {
      var item = stage.firstElementChild;
      if (!item) return;

      if (widthOutput) widthOutput.textContent = item.offsetWidth + " px";
      if (heightOutput) heightOutput.textContent = item.offsetHeight + " px";
    }

    root.addEventListener("click", function (event) {
      var button = event.target.closest("[data-b-group]");
      if (!button || !root.contains(button)) return;

      var group = button.getAttribute("data-b-group");
      var value = button.getAttribute("data-value") || "";
      var target = getTarget();

      if (!target) return;
      root.querySelectorAll('[data-b-group="' + group + '"]').forEach(function (btn) {
        if (btn.getAttribute("aria-pressed") === "true") setValue(target, btn.getAttribute("data-value") || "", false);
        btn.setAttribute("aria-pressed", btn === button ? "true" : "false");
      });

      setValue(target, value, true);
      updateCode();
      updateDimensions();
    });

    if (textInput) {
      textInput.addEventListener("input", function () {
        var label = getLabel();
        if (!label) return;

        label.textContent = textInput.value || textInput.defaultValue;
        updateCode();
      });
    }

    if (copyButton) {
      var originalCopyText = copyButton.textContent;

      copyButton.addEventListener("click", function () {
        if (!navigator.clipboard || !navigator.clipboard.writeText) {
          copyButton.textContent = "Select it";
          setTimeout(function () {
            copyButton.textContent = originalCopyText;
          }, 1500);
          return;
        }

        navigator.clipboard.writeText(code.textContent).then(function () {
          copyButton.textContent = "Copied";
          setTimeout(function () {
            copyButton.textContent = originalCopyText;
          }, 1500);
        }).catch(function () {
          copyButton.textContent = "Select it";
          setTimeout(function () {
            copyButton.textContent = originalCopyText;
          }, 1500);
        });
      });
    }

    if (typeof ResizeObserver !== "undefined") {
      var observer = new ResizeObserver(function () {
        updateDimensions();
      });

      if (stage.firstElementChild) observer.observe(stage.firstElementChild, { box: "border-box" });
    }

    updateCode();
    updateDimensions();
  }

  function init() {
    document.querySelectorAll("[data-oc-builder]").forEach(initBuilder);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
