// Űrlap ellenőrzése
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Csak Unicode betűk (magyar ékezetes betűk is), 8–20 karakter
const nevPattern = /^\p{L}{8,20}$/u;

const urlap = document.getElementById('urlap');
const uzenet = document.getElementById('uzenet');
const nevInput = document.getElementById('felhasznalonev');
const emailInput = document.getElementById('email');

let jatekosNev = '';
let jatekosPont = 0;
let gepPont = 0;
let jatekVege = false;

const kepek = {
  ko: 'img/ko.png',
  papir: 'img/papir.png',
  ollo: 'img/ollo.png'
};
const nevek = { ko: 'Kő', papir: 'Papír', ollo: 'Olló' };

urlap.addEventListener('submit', (event) => {
  event.preventDefault();
  jatekosNev = nevInput.value.trim();

  if (!nevPattern.test(jatekosNev)) {
    uzenet.textContent = 'A név csak betűket tartalmazhat, és 8–20 karakter hosszú legyen!';
    nevInput.focus();
    return;
  }
  if (!emailPattern.test(emailInput.value.trim())) {
    uzenet.textContent = 'Adj meg egy megfelelő formátumú e-mail-címet!';
    emailInput.focus();
    return;
  }

  uzenet.textContent = '';
  document.getElementById('belepes').hidden = true;
  document.getElementById('jatek').hidden = false;
  document.getElementById('udvozlet').textContent = `Sok sikert, ${jatekosNev}!`;
  document.getElementById('jatekosFelirat').textContent = jatekosNev;
  document.getElementById('jatekosPontNev').textContent = jatekosNev;
  ujJatek();
});

function valaszt(jatekosValasztas) {
  if (jatekVege) return;

  const lehetosegek = ['ko', 'papir', 'ollo'];
  const gepValasztas = lehetosegek[Math.floor(Math.random() * lehetosegek.length)];
  document.getElementById('jatekosKep').src = kepek[jatekosValasztas];
  document.getElementById('jatekosKep').alt = `${jatekosNev} választása: ${nevek[jatekosValasztas]}`;
  document.getElementById('randomKep').src = kepek[gepValasztas];
  document.getElementById('randomKep').alt = `A gép választása: ${nevek[gepValasztas]}`;
  document.getElementById('jatekosKep').hidden = false;
  document.getElementById('randomKep').hidden = false;

  let uzenet = '';
  if (jatekosValasztas === gepValasztas) {
    uzenet = 'Döntetlen!';
  } else if (
    (jatekosValasztas === 'ko' && gepValasztas === 'ollo') ||
    (jatekosValasztas === 'papir' && gepValasztas === 'ko') ||
    (jatekosValasztas === 'ollo' && gepValasztas === 'papir')
  ) {
    jatekosPont++;
    uzenet = `${jatekosNev} nyerte ezt a kört!`;
  } else {
    gepPont++;
    uzenet = 'A gép nyerte ezt a kört!';
  }

  document.getElementById('tePont').textContent = jatekosPont;
  document.getElementById('gepPont').textContent = gepPont;
  if (jatekosPont === 10 || gepPont === 10) {
    jatekVege = true;
    uzenet = jatekosPont === 10 ? `Gratulálok, ${jatekosNev}! Megnyerted a játékot!` : 'A gép nyerte a játékot. Próbáld újra!';
    document.querySelectorAll('.valasztas').forEach(gomb => gomb.disabled = true);
  }
  document.getElementById('eredmeny').textContent = uzenet;
}

document.querySelectorAll('.valasztas').forEach(gomb => {
  gomb.addEventListener('click', () => valaszt(gomb.dataset.valaszt));
});

document.getElementById('ujra').addEventListener('click', ujJatek);

function ujJatek() {
  jatekosPont = 0;
  gepPont = 0;
  jatekVege = false;
  document.getElementById('tePont').textContent = '0';
  document.getElementById('gepPont').textContent = '0';
  document.getElementById('eredmeny').textContent = 'Válassz a játék indításához!';
  document.getElementById('jatekosKep').hidden = true;
  document.getElementById('randomKep').hidden = true;
  document.querySelectorAll('.valasztas').forEach(gomb => gomb.disabled = false);
}
