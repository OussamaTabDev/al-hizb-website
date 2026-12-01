/* Al Hizb homepage: language switch, mobile menu, feature showcase. */
(function () {
  const root = document.documentElement;

  function applyLang(lang) {
    const v = lang === "en" ? "en" : "ar";
    root.lang = v; root.dir = v === "ar" ? "rtl" : "ltr"; root.dataset.lang = v;
    document.querySelectorAll("[data-lang-toggle]").forEach((b) => {
      b.textContent = v === "ar" ? "English" : "العربية";
      b.setAttribute("aria-label", v === "ar" ? "Switch to English" : "التبديل إلى العربية");
    });
    try { localStorage.setItem("site-lang", v); } catch (e) {}
  }
  let saved = null;
  try { saved = localStorage.getItem("site-lang"); } catch (e) {}
  applyLang(saved || "ar");
  document.querySelectorAll("[data-lang-toggle]").forEach((b) =>
    b.addEventListener("click", () => applyLang(root.dataset.lang === "ar" ? "en" : "ar")));

  // Resolve the app version from the source repository's latest published release.
  fetch("https://api.github.com/repos/OussamaTabDev/al-hizb-website/releases/latest", {
    headers: { Accept: "application/vnd.github+json" },
  }).then((response) => {
    if (!response.ok) throw new Error(`GitHub release lookup failed (${response.status})`);
    return response.json();
  }).then((release) => {
    const version = String(release.tag_name || "").replace(/^v/, "");
    if (!version) return;
    document.querySelectorAll("[data-app-version]").forEach((el) => { el.textContent = version; });
  }).catch((error) => console.warn("Using fallback app version:", error));

  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    const close = () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); };
    toggle.addEventListener("click", () => toggle.setAttribute("aria-expanded", String(nav.classList.toggle("open"))));
    nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }

  // Feature showcase: one open tab, matching screen on the phone.
  const tabs = document.querySelectorAll("[data-tab]");
  const shots = document.querySelectorAll("[data-shot]");
  tabs.forEach((tab) => {
    const btn = tab.querySelector("button");
    btn.addEventListener("click", () => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.classList.toggle("on", on);
        t.querySelector("button").setAttribute("aria-expanded", String(on));
      });
      shots.forEach((s) => s.classList.toggle("on", s.dataset.shot === tab.dataset.tab));
    });
  });

  // Scroll reveals (once) and header shadow.
  root.classList.add("js");
  const rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.2 });
    rv.forEach((el) => io.observe(el));
  } else { rv.forEach((el) => el.classList.add("in")); }
  const header = document.querySelector(".site-header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 8);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
