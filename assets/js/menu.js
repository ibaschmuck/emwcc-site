// Collapses the nav behind a Menu button on narrow screens.
// Without JS the nav simply shows in full.
document.documentElement.classList.add("js");
const btn = document.querySelector(".menu-btn");
const nav = document.getElementById("site-nav");
if (btn && nav) {
  const close = () => { btn.setAttribute("aria-expanded", "false"); nav.classList.remove("open"); };
  btn.addEventListener("click", () => {
    const open = btn.getAttribute("aria-expanded") !== "true";
    btn.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  window.matchMedia("(min-width: 900px)").addEventListener("change", close);
}
