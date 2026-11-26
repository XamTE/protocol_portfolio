document.documentElement.classList.add("js");

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "메뉴 닫기" : "메뉴 열기");
  menuButton.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "메뉴 열기");
    if (menuButton) menuButton.textContent = "☰";
  });
});

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav a").forEach((link) => {
  const isCurrent = link.dataset.page === currentPage;
  link.classList.toggle("active", isCurrent);
  if (isCurrent) link.setAttribute("aria-current", "page");
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -32px" });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

const filters = document.querySelectorAll(".filter");
const cases = document.querySelectorAll(".case");
function filterCases(value) {
  filters.forEach((button) => {
    const selected = button.dataset.filter === value;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  cases.forEach((item) => {
    item.hidden = value !== "all" && item.dataset.status !== value;
  });
}

filters.forEach((filter) => {
  filter.addEventListener("click", () => filterCases(filter.dataset.filter));
});

function openLinkedCase(hash) {
  const item = document.getElementById(hash.slice(1));
  if (!item?.classList.contains("case")) return;
  if (item.hidden) filterCases("all");
  item.querySelector("details").open = true;
}

document.querySelectorAll('a[href^="#TP-QA-"]').forEach((link) => {
  link.addEventListener("click", () => openLinkedCase(link.hash));
});
window.addEventListener("hashchange", () => openLinkedCase(window.location.hash));
openLinkedCase(window.location.hash);
