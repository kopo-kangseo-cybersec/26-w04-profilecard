# HTML 학습 문서 (`index.html`)

이 문서는 완성된 프로필 카드의 `index.html`이 어떤 구조로 이루어져 있고, 각 태그와 `class`가 무슨 역할을 하는지 쉽게 풀어서 설명합니다.

---

## 1. 문서의 기본 뼈대 (`<!DOCTYPE html>`, `<head>`, `<body>`)

```html
<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>김태윤 | 프로필 카드</title>
    <link rel="stylesheet" href="style.css" />
  </head>
```

- `<!DOCTYPE html>`: 브라우저에게 이 파일이 최신 HTML5 문서임을 알려줍니다.
- `<html lang="ko">`: 문서의 기본 언어가 한국어(`ko`)임을 표시합니다.
- `<meta charset="UTF-8" />`: 한글이나 이모지(🌙, 💻 등)가 깨지지 않도록 문자 인코딩을 지정합니다.
- `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`: 스마트폰처럼 작은 화면에서도 화면 너비에 맞게 자연스럽게 보이도록 하는 **반응형 웹의 필수 설정**입니다.
- `<link rel="stylesheet" href="style.css" />`: 디자인을 담당하는 CSS 파일(`style.css`)을 연결합니다.

---

## 2. 카드 전체를 감싸는 영역 (`<main>`, `<section>`)

```html
  <body>
    <main class="page-wrapper">
      <section class="profile-card" aria-label="개인 프로필 카드">
```

- `<main class="page-wrapper">`: 페이지의 핵심 콘텐츠 영역을 감싸며, CSS에서 카드를 화면 한가운데 정렬하는 데 사용됩니다.
- `<section class="profile-card">`: 실제 프로필 카드 한 장을 나타내는 묶음입니다.
- `aria-label`: 화면 낭독기(스크린 리더)를 쓰는 사용자에게 이 영역이 "개인 프로필 카드"임을 알려주는 접근성 속성입니다.

---

## 3. 우측 상단 다크모드 토글 버튼 (`<button>`)

```html
        <button
          id="theme-toggle"
          class="theme-toggle"
          type="button"
          aria-label="다크 모드로 전환"
          aria-pressed="false"
        >
          <span class="theme-icon" aria-hidden="true">🌙</span>
          <span class="theme-label">다크</span>
        </button>
```

- `id="theme-toggle"`: JavaScript(`script.js`)에서 이 버튼을 정확히 찾아 클릭 이벤트를 연결하기 위한 고유 이름표입니다.
- `type="button"`: 폼 전송용이 아닌 일반 클릭 버튼임을 명시합니다.
- `aria-pressed="false"`: 현재 눌린 상태(다크모드 여부)를 보조공학 기기에 전달하는 속성으로, 클릭할 때마다 JavaScript가 값을 바꿉니다.

---

## 4. 프로필 사진과 자기소개 (`<img>`, `<h1>`, `<p>`)

```html
        <div class="avatar-wrapper">
          <img
            class="profile-avatar"
            src="assets/avatar.svg"
            alt="김태윤 프로필 사진"
          />
        </div>

        <div class="profile-info">
          <h1 class="profile-name">김태윤</h1>
          <p class="profile-role">Web &amp; Software Developer</p>
          <p class="profile-bio">
            새로운 기술을 직접 만들고 기록하며 성장하는 것을 좋아합니다.
          </p>
        </div>
```

- `<div>`와 `class`: 관련된 요소들을 하나로 묶고(`avatar-wrapper`, `profile-info`), CSS에서 여백과 배치를 쉽게 지정하기 위해 사용합니다.
- `<img src="assets/avatar.svg" alt="..." />`: `assets` 폴더 안의 아바타 이미지를 화면에 표시합니다. `alt`는 이미지가 안 뜨거나 스크린 리더가 읽을 때 대신 보여주는 설명 텍스트입니다.
- `<h1>`: 페이지에서 가장 중요한 제목(이름)을 나타냅니다.
- `<p>`: 역할(`profile-role`)과 한 줄 소개(`profile-bio`) 같은 문단을 표시합니다.

---

## 5. SNS 아이콘 링크 (`<nav>`, `<a>`, `<svg>`)

```html
        <nav class="social-links" aria-label="SNS 링크">
          <a
            class="social-link"
            href="https://github.com/taeyoon-hack"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">...</svg>
          </a>
```

- `<nav>`: 외부 링크 모음(내비게이션)을 뜻하는 시맨틱 태그입니다.
- `<a href="...">`: 클릭했을 때 지정한 주소(`href`)로 이동시키는 링크 태그입니다.
- `target="_blank"`: 링크를 현재 창이 아니라 **새 탭**에서 엽니다.
- `rel="noopener noreferrer"`: `target="_blank"`를 쓸 때 새 탭이 기존 탭을 조작하지 못하도록 막아주는 보안 습관입니다.
- `<svg>`: GitHub, LinkedIn, Instagram 아이콘을 깨지지 않는 벡터 그래픽으로 그립니다.

---

## 6. 링크 버튼 목록과 스크립트 연결 (`<section class="link-section">`, `<script>`)

```html
        <div class="divider" role="separator"></div>

        <section class="link-section" aria-label="주요 링크 목록">
          <a class="link-button" href="..." target="_blank" rel="noopener noreferrer">
            <span class="link-button-left">
              <span class="link-icon" aria-hidden="true">💻</span>
              <span class="link-text">
                <strong>GitHub 프로젝트</strong>
                <small>진행 중인 코드와 저장소 모음</small>
              </span>
            </span>
            <span class="link-arrow" aria-hidden="true">→</span>
          </a>
          ...
        </section>
```

- `link-button` 구조를 3번 반복해 GitHub 프로젝트, 포트폴리오 허브, 개발 블로그 버튼을 만들었습니다. 구조가 같기 때문에 CSS 클래스(`.link-button`) 하나만 꾸며도 모든 버튼이 일관된 디자인을 유지합니다.
- 맨 아래 `<script src="script.js"></script>`는 HTML 요소들이 모두 만들어진 뒤 JavaScript를 실행하도록 `<body>`가 닫히기 직전에 배치했습니다.
