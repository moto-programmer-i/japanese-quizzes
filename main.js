import { createChild, setDisplay, setVisibility } from "./dom-utils.js";
import { LEVELS, Question, Level } from "./quizzes.js";

const OPTIONS_LENGTH = 3;

const levelsElement = document.getElementById("levels");
const questionElement = document.getElementById("question");
const questionH1Element = questionElement.getElementsByTagName("h1")[0];
const optionElements = questionElement.getElementsByTagName("button");
const commentElement = document.getElementById("comment");
const nextElement = document.getElementById("next");

/**
 * @type {Question[]}
 */
let currentQuestions;
let currentQuestionIndex = 0;

/**
 * 
 * @param {Question} question
 */
function setQuestion(question) {
    questionH1Element.textContent = question.q;
    for(let i = 0; i < OPTIONS_LENGTH; ++i) {
        optionElements[i].textContent = question.options[i].o;
    }
}

/**
 * 
 * @param {Question[]} questions
 */
function start(questions) {
    setVisibility(questionElement, true);
    currentQuestions = questions;
    currentQuestionIndex = 0;
    setQuestion(currentQuestions[currentQuestionIndex]);
}

function showComment() {
    // 不正解を非表示
    for (let i = 0; i < OPTIONS_LENGTH; ++i) {
        if (!currentQuestions[currentQuestionIndex].options[i].c) {
            setVisibility(optionElements[i], false);
        }
    }

    // 解説の表示
    commentElement.textContent = currentQuestions[currentQuestionIndex].comment;
    setVisibility(commentElement, true);

    // 次の問題へ
    setVisibility(nextElement, true);
}

// 難易度表示
for(let level of LEVELS) {
    const levelButton = createChild(levelsElement, "button");
    levelButton.textContent = level.level;
    levelButton.addEventListener("click", ev => {
        start(level.questions)
    });
}

// 選択肢の初期化
for (let optionElement of optionElements) {
    optionElement.addEventListener("click", ev => {
        showComment();
    });
}

// 次の問題へ遷移する領域の初期化
nextElement.addEventListener("click", ev => {
    // 選択肢をすべて表示に戻す
    for(let i = 0; i < OPTIONS_LENGTH; ++i) {
        setVisibility(optionElements[i], true);
    }
    
    // 次の問題へ
    setVisibility(commentElement, false);
    setVisibility(nextElement, false);
    setQuestion(currentQuestions[++currentQuestionIndex]);
});