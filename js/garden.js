const plots = document.querySelectorAll(".plot");
const plantButton = document.getElementById("plant-button");
const waterButton = document.getElementById("water-button");
const message = document.getElementById("garden-message");
const flowerCount = document.getElementById("flower-count");

const flowers = ["🌷", "🌻", "🌼", "🌸", "🌺", "🪻"];

let selectedPlot = null;
let plantedFlowers = 0;

// Выбираем грядку
plots.forEach((plot, index) => {
plot.addEventListener("click", () => {
selectedPlot = plot;

    plots.forEach(item => {
        item.style.outline = "none";
    });

    plot.style.outline = "3px solid #91c9df";

    message.textContent = "Теперь выбери, что будем делать ♡";
});
});

// Сажаем цветок
plantButton.addEventListener("click", () => {
if (!selectedPlot) {
message.textContent = "Сначала выбери пустую грядку 🌱";
return;
}

if (selectedPlot.dataset.planted === "true") {
    message.textContent = "Здесь уже растёт цветочек! 🌷";
    return;
}

const flower = flowers[Math.floor(Math.random() * flowers.length)];

selectedPlot.textContent = "🌱";
selectedPlot.dataset.planted = "true";
selectedPlot.dataset.flower = flower;
selectedPlot.dataset.grown = "false";

plantedFlowers++;
flowerCount.textContent = plantedFlowers + " цветов";

message.textContent = "Ты посадила семечко! Теперь его нужно полить 💧";
});

// Поливаем цветок
waterButton.addEventListener("click", () => {
if (!selectedPlot) {
message.textContent = "Сначала выбери грядку 🌱";
return;
}

if (selectedPlot.dataset.planted !== "true") {
    message.textContent = "Сначала посади цветочек!";
    return;
}

if (selectedPlot.dataset.grown === "true") {
    message.textContent = "Этот цветочек уже вырос! Он прекрасен ♡";
    return;
}

selectedPlot.textContent = selectedPlot.dataset.flower;
selectedPlot.dataset.grown = "true";

message.textContent = "УРА! Цветочек вырос! Ты умничка 🌸";
});