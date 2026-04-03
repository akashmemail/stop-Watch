let second = 0;
let minute = 0;
let hours = 0;

let timer = null;
let dis = document.getElementById("time");
let sound = document.getElementById("beepSound");

function start() {
  if (timer !== null) return;
  timer = setInterval(() => {
    second++;
    if (second === 60) {
      second = 0;
      minute++;
    }
    if (minute === 60) {
      minute = 0;
      hours++;
    }
    updateTimer();
    playSound();
  }, 1000);
}

function updateTimer() {
  dis.innerText =
    formate(hours) + ":" + formate(minute) + ":" + formate(second);
}

function formate(number) {
  return number < 10 ? "0" + number : number;
}

function stop() {
  clearInterval(timer);
  timer = null;
}

function reset() {
  clearInterval(timer);
  timer = null;
  second = 0;
  minute = 0;
  hours = 0;
  updateTimer();
}
function playSound() {
  sound.setInterval = 0;
  sound.play();
}
