// DAY AND NIGHT

const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("day-mode");
});

// FLOWER GARDEN

const plantButton = document.getElementById("plantButton");
const flowerArea = document.getElementById("flowerArea");
const flowerCount = document.getElementById("flowerCount");

let flowers = 0;

const flowerTypes = ["🌷", "🌸", "🌻", "🌼", "🪻"];

plantButton.addEventListener("click", () => {

    const flower = document.createElement("span");

    const randomFlower = Math.floor(
        Math.random() * flowerTypes.length
    );

    flower.textContent = flowerTypes[randomFlower];

    flowerArea.appendChild(flower);

    flowers++;

    flowerCount.textContent = "Flowers planted: " + flowers;
});

// SECRET MESSAGES

const messages = [
    "You make the world a little brighter. ♡",
    "Somewhere, someone is happy you exist.",
    "You deserve all the beautiful things.",
    "Never forget how special you are.",
    "You are someone's favorite person.",
    "The stars are shining just for you. ✨",
    "You are my favorite little universe."
];

const messageButton = document.getElementById("messageButton");
const secretMessage = document.getElementById("secretMessage");

messageButton.addEventListener("click", () => {

    const randomIndex = Math.floor(
        Math.random() * messages.length
    );

    secretMessage.textContent = messages[randomIndex];

});