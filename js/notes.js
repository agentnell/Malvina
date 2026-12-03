document.addEventListener("DOMContentLoaded", function() {

const letters = {

    sad: [
        "Мой малыш моя какашка моя мальвина тупо грустит, я знаю что ты скучаешь по мне поэтому грустишь 🤭, я тебя люблю, сильно..от того что ты грустишь у тебя не растут сиськи, без сисяк мы будем выглядить как леди бои, так что не грусти жаным",

        "хватит пожалуйста, ты грустишь и мне хочется драться с кем то..давай ты придешь ко мне и мы будем смотреть мою коллекцию картошек поне",

        "зянм зянм зянм я тебя так люблю нахер, как можно грустить когда у тебя есть такая крутая саида🤭, ладна все извините, проста вспомни как ты сьела все мои нагетсы нахер и не захотела покупать новые"
    ],

    miss: [
        "блин кажется сильнее скучать может только Саида(я) а тебе нельзя, потому что я всегда с тобой а ты всегда далеко теперь мне грустно эх, ладно я щас вызову такси к тебе",

        "мальвинось скушает и поэтому хочет скушать миня бедную🤭🤭, скажи мне код (60.81) и я куплю тебе что захочешь, а может и приеду нахер"
    ],

    night: [
        "котик мой лысый мой, ты должна спать по расписанию а не в 7 утра и вставать через пол часа, это конечно дай бог если ты встанешь раньше обеда но все же..я тебя сильно сильно люблю, ты ведь знаешь да",

        "мальвина я когда нибудь рядом с тобой буду спать и считать сколько у тебя жучков в рот заходят, типа мне сказал папа что мы ежедневно съедаем по пол кг букашек, я их посчитаю и проверю насколько это Правда, ложись спать сладенько и вспоминай миня немножечко, люблю тебя"
    ],

    random: [
        "приветик мальвина, я вижу ты соскучилась по мне крутой:)) короче надо чтобы в 20 лет мы пошли с тобой в какое нибудь очень крутое место, я бы тебя там накормила и усыпила в своей крутой тачке, а потом ты проснешься а я буду хрумкать нагетси за твои деньги хи хи хи",

        "я люблю больше всех мальвину, ты иногда какашка конечно бываешь, когда на мои тт реагируешь ужасно, это разбивает мое сердечко, так что извинись за это 18 раз жан, а еще скажи что сильно сильно любишь меня ладно? а то я вечно грущу блин",

        "позвони мне и мы поедем в италию короче, там ты будешь покупать мне зеленый чай с утра и будешь стряпать мне булошные изделия чтобы я стала Жыром и весила как наша квартира, потом ты будешь трогать мои жировые складки и прятать в них деньги, на которве я куплю себе нахетсы и билет на скарлетт йохансан, моя любовь мальвиность мояяя"
    ]

};

const categories = document.querySelectorAll(".mail-category");
const letterArea = document.getElementById("letter-area");
const letterText = document.getElementById("letter-text");
const anotherButton = document.getElementById("another-letter");
const backButton = document.getElementById("back-to-mail");

let currentCategory = "";
let previousLetter = -1;

function showRandomLetter() {

    const collection = letters[currentCategory];

    let index = Math.floor(Math.random() * collection.length);

    while (collection.length > 1 && index === previousLetter) {
        index = Math.floor(Math.random() * collection.length);
    }

    previousLetter = index;

    letterText.textContent = collection[index];

    letterArea.hidden = false;

    letterArea.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

categories.forEach(function(category) {

    category.addEventListener("click", function() {

        currentCategory = category.dataset.category;
        previousLetter = -1;

        showRandomLetter();

    });

});

anotherButton.addEventListener("click", function() {
    showRandomLetter();
});

backButton.addEventListener("click", function() {

    letterArea.hidden = true;
    currentCategory = "";
    previousLetter = -1;

});
});