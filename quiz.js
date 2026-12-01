// Quiz Game - runs in the browser console
// Uses: arrays, objects, functions, for loop, prompt(), alert(), toLowerCase(), trim()

const quizQuestions = [
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which language runs in the web browser?", answer: "javascript" },
  { question: "What is 5 + 7?", answer: "12" },
  { question: "Which planet is known as the Red Planet?", answer: "mars" },
  { question: "What does CSS stand for? (hint: Cascading Style ...)", answer: "sheets" },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const" }
];

function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const current = quizQuestions[i];

    // Ask the question
    let userInput = prompt("Q" + (i + 1) + ": " + current.question);

    // Handle Cancel (prompt returns null)
    if (userInput === null) {
      alert("Quiz cancelled.");
      break;
    }

    // Normalize the input
    const userAnswer = userInput.toLowerCase().trim();

    // Check the answer and give feedback
    if (userAnswer === current.answer) {
      score++;
      alert("Correct! Your score: " + score);
    } else {
      alert("Wrong! The correct answer is: " + current.answer);
    }
  }

  // Final score
  alert("Quiz finished! Your final score: " + score + " out of " + quizQuestions.length);
  console.log("Final Score: " + score + "/" + quizQuestions.length);
}

// Start the quiz
runQuiz();

