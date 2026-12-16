(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector("[data-theme-toggle]");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  const getTheme = () => (root.dataset.theme === "dark" ? "dark" : "light");
  const isEnglish = root.lang.toLowerCase().startsWith("en");

  const syncThemeUi = () => {
    if (!themeToggle) return;
    const isDark = getTheme() === "dark";
    const nextThemeLabel = isEnglish
      ? isDark
        ? "Switch to light theme"
        : "Switch to dark theme"
      : isDark
        ? "Включить светлую тему"
        : "Включить тёмную тему";

    themeToggle.setAttribute("aria-label", nextThemeLabel);
    themeToggle.setAttribute("title", nextThemeLabel);

    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#0d0f0b" : "#f1eee6");
    }
  };

  if (themeToggle) {
    syncThemeUi();

    themeToggle.addEventListener("click", () => {
      const nextTheme = getTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = nextTheme;
      syncThemeUi();

      try {
        localStorage.setItem("b3rr-theme", nextTheme);
      } catch (error) {
        /* Тема всё равно применится до перезагрузки страницы. */
      }
    });
  }

  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!navLinks.length || !sections.length || !("IntersectionObserver" in window)) {
    return;
  }

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visibleEntry) {
        setActiveLink(visibleEntry.target.id);
      }
    },
    {
      rootMargin: "-18% 0px -62% 0px",
      threshold: [0, 0.15, 0.35, 0.6],
    }
  );

  sections.forEach((section) => observer.observe(section));
})();
