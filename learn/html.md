# `index.html` 코드 설명 (HTML 구조 이해하기)

`index.html`은 프로필 카드 화면의 **뼈대(내용과 구조)**를 담당합니다.

## 1. `<head>` 영역 — 문서 설정과 외부 파일 연결
- `<meta charset="UTF-8" />`: 한글이 깨지지 않도록 UTF-8 문자 인코딩을 지정합니다.
- `<meta name="viewport" content="width=device-width, initial-scale=1.0" />`: 스마트폰에서도 화면 너비에 맞게 보이도록 뷰포트를 설정합니다.
- `<meta name="color-scheme" content="light dark" />`: 브라우저에 이 페이지가 라이트 모드와 다크 모드를 모두 지원한다는 것을 알립니다.
- `<link rel="stylesheet" href="style.css" />`: 디자인을 담당하는 CSS 파일을 연결합니다.
- Font Awesome `<link>`: GitHub, LinkedIn, Instagram 등 아이콘을 불러오기 위해 연결합니다.

## 2. `<body>` 영역 — 화면에 보이는 구조
- `<main class="card-container">`: 카드 전체를 감싸는 중심 컨테이너입니다. 시맨틱 태그 `<main>`을 써서 페이지의 핵심 내용임을 나타냅니다.
- `<div class="card-header">`: 카드 상단의 그라데이션 배너 영역입니다. 오른쪽 위에는 다크모드/라이트모드 전환용 `<button id="themeToggle">`이 들어 있습니다.
- `<div class="card-body">`: 프로필 사진, 이름, 소개, 소셜 아이콘, 링크 버튼들이 들어가는 본문 영역입니다.
  - `.profile-img-container` 안의 `<img>`: 원형으로 잘라 보여줄 프로필 사진입니다. `alt` 속성으로 이미지 설명을 넣어 접근성을 챙겼습니다.
  - `<h1 class="profile-name">`, `<p class="profile-role">`, `<p class="profile-bio">`: 이름, 전공·역할, 한 줄 소개를 보여줍니다.
  - `<nav class="social-links">`: GitHub, LinkedIn, Instagram으로 이동하는 둥근 아이콘 링크 모음입니다. `target="_blank"`와 `rel="noopener noreferrer"`를 함께 써서 새 탭 이동 시 보안을 지켰습니다.
  - `<section class="link-section">`: 리틀리(링크 허브)처럼 포트폴리오 허브, GitHub 저장소, 비밀번호 보안 도구 페이지로 바로 이동할 수 있는 버튼 목록입니다.
- `<script src="script.js"></script>`: 다크모드 클릭 동작을 연결하는 자바스크립트 파일을 `</body>` 직전에 불러옵니다.
