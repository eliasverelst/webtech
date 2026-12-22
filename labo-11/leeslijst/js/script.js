// js/script.js - oefening 4: de leeslijst
// Lees de opgave. index.html en css/stijl.css wijzig je niet.
// Twee arrays die bij elkaar horen via de index: titels[0] heeft paginas[0] bladzijden.

const titels = ["Het verdriet van België", "De helaasheid der dingen", "Wil", "Het smelt", "Oorlog en terpentijn", "De engelenmaker"];
const paginas = [744, 208, 336, 480, 336, 432];
const boeken = document.querySelector(".boeken");
const stand = document.querySelector(".stand");
let gelezenboeken = 0;
let gelezenpaginas = 0;

function toggleStand(status, pag){
    if (status === 1){
        gelezenboeken += 1;
        gelezenpaginas += pag;
    }
    else{
        gelezenboeken -= 1;
        gelezenpaginas -= pag;
    }

    stand.textContent = `${gelezenboeken} boeken gelezen, in totaal ${gelezenpaginas} blz.`
}

for (let i=0;i<titels.length;i++){
    const boek = document.createElement("li");
    const knop = document.createElement("button");
    const aantalblz = document.createElement("span");
    let status = 0;
    knop.textContent = `${titels[i]}`;
    aantalblz.textContent = `${paginas[i]}`;
    boeken.append(boek);
    boek.append(knop,aantalblz);
    boek.classList.toggle("dik", paginas[i] > 400);
    boek.addEventListener("click", () => {
        boek.classList.toggle("gelezen");
        if (status === 0){status = 1;}
        else{status = 0;}
        toggleStand(status,paginas[i]);
    });
}