const tabList = document.querySelector('[role="tablist"]');
const tabs = tabList ? Array.from(tabList.querySelectorAll('[role="tab"]')) : [];
const codeFilename = document.querySelector(".code-filename");

function selectTab(tab, moveFocus = false) {
  tabs.forEach((candidate) => {
    const isSelected = candidate === tab;
    const panel = document.getElementById(candidate.getAttribute("aria-controls"));

    candidate.setAttribute("aria-selected", String(isSelected));
    candidate.tabIndex = isSelected ? 0 : -1;

    if (panel) {
      panel.hidden = !isSelected;
    }
  });

  if (codeFilename && tab.dataset.filename) {
    codeFilename.textContent = tab.dataset.filename;
  }

  if (moveFocus) {
    tab.focus();
  }
}

if (tabList) {
  tabList.addEventListener("click", (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) selectTab(tab);
  });

  tabList.addEventListener("keydown", (event) => {
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex === -1) return;

    const lastIndex = tabs.length - 1;
    let nextIndex;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
        break;
      case "ArrowLeft":
        nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = lastIndex;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectTab(tabs[nextIndex], true);
  });
}

const navToggle = document.querySelector(".nav-toggle");
const mobileNav = document.getElementById("mobile-nav");
const desktopQuery = window.matchMedia("(min-width: 961px)");

function setMenu(open, { restoreFocus = false } = {}) {
  if (!navToggle || !mobileNav) return;

  mobileNav.hidden = !open;
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");

  if (restoreFocus) {
    navToggle.focus();
  }
}

if (navToggle && mobileNav) {
  navToggle.addEventListener("click", () => {
    setMenu(navToggle.getAttribute("aria-expanded") !== "true");
  });

  mobileNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileNav.hidden) {
      setMenu(false, { restoreFocus: true });
    }
  });

  document.addEventListener("click", (event) => {
    if (mobileNav.hidden) return;
    if (mobileNav.contains(event.target) || navToggle.contains(event.target)) return;
    setMenu(false);
  });

  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
}
