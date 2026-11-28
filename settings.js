const STORAGE_KEY = 'pomodoroMinutes';
const input = document.querySelector('.timer-input');
const doneBtn = document.querySelector('.btn-done');

function isValid() {
  const v = input.value.trim();
  if (v === '') return false;
  const n = Number(v);
  return Number.isInteger(n) && n >= 1 && n <= 60;
}

function updateSaveState() {
  doneBtn.disabled = !isValid();
}

const saved = localStorage.getItem(STORAGE_KEY);
if (saved !== null) input.value = saved;
updateSaveState();

input.oninput = updateSaveState;

doneBtn.onclick = () => {
  if (!isValid()) return;
  localStorage.setItem(STORAGE_KEY, String(Number(input.value)));
  location.href = 'index.html';
};
