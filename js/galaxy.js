const planets = document.querySelectorAll(".planet");

const secretMessage = document.getElementById("secret-message");

const wishInput = document.getElementById("wish-input");

const wishButton = document.getElementById("wish-button");

const wishMessage = document.getElementById("wish-message");

// Открываем секреты планет

planets.forEach(planet => {

    planet.addEventListener("click", () => {

        secretMessage.textContent = planet.dataset.secret;

    });

});

// Отправляем желание во вселенную

wishButton.addEventListener("click", () => {

    const wish = wishInput.value.trim();

    if (wish === "") {

        wishMessage.textContent = "Сначала напиши своё желание ♡";

        return;

    }

    wishMessage.textContent = "✨ Твоё желание отправлено во вселенную: " + wish;

    wishInput.value = "";

});

// Отправка желания клавишей Enter

wishInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        wishButton.click();

    }

});