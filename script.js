function showMessage() {
  alert("Selamat datang di Portfolio Saya!");
}

// Dark Mode
const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeBtn.innerHTML = "☀️";
}

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    themeBtn.innerHTML = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeBtn.innerHTML = "🌙";
  }
});

// Typing Animation
const text = "Web Developer | Analytics Data | Business Intelligence";
let i = 0;
function typing() {
  const el = document.getElementById("typing");
  if (el && i < text.length) {
    el.innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 100);
  }
}
typing();

// Back To Top
const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => {
  if (topBtn) {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
  }
});
if (topBtn) {
  topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
}

// WhatsApp
function sendWhatsApp() {
  const nama = document.querySelector('input[type="text"]').value;
  const pesan = document.querySelector("textarea").value;
  const nomor = "+6281906225115";
  window.open(`https://wa.me/${nomor}?text=Halo, saya ${nama}. ${pesan}`);
}

// Loader
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  if (loader) loader.style.display = "none";
});
