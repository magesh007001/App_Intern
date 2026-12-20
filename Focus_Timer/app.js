// Focus Timer: a fictional practice app for a release check. No accounts, no network, no API keys.
// Release rule: test-plan.csv decides what must work. Record your first results before changing code.
const APP_VERSION = '1.0.1';
const STORAGE_KEY = 'focus-timer-sessions';

const timeEl = document.getElementById('time');
const minutesEl = document.getElementById('minutes');
const messageEl = document.getElementById('message');
const sessionsEl = document.getElementById('sessions');

let remaining = 0;   // seconds left in the current session
let timerId = null;
let sessions = Number(localStorage.getItem(STORAGE_KEY) || 0);

function format(seconds) {
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return String(minutes).padStart(2, '0') + ':' + String(rest).padStart(2, '0');
}

function chosenMinutes() {
  const value = Number(minutesEl.value);
  if (!Number.isInteger(value) || value < 1 || value > 60) return null;
  return value;
}

function show() {
  timeEl.textContent = format(remaining);
  sessionsEl.textContent = String(sessions);
}

function start() {
  if (timerId !== null) return;
  if (remaining === 0) {
    const minutes = chosenMinutes();
    if (minutes === null) {
      messageEl.textContent = 'Enter whole minutes from 1 to 60.';
      return;
    }
    remaining = minutes * 60;
  }
  messageEl.textContent = 'Focus session running.';
  show();
  timerId = setInterval(tick, 1000);
}

function tick() {
  remaining -= 1;
  if (remaining <= 0) {
    remaining = 0;
    clearInterval(timerId);
    timerId = null;
    sessions += 1;
    localStorage.setItem(STORAGE_KEY, String(sessions));
    messageEl.textContent = 'Session complete. Take a short break.';
  }
  show();
}

function pause() {
  if (timerId === null) return;
  clearInterval(timerId);
  timerId = null;
  messageEl.textContent = 'Paused. Tap Start to continue.';
}

function reset() {
  clearInterval(timerId);
  timerId = null;
  remaining = 0;
  timeEl.textContent = format((chosenMinutes() || 25) * 60);   // show the chosen length again
  messageEl.textContent = 'Timer reset.';
}

document.getElementById('start').addEventListener('click', start);
document.getElementById('pause').addEventListener('click', pause);
document.getElementById('reset').addEventListener('click', reset);
document.getElementById('version').textContent = APP_VERSION;
timeEl.textContent = format((chosenMinutes() || 25) * 60);
sessionsEl.textContent = String(sessions);
console.log('Focus Timer ' + APP_VERSION + ' loaded. Run every case in test-plan.csv before you change any code.');
