// how long to show feedback before moving to next question (ms)


const quizquestions = [
  { id: 1, question: "What does the 'M' in MERN stack stand for?", option1: "MongoDB", option2: "MySQL", option3: "MariaDB", option4: "Memcached", correctAnswer: "MongoDB" },
  { id: 2, question: "Which part of the MERN stack is used for backend server logic?", option1: "React", option2: "Express.js", option3: "MongoDB", option4: "Node.js", correctAnswer: "Express.js" },
  { id: 3, question: "React is primarily used for:", option1: "Database management", option2: "Server-side scripting", option3: "Building user interfaces", option4: "Handling API requests", correctAnswer: "Building user interfaces" },
  { id: 4, question: "Which of the following is a NoSQL database used in MERN stack?", option1: "MySQL", option2: "MongoDB", option3: "PostgreSQL", option4: "Oracle", correctAnswer: "MongoDB" },
  { id: 5, question: "Which of these is used to define routes in an Express app?", option1: "app.get()", option2: "app.listen()", option3: "res.send()", option4: "req.query()", correctAnswer: "app.get()" },
  { id: 6, question: "What command is used to create a new React app?", option1: "npm start react-app", option2: "npx create-react-app myApp", option3: "npm install react", option4: "node create app", correctAnswer: "npx create-react-app myApp" },
  { id: 7, question: "In MongoDB, data is stored in:", option1: "Tables", option2: "Documents", option3: "Rows", option4: "Schemas", correctAnswer: "Documents" },
  { id: 8, question: "Which Node.js module is commonly used to connect MongoDB with Express?", option1: "mongoose", option2: "express-mongo", option3: "db-connect", option4: "mongo-express", correctAnswer: "mongoose" },
  { id: 9, question: "Which hook in React is used to manage state?", option1: "useState", option2: "useEffect", option3: "useContext", option4: "useReducer", correctAnswer: "useState" },
  { id: 10, question: "Which HTTP method is idempotent and used to fetch data from the server?", option1: "POST", option2: "GET", option3: "PUT", option4: "DELETE", correctAnswer: "GET" }
];

var questions = document.getElementById("question");
var option1 = document.getElementById("option1");
var option2 = document.getElementById("option2");
var option3 = document.getElementById("option3");
var option4 = document.getElementById("option4");
var result = document.getElementById("result");
var button = document.getElementById("button");
var options = document.getElementById("options");
var counter = document.getElementById("count");

var currentquestion = 0;
var totalquestion = quizquestions.length;
var score = 0;
var timer;
var count = 0;
var timeOver = false;

// helper to get the label elements for current options (ordered)
const getLabels = () => [option1, option2, option3, option4];

const resetquiz = () => {
  currentquestion = 0;
  score = 0;
  timeOver = false;

  result.innerHTML = "";
  button.innerText = "Next Question";
  button.style.display = "inline-block";
  button.disabled = false;
  options.style.display = "block";
  counter.style.display = "block";

  clearInterval(timer);
  
  

  loadquestions(currentquestion);

  let radios = document.getElementsByName("option");
  radios.forEach(radio => radio.disabled = false);

  let tryAgainBtn = document.getElementById("myButton");
  if (tryAgainBtn) tryAgainBtn.remove();
};

const loadquestions = (index) => {
  // clear any pending feedback timeout
  
  

  var data = quizquestions[index];
  questions.innerHTML = data.id + ".) " + data.question;
  option1.textContent = data.option1;
  option2.textContent = data.option2;
  option3.textContent = data.option3;
  option4.textContent = data.option4;

  // Reset radios and remove leftover classes from previous question
  var radios = document.getElementsByName("option");
  if (radios) {
    radios.forEach(radio => {
      radio.checked = false;
      radio.disabled = false;
    });
  }

  // remove classes from labels explicitly
  getLabels().forEach(l => {
    if (l) l.classList.remove("correct", "wrong");
  });

  timeOver = false;
  button.disabled = false;
  countfn();
  addOptionListeners();
};

