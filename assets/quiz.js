// Reusable quiz component.
// Markup:  <div class="quiz" data-answer="<0-based index>">
//            <p class="q">Question</p>
//            <div class="options"><button>..</button>...</div>
//            <div class="explain" hidden>Shown after answering</div>
//          </div>
// Optional: <p class="quiz-score" aria-live="polite"></p> anywhere on the page.
(function () {
  const quizzes = Array.from(document.querySelectorAll(".quiz"));
  const scoreEl = document.querySelector(".quiz-score");
  let answered = 0;
  let correct = 0;

  function updateScore() {
    if (!scoreEl) return;
    scoreEl.textContent = answered === quizzes.length
      ? `Score: ${correct} / ${quizzes.length}. Got one wrong? Re-read its explanation, then ask your teacher why.`
      : `Answered ${answered} of ${quizzes.length}.`;
  }

  quizzes.forEach((quiz) => {
    const answer = Number(quiz.dataset.answer);
    const buttons = Array.from(quiz.querySelectorAll(".options button"));
    const explain = quiz.querySelector(".explain");
    const feedback = document.createElement("p");
    feedback.className = "feedback";
    feedback.setAttribute("aria-live", "polite");
    quiz.appendChild(feedback);

    buttons.forEach((btn, i) => {
      btn.type = "button";
      btn.addEventListener("click", () => {
        const isRight = i === answer;
        buttons.forEach((b) => (b.disabled = true));
        buttons[answer].classList.add("correct");
        if (!isRight) btn.classList.add("wrong");
        feedback.textContent = isRight ? "Correct." : "Not quite.";
        if (explain) {
          explain.hidden = false;
          feedback.appendChild(document.createTextNode(" "));
          feedback.appendChild(explain);
        }
        answered += 1;
        if (isRight) correct += 1;
        updateScore();
      });
    });
  });
  updateScore();
})();
