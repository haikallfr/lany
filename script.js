const CONFIG = {
  requirePasscode: false,
  passcode: "2406",
  dedication: "for the girl who makes midnight feel softer.",
  albumArtUrl: "assets/8ea62869-7895-40bc-81db-e373f198fcf6.JPG",
  backgroundImageUrl: "assets/b7a3ce3a-1693-4356-bbcb-de830e3621e8.JPG",
  playlist: [
    { title: "ILYSB", file: "assets/LANY ILYSB Official Lyric Video.mp3" },
    { title: "Malibu Nights", file: "assets/LANY Malibu Nights Official Audio.mp3" },
    { title: "Thru These Tears", file: "assets/LANY Thru These Tears.mp3" },
    { title: "Super Far", file: "assets/LANY - Super Far (Official Audio) - (320 Kbps).mp3" },
    { title: "Mean It", artist: "Lauv, LANY", file: "assets/Lauv LANY Mean It Official Video.mp3" },
    { title: "Pink Skies", file: "assets/LANY Pink Skies Official Audio.mp3" },
    { title: "dancing in the kitchen", file: "assets/LANY - Dancing in the Kitchen.mp3" },
    { title: "Love At First Fight", file: "assets/LANY Love At First Fight Official Music Video.mp3" },
    { title: "Alonica", file: "assets/LANY Alonica Official Lyric Video.mp3" },
    { title: "Hericane", file: "assets/LANY Hericane Official Audio.mp3" },
    { title: "if this is the last time", file: "assets/LANY If This Is The Last Time.mp3" },
    { title: "dna", file: "assets/LANY dna Official Lyric Video.mp3" },
    { title: "'Cause You Have To", file: "assets/LANY Cause You Have To Lyric Video.mp3" },
  ],
};

const gateScreen = document.getElementById("gateScreen");
const playerScreen = document.getElementById("playerScreen");
const passcodeModal = document.getElementById("passcodeModal");
const enterButton = document.getElementById("enterButton");
const skipPasscodeButton = document.getElementById("skipPasscodeButton");
const passcodeForm = document.getElementById("passcodeForm");
const passcodeInput = document.getElementById("passcodeInput");
const passcodeHint = document.getElementById("passcodeHint");

const albumArt = document.getElementById("albumArt");
const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");
const dedication = document.querySelector(".dedication");
const statusPill = document.getElementById("statusPill");
const playlistElement = document.getElementById("playlist");
const playlistCount = document.getElementById("playlistCount");

const audio = document.getElementById("memoryAudio");
const playPauseButton = document.getElementById("playPauseButton");
const playPauseIcon = document.getElementById("playPauseIcon");
const restartButton = document.getElementById("restartButton");
const muteButton = document.getElementById("muteButton");
const progressBar = document.getElementById("progressBar");
const currentTimeLabel = document.getElementById("currentTime");
const durationLabel = document.getElementById("duration");

let hasOpenedPlayer = false;
let currentTrackIndex = 0;

