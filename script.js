let lang = "de";

function toggleLang() {
  lang = (lang === "de") ? "en" : "de";

  document.querySelectorAll("[data-en]").forEach(el => {
    el.innerText = (lang === "de") ? el.dataset.de : el.dataset.en;
  });
}