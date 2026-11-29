# CSS 학습 문서

`style.css`는 HTML에 색상, 간격, 반응형 레이아웃, 애니메이션을 적용합니다. 대부분의 색은 CSS 사용자 지정 속성으로 관리하며, 테마가 바뀌면 같은 요소가 다른 색을 사용합니다.

## 공통 설정과 변수

```css
:root {
  color-scheme: light;
  --color-card: #ffffff;
  --color-heading: #142744;
  --color-accent: #3277d3;
}
```

`:root`는 문서 최상위 요소를 선택합니다. `--color-card`처럼 `--`로 시작하는 이름은 CSS 변수입니다. `var(--color-card)`로 다시 사용할 수 있어 색상을 한 곳에서 일관되게 관리합니다. `color-scheme`은 브라우저가 기본 컨트롤을 어떤 테마로 표시할지 알려줍니다.

`box-sizing: border-box`를 전체 요소에 적용해 지정한 너비에 안쪽 여백과 테두리가 포함되게 합니다. 기본 글꼴 목록에는 운영체제에 설치되어 있을 수 있는 한글 글꼴을 포함했습니다.

## 배경과 카드 배치

페이지는 Grid를 사용해 프로필 카드를 가운데에 놓습니다.

```css
.page {
  display: grid;
  min-height: 100vh;
  place-items: center;
}
```

`100vh`는 브라우저 화면 높이만큼의 최소 높이를 의미합니다. `place-items: center`는 가로와 세로 방향 모두 가운데 정렬합니다. 페이지 배경에는 CSS `linear-gradient()`를 사용해 밝은 네이비·블루 계열의 그라데이션을 표시합니다.

프로필 카드의 `width: min(100%, 440px)`는 카드가 부모보다 넓어지지 않으면서 최대 폭은 440픽셀이 되도록 합니다. `border-radius`, `box-shadow`, `overflow: hidden`으로 둥근 모서리와 그림자를 만들고 상단 색상 띠가 카드 바깥으로 넘치지 않게 합니다.

## 원형 이미지와 링크

이미지에 같은 너비와 높이, `border-radius: 50%`를 적용해 원형으로 만듭니다. `object-fit: cover`는 이미지 비율을 유지하면서 원 안을 채웁니다.

링크 버튼은 Flexbox로 글자와 화살표를 양 끝에 배치합니다. `:hover`는 포인터가 버튼 위에 있을 때의 스타일이고, `:focus-visible`은 키보드로 이동해 온 요소를 알아볼 수 있게 하는 외곽선입니다. `transition`은 호버 시 색과 위치가 갑자기 바뀌지 않도록 합니다.

## 반응형 레이아웃

```css
@media (max-width: 480px) {
  .page {
    padding: 82px 16px 24px;
  }
}
```

`@media` 안의 규칙은 화면 폭이 480픽셀 이하일 때 적용됩니다. 작은 화면에서는 여백과 카드 안쪽 간격을 줄이고, 상단의 테마 버튼이 카드와 겹치지 않도록 페이지 위쪽 여백을 늘립니다.

## 다크모드

```css
:root[data-theme="dark"] {
  color-scheme: dark;
  --color-card: #17243a;
  --color-heading: #edf4ff;
}
```

JavaScript가 HTML 최상위 요소에 `data-theme="dark"`를 설정하면 이 선택자에 해당하는 변수들이 적용됩니다. 컴포넌트는 기존의 `var(--color-card)` 같은 변수를 계속 사용하므로, 각 요소마다 테마별 스타일을 중복 작성하지 않아도 됩니다.

## 애니메이션과 모션 설정

`@keyframes card-enter`는 카드가 아래쪽에서 조금 올라오며 나타나는 시작 애니메이션을 정의합니다. `prefers-reduced-motion: reduce` 미디어 쿼리는 기기에서 동작 줄이기를 요청한 사용자에게 애니메이션과 전환을 최소화합니다.
