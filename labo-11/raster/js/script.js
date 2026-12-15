// js/script.js - oefening 2: het raster
// Lees de opgave. index.html en css/stijl.css wijzig je niet.

const kleuren = ["rood", "geel", "blauw", "wit"];
const raster = document.querySelector(".raster");
const knop = document.querySelector("header button");

function willekeurigeKleur() {
    return kleuren[Math.floor(Math.random() * kleuren.length)];
}

function nieuwRaster() {
    const vakjes = raster.querySelectorAll("p");
    for (const vakje of vakjes) {
        for (const kleur of kleuren) {
            vakje.classList.remove(kleur);
        }
        vakje.classList.add(willekeurigeKleur());
    }
}

for (let i = 0; i < 300; i++) {
    const vakje = document.createElement("p");
    vakje.classList.add(willekeurigeKleur());
    raster.append(vakje);
}

knop.addEventListener("click", nieuwRaster);