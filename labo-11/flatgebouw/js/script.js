// js/script.js - oefening 3: het flatgebouw
// Lees de opgave. index.html en css/stijl.css wijzig je niet.
const knop = document.querySelector(".deur");
const aantal = document.querySelector(".plaatje");
const raam = document.querySelectorAll(".ramen .raam");
aantal.textContent = `0`; 

function willekeurigeInwoners(){
    let teller = 0;
    for (let i = 0;i<raam.length;i++){
        let randomGetal = Math.floor(Math.random()*6);
        raam[i].textContent = `${randomGetal}`;
        teller += randomGetal;
        aantal.textContent = `${teller}`; 
        raam[i].classList.toggle("vol", randomGetal === 5);
    }
}

knop.addEventListener("click", willekeurigeInwoners);
