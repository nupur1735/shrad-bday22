const questions = [
  { prompt: "what did our first date look like?", answers: ["a little shopping spree in jayanagar", "watching the barbie movie together", "spending some time hanging out at forum", "grabbing lunch at a restaurant"], correct: 1 },
  { prompt: "which restaurant did we order way too much food at and fail to finish it all?", answers: ["calib", "the clink", "garden by su", "chianti"], correct: 3 },
  { prompt: "which school memory of yours is iconic to me?", answers: ["winning awards & trophies", "performing in the DDLJ skit in 9th grade", "being part of the bench band in 6th grade", "becoming CR in 9th grade"], correct: 2 },
  { prompt: "what is it that i love so much about you, shrad?", answers: ["you stand by your friends through thick & thin", "you always make an effort to be there for the people you love", "you understand your friends' love languages", "you're the most beautiful, wonderful gal evaaa", "all of the above"], correct: 4 }
];

let currentQuestion = 0;
let questionUnlocked = false;
let popupAction = null;
const questionCount = document.getElementById("question-count");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const answerList = document.getElementById("answer-list");
const popup = document.getElementById("answer-popup");
const popupMessage = document.getElementById("popup-message");
const popupIcon = document.getElementById("popup-icon");
const popupOk = document.getElementById("popup-ok");
const unlockOverlay = document.getElementById("unlock-overlay");

function showPopup(message, isCorrect, action) {
  playFx(isCorrect);
  popupMessage.textContent = message;
  popupIcon.textContent = isCorrect ? "♡" : "×";
  popupOk.textContent = isCorrect ? (currentQuestion === questions.length - 1 ? "FINISH" : "CONTINUE") : "TRY AGAIN";
  popupAction = action;
  popup.classList.add("show");
  popup.setAttribute("aria-hidden", "false");
  popupOk.focus();
}
function closePopup() {
  popup.classList.remove("show");
  popup.setAttribute("aria-hidden", "true");
  const action = popupAction; popupAction = null;
  if (typeof action === "function") action();
}
function renderQuestion() {
  const question = questions[currentQuestion];
  questionUnlocked = false;
  questionCount.textContent = `QUESTION ${currentQuestion + 1} OF ${questions.length}`;
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  questionText.textContent = question.prompt;
  answerList.innerHTML = "";
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button"; button.className = "answer-option";
    const letter = document.createElement("span"); letter.className = "letter";
    letter.textContent = `${String.fromCharCode(97 + index)}.`;
    const label = document.createElement("span"); label.textContent = answer;
    button.append(letter, label);
    button.addEventListener("click", () => chooseAnswer(index, button));
    answerList.appendChild(button);
  });
}
function advanceQuestion() {
  if (currentQuestion < questions.length - 1) { currentQuestion += 1; renderQuestion(); }
  else { unlockOverlay.classList.add("show"); unlockOverlay.setAttribute("aria-hidden", "false"); }
}
function chooseAnswer(index, selectedButton) {
  if (questionUnlocked) return;
  const question = questions[currentQuestion];
  if (index !== question.correct) {
    selectedButton.classList.add("wrong");
    showPopup("ummmm no girl try again", false, () => selectedButton.classList.remove("wrong"));
    return;
  }
  questionUnlocked = true;
  selectedButton.classList.add("correct");
  [...answerList.querySelectorAll("button")].forEach(button => button.disabled = true);
  showPopup("yayyyyy that's right!", true, advanceQuestion);
}
popupOk.addEventListener("click", closePopup);
popup.addEventListener("click", event => { if (event.target === popup) closePopup(); });
document.addEventListener("keydown", event => { if (event.key === "Escape" && popup.classList.contains("show")) closePopup(); });
document.getElementById("enter-birthday").addEventListener("click", () => {
  unlockOverlay.classList.remove("show"); unlockOverlay.setAttribute("aria-hidden", "true");
  document.getElementById("quiz-page").classList.remove("active");
  document.getElementById("birthday-page").classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
});
renderQuestion();

document.getElementById("gate").addEventListener("click", event => event.currentTarget.classList.add("open"));

const candles = [...document.querySelectorAll(".candle")];
candles.forEach(candle => candle.addEventListener("click", () => {
  if (candle.classList.contains("out")) return;
  candle.classList.add("out");
  if (!candles.every(c => c.classList.contains("out"))) return;
  document.getElementById("wish-hint").textContent = "yayyy, your wish is on its way!";
  const colours = ["#6d263b", "#c0354f", "#e9a6b3", "#f2a93b", "#fffaf2"];
  for (let i = 0; i < 160; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.style.cssText = `left:${Math.random() * 100}vw;background:${colours[i % colours.length]};animation-duration:${2 + Math.random() * 1.5}s;animation-delay:${Math.random() * 0.8}s`;
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 4500);
  }
  setTimeout(() => {
    document.getElementById("birthday-page").classList.remove("active");
    document.getElementById("starter-page").classList.add("active");
    window.scrollTo(0, 0);
  }, 3200);
}));

document.getElementById("to-memories").addEventListener("click", () => {
  document.getElementById("starter-page").classList.remove("active");
  document.getElementById("memory-page").classList.add("active");
  window.scrollTo(0, 0);
});

document.getElementById("to-letter").addEventListener("click", () => {
  document.getElementById("memory-page").classList.remove("active");
  document.getElementById("letter-page").classList.add("active");
  window.scrollTo(0, 0);
});
document.getElementById("envelope").addEventListener("click", event => {
  const envelope = event.currentTarget;
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  const wrap = document.getElementById("envelope-wrap");
  setTimeout(() => wrap.classList.add("gone"), 2200);
  setTimeout(() => {
    wrap.hidden = true;
    document.getElementById("full-letter").hidden = false;
    window.scrollTo(0, 0);
  }, 2700);
});

// Background song: browsers only allow sound after the first tap
const song = document.getElementById("song");
const mute = document.getElementById("mute");
song.volume = 0.45;
const startSong = event => {
  if (event.target === mute) return;
  song.play().then(() => document.removeEventListener("click", startSong, true)).catch(() => {});
};
document.addEventListener("click", startSong, true);
mute.addEventListener("click", () => {
  document.removeEventListener("click", startSong, true);
  if (song.paused) song.play(); else song.pause();
});
song.addEventListener("play", () => mute.classList.remove("off"));
song.addEventListener("pause", () => mute.classList.add("off"));

// Right / wrong sound effects, made in the browser
let audioContext;
function playFx(isCorrect) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  audioContext = audioContext || new AudioContextClass();
  audioContext.resume();
  const notes = isCorrect ? [659, 784, 1047, 1319] : [233, 175];
  const step = isCorrect ? 0.09 : 0.22;
  notes.forEach((frequency, i) => {
    const tone = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = audioContext.currentTime + i * step;
    tone.type = isCorrect ? "triangle" : "sawtooth";
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(isCorrect ? 0.3 : 0.16, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + step + 0.2);
    tone.connect(gain).connect(audioContext.destination);
    tone.start(start);
    tone.stop(start + step + 0.22);
  });
}

// Starter pack cards drop in as they come into view
const cardWatcher = new IntersectionObserver(entries => entries.forEach((entry, i) => {
  if (!entry.isIntersecting) return;
  entry.target.style.animationDelay = `${i * 0.18}s`;
  entry.target.classList.add("in");
  cardWatcher.unobserve(entry.target);
}), { threshold: 0.15 });
document.querySelectorAll(".pack-card").forEach(card => cardWatcher.observe(card));

