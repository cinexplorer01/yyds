(() => {
  const root = document.documentElement;
  const stored = localStorage.getItem("yyds-theme");
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = stored || (systemDark ? "dark" : "light");
  root.setAttribute("data-theme", initial);

  const toggle = document.querySelector("[data-theme-toggle]");
  const syncIcon = () => {
    if (!toggle) return;
    const dark = root.getAttribute("data-theme") === "dark";
    toggle.setAttribute("aria-label", dark ? "切换为浅色模式" : "切换为深色模式");
    toggle.innerHTML = dark
      ? '<i class="ph ph-sun" aria-hidden="true"></i>'
      : '<i class="ph ph-moon" aria-hidden="true"></i>';
  };
  syncIcon();
  toggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("yyds-theme", next);
    syncIcon();
  });

  const menuBtn = document.querySelector("[data-menu]");
  const panel = document.querySelector("[data-panel]");
  menuBtn?.addEventListener("click", () => {
    const open = panel.getAttribute("data-open") === "true";
    panel.setAttribute("data-open", String(!open));
    menuBtn.setAttribute("aria-expanded", String(!open));
    document.body.classList.toggle("nav-open", !open);
    menuBtn.innerHTML = open
      ? '<i class="ph ph-list" aria-hidden="true"></i>'
      : '<i class="ph ph-x" aria-hidden="true"></i>';
  });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  const chips = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-cat]");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.setAttribute("aria-pressed", "false"));
      chip.setAttribute("aria-pressed", "true");
      const key = chip.getAttribute("data-filter");
      cards.forEach((card) => {
        const match = key === "all" || card.getAttribute("data-cat").includes(key);
        card.classList.toggle("hidden", !match);
      });
    });
  });

  const form = document.querySelector("#biz-form");
  if (form) {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      let ok = true;
      form.querySelectorAll("[required]").forEach((el) => {
        const field = el.closest(".field");
        const valid = el.value.trim().length > 0;
        field.classList.toggle("invalid", !valid);
        if (!valid) ok = false;
      });
      if (!ok) return;
      form.setAttribute("data-hide", "true");
      const done = document.querySelector(".form-ok");
      done?.setAttribute("data-show", "true");
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  const y = document.querySelector("[data-year]");
  if (y) y.textContent = String(new Date().getFullYear());
})();
