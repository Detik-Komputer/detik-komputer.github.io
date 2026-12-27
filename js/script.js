/* =========================================================
   DETIK KOMPUTER — JAVASCRIPT UTAMA
   =========================================================
   PANDUAN CEPAT UNTUK MENAMBAH / MENGGANTI FOTO:
   Cukup tambah atau ubah baris di dalam daftar di bawah ini.
   Animasi slider galeri otomatis menyesuaikan berapa pun
   jumlah foto yang Anda masukkan!
   ========================================================= */

// 1. DAFTAR FOTO GALERI PENGERJAAN SERVICE (Format Landscape)
const DATA_GALERI_SERVICE = [
  {
    src: "assets/images/galeri/service-1.jpg",
    judul: "Service & Perawatan Laptop",
    deskripsi: "Pengecekan motherboard, pembersihan kipas & ganti pasta thermal."
  },
  {
    src: "assets/images/galeri/service-2.jpg",
    judul: "Perbaikan Printer & Infus",
    deskripsi: "Head cleaning, penggantian roll penarik kertas & resetter."
  },
  {
    src: "assets/images/galeri/service-3.jpg",
    judul: "Service Bongkar laptop Ganti Keyboard",
    deskripsi: "Penggantian keyboard laptop rusak, macet, atau tuts tidak berfungsi."
  },
  {
    src: "assets/images/galeri/service-4.jpg",
    judul: "Instalasi OS & Optimasi Sistem",
    deskripsi: "Instalasi Windows, driver lengkap & konfigurasi jaringan."
  },
  {
    src: "assets/images/galeri/service-5.jpg",
    judul: "Service Printer",
    deskripsi: "Perbaikan Printer yang mengalami macet tidak muncul warna pada head."
  },
  {
    src: "assets/images/galeri/service-6.jpg",
    judul: "Pengecekan Laptop Padam",
    deskripsi: "Pengecekan dan perbaikan laptop yang tidak menyala."
  },
  {
    src: "assets/images/galeri/service-7.jpg",
    judul: "Pengecekan Laptop Mati Total",
    deskripsi: "Melakukan pengecekan dan perbaikan laptop yang mati total tidak ada arus."
  },
  {
    src: "assets/images/galeri/service-8.jpg",
    judul: "Pengecekan Printer padam total",
    deskripsi: "Melakukan pengecekan pada komponen baterai, kabel power, dan mainboard printer."
  },
  {
    src: "assets/images/galeri/service-9.jpg",
    judul: "Installasi Windows & Driver",
    deskripsi: "Instalasi Windows, driver lengkap dengan software pendukung lainnya seperti driver printer, office word, excel, power point dan lainnya."
  }
  
  // Ingin menambah foto baru? Salin blok { ... }, letakkan fotonya di folder assets/images/galeri/
];

// 2. DAFTAR FOTO SCREENSHOT ULASAN GOOGLE MAPS
const DATA_ULASAN_MAPS = [
  {
    src: "assets/images/ulasan/ulasan-1.jpg",
    label: "Ulasan Pelanggan #1"
  },
  {
    src: "assets/images/ulasan/ulasan-2.jpg",
    label: "Ulasan Pelanggan #2"
  },
  {
    src: "assets/images/ulasan/ulasan-3.jpg",
    label: "Ulasan Pelanggan #3"
  },
  {
    src: "assets/images/ulasan/ulasan-4.jpg",
    label: "Ulasan Pelanggan #4"
  },
  {
    src: "assets/images/ulasan/ulasan-5.jpg",
    label: "Ulasan Pelanggan #5"
  },
  {
    src: "assets/images/ulasan/ulasan-6.jpg",
    label: "Ulasan Pelanggan #6"
  }
  // Tambahkan screenshot ulasan Google Maps lainnya di sini & simpan di folder assets/images/ulasan/
];

