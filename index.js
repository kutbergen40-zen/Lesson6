
const questions = [
    {
        question: "Какой язык используется для веб-страниц?",
        answers: ["Python", "C++", "HTML", "Java"],
        correct: 2
    },
    {
        question: "Какой тег создает кнопку",
        answers: ["<button>", "<div>", "<input>", "<span>"],
        correct: 0
    },
    {
        question: "Как подключить JavaScript ",
        answers: ["<js>", "<script>", "<javascript>", "<code>"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const buttons = document.querySelectorAll("#answers button");
const resultEl = document.getElementById("result");
const restartBtn = document.getElementById("restart");

showQuestion();

function showQuestion() {
    let q = questions[currentQuestion];
    questionEl.textContent = q.question;

    buttons.forEach((button, index) => {
        button.textContent = q.answers[index];
        button.disabled = false;
    });

    resultEl.textContent = "";
}

function checkAnswer(index) {
    if (index === questions[currentQuestion].correct) {
        score++;
}

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        finishQuiz();
    }
}

    function finishQuiz() {
        questionEl.textContent = "Тест завершен!";
        resultEl.textContent = 
        "Ваш результат: " + score + " из " + questions.length;

        document.getElementById("answers").style.display = "none";
        restartBtn.style.display = "block";
    }
     
    function restartQuiz() {
        currentQuestion = 0;
        score = 0;

        document.getElementById("answers").style.display = "block";
        restartBtn.style.display = "none";

        showQuestion();

}
        correct: 1