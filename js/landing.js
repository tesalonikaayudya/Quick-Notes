(() => {
  const dialog = document.getElementById("featureDialog");

  const featureContent = {
    quick: {
      title: "Quick Capture",
      description: "Tangkap ide saat muncul, tanpa perlu membuka aplikasi yang rumit. Buat judul, tulis isi catatan, lalu simpan ke ruang pribadimu.",
      color: "linear-gradient(145deg,#bd79f4,#7840df)",
      icon: '<svg viewBox="0 0 24 24" fill="none"><path d="M13 2 4 14h7l-1 8 10-13h-7l0-7Z"/></svg>',
      demo: '<div class="demo-title"><span>Catatan baru</span><span class="demo-label">Contoh</span></div><div class="demo-note"><strong>Ide proyek baru ✨</strong><p>Catat hal penting sebelum terlupa. Tambahkan detail kapan saja.</p></div>',
      benefits: [
        "Buat catatan dengan judul dan isi.",
        "Simpan ide, tugas, atau pengingat.",
        "Catatan tersimpan di browser yang digunakan."
      ],
      cta: "Mulai membuat catatan →"
    },

    color: {
      title: "Colorful Notes",
      description: "Kelompokkan catatan secara visual. Pilih warna yang membantu membedakan ide, pekerjaan, kuliah, dan rencana harian.",
      color: "linear-gradient(145deg,#ff91c9,#e63d9d)",
      icon: '<svg viewBox="0 0 24 24" fill="none"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>',
      demo: '<div class="demo-title"><span>Pilih suasana catatan</span><span class="demo-label">Preview warna</span></div><div class="demo-colors"><span style="background:#fff0b9"></span><span style="background:#ffd9eb"></span><span style="background:#cceaff"></span><span style="background:#c9f0d8"></span><span style="background:#e3d6ff"></span></div>',
      benefits: [
        "Gunakan warna berbeda untuk tiap catatan.",
        "Kenali kategori catatan sekilas.",
        "Ubah warna saat mengedit catatan."
      ],
      cta: "Coba warna catatan →"
    },

    search: {
      title: "Smart Search",
      description: "Temukan catatan berdasarkan kata yang kamu ingat. Pencarian membantu menyaring judul maupun isi catatan tanpa menelusuri semuanya satu per satu.",
      color: "linear-gradient(145deg,#76b9ff,#3478e8)",
      icon: '<svg viewBox="0 0 24 24" fill="none"><circle cx="10.8" cy="10.8" r="7.3"/><path d="m16.2 16.2 5 5"/></svg>',
      demo: '<div class="demo-title"><span>Cari catatanmu</span><span class="demo-label">Contoh pencarian</span></div><div class="demo-search">⌕ <span>proposal penelitian</span></div><div class="demo-result"><span>📘</span><b>Proposal penelitian BMS</b><span class="demo-label">Ditemukan</span></div>',
      benefits: [
        "Cari berdasarkan judul catatan.",
        "Temukan kata kunci dalam isi catatan.",
        "Persempit daftar catatan dengan cepat."
      ],
      cta: "Temukan catatanmu →"
    },

    pin: {
      title: "Pin Important",
      description: "Sematkan catatan yang paling penting agar tetap mudah terlihat. Cocok untuk daftar tugas, ide utama, atau informasi yang sering dibuka.",
      color: "linear-gradient(145deg,#78e5ae,#24b978)",
      icon: '<svg viewBox="0 0 24 24" fill="none"><path d="m16 3 5 5-4 1-4 4 1 4-2 2-4-6-5-5 2-2 4 1 4-4 3 0Z"/><path d="m8 16-5 5"/></svg>',
      demo: '<div class="demo-title"><span>Catatan disematkan</span><span class="demo-label">Prioritas</span></div><div class="demo-pin"><span>📌</span><div><strong>Daftar prioritas minggu ini</strong><small>Selalu tampil di bagian teratas.</small></div></div>',
      benefits: [
        "Sematkan catatan yang sering dibuka.",
        "Pisahkan prioritas dari catatan lainnya.",
        "Lepas sematan kapan pun diperlukan."
      ],
      cta: "Sematkan catatan →"
    }
  };

  if (dialog) {
    const title = document.getElementById("featureDialogTitle");
    const description = document.getElementById("featureDialogDescription");
    const icon = document.getElementById("featureDialogIcon");
    const demo = document.getElementById("featureDemo");
    const benefits = document.getElementById("featureBenefits");
    const cta = document.getElementById("featureDialogCta");
    const closeButton = document.getElementById("featureDialogClose");

    let lastTrigger = null;

    function openFeature(key, trigger) {
      const item = featureContent[key];

      if (!item) return;

      lastTrigger = trigger || document.activeElement;

      title.textContent = item.title;
      description.textContent = item.description;
      icon.style.background = item.color;
      icon.innerHTML = item.icon;
      demo.innerHTML = item.demo;

      benefits.innerHTML = item.benefits
        .map(text => `<li>${text}</li>`)
        .join("");

      const loggedIn = Boolean(
        localStorage.getItem("quickNotesCurrentUser")
      );

      cta.href = loggedIn ? "dashboard.html" : "register.html";
      cta.textContent = loggedIn
        ? "Buka Dashboard →"
        : item.cta;

      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      } else {
        dialog.setAttribute("open", "");
      }

      document.body.classList.add("modal-open");
    }

    document.querySelectorAll("[data-feature]").forEach(button => {
      button.addEventListener("click", () => {
        openFeature(button.dataset.feature, button);
      });
    });

    function closeDialog() {
      if (dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute("open");
      }

      document.body.classList.remove("modal-open");

      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    closeButton?.addEventListener("click", closeDialog);

    dialog.addEventListener("click", event => {
      if (event.target === dialog) {
        closeDialog();
      }
    });

    dialog.addEventListener("close", () => {
      document.body.classList.remove("modal-open");

      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    });
  }

  const menuToggle = document.getElementById("mobileMenuToggle");
  const navLinks = document.getElementById("landingNavLinks");

  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Tutup navigasi" : "Buka navigasi"
    );

    menuToggle.textContent = open ? "×" : "☰";
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const selector = link.getAttribute("href");
      const target = document.querySelector(selector);

      if (!target) return;

      event.preventDefault();

      if (navLinks?.classList.contains("open")) {
        navLinks.classList.remove("open");

        menuToggle?.setAttribute("aria-expanded", "false");

        if (menuToggle) {
          menuToggle.textContent = "☰";
        }
      }

      const header = document.querySelector(".landing-header");

      const headerPosition = header
        ? getComputedStyle(header).position
        : "static";

      const headerOffset =
        header && ["fixed", "sticky"].includes(headerPosition)
          ? header.getBoundingClientRect().height + 16
          : 24;

      const targetPosition =
        target.getBoundingClientRect().top +
        window.scrollY -
        headerOffset;

      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: reduceMotion ? "auto" : "smooth"
      });
    });
  });

})();
