const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("profile-card-theme");

if (savedTheme === "dark") {
  document.documentElement.dataset.theme = "dark";
}

function updateThemeToggle() {
  const isDark = document.documentElement.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "라이트 모드 켜기" : "다크 모드 켜기",
  );
}

updateThemeToggle();

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme !== "dark";

  if (isDark) {
    document.documentElement.dataset.theme = "dark";
  } else {
    delete document.documentElement.dataset.theme;
  }

  localStorage.setItem("profile-card-theme", isDark ? "dark" : "light");
  updateThemeToggle();
});
