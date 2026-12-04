// Owen Schierbeck, 12/11/26

/* The Question bank makes it so each question has its text, four choices,
   and the index of the correct choice, starting at 0 */
const questionBank = [
  {
    question: "Which keyword makes a variable that can't be reassigned?",
    choices: ["let", "const", "var", "static"],
    correctIndex: 1
  },
  {
    question: "What does the === operator check?",
    choices: ["Only the value", "Only the data type", "Both the value and the data type", "Whether a variable exists"],
    correctIndex: 2
  },
  {
    question: "Which operator gives you the remainder after division?",
    choices: ["*", "/", "&&", "%"],
    correctIndex: 3
  },
  {
    question: "Which method adds a click handler to an element?",
    choices: ["addEventListener()", "getAttribute()", "toFixed()", "parseFloat()"],
    correctIndex: 0
  },
  {
    question: "What does typeof return for the text value 'hello'?",
    choices: ["number", "string", "text", "object"],
    correctIndex: 1
  }
];

// connects page elements to variables
const startScreen = document.querySelector("#start-screen");
const gameScreen = document.querySelector("#game-screen");
const endScreen = document.querySelector("#end-screen");
const startBtn = document.querySelector("#start-btn");
const nextBtn = document.querySelector("#next-btn");
const restartBtn = document.querySelector("#restart-btn");
const answerArea = document.querySelector("#answer-buttons");
const answerButtons = document.querySelectorAll(".answer-btn");
const questionText = document.querySelector("#question-text");
const progressText = document.querySelector("#progress");
const scoreText = document.querySelector("#score-display");
const feedbackText = document.querySelector("#feedback");
const finalScoreText = document.querySelector("#final-score");
const finalMessage = document.querySelector("#final-message");

// these change while the game is playing
let currentQuestionIndex = 0;
let score = 0;
let correctCount = 0;
let answeredAlready = false;

/* The showQuestion fills the page with the current question
   and removes anything left over from the last one */
function showQuestion() {
  const currentQuestion = questionBank[currentQuestionIndex];

  answeredAlready = false;
  questionText.textContent = currentQuestion.question;
  progressText.textContent = `Question ${currentQuestionIndex + 1} of ${questionBank.length}`;
  feedbackText.textContent = "";
  nextBtn.classList.add("hidden");

  for (let i = 0; i < answerButtons.length; i++) {
    answerButtons[i].textContent = currentQuestion.choices[i];
    answerButtons[i].classList.remove("correct", "wrong");
  }
}

function checkAnswer(chosenIndex) {
  const currentQuestion = questionBank[currentQuestionIndex];

  answeredAlready = true;

  if (chosenIndex === currentQuestion.correctIndex) {
    // 10 points for each right answer
    score += 10;
    correctCount++;
    feedbackText.textContent = "Correct! +10 points";
    answerButtons[chosenIndex].classList.add("correct");
  } else {
    feedbackText.textContent = `Not quite. The right answer was ${currentQuestion.choices[currentQuestion.correctIndex]}.`;
    answerButtons[chosenIndex].classList.add("wrong");
    answerButtons[currentQuestion.correctIndex].classList.add("correct");
  }

  scoreText.textContent = `Score: ${score}`;

  // last question gets a different button label
  if (currentQuestionIndex === questionBank.length - 1) {
    nextBtn.textContent = "See Results";
  } else {
    nextBtn.textContent = "Next Question";
  }
  nextBtn.classList.remove("hidden");
}

function endGame() {
  const percentage = Math.round((correctCount / questionBank.length) * 100);

  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");
  finalScoreText.textContent = `You got ${correctCount} out of ${questionBank.length} right (${percentage}%) for ${score} points.`;

  if (percentage === 100) {
    finalMessage.textContent = "Perfect score, you're a pro!";
  } else if (percentage >= 60) {
    finalMessage.textContent = "Nice job, you've almost got it!";
  } else {
    finalMessage.textContent = "Keep practicing, you'll get it next time.";
  }
}

// The startGame resets everything so you can play again
function startGame() {
  currentQuestionIndex = 0;
  score = 0;
  correctCount = 0;
  scoreText.textContent = "Score: 0";

  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  showQuestion();
}

function handleAnswerClick(clickEvent) {
  // only counts clicks on answer buttons, and only once for each question
  if (clickEvent.target.classList.contains("answer-btn") && !answeredAlready) {
    const chosenIndex = Number(clickEvent.target.getAttribute("data-choice"));
    checkAnswer(chosenIndex);
  }
}

function handleNextClick() {
  currentQuestionIndex++;

  if (currentQuestionIndex < questionBank.length) {
    showQuestion();
  } else {
    endGame();
  }
}

// The event listeners are used once on the answer area (delegation), and the rest are on single buttons
answerArea.addEventListener("click", handleAnswerClick);
nextBtn.addEventListener("click", handleNextClick);
startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);

/* I chose a JavaScript quiz game because it was simple and met all the requirements. I started by making an outline: questions, show a question, check the answer, and end screen. Then I wrote the variables and the questionBank, the functions, and connected the buttons with event listeners. */
