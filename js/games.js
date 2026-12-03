document.addEventListener("DOMContentLoaded", function () {

    // ИГРА 1 — УГАДАЙ ПАРУ

    const board = document.getElementById("memory-board");

    const movesText = document.getElementById("moves");

    const pairsText = document.getElementById("pairs");

    const memoryMessage = document.getElementById("memory-message");

    const restartMemory = document.getElementById("restart-memory");

    const symbols = ["🐱", "🌷", "⭐", "🍓", "🦋", "🌙"];

    let first = null;

    let second = null;

    let moves = 0;

    let pairs = 0;

    let blocked = false;

    let memoryTimer = null;

    function startMemory() {

        clearTimeout(memoryTimer);

        board.innerHTML = "";

        first = null;

        second = null;

        moves = 0;

        pairs = 0;

        blocked = false;

        movesText.textContent = "0";

        pairsText.textContent = "0 / 6";

        memoryMessage.textContent = "Найди все одинаковые карточки ♡";

        const shuffled = [...symbols, ...symbols];

        for (let i = shuffled.length - 1; i > 0; i--) {

            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];

        }

        shuffled.forEach(function (symbol) {

            const card = document.createElement("button");

            card.type = "button";

            card.className = "memory-card";

            card.textContent = "?";

            card.dataset.symbol = symbol;

            card.addEventListener("click", function () {

                openCard(card);

            });

            board.appendChild(card);

        });

    }

    function openCard(card) {

        if (

            blocked ||

            card === first ||

            card.classList.contains("opened") ||

            card.classList.contains("found")

        ) return;

        card.textContent = card.dataset.symbol;

        card.classList.add("opened");

        if (!first) {

            first = card;

            return;

        }

        second = card;

        moves++;

        movesText.textContent = moves;

        if (first.dataset.symbol === second.dataset.symbol) {

            first.classList.add("found");

            second.classList.add("found");

            first.disabled = true;

            second.disabled = true;

            first = null;

            second = null;

            pairs++;

            pairsText.textContent = pairs + " / 6";

            if (pairs === 6) {

                memoryMessage.textContent = "УРА! Ты нашла все пары! 💗";

            }

        } else {

            blocked = true;

            const cardOne = first;

            const cardTwo = second;

            memoryTimer = setTimeout(function () {

                cardOne.textContent = "?";

                cardTwo.textContent = "?";

                cardOne.classList.remove("opened");

                cardTwo.classList.remove("opened");

                first = null;

                second = null;

                blocked = false;

            }, 800);

        }

    }

    restartMemory.addEventListener("click", startMemory);

    startMemory();

    // ИГРА 2 — НАША ВИКТОРИНА

    const questions = [

        {

            question: "Что я выберу?",

            answers: ["Море 🌊", "Горы 🏔️"],

            correct: 0

        },

        {

            question: "Куда я хочу больше всего?",

            answers: ["Италия 🇮🇹", "Япония 🇯🇵"],

            correct: 0

        },

        {

            question: "Кого я выберу?",

            answers: ["Кошки 🐱", "Собаки 🐶"],

            correct: 0

        },

        {

            question: "Что мне ближе?",

            answers: ["Ночь 🌙", "Утро ☀️"],

            correct: 0

        },

        {

            question: "Что я предпочитаю?",

            answers: ["Переписка 💬", "Звонки 📞"],

            correct: 0

        },

        {

            question: "Наггетсы или пельмени?",

            answers: ["Наггетсы 🍗", "Пельмени 🥟", "Оба! 😭"],

            correct: 2,
            special: true

        },

        {

            question: "Что я выберу?",

            answers: ["Плед со Стичем 💙", "Тёплое толстое одеяло 🛏️"],

            correct: 0

        },

        {

            question: "Что я выберу?",

            answers: ["Пицца 🍕", "Суши 🍣"],

            correct: 1

        },

        {

            question: "Какое украшение мне больше нравится?",

            answers: ["Серебро 🤍", "Золото 💛"],

            correct: 0

        },

        {

            question: "Что мне больше нравится?",

            answers: ["Закат 🌅", "Звёздное небо ✨"],

            correct: 1

        },

        {

            question: "Какой вечер я выберу?",

            answers: ["Большая компания 🥳", "Спокойный вечер дома 🧸"],

            correct: 1

        },

        {

            question: "Что я выберу?",

            answers: ["Любить Малвину ❤️", "Любить мыть попу Мишке 🧼"],

            correct: 0,

            special: true

        }

    ];

    let questionIndex = 0;

    let score = 0;

    let answered = false;

    const counter = document.getElementById("quiz-counter");

    const questionTitle = document.getElementById("quiz-question");

    const answersBox = document.getElementById("quiz-answers");

    const quizMessage = document.getElementById("quiz-message");

    const nextButton = document.getElementById("quiz-next");

    const restartQuizButton = document.getElementById("quiz-restart");

    function showQuestion() {

        answered = false;

        nextButton.hidden = true;

        restartQuizButton.hidden = true;

        quizMessage.textContent = "";

        const question = questions[questionIndex];

        counter.textContent =

            `Вопрос ${questionIndex + 1} из ${questions.length}`;

        questionTitle.textContent = question.question;

        answersBox.innerHTML = "";

        question.answers.forEach(function (answer, index) {

            const button = document.createElement("button");

            button.type = "button";

            button.className = "quiz-answer";

            button.textContent = answer;

            button.addEventListener("click", function () {

                if (answered) return;

                answered = true;

                const buttons = answersBox.querySelectorAll("button");

                buttons.forEach(function (item) {

                    item.disabled = true;

                });

                if (question.special && questionIndex === 5 && index !== 2) {

                    quizMessage.textContent = "НЕПРАВИЛЬНО, ОБА 😭";

                    buttons[question.correct].classList.add("correct");

                    button.classList.add("wrong");

                } else if (index === question.correct) {

                    score++;

                    button.classList.add("correct");

                    quizMessage.textContent = questionIndex === 11

                        ? "ПРАВИЛЬНО! ЛЮБИТЬ МАЛВИНУ ❤️"

                        : "Правильно! Ты меня знаешь ♡";

                } else {

                    button.classList.add("wrong");

                    buttons[question.correct].classList.add("correct");

                    quizMessage.textContent = "Не совсем! Попробуй запомнить ♡";

                }

                nextButton.hidden = false;

                nextButton.textContent =

                    questionIndex === questions.length - 1

                        ? "Посмотреть результат"

                        : "Следующий вопрос →";

            });

            answersBox.appendChild(button);

        });

    }

    function nextQuestion() {

        questionIndex++;

        if (questionIndex >= questions.length) {

            counter.textContent = "Викторина окончена!";

            questionTitle.textContent = "Вот твой результат ♡";

            answersBox.innerHTML = "";

            quizMessage.textContent =
"Ты ответила правильно на ${score} из ${questions.length} вопросов! 💗";

nextButton.hidden = true;
restartQuizButton.hidden = false;
restartQuizButton.textContent = "Пройти ещё раз ♡";

return;

        }

        showQuestion();

    }

    function restartQuiz() {

        questionIndex = 0;

        score = 0;

        showQuestion();

    }

    nextButton.addEventListener("click", nextQuestion);

    restartQuizButton.addEventListener("click", restartQuiz);

    showQuestion();

});