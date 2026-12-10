// Tag filtering and search for /work/.
// Selected tags combine (a project must have ALL of them). The selection is kept
// in the URL, e.g. /work/?tags=web,llm&q=story, so filtered views can be linked.
(() => {
  const list = document.getElementById("work-list");
  if (!list) return;

  const cards = [...list.querySelectorAll(".project-card")];
  const buttons = [...document.querySelectorAll(".tag-filter [data-tag]")];
  const search = document.getElementById("work-search");
  const countEl = document.getElementById("work-count");
  const clearBtn = document.getElementById("work-clear");
  const emptyEl = document.getElementById("work-empty");

  const params = new URLSearchParams(location.search);
  const selected = new Set(
    (params.get("tags") || "").split(",").map((t) => t.trim()).filter(Boolean)
  );
  search.value = params.get("q") || "";

  const tagsOf = (card) => card.dataset.tags.split(" ").filter(Boolean);

  function update() {
    const query = search.value.trim().toLowerCase();
    const words = query.split(/\s+/).filter(Boolean);
    const counts = new Map(); // how many visible projects carry each tag
    let shown = 0;

    for (const card of cards) {
      const tags = tagsOf(card);
      const match =
        [...selected].every((t) => tags.includes(t)) &&
        words.every((w) => card.dataset.search.includes(w));
      card.hidden = !match;
      if (match) {
        shown++;
        for (const t of tags) counts.set(t, (counts.get(t) || 0) + 1);
      }
    }

    // Each button shows how many results you'd get by adding it; dead ends are disabled.
    for (const button of buttons) {
      const tag = button.dataset.tag;
      const on = selected.has(tag);
      const n = counts.get(tag) || 0;
      button.setAttribute("aria-pressed", String(on));
      button.querySelector(".count").textContent = n;
      button.disabled = !on && n === 0;
    }

    countEl.textContent = `${shown} project${shown === 1 ? "" : "s"}`;
    emptyEl.hidden = shown > 0;
    clearBtn.hidden = selected.size === 0 && !query;

    const next = new URLSearchParams();
    if (selected.size) next.set("tags", [...selected].join(","));
    if (query) next.set("q", search.value.trim());
    const qs = next.toString().replace(/%2C/g, ",");
    history.replaceState(null, "", qs ? `?${qs}` : location.pathname);
  }

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const tag = button.dataset.tag;
      if (selected.has(tag)) selected.delete(tag);
      else selected.add(tag);
      update();
    });
  }

  // Clicking a tag on a card adds it to the filter instead of reloading the page.
  list.addEventListener("click", (event) => {
    const link = event.target.closest("a.tag[data-tag]");
    if (!link) return;
    event.preventDefault();
    selected.add(link.dataset.tag);
    update();
    document.querySelector(".work-controls").scrollIntoView({ block: "start" });
  });

  search.addEventListener("input", update);

  clearBtn.addEventListener("click", () => {
    selected.clear();
    search.value = "";
    update();
    search.focus();
  });

  update();
})();
