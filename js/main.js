(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll("[data-set-lang]");

  function applyLang(lang) {
    if (lang !== "es") lang = "en";
    root.setAttribute("data-lang", lang);
    root.lang = lang;
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", button.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
    document.querySelectorAll("[data-alt-en]").forEach(function (img) {
      img.alt = lang === "es" ? img.getAttribute("data-alt-es") : img.getAttribute("data-alt-en");
    });
    var title = lang === "es"
      ? "Godknows.org · Ministerio centrado en Cristo del Pastor Alex Licea"
      : "Godknows.org · Christ-centered ministry of Pastor Alex Licea";
    document.title = title;
    try {
      localStorage.setItem("godknows-lang", lang);
    } catch (e) {}
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url);
    } catch (e) {}
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      applyLang(button.getAttribute("data-set-lang"));
    });
  });

  applyLang(root.getAttribute("data-lang") || "en");
})();
