# HTML 학습 문서

`index.html`은 프로필 카드의 콘텐츠와 문서 구조를 담당합니다. HTML 요소로 정보를 의미 있게 묶고, `style.css`와 `script.js`를 연결합니다.

## 문서 설정과 파일 연결

```html
<!doctype html>
<html lang="ko">
```

`<!doctype html>`은 브라우저가 표준 HTML 방식으로 문서를 표시하도록 합니다. `lang="ko"`는 문서의 주 언어가 한국어임을 알려 스크린 리더와 검색 엔진이 콘텐츠를 더 잘 처리하도록 돕습니다.

`<head>` 안에는 문자 인코딩, 모바일 화면 설정, 검색 결과에 사용할 설명, 브라우저 탭 제목이 있습니다. 아래 태그가 별도 파일을 불러옵니다.

```html
<link rel="stylesheet" href="style.css">
<script src="script.js" defer></script>
```

`defer`는 HTML 문서를 먼저 읽은 뒤 JavaScript를 실행합니다. 그래서 스크립트가 페이지 버튼을 찾을 때 해당 요소가 이미 준비되어 있습니다.

## 페이지의 의미 있는 구조

```html
<main class="page">
  <button ...>...</button>
  <article class="profile-card" aria-labelledby="profile-name">
    ...
  </article>
</main>
```

`<main>`은 페이지의 중심 콘텐츠를 표시합니다. `<article>`은 프로필 하나를 독립된 콘텐츠로 묶습니다. `aria-labelledby="profile-name"`은 프로필 카드의 접근 가능한 이름을 `<h1>` 제목과 연결합니다.

각 요소의 `class`는 CSS에서 디자인을 적용할 때 사용하는 이름입니다. 예를 들어 `profile-card__avatar`는 프로필 카드 안의 이미지를 가리킵니다.

## 프로필 정보와 이미지

프로필 사진은 별도 파일인 `avatar.svg`를 불러옵니다.

```html
<img
  class="profile-card__avatar"
  src="avatar.svg"
  alt="신준영 프로필 일러스트"
  width="112"
  height="112"
>
```

`alt`는 이미지가 보이지 않을 때 대신 읽히는 설명입니다. `width`와 `height`는 이미지의 표시 크기를 알려줍니다. 이름은 `<h1>`, 소속과 소개는 `<p>`로 나누어 제목과 문장을 구분했습니다.

## SNS와 링크 버튼

GitHub 아이콘은 외부 아이콘 라이브러리 대신 HTML 안의 SVG로 표시합니다. `aria-label`은 아이콘만 있는 링크의 목적을 설명하고, `aria-hidden="true"`는 장식용 SVG가 스크린 리더에서 중복으로 읽히지 않게 합니다.

외부 링크에는 `target="_blank"`와 함께 `rel="noopener noreferrer"`를 사용합니다. 새 탭에서 열린 페이지가 현재 페이지를 제어하지 못하게 합니다. 링크는 실제로 제공된 GitHub 프로필 주소와 그 프로필의 저장소 목록 주소만 사용합니다.

버튼 모양의 링크도 `<a>` 요소입니다. 다른 페이지로 이동하는 기능이므로 버튼(`<button>`)이 아닌 링크를 사용하고, CSS로 버튼처럼 보이게 했습니다.

## 접근성 속성

- SNS 아이콘 링크는 `aria-label`로 링크 내용을 알립니다.
- 다크모드 버튼은 `aria-label`과 `aria-pressed`로 목적과 현재 상태를 나타냅니다.
- 장식용 아이콘에는 `aria-hidden="true"`를 설정했습니다.
- 제목은 `<h1>`과 `<h2>` 순서로 구성했습니다.
