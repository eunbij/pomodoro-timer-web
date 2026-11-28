const STORAGE_KEY = 'pomodoroMinutes';

function getTotalSeconds() {
  const m = Number(localStorage.getItem(STORAGE_KEY));
  return Number.isInteger(m) && m >= 1 && m <= 60 ? m * 60 : 25 * 60;
}

const timerEl = document.querySelector('.timer');
const startBtn = document.querySelector('.btn-start');
const stopBtn = document.querySelector('.btn-stop');
const resetBtn = document.querySelector('.btn-reset');

let remaining = getTotalSeconds();
let intervalId = null;

function render() {
  const m = String(Math.floor(remaining / 60)).padStart(2, '0');
  const s = String(remaining % 60).padStart(2, '0');
  timerEl.textContent = `${m}:${s}`;
}

function startTimer() {
  if (intervalId !== null || remaining <= 0) return;
  intervalId = setInterval(() => {
    remaining--;
    render();
    if (remaining <= 0) stopTimer();
  }, 1000);
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

function resetTimer() {
  stopTimer();
  remaining = getTotalSeconds();
  render();
}

startBtn.onclick = startTimer;
stopBtn.onclick = stopTimer;
resetBtn.onclick = resetTimer;

render();

// 현재 시간 표시
const clockEl = document.querySelector('.clock');

function renderClock() {
  clockEl.textContent = new Date().toLocaleTimeString('ko-KR', { hour12: false });
}

renderClock();
setInterval(renderClock, 1000);

// 다른 탭에서 설정이 바뀌면 즉시 반영
window.addEventListener('storage', (e) => {
  if (e.key === STORAGE_KEY) resetTimer();
});