function formatTime(value) {
  if (!Number.isFinite(value)) {
    return "0:00";
  }

  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${seconds}`;
}

function syncProgressBackground(value) {
  progressBar.style.setProperty("--progress", `${value}%`);
}

function updatePlayState(isPlaying) {
  document.body.classList.toggle("is-playing", isPlaying);
  playPauseIcon.textContent = isPlaying ? "❚❚" : "▶";
  statusPill.textContent = isPlaying ? "Playing" : "Paused";
}

function highlightActiveTrack() {
  const buttons = playlistElement.querySelectorAll(".track-button");
  buttons.forEach((button, index) => {
    button.classList.toggle("is-active", index === currentTrackIndex);
  });
}

function loadTrack(index) {
  const track = CONFIG.playlist[index];

  if (!track) {
    return;
  }

  currentTrackIndex = index;
  songTitle.textContent = track.title;
  songArtist.textContent = track.artist || "LANY";
  dedication.textContent = `"${CONFIG.dedication}"`;
  audio.src = track.file;
  currentTimeLabel.textContent = "0:00";
  durationLabel.textContent = "0:00";
  progressBar.value = 0;
  syncProgressBackground(0);
  highlightActiveTrack();
}

function renderPlaylist() {
  playlistElement.innerHTML = "";
  playlistCount.textContent = `${CONFIG.playlist.length} songs`;

  CONFIG.playlist.forEach((track, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "track-button";
    button.innerHTML = `
      <span class="track-index">${String(index + 1).padStart(2, "0")}</span>
      <span class="track-text">
        <span class="track-name">${track.title}</span>
        <span class="track-subtitle">${track.artist || "LANY"}</span>
      </span>
      <span class="track-duration">Play</span>
    `;

    button.addEventListener("click", async () => {
      loadTrack(index);

      try {
        await audio.play();
        updatePlayState(true);
      } catch (error) {
        statusPill.textContent = "Tap Play";
      }
    });

    playlistElement.appendChild(button);
  });
}

function applyConfig() {
  document.body.style.setProperty(
    "--memory-background",
    `url("${CONFIG.backgroundImageUrl}")`
  );

  albumArt.style.backgroundImage = `
    linear-gradient(rgba(5, 7, 10, 0.18), rgba(5, 7, 10, 0.18)),
    url("${CONFIG.albumArtUrl}")
  `;
  renderPlaylist();
  loadTrack(0);

  if (!CONFIG.requirePasscode) {
    passcodeHint.textContent = "Passcode dimatikan. Player akan langsung terbuka.";
  }
}

function revealPlayer() {
  hasOpenedPlayer = true;
  gateScreen.classList.add("hidden");
  passcodeModal.classList.add("hidden");
  playerScreen.classList.remove("hidden");
}

async function startPlayback() {
  revealPlayer();

  try {
    await audio.play();
    updatePlayState(true);
    statusPill.textContent = "Playing";
  } catch (error) {
    updatePlayState(false);
    statusPill.textContent = "Tap Play";
  }
}

function handleEntry() {
  if (CONFIG.requirePasscode) {
    passcodeModal.classList.remove("hidden");
    passcodeInput.focus();
    return;
  }

  startPlayback();
}

enterButton.addEventListener("click", handleEntry);

skipPasscodeButton.addEventListener("click", () => {
  startPlayback();
});

passcodeForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (passcodeInput.value.trim() !== CONFIG.passcode) {
    passcodeHint.textContent = "Kode belum cocok. Coba tanggal spesial kalian lagi.";
    passcodeInput.select();
    return;
  }

  startPlayback();
});

playPauseButton.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      updatePlayState(true);
    } catch (error) {
      statusPill.textContent = "Audio blocked";
    }
    return;
  }

  audio.pause();
  updatePlayState(false);
});

restartButton.addEventListener("click", () => {
  audio.currentTime = 0;
  audio.play().then(() => updatePlayState(true)).catch(() => updatePlayState(false));
});

muteButton.addEventListener("click", () => {
  audio.muted = !audio.muted;
  muteButton.textContent = audio.muted ? "×" : "♪";
});

progressBar.addEventListener("input", () => {
  const percentage = Number(progressBar.value);
  syncProgressBackground(percentage);

  if (Number.isFinite(audio.duration)) {
    audio.currentTime = (percentage / 100) * audio.duration;
  }
});

audio.addEventListener("loadedmetadata", () => {
  durationLabel.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!Number.isFinite(audio.duration) || audio.duration === 0) {
    return;
  }

  const percentage = (audio.currentTime / audio.duration) * 100;
  progressBar.value = percentage;
  currentTimeLabel.textContent = formatTime(audio.currentTime);
  durationLabel.textContent = formatTime(audio.duration);
  syncProgressBackground(percentage);
});

audio.addEventListener("play", () => {
  updatePlayState(true);
});

audio.addEventListener("pause", () => {
  updatePlayState(false);
});

audio.addEventListener("ended", () => {
  const nextIndex = currentTrackIndex + 1;

  if (nextIndex < CONFIG.playlist.length) {
    loadTrack(nextIndex);
    audio.play().then(() => updatePlayState(true)).catch(() => updatePlayState(false));
    return;
  }

  updatePlayState(false);
  statusPill.textContent = "Replay";
});

audio.addEventListener("error", () => {
  statusPill.textContent = "Audio error";
  playerNote.textContent = "Audio URL belum valid atau akses file diblokir. Ganti CONFIG.audioUrl di script.js.";
});

applyConfig();
syncProgressBackground(0);
revealPlayer();
startPlayback();