const countfn = () => {
  clearInterval(timer);
  count = 11;

  timer = setInterval(() => {
    count--;
    counter.innerHTML = "Time Left: " + count;

    if (count <= 0) {
      clearInterval(timer);
      disabledOption();
      counter.innerHTML = "Time's up";
      result.innerHTML = "Time Over";
      timeOver = true;
      // show correct answer for current question (no auto-move)
      highlightAnswers(null);
    }
  }, 1000);
};

const disabledOption = () => {
  let radios = document.getElementsByName("option");
  radios.forEach(radio => radio.disabled = true);
};

const nextquestion = () => {
  // prevent double clicks while feedback is showing
  if (button.disabled) return;

  let radios = document.getElementsByName("option");
  let selected = null;

  for (let radio of radios) {
    if (radio.checked) {
      // normalize selected text
      selected = radio.nextElementSibling.textContent.trim();
      break;
    }
  }

  if (!selected && !timeOver) {
    result.innerHTML = "⚠️ Please select any option";
    return;
  }

  // award score if correct
  const correctAnswer = quizquestions[currentquestion].correctAnswer;
  if (selected && selected.trim().toLowerCase() === correctAnswer.trim().toLowerCase()) {
    score += 10;
  }

  // highlight answers for the current question (uses normalized comparison)
  

  // disable next to avoid repeated clicks
  button.disabled = true;

  // move to next after a short delay so user sees feedback
  feedbackTimeout = setTimeout(() => {
    moveToNextQuestion();
  });
};

const highlightAnswers = (selected) => {
  const labels = getLabels();
  const correctAnswerNormalized = quizquestions[currentquestion].correctAnswer.trim().toLowerCase();

  // remove classes first (defensive)
  labels.forEach(l => l && l.classList.remove("correct", "wrong"));

  labels.forEach(label => {
    if (!label) return;
    const labelText = label.textContent.trim();
    const normalized = labelText.toLowerCase();

    // correct -> add 'correct'
    if (normalized === correctAnswerNormalized) {
      label.classList.add("correct");
    }

    // wrong -> add 'wrong' only if user selected it AND it's not the correct one
    if (selected) {
      const selNormalized = selected.trim().toLowerCase();
      if (normalized === selNormalized && normalized !== correctAnswerNormalized) {
        label.classList.add("wrong");
      }
    }
  });

  // lock radios after showing feedback
  let radios = document.getElementsByName("option");
  radios.forEach(r => r.disabled = true);
};

const moveToNextQuestion = () => {
  // clear any feedback timeout and timer (defensive)
  clearTimeout(feedbackTimeout);
  feedbackTimeout = null;
  clearInterval(timer);

  currentquestion++;

  if (currentquestion < totalquestion) {
    result.innerHTML = "";
    loadquestions(currentquestion);
  } else {
    // end of quiz
    questions.innerHTML = "";
    option1.innerHTML = "";
    option2.innerHTML = "";
    option3.innerHTML = "";
    option4.innerHTML = "";
    clearInterval(timer);
    button.style.display = "none";
    options.style.display = "none";
    counter.style.display = "none";
    result.innerHTML = "Final Score : " + score;

    let btn = document.createElement("button");
    btn.innerText = "Try again";
    btn.id = "myButton";
    btn.className = "btn btn-primary";
    btn.onclick = resetquiz;
    document.body.appendChild(btn);
  }

  if (currentquestion === totalquestion - 1) {
    button.innerText = "Get Score";
  }
};

window.onload = function () {
  loadquestions(currentquestion);
};

const addOptionListeners = () => {
  let radios = document.getElementsByName("option");
  
  radios.forEach(radio => {
    radio.addEventListener("change", () => {
      selected = radio.nextElementSibling.textContent.trim();
      // stop timer when user selects so countdown doesn't vanish mid-feedback
      clearInterval(timer);
      counter.innerHTML = "";
      highlightAnswers(selected)
    });
  });
};
