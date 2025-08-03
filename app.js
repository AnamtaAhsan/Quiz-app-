var questionText = document.getElementById("question");
var optionButtons = document.querySelectorAll(".option-btn");
var nextBtn = document.getElementById("nextBtn");

var dmin = document.getElementById("DMIN");
var dsec = document.getElementById("DSEC");
var dms = document.getElementById("DMS");


var currentIndex = 0;
var score = 0;

var min = 5;
var sec = 0;
var ms = 0;
var interval;

var questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language", "Hyper Tool Multi Language"],
    correctAns: "Hyper Text Markup Language"
  },
  {
    question: "Which tag is used for inserting a line break in HTML?",
    options: ["<break>", "<br>", "<lb>", "<hr>"],
    correctAns: "<br>"
  },
  {
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
    correctAns: "Cascading Style Sheets"
  },
  {
    question: "Which CSS property controls text size?",
    options: ["font-style", "text-size", "font-size", "text-style"],
    correctAns: "font-size"
  },
  {
    question: "Which HTML tag is used to display images?",
    options: ["<img>", "<image>", "<pic>", "<src>"],
    correctAns: "<img>"
  },
  {
    question: "How do you write a comment in JavaScript?",
    options: ["<!-- comment -->", "// comment", "# comment", "/* comment */"],
    correctAns: "// comment"
  },
  {
    question: "Correct syntax to link CSS in HTML?",
    options: ["<css>style.css</css>", "<style src='style.css'>", "<link rel='stylesheet' href='style.css'>", "<script href='style.css'>"],
    correctAns: "<link rel='stylesheet' href='style.css'>"
  },
  {
    question: "Which method outputs data in JavaScript?",
    options: ["print()", "console.log()", "write()", "document()"],
    correctAns: "console.log()"
  },
  {
    question: "Property to change background color in CSS?",
    options: ["background", "bg-color", "color", "background-color"],
    correctAns: "background-color"
  },
  {
    question: "Symbol for ID selectors in CSS?",
    options: [".", "*", "#", "%"],
    correctAns: "#"
  },
  {
    question: "JavaScript keyword to declare a variable?",
    options: ["let", "int", "varies", "define"],
    correctAns: "let"
  },
  {
    question: "Which event triggers a function on a button click?",
    options: ["onpress", "onclick", "onhit", "ontap"],
    correctAns: "onclick"
  },
  {
    question: "What is the root tag in HTML?",
    options: ["<html>", "<head>", "<body>", "<main>"],
    correctAns: "<html>"
  },
  {
    question: "Which tag defines a table row?",
    options: ["<td>", "<th>", "<tr>", "<table>"],
    correctAns: "<tr>"
  },
  {
    question: "Which input type hides characters?",
    options: ["text", "password", "hidden", "secure"],
    correctAns: "password"
  },
  {
    question: "How to center a block element in CSS?",
    options: ["margin: auto", "text-align: center", "align: center", "float: center"],
    correctAns: "margin: auto"
  },
  {
    question: "Which JavaScript method converts JSON to object?",
    options: ["JSON.parse()", "JSON.stringify()", "parse.JSON()", "object.JSON()"],
    correctAns: "JSON.parse()"
  },
  {
    question: "Which HTML tag is used for links?",
    options: ["<a>", "<link>", "<href>", "<src>"],
    correctAns: "<a>"
  },
  {
    question: "Which symbol is used for classes in CSS?",
    options: [".", "#", "@", "$"],
    correctAns: "."
  },
  {
    question: "Which method removes the last array element?",
    options: ["pop()", "shift()", "remove()", "delete()"],
    correctAns: "pop()"
  }
];

function updateTimer() {
  ms--;  
  if (ms < 0) {
    ms = 99;
    sec--;
  }
  if (sec < 0) {
    sec = 59;
    min--;
  }

  if (min < 0) {
    clearInterval(interval);
    showResult();
    return;
  }

  dmin.textContent = String(min).padStart(2, '0');
  dsec.textContent = String(sec).padStart(2, '0');
  dms.textContent = String(ms).padStart(2, '0');
}

function loadQuestion() {
  var q = questions[currentIndex];
  questionText.textContent = `${currentIndex + 1}. ${q.question}`;

  optionButtons.forEach(function (btn, i) {
    btn.textContent = q.options[i];
    btn.disabled = false;
    btn.classList.remove("selected");
  });

  nextBtn.disabled = true;
}

optionButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    optionButtons.forEach(b => b.classList.remove("selected"));
    btn.classList.add("selected");

    nextBtn.disabled = false;

    var selectedAnswer = this.textContent;
    var correctAnswer = questions[currentIndex].correctAns;
    if (selectedAnswer === correctAnswer) {
      score++;
    }
  });
});

nextBtn.addEventListener("click", function () {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    clearInterval(interval);
    showResult();
  }
});

function showResult() {
  document.querySelector(".quiz-card").innerHTML = `
    <h2>🎉 Quiz Completed!</h2>
    <p>Your Score: <strong>${score} / ${questions.length}</strong></p>
    <p>Thank you for playing!</p>
  `;
}

// Start quiz
loadQuestion();
interval = setInterval(updateTimer, 10);

