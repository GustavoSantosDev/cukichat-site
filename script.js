const launchDate = new Date("2026-11-24T00:00:00-07:00");

const statusEl = document.getElementById("launch-status");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function pad(value, size = 2) {
  return String(value).padStart(size, "0");
}

function updateCountdown() {
  const now = new Date();
  let diffMs = launchDate.getTime() - now.getTime();
  let prefix = "T-";

  if (diffMs < 0) {
    prefix = "T+";
    diffMs = Math.abs(diffMs);
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  statusEl.textContent = `${prefix} ${pad(days, 3)}:${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  daysEl.textContent = pad(days, 3);
  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(minutes);
  secondsEl.textContent = pad(seconds);
}

updateCountdown();
setInterval(updateCountdown, 1000);
