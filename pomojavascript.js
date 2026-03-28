let time = 1500;
let interval = null;
let cycle = 0;
let currentTask = null;

const tasks = [];

// Update timer display
function updateTimer() {
  let m = Math.floor(time / 60);
  let s = time % 60;

  document.getElementById("timer").innerText =
    String(m).padStart(2, '0') + ":" +
    String(s).padStart(2, '0');
}

// Start timer
function startTimer() {
  if (interval != null) return; // prevent multiple timers

  interval = setInterval(function () {
    if (time > 0) {
      time--;
      updateTimer();
    } else {
      pauseTimer();
      alert("Time's up!");
    }
  }, 1000);
}

// Pause
function pauseTimer() {
  clearInterval(interval);
  interval = null;
}

// Reset to Pomodoro
function resetTimer() {
  pauseTimer();
  time = 1500;
  updateTimer();
}

// Pomodoro (25 min)
function pomodoro() {
  pauseTimer();
  time = 1500;
  updateTimer();
}

// Short Break (5 min)
function shortBreak() {
  pauseTimer();
  time = 300;
  updateTimer();
}

// Long Break (10 min)
function longBreak() {
  pauseTimer();
  time = 600;
  updateTimer();
}

// TASK SYSTEM (unchanged, just cleaner style)
function addTask() {
  let input = document.getElementById("taskInput");
  let value = input.value.trim();

  if (value === "") return;

  tasks.push(value);
  input.value = "";
  renderTasks();
}

function renderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let li = document.createElement("li");
    li.className = "task";
    li.innerText = tasks[i];

    if (currentTask === i) {
      li.classList.add("active");
    }

    li.onclick = function () {
      currentTask = i;
      renderTasks();
    };

    list.appendChild(li);
  }
}

let pomos = 0;

function addTask() {
  let input = document.getElementById("taskInput");
  let value = input.value.trim();

  if (value === "") return;

  tasks.push(value);
  input.value = "";

  // Safe increment
  pomos = Number(pomos) + 1;

  document.getElementById("pomos").innerText = pomos;

  renderTasks();
}

function clearTask() {
  tasks.length = 0;
  currentTask = null;
  if (interval) {
    pauseTimer();
    resetTimer();
  }
  pomos = 0;
  document.getElementById("pomos").innerText = pomos;
  renderTasks();
}

// Initialize
updateTimer();