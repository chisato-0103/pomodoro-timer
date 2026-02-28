let workTime = 25 * 60;
let breakTime = 5 * 60;
let timeLeft = workTime;
let isRunning = false;
let isWorkMode = true;
let sessions = 0;
let interval;

const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");
const modeDisplay = document.getElementById("mode");
const sessionDisplay = document.getElementById("sessions");

function updateDisplay() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}

function switchMode() {
  if (isWorkMode) {
    sessions++;
    sessionDisplay.textContent = sessions;
    timeLeft = breakTime;
    modeDisplay.textContent = "Mode: Break";
  } else {
    timeLeft = workTime;
    modeDisplay.textContent = "Mode: work";
  }
  isWorkMode = !isWorkMode;
}

startBtn.addEventListener("click", () => {
  if (!isRunning) {
    interval = setInterval(() => {
      timeLeft--;
      updateDisplay();
      if (timeLeft <= 0) {
        switchMode();
      }
    }, 1000);
    isRunning = true;
    startBtn.textContent = "Pause";
  } else {
    clearInterval(interval);
    isRunning = false;
    startBtn.textContent = "Start";
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(interval);
  isRunning = false;
  isWorkMode = true;
  timeLeft = workTime;
  modeDisplay.textContent = "Mode: Work";
  startBtn.textContent = "Start";
  updateDisplay();
});

updateDisplay();
