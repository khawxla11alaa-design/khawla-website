// script.js

function toggleQuiz() {
  var quiz = document.getElementById("quiz");
  quiz.style.display = (quiz.style.display === "none") ? "block" : "none";
}

function checkAnswer(answer, questionNumber) {
  var result = document.getElementById("quizResult" + questionNumber);

  if (questionNumber === 1) {
    result.textContent = (answer === "squats") 
      ? "Correct! Squats build leg strength." 
      : "Oops! Try again.";
  }

  if (questionNumber === 2) {
    result.textContent = (answer === "protein") 
      ? "Correct! Protein repairs muscles." 
      : "Not quite, think again.";
  }

  if (questionNumber === 3) {
    result.textContent = (answer === "150") 
      ? "Correct! 150 minutes per week is recommended." 
      : "That’s not the recommended amount.";
  }
}