document.addEventListener("DOMContentLoaded", () => {
  initTahunFooter();
  initMenuMobile();
  initStatusOperasional();
  initGaleriSlider();
  initUlasanMaps();
  initLightbox();
  initScrollReveal();
  initEfek3DTilt();
});

/* ---------------------------------------------------------
   1. TAHUN OTOMATIS DI FOOTER
   --------------------------------------------------------- */
function initTahunFooter() {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------
   2. MENU NAVIGASI RESPONSIF (HP & DESKTOP)
   --------------------------------------------------------- */
function initMenuMobile() {
  const toggleBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-link");

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---------------------------------------------------------
   3. STATUS BUKA / TUTUP OTOMATIS (WIB)
   Senin - Sabtu: 09.00 - 17.00 WIB | Minggu: Libur
   --------------------------------------------------------- */
function initStatusOperasional() {
  // Konversi ke waktu WIB (UTC+7) agar akurat di perangkat mana pun
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const wib = new Date(utc + 7 * 3600000);

  const day = wib.getDay(); // 0 = Minggu, 1 = Senin ... 6 = Sabtu
  const hour = wib.getHours();
  const minute = wib.getMinutes();
  const totalMenit = hour * 60 + minute;

  const bukaMenit = 9 * 60;  // 09.00
  const tutupMenit = 17 * 60; // 17.00

  const sedangBuka = day >= 1 && day <= 6 && totalMenit >= bukaMenit && totalMenit < tutupMenit;

  const topbarStatus = document.getElementById("topbar-status");
  const cardStatus = document.getElementById("card-status");

  const teksStatus = sedangBuka ? "● Buka Sekarang" : "● Tutup";
  const teksCard = sedangBuka ? "Buka • Tutup 17.00" : (day === 0 ? "Libur (Minggu)" : "Tutup • Buka 09.00");

  if (topbarStatus) {
    topbarStatus.textContent = teksStatus;
    topbarStatus.classList.toggle("closed", !sedangBuka);
  }

  if (cardStatus) {
    cardStatus.textContent = teksCard;
    cardStatus.classList.toggle("closed", !sedangBuka);
  }

  // Sorot hari ini pada daftar jam operasional
  const todayItem = document.querySelector(`#hours-list li[data-day="${day}"]`);
  if (todayItem) todayItem.classList.add("today");
}

/* ---------------------------------------------------------
   4. GALERI PENGERJAAN SERVICE (Animasi Bergerak ke Samping)
   Otomatis menyesuaikan berapa pun jumlah foto yang dimasukkan
   --------------------------------------------------------- */
function initGaleriSlider() {
  const track = document.getElementById("galeri-track");
  const wrapper = document.getElementById("galeri-wrapper");
  const prevBtn = document.getElementById("galeri-prev");
  const nextBtn = document.getElementById("galeri-next");
  const pauseBtn = document.getElementById("galeri-pause");

  if (!track || !wrapper || DATA_GALERI_SERVICE.length === 0) return;

  // Buat elemen kartu galeri
  const buatKartu = (item) => {
    const card = document.createElement("article");
    card.className = "gallery-item";
    card.innerHTML = `
      <div class="gallery-thumb">
        <img src="${item.src}" alt="${item.judul}" loading="lazy" />
      </div>
      <div class="gallery-caption">
        <h3>${item.judul}</h3>
        <p>${item.deskripsi}</p>
      </div>
    `;
    card.addEventListener("click", () => {
      bukaLightbox(item.src, `${item.judul} — ${item.deskripsi}`);
    });
    return card;
  };

  // Gandakan isi agar animasi bergeser ke samping berjalan mulus tanpa putus
  const ulangan = DATA_GALERI_SERVICE.length < 4 ? 3 : 2;
  for (let i = 0; i < ulangan; i++) {
    DATA_GALERI_SERVICE.forEach((item) => track.appendChild(buatKartu(item)));
  }

  let posisiX = 0;
  let kecepatan = 0.65; // piksel per frame (halus & nyaman dilihat)
  let sedangJeda = false;
  let hoverJeda = false;

  function hitungLebarSatuSet() {
    return track.scrollWidth / ulangan;
  }

  function animasiLoop() {
    if (!sedangJeda && !hoverJeda) {
      posisiX -= kecepatan;
      const lebarSet = hitungLebarSatuSet();
      if (lebarSet > 0 && Math.abs(posisiX) >= lebarSet) {
        posisiX += lebarSet;
      }
      track.style.transform = `translate3d(${posisiX}px, 0, 0)`;
    }
    requestAnimationFrame(animasiLoop);
  }

  requestAnimationFrame(animasiLoop);

  // Jeda otomatis saat kursor di atas galeri atau disentuh di HP
  wrapper.addEventListener("mouseenter", () => (hoverJeda = true));
  wrapper.addEventListener("mouseleave", () => (hoverJeda = false));
  wrapper.addEventListener("touchstart", () => (hoverJeda = true), { passive: true });
  wrapper.addEventListener("touchend", () => (hoverJeda = false), { passive: true });

  // Tombol geser manual kiri & kanan
  const geserManual = (arah) => {
    const langkah = 340;
    const lebarSet = hitungLebarSatuSet();
    posisiX += arah * langkah;
    if (posisiX > 0) posisiX -= lebarSet;
    if (Math.abs(posisiX) >= lebarSet) posisiX += lebarSet;
    track.style.transform = `translate3d(${posisiX}px, 0, 0)`;
  };

  if (prevBtn) prevBtn.addEventListener("click", () => geserManual(1));
  if (nextBtn) nextBtn.addEventListener("click", () => geserManual(-1));

  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      sedangJeda = !sedangJeda;
      pauseBtn.innerHTML = sedangJeda
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>';
    });
  }
}

