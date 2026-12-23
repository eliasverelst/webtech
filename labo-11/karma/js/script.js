// js/script.js - oefening 6: de karmabingo
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const aantalKnoppen = 35;
const grens = 20;
const veld = document.querySelector(".veld");
const polariteit = ["goed", "slecht"];
const goedekarma = document.querySelector(".goede-karma");
let goedtotaal = 0;
const slechtekarma = document.querySelector(".slechte-karma");
let slechttotaal = 0;
const uitslag = document.querySelector(".uitslag");

for (let i = 0; i < aantalKnoppen; i++) {
    const knop = document.createElement("button");
    knop.textContent = "?";
    knop.dataset.waarde = Math.floor(Math.random() * 10);
    knop.dataset.polariteit = polariteit[Math.floor(Math.random() * polariteit.length)];

    knop.addEventListener("click", () => {
        knop.textContent = knop.dataset.waarde;
        knop.classList.add(knop.dataset.polariteit);
        if (knop.dataset.polariteit === "goed")
        {
            goedtotaal += parseInt(knop.dataset.waarde);
        }
        else{
            slechttotaal += parseInt(knop.dataset.waarde);
        }
        if (goedtotaal-slechttotaal > 20){
            uitslag.textContent = "Hoera, je hebt de karmabingo gewonnen!"
            uitslag.classList.add("gewonnen");
        }
        else if (goedtotaal-slechttotaal < -20){
            uitslag.textContent = "Helaas, je hebt de karmabingo verloren."
            uitslag.classList.add("verloren");
        }
        else{
            uitslag.classList.remove("verloren");
            uitslag.classList.remove("gewonnen");
            uitslag.textContent = `Karmabingo: ${goedtotaal-slechttotaal}`
        }
        goedekarma.textContent = `Goede karma: ${goedtotaal}`;
        slechtekarma.textContent = `Slechte karma: ${slechttotaal}`;
        knop.disabled = true;
    });

    veld.append(knop);
}