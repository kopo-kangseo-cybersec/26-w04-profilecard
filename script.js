document.addEventListener('DOMContentLoaded', () => {
  const likeBtn = document.getElementById('likeBtn');
  const likeText = document.getElementById('likeText');
  const likeIcon = likeBtn.querySelector('i');
  const shareBtn = document.getElementById('shareBtn');
  const toast = document.getElementById('toast');

  let isLiked = false;

  // 1. 응원하기 버튼 클릭 토글 이벤트
  likeBtn.addEventListener('click', () => {
    isLiked = !isLiked;

    if (isLiked) {
      likeIcon.classList.remove('fa-regular');
      likeIcon.classList.add('fa-solid');
      likeIcon.style.color = '#ef4444'; // 하트 빨간색
      likeText.textContent = '응원됨!';
      likeBtn.style.backgroundColor = '#fecdd3';
      likeBtn.style.color = '#e11d48';
    } else {
      likeIcon.classList.remove('fa-solid');
      likeIcon.classList.add('fa-regular');
      likeIcon.style.color = 'currentColor';
      likeText.textContent = '응원하기';
      likeBtn.style.backgroundColor = 'var(--primary-color)';
      likeBtn.style.color = '#ffffff';
    }
  });

  // 2. 공유하기 버튼 클릭 시 URL 클립보드 복사 및 토스트 출력
  shareBtn.addEventListener('click', () => {
    const currentUrl = window.location.href;

    // 클립보드 복사 API
    navigator.clipboard.writeText(currentUrl).then(() => {
      showToast('프로필 링크가 클립보드에 복사되었습니다! ☁️');
    }).catch(() => {
      showToast('링크 복사에 실패했습니다.');
    });
  });

  // 토스트 메시지 띄우기 함수
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 2500);
  }
});