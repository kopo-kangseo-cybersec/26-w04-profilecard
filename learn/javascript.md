# JavaScript 학습 문서 (`script.js`)

이 문서는 `script.js`가 다크모드/라이트모드 전환 버튼 클릭을 어떻게 감지하고 화면과 저장소(`localStorage`)를 업데이트하는지 설명합니다.

---

## 1. 테마 이름 상수 정의 (`THEME_STORAGE_KEY`)

```javascript
const THEME_STORAGE_KEY = "profile-card-theme";
```

- 사용자가 선택한 테마(`"dark"` 또는 `"light"`)를 브라우저에 기억해둘 때 사용할 키(이름)를 상수로 선언했습니다.
- 새로고침하거나 페이지를 다시 열어도 마지막에 고른 테마가 유지됩니다.

---

## 2. 화면에 테마를 적용하는 함수 (`applyTheme`)

```javascript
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
```

- `document.body.classList.toggle("dark-mode", isDark)`: `isDark`가 `true`이면 `<body>`에 `dark-mode` 클래스를 붙이고, `false`이면 뗍니다. CSS에서 `body.dark-mode` 스타일이 연결되어 있으므로 이 한 줄로 화면 전체 색상이 바뀝니다.
- 삼항 연산자(`isDark ? "☀️" : "🌙"`)를 사용해 다크모드일 때는 해 아이콘과 `"라이트"` 글자를, 라이트모드일 때는 달 아이콘과 `"다크"` 글자를 보여줍니다.
- `setAttribute(...)`로 접근성 속성(`aria-pressed`, `aria-label`)도 현재 상태에 맞게 최신화합니다.

---

## 3. 페이지 로드 시 초기 테마 결정 (`DOMContentLoaded`)

```javascript
document.addEventListener("DOMContentLoaded", () => {
  const themeToggleBtn = document.getElementById("theme-toggle");
  const clickableLinks = document.querySelectorAll(".social-link, .link-button");

  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initialDark = savedTheme ? savedTheme === "dark" : prefersDark;

  applyTheme(initialDark, themeToggleBtn);
```

- `DOMContentLoaded`: HTML 문서의 모든 태그가 준비된 직후에 코드를 실행하도록 기다립니다.
- `localStorage.getItem(...)`: 이전에 저장한 테마 설정이 있는지 확인합니다.
- 저장된 값이 없다면 운영체제/브라우저의 다크모드 설정(`prefers-color-scheme: dark`)을 참고해 처음 화면 테마를 정합니다.

---

## 4. 버튼 클릭 시 동작 연결 (`click` 이벤트)

```javascript
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const nextIsDark = !document.body.classList.contains("dark-mode");
      applyTheme(nextIsDark, themeToggleBtn);
      localStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? "dark" : "light");
    });
  }
```

- **클릭 → 색상 전환 흐름**:
  1. 사용자가 우측 상단 버튼(`#theme-toggle`)을 클릭(`click`)합니다.
  2. 현재 `<body>`에 `dark-mode` 클래스가 있는지 확인한 뒤 그 반대값(`!`)을 `nextIsDark`에 담습니다.
  3. `applyTheme(nextIsDark, themeToggleBtn)`를 호출해 `dark-mode` 클래스를 추가하거나 제거하고 버튼 아이콘/텍스트를 바꿉니다.
  4. `localStorage.setItem(...)`으로 바뀐 테마를 브라우저에 저장합니다.

---

## 5. SNS 및 링크 버튼 클릭 로그 기록

```javascript
  clickableLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const label =
        link.getAttribute("aria-label") ||
        link.querySelector("strong")?.textContent ||
        "외부";
      console.log(`${label} 링크로 이동합니다.`);
    });
  });
```

- `document.querySelectorAll(".social-link, .link-button")`로 찾은 모든 링크 요소에 클릭 이벤트를 연결합니다.
- 링크를 누르면 브라우저 개발자 도구 콘솔(`console.log`)에 어떤 링크로 이동하는지 메시지를 출력합니다.
