const ayatList = [
  { text: "Indeed, with hardship comes ease.", source: "QS. Ash-Sharh 94:6" },
  { text: "And He found you lost and guided you.", source: "QS. Ad-Duha 93:7" },
  { text: "So be patient. Indeed, the promise of Allah is truth.", source: "QS. Ar-Rum 30:60" },
  { text: "Allah does not burden a soul beyond that it can bear.", source: "QS. Al-Baqarah 2:286" },
  { text: "And your Lord is going to give you, and you will be satisfied.", source: "QS. Ad-Duha 93:5" },
  { text: "Call upon Me; I will respond to you.", source: "QS. Ghafir 40:60" },
  { text: "Verily, after every difficulty there is relief.", source: "QS. Ash-Sharh 94:5" }
];

function gantiAyat() {
  const card = document.querySelector('.ayat-card');
  const textEl = document.getElementById('ayatText');
  const sourceEl = document.getElementById('ayatSource');

  // Fade out
  card.style.opacity = '0';

  setTimeout(() => {
    // Pilih ayat random
    const random = Math.floor(Math.random() * ayatList.length);
    textEl.textContent = '"' + ayatList[random].text + '"';
    sourceEl.textContent = ayatList[random].source;

    // Fade in
    card.style.opacity = '1';
  }, 600);
}

// Langsung tampil saat halaman dibuka
gantiAyat();

// Ganti otomatis setiap 7 detik
setInterval(gantiAyat, 7000);