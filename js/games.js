document.addEventListener("DOMContentLoaded", function () {

// ======================================
// ИГРА 1 — УГАДАЙ ПАРУ
// ======================================

const board = document.getElementById("memory-board");
const movesText = document.getElementById("moves");
const pairsText = document.getElementById("pairs");
const memoryMessage = document.getElementById("memory-message");
const restartMemory = document.getElementById("restart-memory");

const symbols = ["🐱", "🌷", "⭐️", "🍓", "🦋", "🌙"];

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
    ) {
        return;
    }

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


// ======================================
// ИГРА 2 — НАША ВИКТОРИНА
// ======================================

const questions = [
    {
        question: "Что я выберу?",
        answers: ["Море 🌊", "Горы 🏔"],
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
        answers: ["Плед со Стичем 💙", "Тёплое толстое одеяло 🛏"],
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
            if (answered) {
                return;
            }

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

                quizMessage.textContent =
                    "Не совсем! Попробуй запомнить ♡";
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

        quizMessage.textContent ="Ты ответила правильно на ${score} из ${questions.length} вопросов! 💗";

nextButton.hidden = true;
restartQuizButton.hidden = false;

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


// ======================================
// ИГРА 3 — ЗАХВАТ ТЕРРИТОРИИ
// ======================================

const canvas = document.getElementById("territory-board");
const ctx = canvas.getContext("2d");

const territoryScore = document.getElementById("territory-score");
const territoryRecord = document.getElementById("territory-record");
const territoryMessage = document.getElementById("territory-message");
const territoryRestart = document.getElementById("territory-restart");
const COLS = 30;
const ROWS = 20;
const CELL = 24;

let map;
let player;
let trail;
let enemies;
let direction;
let nextDirection;
let territoryTimer;
let gameOver;
let record = 0;

function startTerritory() {
    clearInterval(territoryTimer);

    map = Array.from({ length: ROWS }, function () {
        return Array(COLS).fill(0);
    });

    // 0 — свободная земля
    // 1 — территория игрока

    for (let y = 8; y <= 11; y++) {
        for (let x = 13; x <= 16; x++) {
            map[y][x] = 1;
        }
    }

    player = { x: 14, y: 9 };
    trail = [];

    enemies = [
        { x: 4, y: 4, color: "#e8a9c5" },
        { x: 25, y: 15, color: "#c5a9df" }
    ];

    direction = { x: 0, y: 0 };
    nextDirection = { x: 0, y: 0 };

    gameOver = false;

    territoryMessage.textContent =
        "Управляй стрелками или WASD. Захватывай новые земли!";

    territoryTimer = setInterval(updateTerritory, 140);

    drawTerritory();
    updateTerritoryStats();
}

function updateTerritory() {
    if (gameOver) return;

    direction = { ...nextDirection };

    if (direction.x === 0 && direction.y === 0) {
        moveEnemies();
        drawTerritory();
        return;
    }

    const newX = player.x + direction.x;
    const newY = player.y + direction.y;

   if (
        newX < 0 || newX >= COLS ||
        newY < 0 || newY >= ROWS
    ) {
        endTerritory("Ты вышла за пределы карты!");
        return;
    }

    if (enemies.some(function (enemy) {
        return enemy.x === newX && enemy.y === newY;
    })) {
        endTerritory("Ты столкнулась с соперником!");
        return;
    }

    // Возвращение на свою территорию закрывает контур.
    if (map[newY][newX] === 1 && trail.length > 0) {
        player.x = newX;
        player.y = newY;

        captureTerritory();
        moveEnemies();

        drawTerritory();
        updateTerritoryStats();
        return;
    }

    // Столкновение со своим следом.
    if (trail.some(function (cell) {
        return cell.x === newX && cell.y === newY;
    })) {
        endTerritory("Ты столкнулась со своим следом!");
        return;
    }

    player.x = newX;
    player.y = newY;

    if (map[newY][newX] === 0) {
        trail.push({ x: newX, y: newY });
    }

    moveEnemies();

    if (gameOver) return;

    drawTerritory();
    updateTerritoryStats();
}

function captureTerritory() {
    // Сначала закрашиваем след игрока.
    trail.forEach(function (cell) {
        map[cell.y][cell.x] = 1;
    });

    trail = [];

    // Ищем все свободные клетки, до которых
    // могут добраться соперники.
    const visited = Array.from({ length: ROWS }, function () {
        return Array(COLS).fill(false);
    });

    const queue = [];

    enemies.forEach(function (enemy) {
        if (
            enemy.x >= 0 && enemy.x < COLS &&
            enemy.y >= 0 && enemy.y < ROWS &&
            map[enemy.y][enemy.x] === 0
        ) {
            if (!visited[enemy.y][enemy.x]) {
                visited[enemy.y][enemy.x] = true;
                queue.push({ x: enemy.x, y: enemy.y });
            }
        }
    });

    const directions = [
        { x: 1, y: 0 },
        { x: -1, y: 0 },
        { x: 0, y: 1 },
        { x: 0, y: -1 }
    ];

    let index = 0;

    while (index < queue.length) {
        const current = queue[index];
        index++;

        directions.forEach(function (dir) {
            const x = current.x + dir.x;
            const y = current.y + dir.y;

            if (
                x >= 0 && x < COLS &&
                y >= 0 && y < ROWS &&
                map[y][x] === 0 &&
                !visited[y][x]
            ) {
                visited[y][x] = true;
                queue.push({ x: x, y: y });
            }
        });
    }

    // Всё, что осталось недоступным соперникам,
    // становится территорией игрока.
    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (map[y][x] === 0 && !visited[y][x]) {
                map[y][x] = 1;
            }
        }
    }

    territoryMessage.textContent ="УРА! Ты захватила новую территорию! 💙";
}

function moveEnemies() {
    enemies.forEach(function (enemy) {
        if (Math.random() < 0.65) {
            const directions = [
                { x: 1, y: 0 },
                { x: -1, y: 0 },
                { x: 0, y: 1 },
                { x: 0, y: -1 }
            ];

            const choices = directions.filter(function (dir) {
                const x = enemy.x + dir.x;
                const y = enemy.y + dir.y;

                return (
                    x >= 0 && x < COLS &&
                    y >= 0 && y < ROWS &&
                    map[y][x] === 0 &&
                    !enemies.some(function (other) {
                        return other !== enemy &&
                            other.x === x && other.y === y;
                    })
                );
            });

            if (choices.length > 0) {
                const choice = choices[
                    Math.floor(Math.random() * choices.length)
                ];

                enemy.x += choice.x;
                enemy.y += choice.y;
            }
        }

        // Соперник может пересечь след игрока.
        if (trail.some(function (cell) {
            return cell.x === enemy.x && cell.y === enemy.y;
        })) {
            endTerritory("Соперник пересёк твой след! 💗");
        }

        if (enemy.x === player.x && enemy.y === player.y) {
            endTerritory("Соперник поймал тебя! 💗");
        }
    });
}

function drawTerritory() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let y = 0; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (map[y][x] === 1) {
                ctx.fillStyle = "#b9dce8";
            } else {
                ctx.fillStyle = "#f5f9f8";
            }

            ctx.fillRect(
                x * CELL,
                y * CELL,
                CELL - 1,
                CELL - 1
            );
        }
    }

    // След игрока
    trail.forEach(function (cell) {
        ctx.fillStyle = "#78a9c0";

        ctx.fillRect(
            cell.x * CELL,
            cell.y * CELL,
            CELL - 1,
            CELL - 1
        );
    });

    // Соперники
    enemies.forEach(function (enemy) {
        ctx.fillStyle = enemy.color;
        ctx.beginPath();

        ctx.arc(
            enemy.x * CELL + CELL / 2,
            enemy.y * CELL + CELL / 2,
            CELL * 0.38,
            0,
            Math.PI * 2
        );

        ctx.fill();
    });

    // Игрок
    ctx.fillStyle = "#527f9a";
    ctx.beginPath();

    ctx.arc(
        player.x * CELL + CELL / 2,
        player.y * CELL + CELL / 2,
        CELL * 0.42,
        0,
        Math.PI * 2
    );

    ctx.fill();

    ctx.fillStyle = "white";
    ctx.beginPath();

    ctx.arc(
        player.x * CELL + CELL / 2,
        player.y * CELL + CELL / 2,
        CELL * 0.15,
        0,
        Math.PI * 2
    );

    ctx.fill();
}

