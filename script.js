document.addEventListener('DOMContentLoaded', () => {
  const contactBtn = document.getElementById('contactBtn');

  // 연락하기 버튼 클릭 이벤트 예시
  contactBtn.addEventListener('click', () => {
    alert('이메일 주소(example@email.com)로 연결됩니다.');
    // 실제 연결 시: location.href = "mailto:your-email@example.com";
  });
});