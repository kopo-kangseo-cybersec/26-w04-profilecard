const THEME_STORAGE_KEY = "profile-card-theme";

function applyTheme(isDark, toggleButton) {
  document.body.classList.toggle("dark-mode", isDark);

  if (!toggleButton) {
    return;
  }

  const iconEl = toggleButton.querySelector(".theme-icon");
  const labelEl = toggleButton.querySelector(".theme-label");

  if (iconEl) {
    iconEl.textContent = isDark ? "☀️" : "🌙";
  }
  if (labelEl) {
    labelEl.textContent = isDark ? "라이트" : "다크";
  }

  toggleButton.setAttribute("aria-pressed", String(isDark));
  toggleButton.setAttribute(
    "aria-label",
    isDark ? "라이트 모드로 전환" : "다크 모드로 전환"
  );
}

document.addEventListener("DOMContentLoaded", () => {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const clickableLinks = document.querySelectorAll(".social-link, .link-button");

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialDark = savedTheme ? savedTheme === "dark" : prefersDark;

  applyTheme(initialDark, themeToggleBtn);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextIsDark = !document.body.classList.contains("dark-mode");
      applyTheme(nextIsDark, themeToggleBtn);
      localStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? "dark" : "light");
    });
  }

  clickableLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const label =
        link.getAttribute("aria-label") ||
        link.querySelector("strong")?.textContent ||
        "외부";
      console.log(`${label} 링크로 이동합니다.`);
    });
  });
});
