// Prompt Quizzer – A Quiz Game

// 1. Quiz Questions Array
// Each item is an object with a question and its correct answer.
const quizQuestions = [
  {
    question: "1) What does HTML stand for?",
    answer: "hypertext markup language"
  },
  {
    question: "2) What does CSS stand for?",
    answer: "cascading style sheets"
  },
  {
    question: "3) Which language is used to add interactivity to web pages?",
    answer: "javascript"
  },
  {
    question: "4) In JavaScript, which keyword is used to declare a variable? (var/let/const – type any one)",
    answer: "var"
  },
  {
    question: "5) Which function is used to show a message box in the browser? (hint: starts with 'a')",
    answer: "alert"
  }
];

// 2. Function to Run the Quiz
function runQuiz() {
  // 3. Score Initialization
  let score = 0;

  alert("Welcome to Prompt Quizzer! Answer the questions in the prompts.");

  // 4. Loop Through Questions
  for (let i = 0; i < quizQuestions.length; i++) {
    const currentQuestion = quizQuestions[i];

    // 5. Prompt for User Input
    let userAnswer = prompt(currentQuestion.question);

    // If user presses Cancel
    if (userAnswer === null) {
      alert("Quiz cancelled. Your score so far: " + score);
      return; // stop the function
    }

    // 6. Normalize the Input
    userAnswer = userAnswer.toLowerCase().trim();

    // 7. Check the Answer
    const correctAnswer = currentQuestion.answer.toLowerCase().trim();

    if (userAnswer === correctAnswer) {
      score++; // increase score for correct answer

      // 8. Provide Immediate Feedback
      alert("✅ Correct! Your current score is: " + score);
    } else {
      alert(
        "❌ Wrong! The correct answer is: " +
          currentQuestion.answer +
          "\nYour current score is: " +
          score
      );
    }
  }

  // 9. Display the Final Score
  alert(
    "Quiz Over! 🎉\nYour final score is " +
      score +
      " out of " +
      quizQuestions.length +
      "."
  );
}

// 10. Run the Quiz in the Browser Console
// After loading this file, type runQuiz() in the console to start.
runQuiz();