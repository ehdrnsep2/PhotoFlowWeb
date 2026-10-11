(function () {
  // Keep language URLs stable for visitors and crawlers; switch only on user choice.
  document.querySelectorAll(".language-switch a").forEach((link) => {
    link.addEventListener("click", () => {
      try {
        window.localStorage.setItem("photoflow-language", link.href.includes("-ko.html") ? "ko" : "en");
      } catch (_) {
        // Language links still work when browser storage is unavailable.
      }
    });
  });
})();
