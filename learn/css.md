# CSS 학습 문서 (`style.css`)

이 문서는 `style.css`가 프로필 카드의 색상, 배치, 그라데이션, 반응형 레이아웃, 다크모드를 어떻게 구현하는지 설명합니다.

---

## 1. 색상 변수와 다크모드 (`:root`와 `body.dark-mode`)

```css
:root {
  --page-bg: linear-gradient(135deg, #e0e7ff 0%, #f0f9ff 50%, #ede9fe 100%);
  --card-bg: linear-gradient(160deg, #ffffff 0%, #eef2ff 55%, #e0f2fe 100%);
  --text-primary: #0f172a;
  --accent-color: #4f46e5;
  ...
}

body.dark-mode {
  --page-bg: linear-gradient(135deg, #020617 0%, #0f172a 55%, #1e1b4b 100%);
  --card-bg: linear-gradient(160deg, #1e293b 0%, #0f172a 60%, #1e1b4b 100%);
  --text-primary: #f8fafc;
  --accent-color: #818cf8;
  ...
}
```

- `--page-bg`, `--text-primary`처럼 `--`로 시작하는 이름은 **CSS 변수(Custom Properties)**입니다.
- `#4f46e5`처럼 `#`으로 시작하는 6자리 코드는 16진수(HEX) 색상 값입니다.
- 기본 상태에서는 `:root`의 밝은 색상 변수를 사용하고, `<body>`에 `dark-mode` 클래스가 붙으면 `body.dark-mode`에 정의된 어두운 색상으로 한꺼번에 바뀝니다.
- `linear-gradient(각도, 시작색, 중간색, 끝색)`은 여러 색이 부드럽게 이어지는 그라데이션 배경을 만듭니다.

---

## 2. 기본 초기화와 화면 가운데 정렬 (`*`, `body`)

```css
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  min-height: 100vh;
  background: var(--page-bg);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  transition: background 0.3s ease, color 0.3s ease;
}
```

- `box-sizing: border-box`: 테두리(`border`)와 안쪽 여백(`padding`)을 요소의 전체 너비 계산에 포함시켜 레이아웃이 예상치 않게 커지는 것을 막습니다.
- `min-height: 100vh`: 화면 높이(`100vh`)만큼 최소 높이를 확보합니다.
- `display: flex`, `align-items: center`, `justify-content: center`: 카드를 화면의 세로·가로 정중앙에 배치합니다.
- `transition`: 테마가 바뀔 때 색상이 0.3초에 걸쳐 부드럽게 변하도록 만듭니다.

---

## 3. 프로필 카드와 우측 상단 버튼 배치 (`.profile-card`, `.theme-toggle`)

```css
.profile-card {
  position: relative;
  width: 100%;
  max-width: 420px;
  background: var(--card-bg);
  border-radius: 26px;
  ...
}

.theme-toggle {
  position: absolute;
  top: 18px;
  right: 18px;
  border-radius: 999px;
  cursor: pointer;
}
```

- `.profile-card`에 `position: relative`를 주면, 그 안의 `.theme-toggle`에 `position: absolute; top: 18px; right: 18px;`를 지정했을 때 **카드 내부의 오른쪽 위 모서리**를 기준으로 정확히 고정됩니다.
- `max-width: 420px`와 `width: 100%`를 함께 쓰면, 데스크톱에서는 420px을 넘지 않고 모바일에서는 화면 폭에 맞춰 자동으로 줄어듭니다.

---

## 4. 원형 프로필 사진과 버튼 상호작용 (`.avatar-wrapper`, `:hover`)

```css
.avatar-wrapper {
  width: 112px;
  height: 112px;
  border-radius: 50%;
  padding: 4px;
  background: var(--avatar-ring);
}

.profile-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}
```

- `border-radius: 50%`는 정사각형 요소를 완전한 원형으로 만듭니다.
- `.avatar-wrapper`에 `padding: 4px`와 그라데이션 배경을 주어 이미지 바깥에 얇은 컬러 테두리 링이 생기도록 했습니다.
- `.social-link:hover`, `.link-button:hover`에서는 `transform: translateY(-2px)`를 적용해 마우스를 올렸을 때 버튼이 살짝 위로 떠오르는 효과를 줍니다.

---

## 5. 모바일 반응형 처리 (`@media`)

```css
@media (max-width: 480px) {
  body {
    padding: 16px;
  }

  .profile-card {
    padding: 52px 20px 26px;
    border-radius: 22px;
  }

  .avatar-wrapper {
    width: 96px;
    height: 96px;
  }
}
```

- `@media (max-width: 480px)`는 화면 가로 길이가 **480px 이하인 모바일 기기**에서만 실행되는 규칙입니다.
- 작은 화면에서 여백이 너무 크거나 글자가 넘치지 않도록 바깥 여백(`padding`), 아바타 크기(`96px`), 제목 글자 크기(`1.35rem`)를 조금씩 줄여 균형을 맞춥니다.
