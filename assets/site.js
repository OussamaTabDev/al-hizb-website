/* Al Hizb website: language switch, mobile menu, and optional web-app link. */

// Set webAppUrl to the public URL of the hosted web version (for example https://example.com/app/).
// While it is empty, every "web version" button stays hidden.
const CONFIG = {
  webAppUrl: "",
};

(function () {
  const root = document.documentElement;

  function applyLang(lang) {
    const value = lang === "en" ? "en" : "ar";
    root.setAttribute("lang", value);
    root.setAttribute("dir", value === "ar" ? "rtl" : "ltr");
    root.setAttribute("data-lang", value);
    document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
      btn.textContent = value === "ar" ? "English" : "العربية";
      btn.setAttribute("aria-label", value === "ar" ? "Switch to English" : "التبديل إلى العربية");
    });
    try { localStorage.setItem("site-lang", value); } catch (e) { /* storage may be blocked */ }
  }

  let saved = null;
  try { saved = localStorage.getItem("site-lang"); } catch (e) { /* ignore */ }
  applyLang(saved || "ar");

  document.querySelectorAll("[data-lang-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLang(root.getAttribute("data-lang") === "ar" ? "en" : "ar");
    });
  });

  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    const closeNav = () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });
    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeNav();
    });
  }

  document.querySelectorAll("[data-web-link]").forEach((el) => {
    if (CONFIG.webAppUrl) {
      el.href = CONFIG.webAppUrl;
      el.hidden = false;
    }
  });
  if (CONFIG.webAppUrl) {
    document.querySelectorAll("[data-web-soon]").forEach((el) => { el.hidden = true; });
  }

  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
