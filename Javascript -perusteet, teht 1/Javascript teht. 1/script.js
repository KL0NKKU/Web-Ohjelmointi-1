// funktio, joka tarkistaa onko sana palindromi vai ei
function Palindromi(sana) {
  let kaannetty = "";

  // Käännetään sana for-loopissa
  for (let i = sana.length - 1; i >= 0; i--) {
    kaannetty += sana[i];
  }

  // verrataan alkuperäistä ja käännettyä sanaa
  if (sana === kaannetty) {
    return true;
  } else {
    return false;
  }
}

// funktio, jota kutsutaan painikkeesta/buttonista
function tarkista() {
  let sana = document.getElementById("sana").value;
  let tulosTeksti = document.getElementById("tulos");

  if (Palindromi(sana)) {
    tulosTeksti.textContent = "Sana on palindromi";
  } else {
    tulosTeksti.textContent = "Sana ei ole palindromi";
  }
}
