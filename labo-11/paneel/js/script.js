// js/script.js - oefening 1: het paneel en de teller
// Lees de opgave. index.html en css/stijl.css wijzig je niet.
const knop = document.querySelector("main button");
const paneelKnop = document.querySelector("header button");
const paneel = document.querySelector("#paneel");
const teller = document.querySelector(".teller");
let aantal = 0;


function telBij() {
aantal++;
teller.textContent = `${aantal} koffies besteld`;
teller.classList.toggle("druk", aantal >= 5);
}
function werkPaneelKnopBij() {
  const isOpen = paneel.classList.contains("open");

  paneelKnop.setAttribute("aria-expanded", String(isOpen));
  paneelKnop.textContent = isOpen ? "Sluiten" : "Vandaag";
}

function wisselPaneel() {
  paneel.classList.toggle("open");
  werkPaneelKnopBij();
}

document.addEventListener("keydown", (e) => {
if (e.key === "Escape") {
werkPaneelKnopBij();
wisselPaneel();
}
});

paneelKnop.addEventListener("click", wisselPaneel)
knop.addEventListener("click", telBij);