let timerInterval;

document.getElementById("startTimer").addEventListener("click", () => {
  let time = parseInt(document.getElementById("timeInput").value);
  const display = document.getElementById("timerDisplay");

  clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    if (time <= 0) {
      clearInterval(timerInterval);
      alert("Time's up!");
    } else {
      display.textContent = time;
      time--;
    }
  }, 1000);
});

const votes = { A: 0, B: 0 };

document.querySelectorAll(".vote").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const option = e.target.dataset.option;
    votes[option]++;
    document.getElementById("pollResult").textContent =
      `A: ${votes.A} | B: ${votes.B}`;
  });
});

const flashcards = [
  { q: "Capital of India?", a: "New Delhi" },
  { q: "5 x 6 ?", a: "30" }
];

let current = 0;

function showCard() {
  document.getElementById("flashcard").textContent =
    flashcards[current].q;
}

function flipCard() {
  document.getElementById("flashcard").textContent =
    flashcards[current].a;
}

function nextCard() {
  current = (current + 1) % flashcards.length;
  showCard();
}

showCard();

function updateProgress(score, total) {
  const percent = (score / total) * 100;
  document.getElementById("progressFill").style.width = percent + "%";
}

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

let drawing = false;

canvas.addEventListener("mousedown", () => drawing = true);
canvas.addEventListener("mouseup", () => {
  drawing = false;
  ctx.beginPath();
});

canvas.addEventListener("mousemove", (e) => {
  if (!drawing) return;

  ctx.lineWidth = 3;
  ctx.lineCap = "round";

  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
});

function clearBoard() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}