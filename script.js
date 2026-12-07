(() => {
  const body = document.body;
  const overlay = document.querySelector("[data-formula-overlay]");
  const drawer = document.querySelector(".formula-drawer");
  const searchInput = document.querySelector("[data-formula-search]");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const formulaGroups = [...document.querySelectorAll(".formula-group")];
  const formulaItems = [...document.querySelectorAll(".formula-item")];
  const noResults = document.querySelector("[data-no-results]");
  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");
  let activeFilter = "all";
  let lastFocusedElement = null;

  const resetFormulaView = () => {
    if (searchInput) searchInput.value = "";
    activeFilter = "all";
    filterButtons.forEach((button) => button.classList.toggle("is-selected", button.dataset.filter === "all"));
    formulaItems.forEach((item) => { item.hidden = false; });
    formulaGroups.forEach((group) => { group.hidden = false; });
    if (noResults) noResults.hidden = true;
  };

  const applyFormulaFilter = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    formulaGroups.forEach((group) => {
      const categoryMatches = activeFilter === "all" || group.dataset.category === activeFilter;
      let visibleInGroup = 0;
      const items = [...group.querySelectorAll(".formula-item")];

      items.forEach((item) => {
        const searchable = `${item.dataset.search || ""} ${item.textContent || ""}`.toLowerCase();
        const matchesSearch = !query || searchable.includes(query);
        const visible = categoryMatches && matchesSearch;
        item.hidden = !visible;
        if (visible) visibleInGroup += 1;
      });

      group.hidden = visibleInGroup === 0;
      visibleCount += visibleInGroup;
    });

    if (noResults) noResults.hidden = visibleCount !== 0;
  };

  const focusCategory = (category) => {
    if (!category) return;
    const button = filterButtons.find((candidate) => candidate.dataset.filter === category);
    if (button) {
      activeFilter = category;
      filterButtons.forEach((candidate) => candidate.classList.toggle("is-selected", candidate === button));
      applyFormulaFilter();
    }
  };

  const openDrawer = (category) => {
    if (!overlay) return;
    lastFocusedElement = document.activeElement;
    resetFormulaView();
    focusCategory(category);
    overlay.classList.add("is-visible");
    overlay.setAttribute("aria-hidden", "false");
    body.classList.add("drawer-is-open");
    window.setTimeout(() => searchInput?.focus(), 260);
  };

  const closeDrawer = () => {
    if (!overlay) return;
    overlay.classList.remove("is-visible");
    overlay.setAttribute("aria-hidden", "true");
    body.classList.remove("drawer-is-open");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") lastFocusedElement.focus();
  };

  document.querySelectorAll("[data-open-formulas]").forEach((trigger) => {
    trigger.addEventListener("click", () => openDrawer(trigger.dataset.focus));
  });

  const openFormulaDetails = (item) => {
    const label = item.querySelector(".formula-label")?.textContent?.trim() || "Формула";
    const expression = item.querySelector(".formula-expression")?.innerHTML?.trim() || "";
    const note = item.querySelector("p")?.textContent?.trim() || "Подробное объяснение этой формулы.";
    const params = new URLSearchParams({
      name: label,
      formula: expression,
      note,
      search: item.dataset.search || "формула",
    });
    window.location.href = `formula-detail.html?${params.toString()}`;
  };

  formulaItems.forEach((item) => {
    if (item.classList.contains("formula-page-link")) return;
    item.setAttribute("role", "link");
    item.setAttribute("tabindex", "0");
    item.addEventListener("click", () => openFormulaDetails(item));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openFormulaDetails(item);
      }
    });
  });

  document.querySelectorAll("[data-close-formulas]").forEach((trigger) => {
    trigger.addEventListener("click", closeDrawer);
  });

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach((candidate) => candidate.classList.toggle("is-selected", candidate === button));
      applyFormulaFilter();
    });
  });

  searchInput?.addEventListener("input", applyFormulaFilter);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay?.classList.contains("is-visible")) closeDrawer();
  });

  menuToggle?.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav?.classList.remove("is-open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  drawer?.addEventListener("click", (event) => event.stopPropagation());
})();
