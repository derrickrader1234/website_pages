// quiz.js - simple quiz handling (inline comments added)

// Mark an answer element as correct and return 1 point
function setCorrect(id) {
    let elem = document.getElementById(id); // get the result element by id
    elem.innerText = "Correct!";            // show feedback text
    elem.style.color = "green";             // set feedback color
    return 1;                               // award 1 point
}

// Mark an answer element as incorrect and return 0 points
function setIncorrect(id, correctAnswer) {
    let elem = document.getElementById(id); // get the result element by id
    elem.innerText = `Incorrect.\nAnswer: ${correctAnswer}`;          // show feedback text
    elem.style.color = "red";               // set feedback color
    return 0;                               // no points awarded
}

// Clear the feedback text and reset color to default
function clearAnswer(id) {
    let elem = document.getElementById(id); // get the result element by id
    elem.innerText = "";                    // remove text
}

// Uncheck all radio buttons with the given name attribute
function uncheckButtons(name) {
    let radios = document.getElementsByName(name); // collection of radios
    for (let i = 0; i < radios.length; i++) {
        radios[i].checked = false;                 // uncheck each radio
    }
}

// Clear value of an input element (used for text answers)
function clearInputValue(id) {
    let elem = document.getElementById(id);
    elem.value = "";                       // clear input
}

// Clear the displayed total score
function clearScore() {
    let scoreElem = document.getElementById("score");
    scoreElem.innerText = "";              // remove score text
}

// Check all quiz answers, update feedback, and compute total score
function checkQuizAnswers() {
    let score = 0;
    let correctAnswer = "";

    // Q1: single choice radio with correct id "1C"
    const elem1C = document.getElementById("1C");
    correctAnswer = elem1C.parentElement.innerText;
    score += elem1C.checked ? setCorrect("Q1R") : setIncorrect("Q1R", correctAnswer);

    // Q2: single choice radio with correct id "2B"
    const elem2B = document.getElementById("2B");
    correctAnswer = elem2B.parentElement.innerText;
    score += elem2B.checked ? setCorrect("Q2R") : setIncorrect("Q2R", correctAnswer);

    // Q3: single choice radio with correct id "3B"
    const elem3B = document.getElementById("3B");
    correctAnswer = elem3B.parentElement.innerText;
    score += elem3B.checked ? setCorrect("Q3R") : setIncorrect("Q3R", correctAnswer);

    // Q4: text input; normalize case before comparing
    const elem4 = document.getElementById("Q4");
    score += elem4.value.toLowerCase() === "cookies" ? setCorrect("Q4R") : setIncorrect("Q4R", "cookies");

    // Q5: multiple checkboxes; correct combination is A, B, and D checked, C unchecked
    const elem5A = document.getElementById("5A");
    const elem5B = document.getElementById("5B");
    const elem5C = document.getElementById("5C");
    const elem5D = document.getElementById("5D");
    score += (elem5A.checked && elem5B.checked && !elem5C.checked && elem5D.checked) ? setCorrect("Q5R") : setIncorrect("Q5R", "A, B, and D");

    // Display the final score out of 5
    const scoreElem = document.getElementById("score");
    scoreElem.innerText = "Your score: " + score + " out of 5";
}

// Reset all answers and feedback to initial state
function resetQuiz() {
    // clear feedback texts
    clearAnswer("Q1R");
    clearAnswer("Q2R");
    clearAnswer("Q3R");
    clearAnswer("Q4R");
    clearAnswer("Q5R");

    // uncheck all radio groups and clear text input
    uncheckButtons("Q1");
    uncheckButtons("Q2");
    uncheckButtons("Q3");
    clearInputValue("Q4");
    uncheckButtons("Q5");

    // clear displayed score
    clearScore();
}

// Wire up buttons after DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    const checkBtn = document.getElementById('checkBtn'); // "Check" button
    const resetBtn = document.getElementById('resetBtn'); // "Reset" button
    checkBtn.addEventListener("click", checkQuizAnswers); // attach check handler
    resetBtn.addEventListener("click", resetQuiz);        // attach reset handler
});
