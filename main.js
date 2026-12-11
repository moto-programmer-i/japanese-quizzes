import { createChild, setDisplay, setVisibility } from "./dom-utils.js";
import { LEVELS } from "./quizzes.js";

const OPTIONS_LENGTH = 3;

const levelsElement = document.getElementById("levels");
const questionElement = document.getElementById("question");
const questionH1Element = questionElement.getElementsByTagName("h1")[0];
const optionElements = questionElement.getElementsByTagName("button");

/**
 * @type {[q: string, options: string[], answer: number[]]}
 */
let currentLevel;
let currentQuestionIndex = 0;

/**
 * 
 * @param {{q: string, options: string[], answer: number[]}} question
 */
function setQuestion(question) {
    questionH1Element.textContent = question.q;
    for(let i = 0; i < OPTIONS_LENGTH; ++i) {
        optionElements[i].textContent = question.options[i];
    }
}

/**
 * 
 * @param {[q: string, options: string[], answer: number[]]} questions
 */
function start(questions) {
    setVisibility(questionElement, true);
    currentLevel = questions;
    currentQuestionIndex = 0;
    setQuestion(currentLevel[currentQuestionIndex]);
}


for(let level of LEVELS) {
    const levelButton = createChild(levelsElement, "button");
    levelButton.textContent = level.level;
    levelButton.addEventListener("click", ev => {
        start(level.questions)
    });
}

// for (let optionElement of optionElements) {
//     optionElement.addEventListener("click", ev => {
        
//     });
// }