function updateTerritoryStats() {
    let owned = 0;

    map.forEach(function (row) {
        row.forEach(function (cell) {
            if (cell === 1) {
                owned++;
            }
        });
    });

    const percent = Math.floor(
        owned / (COLS * ROWS) * 100
    );

    territoryScore.textContent = percent + "%";

    if (percent > record) {
        record = percent;
    }

    territoryRecord.textContent = record + "%";
}

function endTerritory(message) {
    if (gameOver) return;

    gameOver = true;
    clearInterval(territoryTimer);

    territoryMessage.textContent =
        message + " Нажми «Начать заново».";
}

function setTerritoryDirection(dir) {
    if (gameOver) return;

    const directions = {
        up: { x: 0, y: -1 },
        down: { x: 0, y: 1 },
        left: { x: -1, y: 0 },
        right: { x: 1, y: 0 }
    };

    const chosen = directions[dir];

    if (!chosen) return;

    // Не разрешаем мгновенно разворачиваться назад.
    if (
        chosen.x === -direction.x &&
        chosen.y === -direction.y
    ) {
        return;
    }

    nextDirection = chosen;
}

document.addEventListener("keydown", function (event) {
    const keys = {
        ArrowUp: "up",
        w: "up",
        W: "up",
        ArrowDown: "down",
        s: "down",
        S: "down",
        ArrowLeft: "left",
        a: "left",
        A: "left",
        ArrowRight: "right",
        d: "right",
        D: "right"
    };

    const dir = keys[event.key];

    if (dir) {
        event.preventDefault();
        setTerritoryDirection(dir);
    }
});

