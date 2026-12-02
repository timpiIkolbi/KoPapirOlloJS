
const felhasznalok = [
  {
    nev: 'superadmin',
    email: 'superadmin@admin.hu',
    nyeresSzam: 0
  }
];

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const nevPattern = /^\p{L}{8,20}$/u;

const urlap = document.getElementById('urlap');
const uzenet = document.getElementById('uzenet');
const nevInput = document.getElementById('felhasznalonev');
const emailInput = document.getElementById('email');

let jatekosNev = '';
let aktualisFelhasznalo = null;

urlap.addEventListener('submit', function (event) {
  event.preventDefault();

  jatekosNev = nevInput.value.trim();
  const beirtEmail = emailInput.value.trim();

  if (!nevPattern.test(jatekosNev)) {
    uzenet.textContent = 'A név csak betűket tartalmazhat és 8–20 karakter hosszú legyen';
    nevInput.focus();
    return;
  }

  if (!emailPattern.test(beirtEmail)) {
    uzenet.textContent = 'Adj meg egy megfelelő formátumú e-mail-címet';
    emailInput.focus();
    return;
  }

  uzenet.textContent = '';
  document.getElementById('belepes').hidden = true;
  document.getElementById('jatek').hidden = false;
  document.getElementById('jatekosFelirat').textContent = jatekosNev;
  document.getElementById('jatekosPontNev').textContent = jatekosNev;
  ujJatek();
});

