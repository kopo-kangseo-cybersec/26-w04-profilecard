# JavaScript 학습 문서

`script.js`는 다크모드/라이트모드 버튼 클릭을 처리합니다. HTML 요소는 그대로 두고, 최상위 HTML 요소의 테마 속성과 버튼의 접근성 정보를 업데이트합니다.

## 버튼 요소 찾기

```js
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeLabel = themeToggle.querySelector(".theme-toggle__label");
const themeIcon = themeToggle.querySelector(".theme-toggle__icon");
```

`document.querySelector()`는 CSS 선택자에 해당하는 첫 HTML 요소를 찾습니다. `data-theme-toggle`은 버튼을 찾기 위한 사용자 지정 속성입니다. 버튼 안의 글자와 장식 아이콘도 각각 찾아둡니다. `const`는 다시 다른 요소를 가리키도록 바꾸지 않을 변수를 선언합니다.

## 테마 적용 함수

```js
function setTheme(theme) {
  const isDark = theme === "dark";

  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  // ...
}
```

`setTheme()`은 테마 변경에 필요한 동작을 한곳에서 처리합니다. `document.documentElement`는 HTML 문서의 `<html>` 요소입니다. `dataset.theme`에 테마 이름을 기록하면 CSS의 `:root[data-theme="dark"]` 선택자가 이를 감지합니다.

`theme === "dark"`는 전달받은 값이 `"dark"`인지 확인합니다. 물음표와 콜론을 사용하는 조건 연산자는 조건이 참이면 앞의 값, 거짓이면 뒤의 값을 선택합니다. `String(isDark)`는 `aria-pressed`에 필요한 문자열 `"true"` 또는 `"false"`를 만듭니다.

버튼의 `aria-label`, 화면에 표시되는 글자, 아이콘도 현재 테마에 맞춰 함께 바꿉니다. 다크모드가 적용되면 버튼은 “라이트 모드로 전환”이라고 안내하고 `aria-pressed="true"`를 가집니다.

## 클릭 이벤트와 상태 전환

```js
themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  setTheme(isDark ? "light" : "dark");
});
```

`addEventListener("click", ...)`은 사용자가 버튼을 클릭할 때 실행할 함수를 등록합니다. 현재 테마가 다크이면 라이트로, 그렇지 않으면 다크로 전환합니다. `setTheme()`을 호출해 색상뿐 아니라 버튼 라벨과 스크린 리더 상태도 같이 업데이트합니다.

처음 페이지를 열 때는 HTML의 기본 상태인 라이트모드로 표시됩니다. 버튼을 누르면 현재 페이지에만 테마가 적용됩니다.
