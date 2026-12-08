// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.

// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)
    const voornaam = "Elias";
    const naam = "Verelst";
    const woonplaats = "Wechelderzande";
    console.log(`Hallo, ik ben ${voornaam} ${naam} en ik woon in ${woonplaats}.`);

// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.
    const urenInEenDag = 24;
    const dagenInEenJaar = 365
    const urenInEenJaar = urenInEenDag * dagenInEenJaar;
    console.log(`In een jaar zijn er ${urenInEenJaar} uren.`);

// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.
    const jarenInEenDecennium = 10;
    const minutenInEenUur = 60;
    const urenInEenDecennium = urenInEenJaar * jarenInEenDecennium;
    const minutenInEenDecennium = urenInEenDecennium * minutenInEenUur;
    console.log(`In een decennium zijn er ${minutenInEenDecennium} minuten.`);
// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.
    const mijnLeeftijd = 20;
    const secondenInEenMinuut = 60;
    const leeftijdInSeconden = mijnLeeftijd * urenInEenJaar * minutenInEenUur *secondenInEenMinuut;
    console.log(`Ik ben ongeveer ${leeftijdInSeconden} seconden oud.`);

// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.
    const aantalSeconden = 912000000;
    const aantalJaren = ((aantalSeconden/secondenInEenMinuut)/minutenInEenUur)/urenInEenJaar;
    console.log(`Wie ${aantalSeconden} seconden oud is, is ${Math.floor(aantalJaren)} jaar oud.`);

// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.
    const basis = 2;
    const hoogte = 3;
    
    console.log(`De oppervlakte is ${basis*hoogte} cm².`);
    console.log(`De omtrek is ${2*basis+2*hoogte} cm    .`);

// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro
    const prijsKoffie = 3.2;
    const totaal = prijsKoffie *3;
    console.log(`Totaal: ${totaal.toFixed(2)}`);

// 2.8 Een string heeft eigenschappen en methods.
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
//     Toon het aantal tekens van zin.
    console.log(`Er zijn ${zin.length} tekens in de zin.`);
//     Toon alleen het stuk "French artist" (slice).
    console.log(zin.slice(18,31));
//     Toon de zin met "famous" vervangen door "known".
    console.log(zin.replace("famous","known"));
//     Toon de zin in hoofdletters.
console.log(zin.toUpperCase());
//     Toon of het woord "dance" in de zin staat.
    console.log(zin.includes("Dance"));
