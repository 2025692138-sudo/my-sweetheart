// ============================================
// PERSONALISE TARIKH JUMPA SEMULA DI SINI
// Format: "YYYY-MM-DDTHH:MM:SS"
// Contoh: "2027-01-15T18:00:00"
// Biarkan null jika belum tahu tarikhnya.
// ============================================
const reunionDate = null;

// Muzik: letakkan fail lagu yang anda boleh gunakan di audio/our-song.mp3
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicLabel = document.getElementById("musicLabel");

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pause our song";
      musicBtn.setAttribute("aria-label", "Pause music");
    } catch (error) {
      musicLabel.textContent = "Add your song first";
      alert("Masukkan fail lagu bernama our-song.mp3 ke dalam folder audio dahulu.");
    }
  } else {
    music.pause();
    musicLabel.textContent = "Play our song";
    musicBtn.setAttribute("aria-label", "Play music");
  }
});

// Countdown ke hari berjumpa semula
const countdownNote = document.getElementById("countdownNote");
const countdownIds = ["days", "hours", "minutes", "seconds"];

function updateCountdown() {
  if (!reunionDate) {
    countdownIds.forEach(id => document.getElementById(id).textContent = "♡");
    countdownNote.textContent = "Set the reunion date in script.js and let the countdown begin!";
    return;
  }

  const target = new Date(reunionDate).getTime();
  const distance = target - Date.now();

  if (Number.isNaN(target)) {
    countdownNote.textContent = "Please check the date format in script.js.";
    return;
  }
  if (distance <= 0) {
    countdownIds.forEach(id => document.getElementById(id).textContent = "0");
    countdownNote.textContent = "It's time for our next hug! ♡";
    return;
  }

  const values = [
    Math.floor(distance / 86400000),
    Math.floor((distance % 86400000) / 3600000),
    Math.floor((distance % 3600000) / 60000),
    Math.floor((distance % 60000) / 1000)
  ];
  countdownIds.forEach((id, i) => document.getElementById(id).textContent = String(values[i]).padStart(2, "0"));
  countdownNote.textContent = "Every second brings us closer ♡";
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Mesej rahsia
const secretBtn = document.getElementById("secretBtn");
const secretMessage = document.getElementById("secretMessage");
secretBtn.addEventListener("click", () => {
  const isOpen = !secretMessage.hidden;
  secretMessage.hidden = isOpen;
  secretBtn.setAttribute("aria-expanded", String(!isOpen));
  secretBtn.querySelector("span:last-child").textContent = isOpen ? "Open me" : "Close me";
});

// Virtual hug + floating hearts
const hugBtn = document.getElementById("hugBtn");
const hugResponse = document.getElementById("hugResponse");
hugBtn.addEventListener("click", () => {
  hugResponse.textContent = "Hug received! Sending you a million kisses, sweetheart. ♡";
  for (let i = 0; i < 12; i++) {
    setTimeout(createHeart, i * 110);
  }
});

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = ["♥", "♡", "✿"][Math.floor(Math.random() * 3)];
  heart.style.left = (5 + Math.random() * 90) + "vw";
  heart.style.fontSize = (16 + Math.random() * 22) + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 5000);
}
