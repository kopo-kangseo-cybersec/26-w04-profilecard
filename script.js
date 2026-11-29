document.addEventListener("DOMContentLoaded", () => {
  const clickableLinks = document.querySelectorAll(".social-link, .link-button");

  clickableLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const label =
        link.getAttribute("aria-label") ||
        link.querySelector("strong")?.textContent ||
        "외부";
      console.log(`${label} 링크로 이동합니다.`);
    });
  });
});
