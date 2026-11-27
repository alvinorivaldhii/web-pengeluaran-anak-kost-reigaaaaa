let alarmInterval;

function setAlarm() {
  const inputDateTime = document.getElementById("alarmDateTime").value;
  const note = document.getElementById("alarmNote").value;
  const audioInput = document.getElementById("alarmAudioInput");

  if (!inputDateTime) return;

  const target = new Date(inputDateTime);
  localStorage.setItem("alarmTarget", target.toISOString());
  localStorage.setItem("alarmNote", note);

  // Simpan nada dering ke sessionStorage
  if (audioInput.files.length > 0) {
    const file = audioInput.files[0];
    const fileURL = URL.createObjectURL(file);
    sessionStorage.setItem("alarmAudioURL", fileURL);
  }

  jalankanCountdown();
}

function jalankanCountdown() {
  const targetString = localStorage.getItem("alarmTarget");
  if (!targetString) return;

  const target = new Date(targetString);
  const note = localStorage.getItem("alarmNote") || "Alarm Aktif!";
  const audioURL = sessionStorage.getItem("alarmAudioURL");

  const audio = document.getElementById("alarmSound");
  if (audioURL) {
    audio.src = audioURL;
  }

  clearInterval(alarmInterval);
  alarmInterval = setInterval(() => {
    const now = new Date();
    const sisa = target - now;

    if (sisa <= 0) {
      const popUp = document.getElementById("alarmPopUp");
      const message = document.getElementById("alarmMessage");

      if (popUp && message && audio) {
        message.textContent = `🔔 ${note}`;
        popUp.style.display = "block";
        audio.play();
      }

      clearInterval(alarmInterval);
      localStorage.removeItem("alarmTarget");
    } else {
      const jam = Math.floor(sisa / 3600000);
      const menit = Math.floor((sisa % 3600000) / 60000);
      const detik = Math.floor((sisa % 60000) / 1000);
      const countdownEl = document.getElementById("countdown");
      if (countdownEl) {
        countdownEl.textContent =
          `${jam.toString().padStart(2, '0')} : ${menit.toString().padStart(2, '0')} : ${detik.toString().padStart(2, '0')}`;
      }
    }
  }, 1000);
}

function stopAlarm() {
  const popup = document.getElementById("alarmPopUp");
  const audio = document.getElementById("alarmSound");

  if (popup) popup.style.display = "none";
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }

  localStorage.removeItem("alarmTarget");
  localStorage.removeItem("alarmNote");
  sessionStorage.removeItem("alarmAudioURL");
}