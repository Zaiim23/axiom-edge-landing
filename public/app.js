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
const menuLabel = document.querySelector("[data-menu-label]");
const desktopQuery = window.matchMedia("(min-width: 961px)");

function setMobileNav(open, returnFocus = false) {
  if (!navToggle || !mobileNav) return;

  mobileNav.hidden = !open;
  navToggle.setAttribute("aria-expanded", String(open));

  if (menuLabel) {
    menuLabel.textContent = open ? "Close menu" : "Open menu";
  }

  if (!open && returnFocus) {
    navToggle.focus();
  }
}

if (navToggle && mobileNav) {
  navToggle.addEventListener("click", () => {
    setMobileNav(mobileNav.hidden);
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileNav(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileNav.hidden) {
      setMobileNav(false, true);
    }
  });

  desktopQuery.addEventListener("change", (event) => {
    if (event.matches) setMobileNav(false);
  });
}
