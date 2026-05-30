let noClicks = 0;
let historyStack = [];
let thinkClicks = 0;
const cards = {

    yes1: {
        title: "Авантюра начинается 😄",

        text: `
        Возможно, тебе это покажется немного безумным.
        Но не хочешь как-нибудь в августе
        отгулять недельку в Питер?
        Перелёты, проживание и прочие расходы беру на себя.
        Свожу в Эрмитаж. Ты ещё говорила, что хотела бы снова посмотреть
        на море - это тоже можно организовать(ну это конечно не совсем море, а залив😄)
        Ну и вообще, куда сама захочешь.
        
        И если вдруг захочешь уехать пораньше, то всё пойму и быстро организую
        `,

        buttons: `
            <button class="btn-yes" onclick="showCard('yes2')">
              Хочу! 😄
            </button>

            <button onclick="thinkButtonClicked(this)">
              Мне нужно подумать
            </button>

            <button class="btn-secondary" onclick="noButtonClicked(this)">
              Нет
            </button>
        `
    },

    no1: {
        title: "Очень жаль 😔",

        text: `
        Тем не менее,
        надеюсь однажды захочешь узнать что это была за авантюра.😄
        `,

        buttons: `
            <button class="btn-secondary" onclick="goBack()">
                ⬅ Вернуться
            </button>
        `
    },

    yes2: {
        title: "Урааа! 🥳",

        text: `
        Очень рад,
        что ты согласилась 😄
        `,

        buttons: `
            <button class="btn-secondary" onclick="goBack()">
                ⬅ Вернуться
            </button>
        `
    },

    think: {
        title: "Хммм 🤔",

        text: `
        "Мне нужно подумать" - это ещё не "нет", а значит надежда живёт.😄
        Хорошо.
        Я терпеливый. Но учти: Эрмитаж сам себя не посетит, а море без тебя будет скучать
        `,

        buttons: `
            <button onclick="location.reload()">
                ⬅Вернуться
            </button>
        `
    },

    no2: {
        title: "Хорошо 🙂",

        text: `
        Я всё понимаю и не хочу, чтобы ты чувствовала себя неловко.
        Никаких обид.
        Спасибо за честный ответ. А предложение всегда в силе😄
        `,

        buttons: `
            <button onclick="location.reload()">
                Вернуться
            </button>
        `
    }

};


function showCard(cardName)
{
    const card = document.getElementById("card");

    // 1. Сохраняем ТЕКУЩЕЕ состояние в историю
    historyStack.push({
        title: document.getElementById("title").innerHTML,
        text: document.getElementById("text").innerHTML,
        buttons: document.getElementById("buttons").innerHTML
    });

    card.classList.add("hidden");

    setTimeout(() => {

        // 2. Обновляем содержимое на НОВОЕ
        document.getElementById("title").innerHTML =
            cards[cardName].title;

        document.getElementById("text").innerHTML =
            cards[cardName].text;

        document.getElementById("buttons").innerHTML =
            cards[cardName].buttons;

        card.classList.remove("hidden");

    }, 400);
}
function thinkButtonClicked(button)
{
    thinkClicks++;

    if (thinkClicks >= 3)
    {
        showCard("think");
        return;
    }

    const card = document.getElementById("card");

    const cardRect = card.getBoundingClientRect();

    const maxX = cardRect.width - button.offsetWidth - 20;
    const maxY = cardRect.height - button.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    button.style.position = "absolute";
    button.style.left = randomX + "px";
    button.style.top = randomY + "px";
}
function goBack() {

    if (historyStack.length === 0) {
        return;
    }

    const previous = historyStack.pop();

    document.getElementById("title").innerHTML =
        previous.title;

    document.getElementById("text").innerHTML =
        previous.text;

    document.getElementById("buttons").innerHTML =
        previous.buttons;
}
function noButtonClicked(button)
{
    noClicks++;

    if (noClicks >= 3)
    {
        showCard("no2");
        return;
    }

    const randomX =
        Math.random() * (window.innerWidth - 150);

    const randomY =
        Math.random() * (window.innerHeight - 80);

    button.style.position = "fixed";
    button.style.left = randomX + "px";
    button.style.top = randomY + "px";
}