// Reusable persistent checklist: any <input type="checkbox" data-key="..."> keeps its state in localStorage.
// Keys are scoped by <body data-scope="..."> when present (so other pages, e.g. the roadmap, can read them),
// otherwise by the page path. Optional <span class="progress-count"></span> shows "n / total".
(function () {
  const boxes = Array.from(document.querySelectorAll('input[type="checkbox"][data-key]'));
  const scope = document.body.dataset.scope;
  const prefix = "rust-course:" + (scope || location.pathname) + ":";
  const counters = document.querySelectorAll(".progress-count");

  function render() {
    const done = boxes.filter((b) => b.checked).length;
    counters.forEach((c) => (c.textContent = `${done} / ${boxes.length}`));
  }

  boxes.forEach((box) => {
    box.checked = localStorage.getItem(prefix + box.dataset.key) === "1";
    box.addEventListener("change", () => {
      localStorage.setItem(prefix + box.dataset.key, box.checked ? "1" : "0");
      render();
    });
  });
  render();
})();
