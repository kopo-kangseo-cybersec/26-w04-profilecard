// DOM이 완전히 로드된 후 실행
document.addEventListener('DOMContentLoaded', () => {
    const connectBtn = document.getElementById('connectBtn');

    // '연락하기' 버튼 클릭 시 인터랙션 예시 (알림 및 콘솔 출력)
    connectBtn.addEventListener('click', () => {
        alert('✨ 방문해주셔서 감사합니다! 이메일: contact@example.com');
        console.log('연락하기 버튼이 클릭되었습니다.');
    });
});