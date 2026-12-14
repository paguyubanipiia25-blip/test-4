// Ganti jika nama file form berbeda
const FILE_FORM = "form.html";

// 1. Home membuka file form
document.getElementById("home-link").addEventListener("click", (e) => {
  e.preventDefault();
  window.location.href = FILE_FORM;
});

// 2. Jangkar halaman selalu di h1 (saat dibuka / dimuat ulang)
history.scrollRestoration = "manual";
window.addEventListener("load", () => {
  document.getElementById("judul").scrollIntoView({ behavior: "instant" });
});

// 3. Animasi hanya saat elemen tampil di layar
document.documentElement.classList.add("js");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting, intersectionRatio }) => {
    if (intersectionRatio >= 0.15) target.classList.add("show");
    else if (!isIntersecting) target.classList.remove("show"); // bisa berulang
  });
}, { threshold: [0, 0.15] });

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
