const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

//puhelinluettelo
let puhelinluettelo = [
  { nimi: "Aku Ankka", puhelin: "0401234567", ika: "55" },

  { nimi: "Hessu Hopo", puhelin: "0507654321", ika: "45" },
];

//puhelinnumeron hakufunktio
function haePuhelinnumero(taulukko, haettavaNimi) {
  for (let i = 0; i < taulukko.length; i++) {
    if (taulukko[i].nimi === haettavaNimi) {
      return taulukko[i].puhelin;
    }
  }
  return "Numeroa ei löytynyt";
}

//valikko (alkuvalikko)
console.log("VALIKKO");
console.log("1 = Lisää uusi henkilö");
console.log("2 = Hae puhelinnumero");

rl.question("Valitse toiminto (1 tai 2): ", function (valinta) {
  if (valinta === "1") {
    //lisää uusi henkilö
    rl.question("Anna henkilön nimi: ", function (nimi) {
      rl.question("Anna ikä: ", function (ika) {
        rl.question("Anna puhelinnumero: ", function (puhelin) {
          let uusiHenkilo = {
            nimi: nimi,
            puhelin: puhelin,
            ika: Number(ika),
          };

          puhelinluettelo.push(uusiHenkilo);
          console.log("Henkilö lisätty");

          rl.close();
        });
      });
    });
  } else if (valinta === "2") {
    //hae puhelinnumero
    rl.question("Anna haettavan henkilön nimi: ", function (nimi) {
      let tulos = haePuhelinnumero(puhelinluettelo, nimi);
      console.log("Puhelinnumero:", tulos);

      rl.close();
    });
  } else {
    console.log("Virheellinen valinta.");
    rl.close();
  }
});
