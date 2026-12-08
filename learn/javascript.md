# JavaScript 코드 읽기

- `DOMContentLoaded` 이벤트 안에서 HTML 요소를 찾고 동작을 연결합니다.
- `likeBtn` 클릭 때 좋아요 상태와 숫자, 하트 아이콘을 함께 바꿉니다.
- `contactBtn`은 예시 이메일 주소로 메일 앱을 엽니다. 실제 연락처로 바꾸기 전 공개하지 않습니다.
- 테마 버튼은 현재 화면 테마의 반대쪽을 선택하고 `<meta name="color-scheme">`에 반영합니다.
- 테마는 `localStorage`에 저장하며, 브라우저 저장이 막혀도 현재 화면 테마 전환은 동작합니다.
- `storage` 이벤트는 다른 탭에서 바꾼 테마를 동기화합니다.
- `matchMedia`의 `change` 이벤트는 사용자가 시스템 테마를 따르는 동안 버튼 상태를 갱신합니다.
