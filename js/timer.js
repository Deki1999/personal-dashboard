const DEFAULT_MINUTES = 25;

export function initTimer(root) {
  let totalSeconds = DEFAULT_MINUTES * 60;
  let remaining = totalSeconds;
  let running = false;
  let intervalId = null;

  root.innerHTML = `
    <div class="timer-layout">
      <div class="timer-main">
        <div class="timer-label">Focus timer</div>
        <div class="timer-time" data-timer-time>25:00</div>

        <div class="timer-controls">
          <button class="timer-btn primary" data-timer-start>Start</button>
          <button class="timer-btn" data-timer-pause>Pause</button>
          <button class="timer-btn" data-timer-reset>Reset</button>
        </div>
      </div>

      <div class="timer-side">
        <div class="timer-input-row">
          <span>Minutes:</span>
          <input
            type="number"
            min="1"
            max="120"
            value="${DEFAULT_MINUTES}"
            class="timer-input"
            data-timer-minutes
          />
        </div>
        <div>Change minutes and press Reset to apply.</div>
      </div>
    </div>
  `;

  const timeEl = root.querySelector("[data-timer-time]");
  const startBtn = root.querySelector("[data-timer-start]");
  const pauseBtn = root.querySelector("[data-timer-pause]");
  const resetBtn = root.querySelector("[data-timer-reset]");
  const minutesInput = root.querySelector("[data-timer-minutes]");

  function format(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function updateDisplay() {
    timeEl.textContent = format(remaining);
  }

  function tick() {
    if (!running) return;
    remaining--;
    if (remaining <= 0) {
      remaining = 0;
      running = false;
      clearInterval(intervalId);
      intervalId = null;
      alert("Time's up! 🎯");
    }
    updateDisplay();
  }

  function start() {
    if (running) return;
    running = true;
    if (!intervalId) {
      intervalId = setInterval(tick, 1000);
    }
  }

  function pause() {
    running = false;
  }

  function reset() {
    const mins = Number(minutesInput.value) || DEFAULT_MINUTES;
    totalSeconds = Math.max(1, Math.min(120, mins)) * 60;
    remaining = totalSeconds;
    running = false;
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
    updateDisplay();
  }

  // Event listeners
  startBtn.addEventListener("click", start);
  pauseBtn.addEventListener("click", pause);
  resetBtn.addEventListener("click", reset);

  // Init
  updateDisplay();
}