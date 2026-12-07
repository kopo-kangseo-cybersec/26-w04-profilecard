# `style.css` 코드 설명 (CSS 디자인과 반응형 이해하기)

`style.css`는 `index.html`로 만든 뼈대에 **색상, 배치, 그라데이션, 반응형, 다크모드 스타일**을 입힙니다.

## 1. CSS 변수(`:root`)로 색상 한곳에서 관리하기
- `:root` 안에 `--primary-color`, `--bg-gradient`, `--card-gradient`, `--text-main` 같은 변수를 정의해 두었습니다.
- 이렇게 변수로 관리하면 다크모드로 바뀔 때 카드마다 일일이 색을 다시 적지 않고 변수 값만 덮어써서 전체 테마를 한 번에 바꿀 수 있습니다.
- `@media (prefers-color-scheme: dark)`는 사용자의 OS가 다크모드일 때 자동으로 어두운 색상을 적용하고, `:root[data-theme="dark"]` / `:root[data-theme="light"]`는 사용자가 토글 버튼을 눌러 직접 선택한 테마를 우선 적용합니다.

## 2. 가운데 배치와 카드 그라데이션
- `body`에 `display: flex; justify-content: center; align-items: center; min-block-size: 100dvh;`를 적용해 카드가 화면 정중앙에 오도록 배치했습니다.
- `.card-container`는 `max-inline-size: 380px;`로 PC에서 카드가 너무 넓어지지 않게 제한하고, `background: var(--card-gradient)`로 은은한 그라데이션 배경을 넣었습니다.
- `.profile-img-container`의 `margin: -55px auto 16px;`는 위쪽 배너(`.card-header`)와 흰색 본문(`.card-body`) 경계에 원형 프로필 사진이 절반 걸치도록 음수 마진을 준 기법입니다.

## 3. 링크 버튼과 Hover / Focus 효과
- `.link-section`은 `display: flex; flex-direction: column; gap: 10px;`로 세로 버튼 목록의 간격을 일정하게 맞췄습니다.
- `.link-btn--primary`는 가장 강조하고 싶은 "웹콘텐츠 포트폴리오 허브" 버튼에만 포인트 색을 입히기 위한 보조 클래스입니다.
- `:focus-visible` 스타일을 추가해 마우스 없이 키보드 `Tab` 키로 이동할 때도 어느 버튼이 선택되었는지 선명한 테두리로 알 수 있습니다.

## 4. 반응형 미디어 쿼리(`@media`)
- `@media (max-width: 480px)` 블록은 화면 너비가 480px 이하인 스마트폰에서 여백과 글자 크기를 조금 줄여 작은 화면에서도 내용이 깨지지 않게 조절합니다.
- `@media (prefers-reduced-motion: no-preference)`를 사용해 애니메이션 줄이기 설정을 켠 사용자에게는 호버 시 움직임 효과를 끄도록 배려했습니다.
