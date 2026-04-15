// 1. SCROLL REVEAL ANIMATION (Smooth Fade Up)
const fadeElements = document.querySelectorAll(".fade-up");

const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2, rootMargin: "0px 0px -50px 0px" },
);

fadeElements.forEach((el) => fadeObserver.observe(el));

// 2. DYNAMIC BACKGROUND & TIMELINE TRACKER
const eras = document.querySelectorAll(".era");
const yearText = document.getElementById("year-text");
const progressBar = document.getElementById("progress");

window.addEventListener("scroll", () => {
  // Progress Bar Logic
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const scrollPercent = (scrollTop / scrollHeight) * 100;
  progressBar.style.width = scrollPercent + "%";

  // Mendeteksi era yang sedang aktif di tengah layar
  let currentEra = eras[0];

  eras.forEach((era) => {
    const rect = era.getBoundingClientRect();
    // Jika bagian atas era melewati setengah layar
    if (
      rect.top <= window.innerHeight / 2 &&
      rect.bottom >= window.innerHeight / 2
    ) {
      currentEra = era;
    }
  });

  // Update Teks Tahun
  yearText.innerText = currentEra.getAttribute("data-year");

  // Transisi Halus Warna Background Body mengikuti Data Attribute
  document.body.style.backgroundColor = currentEra.getAttribute("data-bg");
});

// 3. CINEMATIC EVENT: METEOR STRIKE
const extinctionSection = document.getElementById("era-extinction");
const meteor = document.getElementById("the-meteor");
const wrapper = document.getElementById("world-wrapper");
const flash = document.getElementById("flash-effect");
const textExtinction = document.getElementById("extinction-text");

let hasMeteorFallen = false;

const meteorObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      // Picu ketika section kepunahan terlihat 40% di layar
      if (entry.isIntersecting && !hasMeteorFallen) {
        hasMeteorFallen = true;

        // 1. Sembunyikan teks dulu agar fokus ke meteor
        textExtinction.style.opacity = "0";

        // 2. Meteor Jatuh (Durasi animasi di CSS adalah 1 detik)
        meteor.classList.add("fall");

        // 3. Tepat setelah 1 detik (meteor menyentuh bumi)
        setTimeout(() => {
          meteor.style.display = "none"; // Hilangkan meteor

          // Memicu kilatan cahaya dan getaran layar
          flash.classList.add("flash");
          wrapper.classList.add("shake");

          // Tampilkan teks dengan pelan setelah ledakan
          setTimeout(() => {
            textExtinction.style.transition = "opacity 2s";
            textExtinction.style.opacity = "1";
          }, 500);

          // Matikan getaran setelah 0.8 detik
          setTimeout(() => {
            wrapper.classList.remove("shake");
          }, 800);
        }, 1000); // 1000ms = 1s waktu jatuhnya meteor
      }
    });
  },
  { threshold: 0.4 },
);

meteorObserver.observe(extinctionSection);
