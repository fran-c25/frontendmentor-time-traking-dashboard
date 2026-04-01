const daily = document.getElementById("daily");
const weekly = document.getElementById("weekly");
const monthly = document.getElementById("monthly");
const work = document.getElementById("work");
const play = document.getElementById("play");
const study = document.getElementById("study");
const exercise = document.getElementById("exercise");
const social = document.getElementById("social");
const selfCare = document.getElementById("self-care");

let data = [];

// Obtener los datos del JSON
fetch('./data.json')
    .then(response => response.json())
    .then(json => {
        data = json;
        // Mostrar daily por defecto
        updateCards('daily');
        daily.classList.add("active");
    });

function updateCards(timeframe) {
    data.forEach(item => {
        // Formatear el título para que coincida con los IDs (ej. "Self Care" -> "self-care")
        const id = item.title.toLowerCase().replace(' ', '-');
        const card = document.getElementById(id);

        if (card) {
            const hoursElement = card.querySelector('.hours');
            const previousElement = card.querySelector('.previous');

            const current = item.timeframes[timeframe].current;
            const previous = item.timeframes[timeframe].previous;

            hoursElement.textContent = `${current}hrs`;

            let previousLabel = '';
            if (timeframe === 'daily') previousLabel = 'Yesterday';
            else if (timeframe === 'weekly') previousLabel = 'Last Week';
            else if (timeframe === 'monthly') previousLabel = 'Last Month';

            previousElement.textContent = `${previousLabel} - ${previous}hrs`;
        }
    });
}

daily.addEventListener("click", () => {
    daily.classList.add("active");
    weekly.classList.remove("active");
    monthly.classList.remove("active");
    updateCards("daily");
});

weekly.addEventListener("click", () => {
    weekly.classList.add("active");
    daily.classList.remove("active");
    monthly.classList.remove("active");
    updateCards("weekly");
});

monthly.addEventListener("click", () => {
    monthly.classList.add("active");
    daily.classList.remove("active");
    weekly.classList.remove("active");
    updateCards("monthly");
});