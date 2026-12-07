document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeToggleBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');
  const metaColorScheme = document.querySelector('meta[name="color-scheme"]');
  const systemDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getCurrentTheme() {
    const saved = root.getAttribute('data-theme');
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    return systemDarkQuery.matches ? 'dark' : 'light';
  }

  function updateToggleUI(theme) {
    const isDark = theme === 'dark';
    themeToggleBtn.setAttribute('aria-pressed', String(isDark));
    themeToggleBtn.setAttribute(
      'aria-label',
      isDark ? '라이트모드로 전환' : '다크모드로 전환'
    );
    themeIcon.className = isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    themeText.textContent = isDark ? '라이트모드' : '다크모드';
  }

  function applyTheme(theme, persist = false) {
    if (theme === 'dark' || theme === 'light') {
      root.setAttribute('data-theme', theme);
      if (metaColorScheme) metaColorScheme.content = theme;
      if (persist) {
        try {
          localStorage.setItem('profilecard-theme', theme);
        } catch {
          // 저장 불가 환경에서도 화면 전환 유지
        }
      }
    }
    updateToggleUI(getCurrentTheme());
  }

  // 저장된 테마가 있으면 초기 적용
  try {
    const savedTheme = localStorage.getItem('profilecard-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      applyTheme(savedTheme, false);
    } else {
      updateToggleUI(getCurrentTheme());
    }
  } catch {
    updateToggleUI(getCurrentTheme());
  }

  // 다크모드/라이트모드 전환 버튼 클릭 이벤트
  themeToggleBtn.addEventListener('click', () => {
    const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(nextTheme, true);
  });
});
