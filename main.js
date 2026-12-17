import { clearChildren, createChild, setDisplay, setVisibility } from "./dom-utils.js";
import { LEVELS, Question, Level, Result } from "./quizzes.js";
import { randomUniques } from "./rand-utils.js";

const OPTIONS_LENGTH = 3;
const QUESTIONS_LENGTH = 5;
const CLASS_TRUE = "true";
const CLASS_FALSE = "false";

const levelsElement = document.getElementById("levels");
const questionElement = document.getElementById("question");
const questionH1Element = questionElement.getElementsByTagName("h1")[0];
const optionElements = questionElement.getElementsByTagName("button");
const commentElement = document.getElementById("comment");
const nextElement = document.getElementById("next");
const resultElement = document.getElementById("result");
const answersElement = document.getElementById("answers");

/**
 * @type {Question[]}
 */
const currentQuestions = [];
let currentQuestionIndex = 0;
/**
 * @type {Level}
 */
let currentLevel;
/**
 * @type {Result[]}
 */
const results = [];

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
 * @param {Level} level
 */
function start(level) {
    setVisibility(questionElement, true);
    
    currentLevel = level;
    currentQuestionIndex = 0;
    // https://jsben.ch/7QyI1
    currentQuestions.length = 0;

    // ランダムで問題を選択
    const questionIndexes = randomUniques(0, level.questions.length, QUESTIONS_LENGTH);
    for(let i = 0; i < questionIndexes.length; ++i) {
        currentQuestions.push(level.questions[questionIndexes[i]]);
    }
    setQuestion(currentQuestions[currentQuestionIndex]);
}

/**
 * 
 * @param {number} optionIndex 
 */
function showComment(optionIndex) {
    const question = currentQuestions[currentQuestionIndex];
    for (let i = 0; i < OPTIONS_LENGTH; ++i) {
        // 答えの色を変更
        optionElements[i].classList.add(question.options[i].c? CLASS_TRUE : CLASS_FALSE);

        // 結果を記録
        if(i == optionIndex) {
            results.push(
                {question: question.q, answer: question.options[i].o, result: question.options[i].c}
            );
        }
    }

    // 解説の表示
    commentElement.textContent = question.comment;
    setVisibility(commentElement, true);

    // 次の問題へ
    setVisibility(nextElement, true);
}

// 難易度表示
for(let level of LEVELS) {
    const levelButton = createChild(levelsElement, "button");
    levelButton.textContent = level.level;
    levelButton.addEventListener("click", ev => {
        start(level);
    });
}

// 選択肢の初期化
for (let optionElement of optionElements) {
    optionElement.addEventListener("click", ev => {
        // 選択肢のインデックスも送る
        showComment(ev.target.dataset.index);
    });
}

// 次の問題へ遷移する領域の初期化
nextElement.addEventListener("click", ev => {
    // 選択肢の表示を戻す
    for(let i = 0; i < OPTIONS_LENGTH; ++i) {
        optionElements[i].classList.remove(CLASS_TRUE, CLASS_FALSE);
    }
    
    setVisibility(commentElement, false);
    setVisibility(nextElement, false);

    // 次の問題へ
    ++currentQuestionIndex;
    if (currentQuestionIndex < currentQuestions.length) {
        setQuestion(currentQuestions[currentQuestionIndex]);
    }
    // 結果表示
    else {
        for(let i = 0; i < currentQuestions.length; ++i) {
            const answer = createChild(answersElement, "p");
            createChild(answer, "span").textContent = results[i].question;
            createChild(answer, "span").textContent = results[i].answer;
            answer.classList.add(results[i].result? CLASS_TRUE : CLASS_FALSE);
        }
        setVisibility(resultElement, true);
    }
});

// 同じ難易度でリトライ
resultElement.addEventListener("click", ev => {
    setVisibility(resultElement, false);

    // 結果を消す
    clearChildren(answersElement);
    results.length = 0;

    start(currentLevel);
});