document.querySelectorAll(".direction-button").forEach(function (button) {
    button.addEventListener("click", function () {
        setTerritoryDirection(button.dataset.direction);
    });
});

territoryRestart.addEventListener("click", startTerritory);

startTerritory();
});
// ======================================

    // ИГРА 4 — КАКУЛИ

    // ======================================

    const catcherCanvas = document.getElementById("catcher-board");

    const catcherCtx = catcherCanvas.getContext("2d");

    const catcherScoreText = document.getElementById("catcher-score");

    const catcherRecordText = document.getElementById("catcher-record");

    const catcherMessage = document.getElementById("catcher-message");

    const catcherStart = document.getElementById("catcher-start");

    const catcherLeft = document.getElementById("catcher-left");

    const catcherRight = document.getElementById("catcher-right");

    let catcherScore = 0;

    let catcherRecord = 0;

    let catcherLives = 3;

    let catcherBalls = [];

    let catcherBasket = { x: 255, y: 350, width: 90, height: 20 };

    let catcherRunning = false;

    let catcherTimer = null;

    let catcherFrame = 0;

    let catcherSpeed = 2;

    let catcherMoveLeft = false;

    let catcherMoveRight = false;

    function drawCatcher() {

        const ctx = catcherCtx;

        ctx.clearRect(0, 0, 600, 400);

        // Фон

        ctx.fillStyle = "#f3fbfc";

        ctx.fillRect(0, 0, 600, 400);

        // Декоративные звёздочки

        ctx.fillStyle = "#d5eaf0";

        for (let i = 0; i < 12; i++) {

            const x = (i * 83 + 25) % 590;

            const y = (i * 47 + 20) % 300;

            ctx.beginPath();

            ctx.arc(x, y, 2, 0, Math.PI * 2);

            ctx.fill();

        }

        // Какашки

        catcherBalls.forEach(function (ball) {
    ctx.font = "25px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("💩", ball.x, ball.y);
});

        // Корзинка

        ctx.fillStyle = "#a9cddc";

        ctx.beginPath();

        ctx.roundRect(

            catcherBasket.x,

            catcherBasket.y,

            catcherBasket.width,

            catcherBasket.height,

            8

        );

        ctx.fill();

        ctx.strokeStyle = "#759eb2";

        ctx.lineWidth = 3;

        ctx.stroke();

        // Ручка корзинки

        ctx.strokeStyle = "#759eb2";

        ctx.lineWidth = 4;

        ctx.beginPath();

        ctx.arc(

            catcherBasket.x + catcherBasket.width / 2,

            catcherBasket.y + 3,

            24,

            Math.PI,

            0

        );

        ctx.stroke();

        // Очки

        ctx.fillStyle = "#527b91";

        ctx.font = "18px Georgia";

        ctx.textAlign = "left";

        ctx.fillText("♡ " + catcherScore, 15, 28);

    }

    function startCatcher() {

        clearInterval(catcherTimer);

        catcherScore = 0;

        catcherLives = 3;

        catcherBalls = [];

        catcherFrame = 0;

        catcherSpeed = 2;

        catcherBasket.x = 255;

        catcherBasket.y = 350;

        catcherRunning = true;

        catcherScoreText.textContent = "0";

        catcherRecordText.textContent = catcherRecord;

        catcherMessage.textContent = "Лови какахи! У тебя 3 жизни 💗";

        catcherStart.textContent = "Начать заново ♡";

        drawCatcher();

        catcherTimer = setInterval(updateCatcher, 30);

    }

    function updateCatcher() {

        if (!catcherRunning) return;

        catcherFrame++;

        // Движение корзинки

        if (catcherMoveLeft) {

            catcherBasket.x -= 12;

        }

        if (catcherMoveRight) {

            catcherBasket.x += 12;

        }

        catcherBasket.x = Math.max(

            0,

            Math.min(600 - catcherBasket.width, catcherBasket.x)

        );

        // Выкакивание новых каках

        if (catcherFrame % Math.max(12, 40 - Math.floor(catcherScore / 5)) === 0) {

            const colors = ["#e8a9c5", "#b9dce8", "#c5a9df", "#f3d5a5"];

            catcherBalls.push({

                x: 20 + Math.random() * 560,

                y: -15,

                radius: 11 + Math.random() * 5,

                speed: catcherSpeed + Math.random() * 1.5,
                color: colors[Math.floor(Math.random() * colors.length)]

            });

        }

        // Движение какашек

        catcherBalls.forEach(function (ball) {

            ball.y += ball.speed;

            const caught =

                ball.y + ball.radius >= catcherBasket.y &&

                ball.y - ball.radius <= catcherBasket.y + catcherBasket.height &&

                ball.x >= catcherBasket.x &&

                ball.x <= catcherBasket.x + catcherBasket.width;

            if (caught) {

                ball.caught = true;

                catcherScore++;

                catcherScoreText.textContent = catcherScore;

                if (catcherScore > catcherRecord) {

                    catcherRecord = catcherScore;

                    catcherRecordText.textContent = catcherRecord;

                }

                // Каждые 5 очков ускоряем игру

                catcherSpeed = 2 + Math.floor(catcherScore / 5) * 0.35;

            }

            // какаша упала мимо

            if (ball.y - ball.radius > 400) {

                ball.missed = true;

                catcherLives--;

            }

        });

        catcherBalls = catcherBalls.filter(function (ball) {

            return !ball.caught && !ball.missed;

        });

        if (catcherLives <= 0) {

            endCatcher();

            return;

        }

        catcherMessage.textContent =

            "Очки: " + catcherScore + " · Жизни: " + "❤️".repeat(catcherLives);

        drawCatcher();

    }

    function endCatcher() {

        catcherRunning = false;

        clearInterval(catcherTimer);

        catcherMessage.textContent =

            "Игра окончена! Ты набрала " + catcherScore + " очков 💗";

        catcherStart.textContent = "Играть ещё раз ♡";

    }

    function catcherHold(button, direction) {

        button.addEventListener("pointerdown", function (event) {

            event.preventDefault();

            if (direction === "left") {

                catcherMoveLeft = true;

            } else {

                catcherMoveRight = true;

            }

        });

        function stopMoving() {

            catcherMoveLeft = false;

            catcherMoveRight = false;

        }

        button.addEventListener("pointerup", stopMoving);

        button.addEventListener("pointerleave", stopMoving);

        button.addEventListener("pointercancel", stopMoving);

    }

    catcherHold(catcherLeft, "left");

    catcherHold(catcherRight, "right");

    catcherStart.addEventListener("click", startCatcher);

    drawCatcher();