/* ---------------------------------------------------------
   5. GALERI FOTO ULASAN GOOGLE MAPS
   --------------------------------------------------------- */
function initUlasanMaps() {
  const grid = document.getElementById("ulasan-grid");
  if (!grid) return;

  DATA_ULASAN_MAPS.forEach((item) => {
    const card = document.createElement("article");
    card.className = "review-photo-card reveal";
    card.innerHTML = `
      <div class="review-photo-wrap">
        <img src="${item.src}" alt="${item.label} DETIK KOMPUTER" loading="lazy" />
      </div>
      <div class="review-photo-meta">
        <span>${item.label}</span>
        <span>Perbesar ↗</span>
      </div>
    `;
    card.addEventListener("click", () => {
      bukaLightbox(item.src, `${item.label} — Google Maps DETIK KOMPUTER`);
    });
    grid.appendChild(card);
  });
}

/* ---------------------------------------------------------
   6. LIGHTBOX (PERBESAR FOTO)
   --------------------------------------------------------- */
let bukaLightbox = () => {};

function initLightbox() {
  const modal = document.getElementById("lightbox");
  const imgEl = document.getElementById("lightbox-img");
  const capEl = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const backdrop = document.getElementById("lightbox-backdrop");

  if (!modal || !imgEl) return;

  bukaLightbox = (src, caption) => {
    imgEl.src = src;
    imgEl.alt = caption || "Pratinjau Gambar";
    if (capEl) capEl.textContent = caption || "";
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const tutup = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  if (closeBtn) closeBtn.addEventListener("click", tutup);
  if (backdrop) backdrop.addEventListener("click", tutup);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) tutup();
  });
}

/* ---------------------------------------------------------
   7. ANIMASI MUNCUL HALUS SAAT SCROLL
   --------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---------------------------------------------------------
   8. EFEK KEMIRINGAN 3D HALUS (KHUSUS DESKTOP / WINDOWS)
   --------------------------------------------------------- */
function initEfek3DTilt() {
  const isTouch = window.matchMedia("(pointer: coarse)").matches;
  if (isTouch) return;

  const cards = document.querySelectorAll(".tilt-3d");
  cards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateX = (-y * 7).toFixed(2);
      const rotateY = (x * 7).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}
