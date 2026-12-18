const params = new URLSearchParams(window.location.search);
const guest = params.get("to");
const guestName = document.getElementById("guestName");
if (guest) guestName.textContent = guest.replace(/\+/g, " ");

const cover = document.getElementById("cover");
const invitation = document.getElementById("invitation");
const music = document.getElementById("weddingMusic");
const musicToggle = document.getElementById("musicToggle");

document.getElementById("openInvitation").addEventListener("click", () => {
  cover.classList.add("hidden");
  invitation.classList.remove("hidden");
  music.play().then(() => musicToggle.textContent = "♫").catch(() => {});
  window.scrollTo(0, 0);
});
musicToggle.addEventListener("click", () => {
  if (music.paused) {
    music.play().then(() => musicToggle.textContent = "♫").catch(() => {});
  } else {
    music.pause();
    musicToggle.textContent = "Ⅱ";
  }
});

document.querySelectorAll(".copy-btn").forEach(button => {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      const old = button.textContent;
      button.textContent = "Tersalin ✓";
      setTimeout(() => button.textContent = old, 1600);
    } catch {
      alert("Silakan salin nomor secara manual.");
    }
  });
});

// Demo ucapan: tersimpan sementara di browser pengunjung.
const wishForm = document.getElementById("wishForm");
const wishList = document.getElementById("wishList");
wishForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("wishName").value.trim();
  const message = document.getElementById("wishMessage").value.trim();
  const item = document.createElement("div");
  item.className = "wish";
  const strong = document.createElement("strong");
  strong.textContent = name;
  const paragraph = document.createElement("p");
  paragraph.textContent = message;
  item.append(strong, paragraph);
  wishList.prepend(item);
  wishForm.reset();
});


const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzcOnjKrj2OhnEd6VX_UQyNt1oG0zqUL7pkdytc91DqrUXGrn0IYpPH-jTRzVLmAelIdw/exec";

// Elemen ucapan
const wishform = document.getElementById("wishForm");
const wishlist = document.getElementById("wishList");

// Membuat tempat pengiriman tersembunyi
const iframe = document.createElement("iframe");
iframe.name = "wishFrame";
iframe.style.display = "none";
document.body.appendChild(iframe);

// Membaca semua ucapan dari Google Sheets
function loadWishes() {
  const callbackName = "showWeddingWishes";

  window[callbackName] = function(data) {
    wishList.replaceChildren();

    data.forEach(item => {
      const box = document.createElement("div");
      box.className = "wish";

      const name = document.createElement("strong");
      name.textContent = item.name;

      const message = document.createElement("p");
      message.textContent = item.message;

      const date = document.createElement("small");
      date.textContent = item.date;

      box.append(name, message, date);
      wishList.appendChild(box);
    });
  };

  const oldScript = document.getElementById("wishLoader");
  if (oldScript) oldScript.remove();

  const script = document.createElement("script");
  script.id = "wishLoader";
  script.src = GOOGLE_SCRIPT_URL +
    "?callback=" + callbackName +
    "&t=" + Date.now();

  document.body.appendChild(script);
}

// Mengirim ucapan
wishForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("wishName").value.trim();
  const message = document.getElementById("wishMessage").value.trim();

  if (!name || !message) return;

  if (name.length > 60 || message.length > 500) {
    alert("Nama maksimal 60 karakter dan ucapan maksimal 500 karakter.");
    return;
  }

  const submitButton = wishForm.querySelector("button[type='submit']");
  submitButton.disabled = true;
  submitButton.textContent = "Mengirim...";

  const form = document.createElement("form");
  form.method = "POST";
  form.action = GOOGLE_SCRIPT_URL;
  form.target = "wishFrame";

  [
    ["name", name],
    ["message", message]
  ].forEach(([key, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = key;
    input.value = value;
    form.appendChild(input);
  });

  document.body.appendChild(form);
  form.submit();
  form.remove();

  setTimeout(() => {
    loadWishes();
    wishForm.reset();
    submitButton.disabled = false;
    submitButton.textContent = "Kirim Ucapan";
    alert("Terima kasih! Ucapan sudah dikirim.");
  }, 2500);
});

// Tampilkan ucapan ketika halaman dibuka
loadWishes();

const reveals = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

reveals.forEach(element => {
  revealObserver.observe(element);
});