let jatekosPont = 0;
let gepPont = 0;
let jatekVege = false;

const lehetosegek = ["ko", "papir", "ollo"];

const kepek = {
  ko: "img/ko.png",
  papir: "img/papir.png",
  ollo: "img/ollo.png"
};

const nevek = {
  ko: "Kő",
  papir: "Papír",
  ollo: "Olló"
};

function gepValaszt() {
  const random = Math.floor(Math.random() * lehetosegek.length);
  return lehetosegek[random];
}

function valaszt(jatekosValasz) {
  if (jatekVege) {
    return;
  }

  const gepValasz = gepValaszt();
  const jatekosKep = document.getElementById("jatekosKep");
  const gepKep = document.getElementById("randomKep");

  jatekosKep.src = kepek[jatekosValasz];
  jatekosKep.alt = jatekosNev + " választása: " + nevek[jatekosValasz];
  jatekosKep.hidden = false;

  gepKep.src = kepek[gepValasz];
  gepKep.alt = "A gép választása: " + nevek[gepValasz];
  gepKep.hidden = false;

  let eredmeny = "";
  if (jatekosValasz === gepValasz) {
    eredmeny = "Döntetlen";
  } 
  else if (
    (jatekosValasz === "ko" && gepValasz === "ollo") ||
    (jatekosValasz === "papir" && gepValasz === "ko") ||
    (jatekosValasz === "ollo" && gepValasz === "papir")
  ) 
  {
    jatekosPont++;
    eredmeny = jatekosNev + " nyerte ezt a kört!";
  } else 
    {
    gepPont++;
    eredmeny = "A gép nyerte ezt a kört";
  }

  document.getElementById("tePont").textContent = jatekosPont;
  document.getElementById("gepPont").textContent = gepPont;

  if (jatekosPont === 10) {
    jatekVege = true;
    eredmeny = jatekosNev + " nyerte meg a játékot";

    if (aktualisFelhasznalo !== null) {
      aktualisFelhasznalo.nyeresSzam++;
    }
  }

  if (gepPont === 10) {
    jatekVege = true;
    eredmeny = "A gép nyerte meg a játékot";
  }
  document.getElementById("eredmeny").textContent = eredmeny;

  if (jatekVege) {
    const gombok = document.querySelectorAll(".valasztas");
    for (let i = 0; i < gombok.length; i++) {
      gombok[i].disabled = true;
    }
  }
}

function ujJatek() {

  jatekosPont = 0;
  gepPont = 0;
  jatekVege = false;

  document.getElementById("tePont").textContent = "0";
  document.getElementById("gepPont").textContent = "0";
  document.getElementById("eredmeny").textContent = "Válassz a játék indításához!";
  document.getElementById("jatekosKep").hidden = true;
  document.getElementById("randomKep").hidden = true;
  const gombok = document.querySelectorAll(".valasztas");

  for (let i = 0; i < gombok.length; i++) {
    gombok[i].disabled = false;
  }
}
const valasztoGombok = document.querySelectorAll(".valasztas");
for (let i = 0; i < valasztoGombok.length; i++) {
  valasztoGombok[i].addEventListener("click", function () {
    const valasztas = valasztoGombok[i].dataset.valaszt;
    valaszt(valasztas);
  });
}
document.getElementById("ujra").addEventListener("click", ujJatek);
