# `script.js` 코드 설명 (JavaScript 동작 이해하기)

`script.js`는 사용자가 **다크모드 전환 버튼을 클릭했을 때 화면 테마를 바꾸고 기억하는 동작**을 담당합니다.

## 1. HTML 문서가 준비된 뒤 실행 (`DOMContentLoaded`)
```js
document.addEventListener('DOMContentLoaded', () => { ... });
```
- HTML 요소들이 모두 만들어진 다음에 `document.getElementById('themeToggle')` 등으로 버튼을 찾아야 오류가 나지 않기 때문에 `DOMContentLoaded` 이벤트 안에서 코드를 시작합니다.

## 2. 요소 찾기 및 현재 테마 확인
- `themeToggleBtn`, `themeIcon`, `themeText`를 `id`로 찾아 변수에 담아 둡니다.
- `getCurrentTheme()` 함수는 `<html>` 태그의 `data-theme` 속성이 있으면 그 값(`"dark"` 또는 `"light"`)을 반환하고, 아직 선택한 적이 없으면 OS 설정(`window.matchMedia('(prefers-color-scheme: dark)')`)을 따라 현재 테마를 판별합니다.

## 3. 버튼 UI와 테마 적용 (`applyTheme`, `updateToggleUI`)
- `applyTheme(theme, persist)`:
  1. `<html>` 태그에 `data-theme="dark"` 또는 `data-theme="light"` 속성을 설정합니다. 그러면 `style.css`의 해당 색상 변수들이 즉시 적용됩니다.
  2. `<meta name="color-scheme">` 값도 함께 갱신합니다.
  3. `persist`가 `true`이면 `localStorage.setItem('profilecard-theme', theme)`으로 브라우저에 저장해 새로고침 후에도 테마가 유지되도록 합니다.
- `updateToggleUI(theme)`: 현재 상태에 맞게 버튼 아이콘(`fa-moon` ↔ `fa-sun`), 텍스트(`다크모드` ↔ `라이트모드`), `aria-pressed` 속성을 바꿉니다.

## 4. 클릭 이벤트 연결 (`click`)
```js
themeToggleBtn.addEventListener('click', () => {
  const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme, true);
});
```
- 사용자가 우측 상단 버튼을 클릭(`click`)할 때마다 현재 테마의 반대 테마를 계산해 `applyTheme()`을 실행합니다.
