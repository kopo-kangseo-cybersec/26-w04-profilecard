document.addEventListener('DOMContentLoaded', () => {
  const contactBtn = document.getElementById('contactBtn');
  const likeBtn = document.getElementById('likeBtn');
  const heartIcon = document.getElementById('heartIcon');
  const likeCountEl = document.getElementById('likeCount');
  const profileImg = document.getElementById('profileImg');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeLabel = document.getElementById('themeLabel');
  const themeStatus = document.getElementById('themeStatus');
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  function getCurrentScheme() {
    const savedScheme = colorSchemeMeta.content;
    return savedScheme === 'light' || savedScheme === 'dark'
      ? savedScheme
      : systemPrefersDark.matches ? 'dark' : 'light';
  }

  function updateThemeControl() {
    const isDark = getCurrentScheme() === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeIcon.textContent = isDark ? '☀' : '☾';
    themeLabel.textContent = isDark ? '라이트 모드로 전환' : '다크 모드로 전환';
  }

  function setColorScheme(nextScheme) {
    const systemScheme = systemPrefersDark.matches ? 'dark' : 'light';
    const storedScheme = nextScheme === systemScheme ? null : nextScheme;
    colorSchemeMeta.content = storedScheme ?? 'light dark';

    try {
      if (storedScheme) {
        localStorage.setItem('color-scheme', storedScheme);
      } else {
        localStorage.removeItem('color-scheme');
      }
      themeStatus.textContent = '';
    } catch {
      themeStatus.textContent = '테마는 바뀌었지만 브라우저에 저장하지 못했습니다.';
    }

    updateThemeControl();
  }

  let isLiked = false;
  let currentLikes = parseInt(likeCountEl.textContent, 10);

  updateThemeControl();
  themeToggle.addEventListener('click', () => {
    setColorScheme(getCurrentScheme() === 'dark' ? 'light' : 'dark');
  });

  window.addEventListener('storage', (event) => {
    if (event.key === 'color-scheme') {
      colorSchemeMeta.content = event.newValue ?? 'light dark';
      updateThemeControl();
    }
  });

  systemPrefersDark.addEventListener('change', () => {
    if (colorSchemeMeta.content === 'light dark') {
      updateThemeControl();
    }
  });

  likeBtn.addEventListener('click', () => {
    isLiked = !isLiked;

    if (isLiked) {
      currentLikes++;
      likeBtn.classList.add('liked');
      heartIcon.className = 'fa-solid fa-heart';
    } else {
      currentLikes--;
      likeBtn.classList.remove('liked');
      heartIcon.className = 'fa-regular fa-heart';
    }

    likeCountEl.textContent = currentLikes;
  });

  contactBtn.addEventListener('click', () => {
    const email = 'user@example.com'; // 실제 이메일 주소로 변경
    window.location.href = `mailto:${email}`;
  });

  profileImg.addEventListener('click', () => {
    profileImg.style.transform = 'scale(0.9) rotate(-5deg)';
    setTimeout(() => {
      profileImg.style.transform = '';
    }, 200);
  });
});