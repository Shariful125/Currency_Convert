const questions = [
    {
        question: 'When must headlights be used while driving in Finland?',
        answers: [
            { text: 'Only during the night.', correct: false },
            { text: 'Only during the winter season.', correct: false },
            { text: 'At all times, regardless of the season or weather.', correct: true },
            { text: 'Only when visibility is poor.', correct: false }
        ]
    },
    {
        question: 'What is the general speed limit in built-up areas (cities/towns) unless indicated otherwise?',
        answers: [
            { text: '30 km/h', correct: false },
            { text: '50 km/h', correct: true },
            { text: '80 km/h', correct: false },
            { text: '100 km/h', correct: false }
        ]
    },
    {
        question: 'When are winter tyres mandatory in Finland?',
        answers: [
            { text: 'December 1st to February 28th.', correct: false },
            { text: 'November 1st to March 31st, if weather conditions require them.', correct: true },
            { text: 'Only when it is snowing.', correct: false },
            { text: 'They are recommended but never mandatory.', correct: false }
        ]
    },
    {
        question: 'What is the legal blood alcohol limit for drivers in Finland?',
        answers: [
            { text: '0.00% (Zero tolerance)', correct: false },
            { text: '0.02%', correct: false },
            { text: '0.05% (0.5 per mille)', correct: true },
            { text: '0.08%', correct: false }
        ]
    },
    {
        question: 'If you hit an elk or reindeer while driving, what are you legally required to do?',
        answers: [
            { text: 'Move the animal off the road and continue your journey.', correct: false },
            { text: 'Report it to the police immediately (call 112).', correct: true },
            { text: 'Report it to the local hunting association within 24 hours.', correct: false },
            { text: 'You only need to report it if the car is damaged.', correct: false }
        ]
    }
];

const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainer = document.getElementById('results-container');
const scoreElement = document.getElementById('score');
const restartButton = document.getElementById('restart-btn');
const questionContainerElement = document.getElementById('question-container');

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultsContainer.classList.add('hide');
    questionContainerElement.classList.remove('hide');
    nextButton.classList.remove('hide');
    setNextQuestion();
}

function setNextQuestion() {
    resetState();
    showQuestion(questions[currentQuestionIndex]);
}

function showQuestion(question) {
    questionElement.innerText = question.question;
    question.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    clearStatusClass(document.body);
    nextButton.classList.add('hide');
    clearStatusClass(document.body);
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const correct = selectedButton.dataset.correct === 'true';
    if (correct) {
        score++;
    }
    setStatusClass(selectedButton, correct);
    Array.from(answerButtonsElement.children).forEach(button => {
        setStatusClass(button, button.dataset.correct === 'true');
        button.disabled = true; // Disable buttons after selection
    });

    if (questions.length > currentQuestionIndex + 1) {
        nextButton.classList.remove('hide');
    } else {
        showResults();
    }
}

function setStatusClass(element, correct) {
    clearStatusClass(element);
    if (correct) {
        element.classList.add('correct');
    } else {
        element.classList.add('wrong');
    }
}

function clearStatusClass(element) {
    element.classList.remove('correct');
    element.classList.remove('wrong');
}

function showResults() {
    questionContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    resultsContainer.classList.remove('hide');
    scoreElement.innerText = `${score} out of ${questions.length}`;
}

nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    setNextQuestion();
});

restartButton.addEventListener('click', startQuiz);

// Start the quiz on initial load
document.addEventListener('DOMContentLoaded', startQuiz);