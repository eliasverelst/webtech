// js/script.js - oefening 4: lussen

// 4.1 Toon de getallen van 1 tot en met 100, elk op een eigen regel.
    for(let i = 1;i<=100;i++){
        console.log(`${i}`);
    }

// 4.2 Toon alle veelvouden van 5 tot en met 100: 5, 10, 15, ...
let veelvoud = 5;
while (veelvoud <=100){
    console.log(veelvoud);
    veelvoud += 5;
}

// 4.3 De som van alle getallen onder 10 die een veelvoud zijn van 3 of van 5, is 23
//     (3 + 5 + 6 + 9). Bereken dezelfde som voor alle getallen onder 1000.
//     Toon: De som is ...
    let som = 0;
    for(let i = 1;i<=1000;i++){
        if (i%3 === 0 && i%5 === 0){
            som += i;
        }
    }
    console.log(som);

// 4.4 FizzBuzz. Loop van 1 tot en met 100. Een veelvoud van 3 toont "Fizz",
//     een veelvoud van 5 toont "Buzz", een veelvoud van 3 en van 5 toont "FizzBuzz",
//     elk ander getal toont zichzelf.
    for(let i = 1;i<=100;i++){
        if (i%5 === 0 && i%3 === 0){
            console.log("FizzBuzz");
        }
        else if(i%5 === 0){
            console.log("Buzz");
        }
        else if(i%3 === 0){
            console.log("Fizz");
        }
        else {console.log(i);}
    }

// 4.5 Je hebt 50 euro. Een koffie kost 3.2 euro. Koop koffies zolang je saldo
//     volstaat (while). Toon: ... koffies, nog ... euro over
    let saldo = 50;
    const prijsKoffie = 3.2;
    let aantalKoffies = 0;
    while (prijsKoffie < saldo){
        saldo -= prijsKoffie;
        aantalKoffies += 1;
        console.log(`${aantalKoffies} aantalKoffies, nog ${saldo.toFixed(2)} euro over.`)
    }