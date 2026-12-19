
// ======================================
// 1. NAMA TAMU UNDANGAN OTOMATIS
// ======================================

const params = new URLSearchParams(window.location.search);
const guest = params.get("to");

const guestName = document.getElementById("guestName");

if (guest && guest.trim() !== "") {
  guestName.textContent = guest.replace(/\+/g, " ").trim();
} else {
  guestName.textContent = "Tamu Undangan";
}


// ======================================
// 2. BUKA UNDANGAN
// ======================================

const openButton = document.getElementById("openInvitation");
const cover = document.getElementById("cover");
const invitation = document.getElementById("invitation");

openButton.addEventListener("click", function () {

  cover.classList.add("opening");

  setTimeout(function () {

    cover.style.display = "none";
    invitation.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    initReveal();

  }, 1100);

});


// ======================================
// 3. SWIPE DOWN
// ======================================

const swipeDown = document.querySelector(".swipe-down");

if (swipeDown) {

  swipeDown.addEventListener("click", function () {

    document.querySelector(".quote-section").scrollIntoView({
      behavior: "smooth"
    });

  });

  swipeDown.style.cursor = "pointer";

}


// ======================================
// 4. COUNTDOWN PERNIKAHAN
// ======================================

// Tanggal: 10 Januari 2027
// Jam: 10.00 WIB

const weddingDate = new Date("2027-01-10T10:00:00+07:00").getTime();

function updateCountdown() {

  const now = Date.now();
  const distance = weddingDate - now;

  const days = document.getElementById("days");
  const hours = document.getElementById("hours");
  const minutes = document.getElementById("minutes");
  const seconds = document.getElementById("seconds");

  if (distance <= 0) {

    days.textContent = "00";
    hours.textContent = "00";
    minutes.textContent = "00";
    seconds.textContent = "00";

    return;
  }

  const d = Math.floor(distance / (1000 * 60 * 60 * 24));
  const h = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const m = Math.floor((distance / (1000 * 60)) % 60);
  const s = Math.floor((distance / 1000) % 60);

  days.textContent = String(d).padStart(2, "0");
  hours.textContent = String(h).padStart(2, "0");
  minutes.textContent = String(m).padStart(2, "0");
  seconds.textContent = String(s).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


// ======================================
// 5. MUSIK UNDANGAN
// ======================================

const music = document.getElementById("weddingMusic");
const musicButton = document.getElementById("musicToggle");

let isPlaying = false;

musicButton.addEventListener("click", function () {

  if (isPlaying) {

    music.pause();

    musicButton.classList.remove("playing");
    musicButton.setAttribute("aria-label", "Putar musik");

    isPlaying = false;

  } else {

    music.play().then(function () {

      musicButton.classList.add("playing");
      musicButton.setAttribute("aria-label", "Jeda musik");

      isPlaying = true;

    }).catch(function (error) {

      console.log("Musik tidak dapat diputar:", error);

    });

  }

});


// ======================================
// 6. COPY NOMOR REKENING
// ======================================

function copyText(text) {

  navigator.clipboard.writeText(text)
    .then(function () {

      alert("Nomor rekening berhasil disalin!");

    })
    .catch(function () {

      alert("Tidak dapat menyalin nomor rekening.");

    });

}


// ======================================
// 7. COPY ALAMAT KADO
// ======================================

function copyAddress() {

  const address = document.getElementById("giftAddress");

  const text = address.innerText
    .replace(/\n/g, "\n");

  navigator.clipboard.writeText(text)
    .then(function () {

      alert("Alamat kado berhasil disalin!");

    })
    .catch(function () {

      alert("Tidak dapat menyalin alamat.");

    });

}


// ======================================
// 8. ANIMASI SAAT SCROLL
// ======================================

let revealObserver;

function initReveal() {

  const elements = document.querySelectorAll(".reveal");

  if (revealObserver) {
    revealObserver.disconnect();
  }

  revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {

        entry.target.classList.add("active");

      }

    });

  }, {
    threshold: 0.15
  });

  elements.forEach(function (element) {

    revealObserver.observe(element);

  });

}


// ======================================
// 9. GOOGLE APPS SCRIPT
// ======================================

// GANTI dengan URL Web App Google Apps Script
// setelah Apps Script selesai di-deploy.

const scriptURL = "https://script.google.com/macros/s/AKfycbzbzFXllApKSBTXKa_30lgGFkaSpDYqQKp_o5PLCyRjG8mYyyRdW89U_CC3c3h_Y6q5/exec";


// ======================================
// 10. MENGIRIM UCAPAN & DOA
// ======================================

const rsvpForm = document.getElementById("rsvpForm");
const submitBtn = document.getElementById("submitBtn");

