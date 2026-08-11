const quizData = [
  {
    question: "日本の首都はどこでしょう?",
    choices: ["大阪", "東京", "京都"],
    answer: 1,
  },
  {
    question: "1週間は何日でしょう?",
    choices: ["5日", "6日", "7日"],
    answer: 2,
  },
  {
    question: "「HTML」の「M」は何を意味するでしょう?",
    choices: ["Markup", "Machine", "Method"],
    answer: 0,
  },
];

let currentIndex = 0;
let score = 0;
let answered = false;

const questionNumberEl = document.getElementById("question-number");
const progressFillEl = document.getElementById("progress-fill");
const questionTextEl = document.getElementById("question-text");
const choicesEl = document.getElementById("choices");
const feedbackEl = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");
const scoreTextEl = document.getElementById("score-text");
const scoreMessageEl = document.getElementById("score-message");
const retryBtn = document.getElementById("retry-btn");

function renderQuestion() {
  answered = false;
  feedbackEl.textContent = "";
  feedbackEl.className = "feedback";
  nextBtn.hidden = true;

  const total = quizData.length;
  const current = quizData[currentIndex];

  questionNumberEl.textContent = `問題 ${currentIndex + 1} / ${total}`;
  progressFillEl.style.width = `${(currentIndex / total) * 100}%`;
  questionTextEl.textContent = current.question;

  choicesEl.innerHTML = "";
  current.choices.forEach((choiceText, index) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = choiceText;
    btn.addEventListener("click", () => selectChoice(index, btn));
    choicesEl.appendChild(btn);
  });
}

function selectChoice(selectedIndex, selectedBtn) {
  if (answered) return;
  answered = true;

  const current = quizData[currentIndex];
  const isCorrect = selectedIndex === current.answer;

  const allButtons = choicesEl.querySelectorAll(".choice-btn");
  allButtons.forEach((btn) => (btn.disabled = true));

  if (isCorrect) {
    score++;
    selectedBtn.classList.add("correct");
    feedbackEl.textContent = "正解です!";
    feedbackEl.classList.add("correct");
  } else {
    selectedBtn.classList.add("wrong");
    allButtons[current.answer].classList.add("correct");
    feedbackEl.textContent = "不正解です...";
    feedbackEl.classList.add("wrong");
  }

  progressFillEl.style.width = `${((currentIndex + 1) / quizData.length) * 100}%`;
  nextBtn.hidden = false;
  nextBtn.textContent =
    currentIndex === quizData.length - 1 ? "結果を見る" : "次の問題へ";
}

function goNext() {
  currentIndex++;
  if (currentIndex < quizData.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  quizArea.hidden = true;
  resultArea.hidden = false;

  const total = quizData.length;
  scoreTextEl.textContent = `${score} / ${total} 問正解`;

  let message;
  if (score === total) {
    message = "パーフェクト!素晴らしいです!";
  } else if (score >= total / 2) {
    message = "よくできました!";
  } else {
    message = "もう一度チャレンジしてみましょう!";
  }
  scoreMessageEl.textContent = message;
}

function resetQuiz() {
  currentIndex = 0;
  score = 0;
  resultArea.hidden = true;
  quizArea.hidden = false;
  renderQuestion();
}

nextBtn.addEventListener("click", goNext);
retryBtn.addEventListener("click", resetQuiz);

renderQuestion();
