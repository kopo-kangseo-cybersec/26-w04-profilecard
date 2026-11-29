document.addEventListener("DOMContentLoaded", () => {
  const socialLinks = document.querySelectorAll(".social-link");

  socialLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const label = link.getAttribute("aria-label");
      if (label) {
        console.log(`${label} 링크로 이동합니다.`);
      }
    });
  });
});
