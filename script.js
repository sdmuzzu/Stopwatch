let startBtn = document.getElementById("startBtn");
let stopBtn = document.getElementById("stopBtn");
let resetBtn = document.getElementById("resetBtn");

let hours = 0, minutes = 0, seconds = 0, milliseconds = 0;
let timer;
let running = false;

function startTimer() {
  if (!running) {
    running = true;
    timer = setInterval(updateTime, 10);
  }
}

function stopTimer() {
  running = false;
  clearInterval(timer);
}

function resetTimer() {
  running = false;
  clearInterval(timer);
  hours = minutes = seconds = milliseconds = 0;
  displayTime();
}

function updateTime() {
  milliseconds += 10;
  if (milliseconds === 1000) {
    milliseconds = 0;
    seconds++;
  }
  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }
  if (minutes === 60) {
    minutes = 0;
    hours++;
  }
  displayTime();
}

function displayTime() {
  document.getElementById("hours").textContent = pad(hours);
  document.getElementById("minutes").textContent = pad(minutes);
  document.getElementById("seconds").textContent = pad(seconds);
  document.getElementById("milliseconds").textContent = pad(Math.floor(milliseconds / 10));
}

function pad(num) {
  return num < 10 ? "0" + num : num;
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);