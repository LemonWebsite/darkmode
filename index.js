let key;
let toggleSelector;
let addToggle;

const darkModeMql =
  window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

function setOptions(options = {}) {
  key = options.key || "darkMode";
  toggleSelector = options.toggleSelector || "dark-mode-toggle";
  addToggle = options.addToggle || false;
  if (addToggle && !toggleSelector) {
    console.warn(
      "addToggle is true but no toggleSelector provided. A toggle button will be added to the page.",
    );
  }
}

export function getDarkMode() {
  if (!key) return false;
  return localStorage.getItem(key) === "true";
}

function applyDarkMode() {
  if (getDarkMode()) {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
}

function toggleDarkMode() {
  const current = getDarkMode();
  localStorage.setItem(key, !current);
  applyDarkMode();
}

export function initDarkMode(options) {
  setOptions(options);

  const style = document.createElement("style");
  style.textContent = `
    .dark {
      background-color: #1c1c1c;
      color: #ffffff;
    }
  `;
  document.head.appendChild(style);

  // First-time default based on system
  if (!localStorage.getItem(key)) {
    localStorage.setItem(key, darkModeMql.matches);
  }

  applyDarkMode();
  if (addToggle) {
    const btn = document.createElement("button");
    btn.innerHTML = "Toggle Dark Mode";
    btn.style.position = "fixed";
    btn.style.bottom = "20px";
    btn.style.right = "20px";
    btn.style.padding = "10px 20px";
    btn.style.zIndex = "1000";
    btn.id = toggleSelector;
    document.body.appendChild(btn);
  }
  // Attach toggle automatically if selector provided
  const btn = document.querySelector(`#${toggleSelector}`);
  if (btn) {
    btn.addEventListener("click", toggleDarkMode);
  }
}
