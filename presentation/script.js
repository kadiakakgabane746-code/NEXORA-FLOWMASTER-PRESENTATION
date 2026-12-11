const presentationLinks = document.querySelectorAll('a[href$="index.html"]');

presentationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    link.setAttribute("aria-label", `${link.textContent.trim()} — opens in a new tab`);
  });
});
