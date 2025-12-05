const question_text = document.querySelector(".question");
const answer = document.querySelector(".answer_input");
const submit = document.querySelector(".submit");
const info = document.querySelector(".true");

quiz_list = [
    {
        text: "1 + 1 = ?",
        correct: "2"
    },
    {
        text: "2 + 2 = ?",
        correct: "4"
    },
    {
        text: "3 + 3 = ?",
        correct: "6"
    },
];

let i = 0;
function displayQuestionText() {
    question_text.textContent = quiz_list[i].text;
}


async function checkAnswer() {
    const correct = quiz_list[i].correct;
    console.log(answer.value, correct)
    if (answer.value === correct) {
        info.style.visibility = 'visible';
        i += 1;
        // 1초 멈추기
        displayQuestionText();
        answer.value = '';
        info.style.visibility = 'hidden';
    } else {
        alert("틀렸다!!!!! 멍청아!!!!!!");
    } 
}

displayQuestionText();
submit.addEventListener('click', checkAnswer);
answer.addEventListener('keypress', (e) => {
    console.log(e);
    if (e.key === 'Enter') {
        checkAnswer();
    }
});