// =====================================

// 🍰 MALVINA'S BAKERY — ЛОГИКА ТОРТИКА

// =====================================

const cakeTop = document.getElementById("cake-top");

const cakeLayerTop = document.getElementById("cake-layer-top");

const cakeLayerBottom = document.getElementById("cake-layer-bottom");

const cakeDecoration = document.getElementById("cake-decoration");

const cakeCaption = document.getElementById("cake-caption");

let cakeFlavor = "vanilla";

let cakeColor = "#ff9fc9";

let cakeDecor = "🍓";

const cakeFlavors = {

    vanilla: {

        top: "#f4d9ad",

        bottom: "#e9bd87",

        name: "Ванильный"

    },

    chocolate: {

        top: "#9b6048",

        bottom: "#70402f",

        name: "Шоколадный"

    },

    strawberry: {

        top: "#ffb1c9",

        bottom: "#e98cae",

        name: "Клубничный"

    }

};

// Выбор вкуса

document.querySelectorAll("#cake-flavors .cake-option").forEach(function(button) {

    button.addEventListener("click", function() {

        document.querySelectorAll("#cake-flavors .cake-option")

            .forEach(btn => btn.classList.remove("selected"));

        button.classList.add("selected");

        cakeFlavor = button.dataset.flavor;

        const flavor = cakeFlavors[cakeFlavor];

        cakeLayerTop.style.background = flavor.top;

        cakeLayerBottom.style.background = flavor.bottom;

        cakeCaption.textContent = flavor.name + " коржи выбраны!";

    });

});

