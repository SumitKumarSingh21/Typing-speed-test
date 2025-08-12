const quotes = [
    "The quick brown fox jumps over the lazy dog.",
    "JavaScript makes web pages dynamic and interactive.",
    "Typing fast requires practice and focus.",
    "A good developer keeps learning new things every day.",
    "OpenAI creates powerful AI tools for everyone."
];

const quoteElement = document.getElementById("quote");
const inputArea = document.getElementById("inputArea");
const timeElement = document.getElementById("time");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const restartBtn = document.getElementById("restartBtn");

let currentQuote = "";
let startTime;
let timer;
let timeElapsed = 0;

function getRandomQuote() {
    return quotes[Math.floor(Math.random() * quotes.length)];
}

function startTest() {
    currentQuote = getRandomQuote();
    quoteElement.textContent = currentQuote;
    inputArea.value = "";
    timeElapsed = 0;
    timeElement.textContent = 0;
    wpmElement.textContent = 0;
    accuracyElement.textContent = 100;

    clearInterval(timer);
    timer = setInterval(() => {
        timeElapsed++;
        timeElement.textContent = timeElapsed;
    }, 1000);

    startTime = new Date();
}

function calculateResults() {
    clearInterval(timer);
    const typedText = inputArea.value.trim();
    const wordsTyped = typedText.split(/\s+/).filter(word => word.length > 0).length;
    const minutes = timeElapsed / 60;
    const wpm = Math.round(wordsTyped / minutes) || 0;

    const correctChars = typedText.split("").filter((char, index) => char === currentQuote[index]).length;
    const accuracy = Math.round((correctChars / currentQuote.length) * 100);

    wpmElement.textContent = wpm;
    accuracyElement.textContent = accuracy;
}

inputArea.addEventListener("input", () => {
    if (!timer) return;
    if (inputArea.value === currentQuote) {
        calculateResults();
    }
});

restartBtn.addEventListener("click", startTest);

startTest();