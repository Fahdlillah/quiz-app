

    const questions = [

      {
        question: "What does HTML stand for?",
        options: [
          "Hyper Text Markup Language",
          "Hyper Tool Multi Language",
          "Home Tool Markup Language",
          "Hyperlinks Text Mark Language"
        ],
        answer: "Hyper Text Markup Language",
        difficulty: "easy"
      },

      {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["float", "var", "string", "int"],
        answer: "var",
        difficulty: "easy"
      },

      {
        question: "Which company developed JavaScript?",
        options: ["Google", "Apple", "Microsoft", "Netscape"],
        answer: "Netscape",
        difficulty: "medium"
      },

      {
        question: "Which method converts JSON to JavaScript object?",
        options: [
          "JSON.parse()",
          "JSON.stringify()",
          "JSON.convert()",
          "JSON.object()"
        ],
        answer: "JSON.parse()",
        difficulty: "medium"
      },

      {
        question: "What is closure in JavaScript?",
        options: [
          "A loop",
          "Function with preserved data",
          "An array method",
          "A variable"
        ],
        answer: "Function with preserved data",
        difficulty: "hard"
      },

      {
        question: "Which symbol is used for strict equality?",
        options: ["===", "==", "=", "!=="],
        answer: "===",
        difficulty: "hard"
      },
      // EASY QUESTIONS
      {
        question: "What does CSS stand for?",
        options: [
          "Computer Style Sheets",
          "Creative Style System",
          "Colorful Style Sheets",
          "Cascading Style Sheets"
        ],
        answer: "Cascading Style Sheets",
        difficulty: "easy"
      },

      {
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
          "link",
          "a",
          "href",
          "url"
        ],
        answer: "a",
        difficulty: "easy"
      },

      {
        question: "Which keyword is used to declare a constant in JavaScript?",
        options: [
          "var",
          "let",
          "const",
          "constant"
        ],
        answer: "const",
        difficulty: "easy"
      },

      {
        question: "Which symbol is used for comments in JavaScript?",
        options: [
          "//",
          "#",
          "!-- --",
          "**"
        ],
        answer: "//",
        difficulty: "easy"
      },

      {
        question: "Which HTML element is used for the largest heading?",
        options: [
          "h6",
          "head",
          "h1",
          "header"
        ],
        answer: "h1",
        difficulty: "easy"
      },

      {
        question: "Which method displays a message in the browser console?",
        options: [
          "alert()",
          "prompt()",
          "document.write()",
          "console.log()"
        ],
        answer: "console.log()",
        difficulty: "easy"
      },

      {
        question: "Which CSS property changes text color?",
        options: [
          "font-color",
          "color",
          "text-color",
          "background-color"
        ],
        answer: "color",
        difficulty: "easy"
      },

      // MEDIUM QUESTIONS
      {
        question: "Which array method adds an item to the end of an array?",
        options: [
          "pop()",
          "shift()",
          "unshift()",
          "push()"
        ],
        answer: "push()",
        difficulty: "medium"
      },

      {
        question: "Which JavaScript method removes the last item from an array?",
        options: [
          "push()",
          "pop()",
          "shift()",
          "splice()"
        ],
        answer: "pop()",
        difficulty: "medium"
      },

      {
        question: "Which CSS property is used to create space inside an element?",
        options: [
          "padding",
          "margin",
          "border",
          "spacing"
        ],
        answer: "padding",
        difficulty: "medium"
      },

      {
        question: "Which HTML tag is used to create a table row?",
        options: [
          "tr",
          "td",
          "table",
          "th"
        ],
        answer: "tr",
        difficulty: "medium"
      },

      {
        question: "What does DOM stand for?",
        options: [
          "Document Object Model",
          "Data Object Management",
          "Document Order Model",
          "Digital Object Model"
        ],
        answer: "Document Object Model",
        difficulty: "medium"
      },

      {
        question: "Which method converts a JavaScript object into JSON?",
        options: [
          "JSON.stringify()",
          "JSON.parse()",
          "JSON.convert()",
          "JSON.object()"
        ],
        answer: "JSON.stringify()",
        difficulty: "medium"
      },

      {
        question: "Which event occurs when a user clicks an element?",
        options: [

          "hover",
          "submit",
          "click",
          "change"
        ],
        answer: "click",
        difficulty: "medium"
      },

      // HARD QUESTIONS
      {
        question: "Which JavaScript method creates a new array without modifying the original array?",
        options: [
          "map()",
          "splice()",
          "push()",
          "pop()"
        ],
        answer: "map()",
        difficulty: "hard"
      },

      {
        question: "What is the output of typeof null in JavaScript?",
        options: [
          "null",
          "object",
          "undefined",
          "boolean"
        ],
        answer: "object",
        difficulty: "hard"
      },

      {
        question: "Which keyword is used to handle errors in JavaScript?",
        options: [
          "error",
          "throw",
          "handle",
          "catch"
        ],
        answer: "catch",
        difficulty: "hard"
      },

      {
        question: "Which method executes a function for every element in an array?",
        options: [
          "filter()",
          "forEach()",
          "find()",
          "reduce()"
        ],
        answer: "forEach()",
        difficulty: "hard"
      },

      {
        question: "What is a closure in JavaScript?",
        options: [
          "A method for closing loops",
          "A function that remembers variables from its outer scope",
          "A way to terminate a function",
          "A type of array"
        ],
        answer: "A function that remembers variables from its outer scope",
        difficulty: "hard"
      },

      {
        question: "Which JavaScript feature allows asynchronous code execution?",
        options: [
          "Variables",
          "Loops",
          "Objects",
          "Promises",
        ],
        answer: "Promises",
        difficulty: "hard"
      }


    ];


    const startScreen = document.querySelector(".start-screen");
    const quizScreen = document.querySelector(".quiz-screen");
    const resultScreen = document.querySelector(".result-screen");

    const questionEl = document.getElementById("question");
    const optionsEl = document.getElementById("options");

    const scoreEl = document.getElementById("score");
    const timerEl = document.getElementById("timer");

    const finalScoreEl = document.getElementById("finalScore");
    const highScoreEl = document.getElementById("highScore");

    const startBtn = document.getElementById("startBtn");
    const nextBtn = document.getElementById("nextBtn");
    const restartBtn = document.getElementById("restartBtn");

    const difficultySelect = document.getElementById("difficulty");


    let filteredQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let timeLeft = 100;
    let timer;


    startBtn.addEventListener("click", () => {

  let selectedDifficulty = difficultySelect.value;

  filteredQuestions = questions.filter(q =>
      q.difficulty === selectedDifficulty
  );

  filteredQuestions.sort(() => Math.random() - 0.5);

  currentQuestionIndex = 0;
  score = 0;

  scoreEl.innerHTML = score;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  startGlobalTimer();

  showQuestion();

});
   
    function showQuestion() {

  if (currentQuestionIndex >= filteredQuestions.length) {
      showResult();
      return;
  }

  optionsEl.innerHTML = "";

  let currentQuiz = filteredQuestions[currentQuestionIndex];

  questionEl.innerHTML =
      `${currentQuestionIndex + 1}. ${currentQuiz.question}`;

  currentQuiz.options.forEach(option => {

      let button = document.createElement("button");

      button.innerText = option;

      button.classList.add("option");

      button.addEventListener("click", () => {
          checkAnswer(option);
      });

      optionsEl.appendChild(button);

  });

}
   

    function startGlobalTimer() {

  clearInterval(timer);

  timeLeft = 100;

  timerEl.innerHTML = timeLeft;

  timer = setInterval(() => {

      timeLeft--;

      timerEl.innerHTML = timeLeft;

      if (timeLeft <= 0) {

          clearInterval(timer);

          showResult();
      }

  }, 1000);
}

    function checkAnswer(selectedOption) {

  const correctAnswer =
      filteredQuestions[currentQuestionIndex].answer;

  if (selectedOption === correctAnswer) {

      score++;

      scoreEl.innerHTML = score;
  }

  currentQuestionIndex++;

  showQuestion();
}
    

    
    nextBtn.addEventListener("click", nextQuestion);

    function nextQuestion() {

      currentQuestionIndex++;

      if (currentQuestionIndex < filteredQuestions.length) {

        showQuestion();

      } else {

        showResult();

      }

    }


    async function showResult() {

      quizScreen.classList.remove("active");
      resultScreen.classList.add("active");

      finalScoreEl.innerHTML =
        `You scored ${score} out of ${filteredQuestions.length}`;


      let highScore = localStorage.getItem("highScore") || 0;

      if (score > highScore) {
        localStorage.setItem("highScore", score);
        highScore = score;
      }

      highScoreEl.innerHTML = highScore;


      const uid = localStorage.getItem("currentUserId");

      if (uid) {
        try {
          await addDoc(quizHistoryRef, {
            uid: uid,
            score: score,
            totalQuestions: filteredQuestions.length,
            difficulty: difficultySelect.value,
            date: new Date().toLocaleDateString()
          });

          console.log("Quiz result saved successfully");

        } catch (error) {
          console.log("Error saving quiz result:", error.message);
        }
      }
    }


  
    restartBtn.addEventListener("click", () => {

      currentQuestionIndex = 0;

      score = 0;

      scoreEl.innerHTML = 0;

      resultScreen.classList.remove("active");

      startScreen.classList.add("active");

    });
