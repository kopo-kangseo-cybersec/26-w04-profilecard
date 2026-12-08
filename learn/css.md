# CSS 코드 읽기

- `*` 선택자는 요소의 기본 여백을 없애고 `box-sizing: border-box`를 적용합니다.
- `:root`의 사용자 지정 속성은 배경, 카드, 글자, 버튼 색을 한 곳에서 관리합니다.
- `prefers-color-scheme`은 브라우저의 기본 테마 설정을 반영합니다.
- `<meta name="color-scheme">`의 값에 따라 `:root:has(...)`가 테마 색과 브라우저 UI를 맞춥니다.
- Flexbox로 카드 안의 프로필 요소와 버튼을 세로·가로로 배치합니다.
- `@media (max-width: 480px)`는 좁은 화면에서 카드 여백과 글자 크기를 줄입니다.
- `:focus-visible`은 키보드로 이동할 때 버튼과 링크의 위치를 보여줍니다.
- `prefers-reduced-motion`은 움직임을 줄여 달라는 시스템 설정을 존중합니다.
