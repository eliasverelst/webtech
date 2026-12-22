// js/script.js - oefening 5: de tweeling

const kleuren = ["paars", "rood", "blauw", "groen", "bruin"];

const start = document.querySelector(".start");
const stop = document.querySelector(".stop");
const vak1 = document.querySelector(".vak:nth-child(1)");
const vak2 = document.querySelector(".vak:nth-child(2)");
const vergelijking = document.querySelector(".melding");

let intervalId = null;

function kiesKleur() {
    return kleuren[Math.floor(Math.random() * kleuren.length)];
}

function wisselen() {
    vak1.dataset.kleur = kiesKleur();
    vak2.dataset.kleur = kiesKleur();
    vak1.textContent = `${Math.floor(Math.random() * 9) + 1}`;
    vak2.textContent = `${Math.floor(Math.random() * 9) + 1}`;
    if (vak1.dataset.kleur === vak2.dataset.kleur && vak1.textContent === vak2.textContent){
        vergelijking.textContent = "kleuren én cijfers zijn gelijk"
    }
    else if (vak1.dataset.kleur === vak2.dataset.kleur){
        vergelijking.textContent = "kleuren zijn gelijk"
    }
    else if (vak1.textContent === vak2.textContent){
        vergelijking.textContent = "cijfers zijn gelijk"
    }
    else {vergelijking.textContent = ""}
}

start.addEventListener("click", () => {
    if (intervalId !== null) return;
    wisselen();
    intervalId = setInterval(wisselen, 500);
});

stop.addEventListener("click", () => {
    clearInterval(intervalId);
    intervalId = null;
});