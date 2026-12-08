// fout-5.js
// Moet tonen: De btw is 21 euro

function berekenBtw(bedrag) {
  const btw = bedrag * 0.21;
  return btw;
}

console.log(`De btw is ${berekenBtw(100)} euro`);
