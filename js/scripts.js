let pageWasHidden = false;

/* =========================================
   DETECT WHEN USER LEAVES
========================================= */

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pageWasHidden = true;
  }
});

/* =========================================
   RESTART ANIMATIONS
========================================= */

window.addEventListener("focus", () => {
  if (pageWasHidden) {
    document.body.classList.remove("loaded");

    void document.body.offsetWidth;

    document.body.classList.add("loaded");

    pageWasHidden = false;
  }
});
