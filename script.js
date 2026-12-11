/* ============================================================
   A study timer, in plain JavaScript.

   The idea: 25 minutes of focus, then a 5 minute break, then
   back to focus. Every second we take one away from the
   remaining time and redraw the clock.
   ============================================================ */

/* ------------------------------------------------------------
   1. The settings. Change these numbers to change the timer.
   ------------------------------------------------------------ */
const FOCUS_SECONDS = 25 * 60; // 25 minutes
const BREAK_SECONDS = 5 * 60;  // 5 minutes

/* ------------------------------------------------------------
   2. The state: what the timer is doing right now.
   ------------------------------------------------------------ */
let mode = "focus";              // "focus" or "break"
let remaining = FOCUS_SECONDS;   // seconds left
let running = false;             // is the clock counting down?
let intervalId = null;           // the id of the repeating timer
let rounds = Number(localStorage.getItem("study-timer-rounds") || 0);

/* ------------------------------------------------------------
   3. Find the parts of the page.
   ------------------------------------------------------------ */
const card = document.querySelector(".card");
const modeLabel = document.querySelector("#mode");
const timeLabel = document.querySelector("#time");
const barFill = document.querySelector("#bar-fill");
const startButton = document.querySelector("#start");
const resetButton = document.querySelector("#reset");
const roundsLabel = document.querySelector("#rounds");

/* ------------------------------------------------------------
   4. Turn 1500 seconds into "25:00".
   ------------------------------------------------------------ */
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return minutes + ":" + String(rest).padStart(2, "0");
}

/* ------------------------------------------------------------
   5. Draw the current state on the page.
   ------------------------------------------------------------ */
function render() {
  const total = mode === "focus" ? FOCUS_SECONDS : BREAK_SECONDS;

  modeLabel.textContent = mode === "focus" ? "Focus" : "Break";
  timeLabel.textContent = formatTime(remaining);
  barFill.style.width = (remaining / total) * 100 + "%";
  startButton.textContent = running ? "Pause" : "Start";
  roundsLabel.textContent = "Focus rounds finished: " + rounds;

  // The green break styling is one class on the card.
  card.classList.toggle("is-break", mode === "break");

  // Show the time in the browser tab while it runs.
  document.title = running ? formatTime(remaining) + " - Study timer" : "Study timer";
}

/* ------------------------------------------------------------
   6. One second passed.
   ------------------------------------------------------------ */
function tick() {
  remaining = remaining - 1;

  if (remaining <= 0) {
    switchMode();
    return;
  }

  render();
}

/* ------------------------------------------------------------
   7. Focus finished, or break finished: go to the other one.
   ------------------------------------------------------------ */
function switchMode() {
  if (mode === "focus") {
    rounds = rounds + 1;
    localStorage.setItem("study-timer-rounds", String(rounds));
    mode = "break";
    remaining = BREAK_SECONDS;
  } else {
    mode = "focus";
    remaining = FOCUS_SECONDS;
  }

  // A short beep, if the browser allows sound without a click.
  playBeep();
  render();
}

/* ------------------------------------------------------------
   8. A small beep with the browser's own audio, no files needed.
   ------------------------------------------------------------ */
function playBeep() {
  try {
    const audio = new (window.AudioContext || window.webkitAudioContext)();
    const tone = audio.createOscillator();
    const volume = audio.createGain();

    tone.frequency.value = 660;
    tone.type = "sine";
    volume.gain.value = 0.08;

    tone.connect(volume);
    volume.connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 0.25);
  } catch (error) {
    // If the browser blocks sound, the timer still works.
  }
}

/* ------------------------------------------------------------
   9. Start and pause.
   ------------------------------------------------------------ */
function start() {
  if (running) {
    return;
  }

  running = true;
  intervalId = setInterval(tick, 1000);
  render();
}

function pause() {
  running = false;
  clearInterval(intervalId);
  intervalId = null;
  render();
}

/* ------------------------------------------------------------
   10. The two buttons.
   ------------------------------------------------------------ */
startButton.addEventListener("click", function () {
  if (running) {
    pause();
  } else {
    start();
  }
});

resetButton.addEventListener("click", function () {
  pause();
  mode = "focus";
  remaining = FOCUS_SECONDS;
  render();
});

/* ------------------------------------------------------------
   11. Draw the clock once when the page opens.
   ------------------------------------------------------------ */
render();
