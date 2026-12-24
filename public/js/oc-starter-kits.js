// File: public/js/oc-starter-kits.js
// /ui/starter-kits.html: the Copy button next to the install command of a kit.
document.addEventListener("click", async (e) => {
  const button = e.target.closest("[data-kt-copy]");
  if (!button) return;
  try { await navigator.clipboard.writeText(button.previousElementSibling.textContent); button.textContent = "Copied"; } catch { button.textContent = "Select it"; }
  setTimeout(() => { button.textContent = "Copy"; }, 1500);
});
