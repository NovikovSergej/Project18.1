/*
  ДЗ 18.1. Таймер відліку

  Реалізувати таймер відліку:
  Початок таймера визначати із змінної
  Відобразити на сторінці час у форматі 01:25
  Коли закінчився таймер зупинити його
*/

let timeLeft = 90;

const timerElement = document.getElementById('timer');

function formatTime(seconds) {
  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function updateDisplay() {
  timerElement.textContent = formatTime(timeLeft);
}

function startTimer(seconds) {
  return new Promise((resolve) => {
    timeLeft = seconds;
    updateDisplay();

    const intervalId = setInterval(() => {
      timeLeft--;
      updateDisplay();

      if (timeLeft <= 0) {
        clearInterval(intervalId);
        resolve();
      }
    }, 1000);
  });
}

startTimer(timeLeft).then(() => {
  const timerEndMsg = 'Таймер завершено';
  console.log(timerEndMsg);
  timerElement.textContent = timerEndMsg;
});