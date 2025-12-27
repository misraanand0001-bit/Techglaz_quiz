const questions = [
    {
        q: "What does 'IPO' stand for?",
        options: ["Initial Public Offering", "Internal Profit Option", "Investment Portfolio Order", "International Price Office"],
        answer: 0
    },
    {
        q: "Which of these is known as a 'Bear Market'?",
        options: ["Prices rising", "Prices falling", "No change", "Market holiday"],
        answer: 1
    },
    {
        q: "In India, which body regulates the Stock Market?",
        options: ["RBI", "BSE", "SEBI", "NSE"],
        answer: 2
    }
];

let currentIdx = 0;
let score = 0;
let timer;
let timeLeft = 60;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const timeLeftEl = document.getElementById("time-left");
const progressBar = document.getElementById("progress-bar");
const themeToggle = document.getElementById("theme-toggle");

// Initialize Quiz
function startQuiz() {
    showQuestion();
    startTimer();
}

function showQuestion() {
    resetState();
    let q = questions[currentIdx];
    questionEl.innerText = q.q;
    
    // Update Progress Bar
    progressBar.style.width = `${((currentIdx) / questions.length) * 100}%`;

    q.options.forEach((opt, index) => {
        const button = document.createElement("div");
        button.innerText = opt;
        button.classList.add("option");
        button.addEventListener("click", () => selectAnswer(button, index));
        optionsEl.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add("hide");
    while (optionsEl.firstChild) optionsEl.removeChild(optionsEl.firstChild);
}

function selectAnswer(btn, index) {
    let correct = questions[currentIdx].answer;
    if (index === correct) {
        btn.classList.add("correct");
        score++;
        document.getElementById("score").innerText = score;
    } else {
        btn.classList.add("wrong");
    }
    // Disable all options after clicking
    Array.from(optionsEl.children).forEach(b => b.style.pointerEvents = "none");
    nextBtn.classList.remove("hide");
}

nextBtn.addEventListener("click", () => {
    currentIdx++;
    if (currentIdx < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        timeLeftEl.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timer);
            showResult();
        }
    }, 1000);
}

function showResult() {
    clearInterval(timer);
    document.getElementById("quiz-content").classList.add("hide");
    nextBtn.classList.add("hide");
    const resultScreen = document.getElementById("result-screen");
    resultScreen.classList.remove("hide");
    document.getElementById("final-score").innerText = score;
    progressBar.style.width = "100%";
}

// Dark Mode Toggle
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    document.body.classList.toggle("light-mode");
    const icon = themeToggle.querySelector("i");
    icon.classList.toggle("fa-moon");
    icon.classList.toggle("fa-sun");
});

startQuiz();