// Выбор крема

document.querySelectorAll("#cake-colors .cake-color").forEach(function(button) {

    button.addEventListener("click", function() {

        document.querySelectorAll("#cake-colors .cake-color")

            .forEach(btn => btn.classList.remove("selected"));

        button.classList.add("selected");

        cakeColor = button.dataset.color;

        cakeTop.style.background = cakeColor;

        cakeCaption.textContent = "Крем выбран! Как красиво ♡";

    });

});

// Выбор украшения

document.querySelectorAll("#cake-decorations .cake-option").forEach(function(button) {

    button.addEventListener("click", function() {

        document.querySelectorAll("#cake-decorations .cake-option")

            .forEach(btn => btn.classList.remove("selected"));

        button.classList.add("selected");

        cakeDecor = button.dataset.decor;

        cakeDecoration.textContent = cakeDecor;

        cakeCaption.textContent = "Украшение добавлено! ✨";

    });

});

// Создание тортика

document.getElementById("cake-finish").addEventListener("click", function() {

    const nameInput = document.getElementById("cake-name");

    const result = document.getElementById("cake-result");

    const finalName = document.getElementById("cake-final-name");

    const name = nameInput.value.trim() || "Тортик для Малвины ♡";

    finalName.textContent = name;

    result.hidden = false;

    cakeCaption.textContent = "Твой тортик готов! 🍰";

    result.scrollIntoView({

        behavior: "smooth",

        block: "center"

    });

});

// Начать заново

document.getElementById("cake-reset").addEventListener("click", function() {

    cakeFlavor = "vanilla";

    cakeColor = "#ff9fc9";

    cakeDecor = "🍓";

    cakeLayerTop.style.background = cakeFlavors.vanilla.top;

    cakeLayerBottom.style.background = cakeFlavors.vanilla.bottom;

    cakeTop.style.background = cakeColor;

    cakeDecoration.textContent = cakeDecor;

    document.querySelectorAll("#cake-flavors .cake-option")

        .forEach(btn => btn.classList.toggle("selected", btn.dataset.flavor === "vanilla"));

    document.querySelectorAll("#cake-colors .cake-color")

        .forEach(btn => btn.classList.toggle("selected", btn.dataset.color === cakeColor));

    document.querySelectorAll("#cake-decorations .cake-option")

        .forEach(btn => btn.classList.toggle("selected", btn.dataset.decor === cakeDecor));

    document.getElementById("cake-name").value = "";

    document.getElementById("cake-result").hidden = true;

    cakeCaption.textContent = "Твой тортик снова ждёт украшений! ♡";

});