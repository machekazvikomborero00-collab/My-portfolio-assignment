const navLinks = document.querySelectorAll(".nav-links a");
const currentFile = window.location.pathname.split("/").pop() || "index.html";

navLinks.forEach((link) => {
  const href = link.getAttribute("href");
  if (href === currentFile) {
    link.style.textDecoration = "underline";
  }
});