rsvpForm.addEventListener("submit", async function (event) {

  event.preventDefault();

  const nama = document.getElementById("nama").value.trim();
  const ucapan = document.getElementById("ucapan").value.trim();

  const kehadiran = document.querySelector(
    'input[name="kehadiran"]:checked'
  );

  if (!nama || !ucapan || !kehadiran) {

    alert("Silakan lengkapi semua data terlebih dahulu.");

    return;

  }

  if (
    !scriptURL.startsWith("https://script.google.com/") ||
    scriptURL.includes("MASUKKAN_URL")
  ) {S

    alert("URL Google Apps Script belum dimasukkan.");

    return;

  }

  const data = {

    nama: nama,
    kehadiran: kehadiran.value,
    ucapan: ucapan

  };

  submitBtn.disabled = true;
  submitBtn.textContent = "Mengirim...";

  try {

    const response = await fetch(scriptURL, {

      method: "POST",

      body: new URLSearchParams(data)

    });

    if (!response.ok) {
      throw new Error("Gagal mengirim ucapan.");
    }

    const result = await response.json();

    if (result.success === false) {
      throw new Error(result.message || "Pengiriman gagal.");
    }

    alert("Terima kasih! Ucapan dan doa berhasil dikirim.");

    rsvpForm.reset();

    loadUcapan();

  } catch (error) {

    console.error(error);

    alert(
      "Ucapan belum berhasil dikirim. Silakan coba kembali."
    );

  } finally {

    submitBtn.disabled = false;
    submitBtn.textContent = "Kirim Ucapan";

  }

});


// ======================================
// 11. MENAMPILKAN UCAPAN DARI GOOGLE SHEETS
// ======================================

async function loadUcapan() {

  const daftarUcapan = document.getElementById("daftarUcapan");
  const jumlahUcapan = document.getElementById("jumlahUcapan");

  if (
    !scriptURL.startsWith("https://script.google.com/") ||
    scriptURL.includes("MASUKKAN_URL")
  ) {

    jumlahUcapan.textContent = "Hubungkan Google Apps Script untuk melihat ucapan.";

    return;

  }

  try {

    const response = await fetch(scriptURL);

    if (!response.ok) {
      throw new Error("Gagal mengambil data.");
    }

    const data = await response.json();

    daftarUcapan.innerHTML = "";

    jumlahUcapan.textContent =
      data.length + " ucapan dan doa";

    if (!data.length) {

      daftarUcapan.textContent = "Belum ada ucapan.";

      return;

    }

    data.slice().reverse().forEach(function (item) {

      const card = document.createElement("div");
      card.className = "ucapan-item";

      const name = document.createElement("h4");
      name.textContent = item.nama || "Tamu Undangan";

      const attendance = document.createElement("small");
      attendance.textContent =
        "Konfirmasi: " + (item.kehadiran || "-");

      const message = document.createElement("p");
      message.textContent = item.ucapan || "";

      card.appendChild(name);
      card.appendChild(attendance);
      card.appendChild(message);

      daftarUcapan.appendChild(card);

    });

  } catch (error) {

    console.error(error);

    jumlahUcapan.textContent =
      "Ucapan belum dapat dimuat. Silakan coba lagi.";

  }

}


// ======================================
// 12. LOAD UCAPAN SAAT UNDANGAN DIBUKA
// ======================================

loadUcapan();


/* =================================
   ANIMASI SEMUA TEKS
================================= */

function initAllTextAnimation() {

  const allTexts = document.querySelectorAll(`
    h1, h2, h3, h4,
    p, span, small,
    .eyebrow,
    .section-title,
    .script-title,
    .countdown-item,
    .story-item,
    .event-card,
    .gift-card,
    .closing-section
  `);

  const observer = new IntersectionObserver(
    function(entries) {

      entries.forEach(function(entry) {

        if (entry.isIntersecting) {

          entry.target.classList.add("show");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.1
    }
  );

  allTexts.forEach(function(element) {

    // Jangan menganimasikan elemen di dalam cover
    if (element.closest(".cover")) return;

    // Hindari elemen yang sudah diproses
    if (element.classList.contains("text-animate")) return;

    element.classList.add("text-animate");

    observer.observe(element);

  });

}

// Jalankan saat halaman selesai dimuat
document.addEventListener("DOMContentLoaded", function() {

  initAllTextAnimation();

});

/* =================================
   ANIMASI SEMUA FOTO
================================= */

function initAllImageAnimation() {

  const allImages = document.querySelectorAll(`
    img,
    .hero-image,
    .person,
    .event-card
  `);

  const imageObserver = new IntersectionObserver(
    function(entries) {

      entries.forEach(function(entry) {

        if (entry.isIntersecting) {

          entry.target.classList.add("show");

          imageObserver.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.1
    }
  );

  allImages.forEach(function(element) {

    // Foto cover tidak ikut dianimasikan
    if (element.closest(".cover")) return;

    if (element.classList.contains("image-animate")) return;

    element.classList.add("image-animate");

    imageObserver.observe(element);

  });

}

document.addEventListener("DOMContentLoaded", function() {

  initAllImageAnimation();

});
openInvitation.addEventListener("click", function () {
    cover.style.display = "none";
    invitation.style.display = "block";

    // Memutar musik setelah undangan dibuka
    weddingMusic.play()
        .then(() => {
            isPlaying = true;
            musicToggle.innerHTML = "❚❚";
        })
        .catch(error => {
            console.log("Musik gagal diputar:", error);
        });
});

/* =================================
   NAMA TAMU OTOMATIS
================================= */

document.addEventListener("DOMContentLoaded", function() {

  const params = new URLSearchParams(window.location.search);

  const namaTamu = params.get("to");

  const guestName = document.getElementById("guestName");

  if (namaTamu && guestName) {

    guestName.textContent = namaTamu.trim();

  }

});