// 🌸 Stack-Based Evaluation Quiz App

const quizData = [
  {
    question: "1. Which data structure works on LIFO principle?",
    options: ["Queue", "Stack", "Array", "Linked List"],
    answer: "Stack"
  },
  {
    question: "2. What does push operation do in a stack?",
    options: ["Removes element", "Adds element", "Sorts stack", "Clears stack"],
    answer: "Adds element"
  },
  {
    question: "3. Which method removes the top element of a stack?",
    options: ["pop()", "push()", "peek()", "remove()"],
    answer: "pop()"
  },
  {
    question: "4. Which of the following is used for expression evaluation?",
    options: ["Array", "Queue", "Stack", "Heap"],
    answer: "Stack"
  },
  {
    question: "5. Infix to Postfix conversion uses which structure?",
    options: ["Queue", "Stack", "Tree", "Graph"],
    answer: "Stack"
  }
];

const quizContainer = document.getElementById("quiz-container");
const submitBtn = document.getElementById("submit-btn");
const resultDiv = document.getElementById("result");

// Display quiz questions
function loadQuiz() {
  quizData.forEach((q, index) => {
    const questionDiv = document.createElement("div");
    questionDiv.classList.add("question");
    questionDiv.innerHTML = `
      <p>${q.question}</p>
      ${q.options
        .map(
          (option) => `
          <label>
            <input type="radio" name="q${index}" value="${option}">
            ${option}
          </label><br>`
        )
        .join("")}
    `;
    quizContainer.appendChild(questionDiv);
  });
}

loadQuiz();

// Stack-based evaluation
submitBtn.addEventListener("click", () => {
  const stack = [];
  let score = 0;

  quizData.forEach((q, i) => {
    const selected = document.querySelector(`input[name="q${i}"]:checked`);
    if (selected) {
      stack.push({ userAns: selected.value, correctAns: q.answer });
    }
  });

  // Stack evaluation (LIFO)
  while (stack.length > 0) {
    const { userAns, correctAns } = stack.pop();
    if (userAns === correctAns) score++;
  }

  resultDiv.innerHTML = `
    <h3>Your Score: ${score} / ${quizData.length}</h3>
    <p>${score >= 3 ? "🎉 Great job!" : "Keep practicing 💪"}</p>
  `;
});
