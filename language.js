(function () {
  const data = document.getElementById("page-translations");
  if (!data) return;
  const translations = JSON.parse(data.textContent);
  const key = "photoflow-language";
  let saved;
  try { saved = window.localStorage.getItem(key); } catch (_) {}
  const browserLanguage = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  let language = saved === "ko" || saved === "en" ? saved : (browserLanguage.toLowerCase().startsWith("ko") ? "ko" : "en");
  function render(next) {
    language = next;
    document.documentElement.lang = next;
    document.title = translations[next].title;
    document.body.innerHTML = translations[next].body;
    document.querySelectorAll("[data-language]").forEach((link) => {
      link.setAttribute("aria-current", link.dataset.language === next ? "true" : "false");
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const selected = link.dataset.language;
        try { window.localStorage.setItem(key, selected); } catch (_) {}
        const scrollPosition = window.scrollY;
        render(selected);
        window.scrollTo(0, scrollPosition);
      });
    });
  }
  render(language);
})();
