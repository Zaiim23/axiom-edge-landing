const tabButtons = Array.from(document.querySelectorAll(".code-tab"));
const codeFilename = document.querySelector(".code-filename");
const tabList = document.querySelector(".code-tabs");

const codeFilenames = {
  "panel-js": "edge.config.ts",
  "panel-rust": "edge.rs",
  "panel-cpp": "edge.cpp",
};

function selectTab(selectedButton, moveFocus = false) {
  tabButtons.forEach((button) => {
    const isSelected = button === selectedButton;
    const panel = document.getElementById(button.getAttribute("aria-controls"));

    button.setAttribute("aria-selected", String(isSelected));
    button.tabIndex = isSelected ? 0 : -1;

    if (panel) {
      panel.hidden = !isSelected;
    }
  });

  const filename = codeFilenames[selectedButton.getAttribute("aria-controls")];
  if (filename && codeFilename) {
    codeFilename.textContent = filename;
  }

  if (moveFocus) {
    selectedButton.focus();
  }
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => selectTab(button));
});

if (tabList) {
  tabList.addEventListener("keydown", (event) => {
    const activeIndex = tabButtons.indexOf(document.activeElement);
    if (activeIndex === -1) return;

    let nextIndex = activeIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (activeIndex + 1) % tabButtons.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (activeIndex - 1 + tabButtons.length) % tabButtons.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabButtons.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    selectTab(tabButtons[nextIndex], true);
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
