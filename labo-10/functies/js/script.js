// js/script.js - oefening 6: functies
// Elke functie geeft haar resultaat terug met return. Het tonen gebeurt buiten de functie.

// 6.1 Schrijf berekenOppervlakte(basis, hoogte).
//     Toon het resultaat voor 2 en 3, en voor 4.5 en 2.
function berekenOppervlakte(basis, hoogte){
    const opp = basis * hoogte;
    return opp;
}
console.log(`De oppervlakte van een rechthoek met basis 2 en hoogte 3 is: ${berekenOppervlakte(2,3)}.`);
console.log(`De oppervlakte van een rechthoek met basis 4.5 en hoogte 2 is: ${berekenOppervlakte(4.5,2)}.`);

// 6.2 Schrijf isDeelbaar(getal, deler): geeft true of false terug.
//     Gebruik de functie in een if: toon "800 is deelbaar door 5".
function isDeelbaar(getal, deler){
    return (getal%deler)=== 0 ? true : false;
}

if (isDeelbaar(800,5)){
    console.log(`800 is deelbaar door 5.`)
}

// 6.3 Schrijf maakGroet(voornaam, uur): "Goedemorgen, Tim" voor 12 uur,
//     "Goedemiddag, Tim" van 12 tot 18 uur, "Goedenavond, Tim" daarna.
//     Roep de functie drie keer aan, met 9, 14 en 20.
function maakGroet(voornaam, uur) {
  if (uur < 12) {
    console.log(`Goedemorgen, ${voornaam}`);
  } else if (uur < 18) {
    console.log(`Goedemiddag, ${voornaam}`);
  } else {
    console.log(`Goedenavond, ${voornaam}`);
  }
}

maakGroet("Elias", 9);
maakGroet("Elias", 14);
maakGroet("Elias", 20);

// 6.4 Schrijf berekenSom(getallen): krijgt een array, geeft de som terug.
//     Toon de som van [3.2, 2.8, 4.5] met twee cijfers na de komma.
function berekenSom(getallen){
    let som=0;
    for (const element of getallen){
        som += element;
    }
    return som;
}

const array = [3.2, 2.8, 4.5]
console.log(`${berekenSom(array)}`);

// 6.5 Schrijf isDeelbaar nog een keer, als arrow function, onder de naam isDeelbaarKort.
//     Toon isDeelbaarKort(800, 3).
const isDeelbaarKort = (getal, deler) => {return (getal%deler)=== 0 ? true : false;}
console.log(isDeelbaar(800,5));


// 6.6 Schrijf fizzBuzz(getal): geeft "Fizz", "Buzz", "FizzBuzz" of het getal terug.
//     Toon met een lus het resultaat voor 1 tot en met 15.
function fizzBuzz(getal){
    if (isDeelbaar(getal,3)&&isDeelbaar(getal,5)){
            return "FizzBuzz"
        }
        else if (isDeelbaar(getal,3)){
            return "Fizz"
        }
        else if (isDeelbaar(getal,5)){
            return "Buzz"
        }
        else{return getal}
}

for (let i = 1;i<16;i++){
    console.log(`${i}: ${fizzBuzz(i)}`)
}
