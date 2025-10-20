'use strict';

const szintek = {
  konnyu: [
    { cimke: 'chrome', opciok: ['./jochrome.png','./rosszchrome.png'], helyes: 0 },
    { cimke: 'adidas', opciok: ['./joadidas.png','./rosszadidas.png'], helyes: 0 },
    { cimke: 'nike', opciok: ['./jonike.png','./rossznike.png'], helyes: 0 },
    { cimke: 'instagram', opciok: ['./joinsta.png','./rosszinsta.png'], helyes: 0 },
    { cimke: 'mcdonalds', opciok: ['./jomc.png','./rosszmc.png'], helyes: 0 },
    { cimke: 'kfc', opciok: ['./jokfc.png','./rosszkfc.png'], helyes: 0 },
    { cimke: 'winrar', opciok: ['./jorar.png','./rosszrar.png'], helyes: 0 },
    { cimke: 'ikea', opciok: ['./joikea.png','./rosszikea.png'], helyes: 0 },
    { cimke: 'tiktok', opciok: ['./jotiktok.png','./rossztiktok.png'], helyes: 0 },
    { cimke: 'honda', opciok: ['./johonda.png','./rosszhonda.png'], helyes: 0 },
    { cimke: 'twitter', opciok: ['./jotwitter.png','./rossztwitter.png'], helyes: 0 },
    { cimke: 'snap', opciok: ['./josnap.png','./rosszsnap.png'], helyes: 0 },
    { cimke: 'safari', opciok: ['./josafari.png','./rosszsafari.png'], helyes: 0 },
    { cimke: 'netflix', opciok: ['./jonetflix.png','./rossznetflix.png'], helyes: 0 },
    { cimke: 'pepsi', opciok: ['./jopepsi.png','./rosszpepsi.png'], helyes: 0 },
    { cimke: 'facebook', opciok: ['./joface.png','./rosszface.png'], helyes: 0 },
    { cimke: 'twitch', opciok: ['./jotwitch.png','./rossztwitch.png'], helyes: 0 },
    { cimke: 'alza', opciok: ['./joalza.png','./rosszalza.png'], helyes: 0 },
    { cimke: 'roblox', opciok: ['./joroblox.png','./rosszroblox.png'], helyes: 0 },
    { cimke: 'enab', opciok: ['./joenab.png','./rosszenab.png'], helyes: 0 },
    { cimke: 'joali', opciok: ['./joali.png','./rosszali.png'], helyes: 0 },
    { cimke: 'capcut', opciok: ['./jocapcut.png','./rosszcapcut.png'], helyes: 0 }
  ],
  kozepes: [
    { cimke: 'oreo', opciok: ['./jooreo.png','./rosszoreo.png'], helyes: 0 },
    { cimke: 'mercedes', opciok: ['./jomerci.png','./rosszmerci.png'], helyes: 0 },
    { cimke: 'bmw', opciok: ['./jobmw.png','./rosszbmw.png'], helyes: 0 },
    { cimke: 'puma', opciok: ['./jopuma.png','./rosszpuma.png'], helyes: 0 },
    { cimke: 'ubi', opciok: ['./joubi.png','./rosszubi.png'], helyes: 0 },
    { cimke: 'etitan', opciok: ['./joetitan.png','./rosszetitan.png'], helyes: 0 },
    { cimke: 'hp', opciok: ['./johp.png','./rosszhp.png'], helyes: 0 },
    { cimke: 'samsung', opciok: ['./josamsung.png','./rosszsamsung.png'], helyes: 0 },
    { cimke: 'lego', opciok: ['./jolego.png','./rosszlego.png'], helyes: 0 },
    { cimke: 'ford', opciok: ['./joford.png','./rosszford.png'], helyes: 0 },
    { cimke: 'shorts', opciok: ['./joshorts.png','./rosszshorts.png'], helyes: 0 },
    { cimke: 'burger', opciok: ['./joburger.png','./rosszburger.png'], helyes: 0 },
    { cimke: 'mastercard', opciok: ['./jomaster.png','./rosszmaster.png'], helyes: 0 },
    { cimke: 'tesla', opciok: ['./jotesla.png','./rossztesla.png'], helyes: 0 },
    { cimke: 'pringles', opciok: ['./jopringles.png','./rosszpringles.png'], helyes: 0 },
    { cimke: 'lays', opciok: ['./jolays.png','./rosszlays.png'], helyes: 0 },
    { cimke: 'cocacola', opciok: ['./jococacola.png','./rosszcocacola.png'], helyes: 0 },
    { cimke: 'faceit', opciok: ['./jofaceit.png','./rosszfaceit.png'], helyes: 0 },
    { cimke: 'paypal', opciok: ['./jopaypal.png','./rosszpaypal.png'], helyes: 0 },
    { cimke: 'lg', opciok: ['./jolg.png','./rosszlg.png'], helyes: 0 },
    { cimke: 'telegram', opciok: ['./jotelegram.png','./rossztelegram.png'], helyes: 0 },
    { cimke: 'shazam', opciok: ['./joshazam.png','./rosszshazam.png'], helyes: 0 }
  ],
  nehez: [
    { cimke: 'android', opciok: ['./joandroid.png','./rosszandroid.png'], helyes: 0 },
    { cimke: 'fila', opciok: ['./jofila.png','./rosszfila.png'], helyes: 0 },
    { cimke: 'rolex', opciok: ['./jorolex.png','./rosszrolex.png'], helyes: 0 },
    { cimke: 'microsoft', opciok: ['./jomicrosoft.png','./rosszmicrosoft.png'], helyes: 0 },
    { cimke: 'fedex', opciok: ['./jofedex.png','./rosszfedex.png'], helyes: 0 },
    { cimke: 'ebay', opciok: ['./joebay.png','./rosszebay.png'], helyes: 0 },
    { cimke: 'wiki', opciok: ['./jowiki.png','./rosszwiki.png'], helyes: 0 },
    { cimke: 'domino', opciok: ['./jodomino.png','./rosszdomino.png'], helyes: 0 },
    { cimke: 'switch', opciok: ['./joswitch.png','./rosszswitch.png'], helyes: 0 },
    { cimke: 'nasa', opciok: ['./jonasa.png','./rossznasa.png'], helyes: 0 },
    { cimke: 'monster', opciok: ['./jomonster.png','./rosszmonster.png'], helyes: 0 },
    { cimke: 'ferrari', opciok: ['./joferka.png','./rosszferka.png'], helyes: 0 },
    { cimke: 'olympia', opciok: ['./joolympia.png','./rosszolympia.png'], helyes: 0 },
    { cimke: 'starb', opciok: ['./jostarb.png','./rosszstarb.png'], helyes: 0 },
    { cimke: 'tomy', opciok: ['./jotomy.png','./rossztomy.png'], helyes: 0 },
    { cimke: 'lacost', opciok: ['./jolacost.png','./rosszlacost.png'], helyes: 0 },
    { cimke: 'duolingo', opciok: ['./joduolingo.png','./rosszduolingo.png'], helyes: 0 },
    { cimke: 'music', opciok: ['./jomusic.png','./rosszmusic.png'], helyes: 0 }
  ]
};


function kever(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function korlat(n, min, max) { return Math.max(min, Math.min(max, n)); }

let allapot = {
  nehezseg: 'konnyu',
  sorrend: [],
  kor: 0,
  valasztott: null,
  pont: 0,
  zarolt: false,
  atugras: false
};

let importalt = null;
let egyedi = null;

const korEl = document.getElementById('kor');
const osszeskorEl = document.getElementById('osszeskor');
const pontEl = document.getElementById('pont');
const haladasEl = document.getElementById('haladas');
const visszajelzesEl = document.getElementById('visszajelzes');
const nehezsegSelect = document.getElementById('nehezseg');
const modGomb = document.getElementById('modgomb');
const modAblak = document.getElementById('modablak');
const kartyaa = document.getElementById('kartyaa');
const kartyab = document.getElementById('kartyab');
const kepa = document.getElementById('kepa');
const kepb = document.getElementById('kepb');
const kovGomb = document.getElementById('kovgomb');
const ujraGomb = document.getElementById('ujragomb');

function szintTerkep() {
  return importalt || szintek;
}

function aktualisSzintek() {
  if (allapot.nehezseg === 'egyedi' && Array.isArray(egyedi)) {
    return egyedi;
  }
  const map = szintTerkep();
  const levels = map[allapot.nehezseg] || [];
  return levels;
}

function jatekIndit(nehezseg) {
  if (nehezseg) {
    allapot.nehezseg = nehezseg;
  }
  if (nehezsegSelect && nehezsegSelect.value !== allapot.nehezseg) {
    nehezsegSelect.value = allapot.nehezseg;
  }

  const levels = aktualisSzintek();
  allapot.sorrend = kever([...levels.keys()]);
  allapot.kor = 0;
  allapot.valasztott = null;
  allapot.pont = 0;
  allapot.zarolt = false;

  osszeskorEl.textContent = levels.length;
  pontEl.textContent = '0';
  korEl.textContent = '1';
  haladasEl.style.width = '0%';
  visszajelzesEl.textContent = '';
  visszajelzesEl.className = 'feedback';
  kovGomb.disabled = true;
  ujraGomb.hidden = true;

  korBetolt();
}

function korBetolt() {
  const levels = aktualisSzintek();
  const levelIndex = allapot.sorrend[allapot.kor];
  const level = levels[levelIndex];

  const indices = kever([0,1]);
  const urlA = level.opciok[indices[0]];
  const urlB = level.opciok[indices[1]];
  kepa.removeAttribute('src');
  kepb.removeAttribute('src');
  kepa.alt = `${level.cimke} bal opció`;
  kepb.alt = `${level.cimke} jobb opció`;

  kartyaa.dataset.correct = String(indices[0] === level.helyes);
  kartyab.dataset.correct = String(indices[1] === level.helyes);

  allapot.valasztott = null;
  allapot.zarolt = false;
  allapot.atugras = false;
  visszajelzesEl.textContent = '';
  visszajelzesEl.className = 'feedback';
  kartyaa.disabled = true;
  kartyab.disabled = true;
  kartyaa.classList.remove('correct','wrong');
  kartyab.classList.remove('correct','wrong');
  kovGomb.disabled = true;

  korEl.textContent = String(allapot.kor + 1);
  const progress = (allapot.kor / levels.length) * 100;
  haladasEl.style.width = `${progress}%`;

  visszajelzesEl.textContent = 'Betöltés...';
  Promise.all([
    kepBetolt(urlA),
    kepBetolt(urlB)
  ])
  .then(() => {
    kepa.src = urlA;
    kepb.src = urlB;
    visszajelzesEl.textContent = '';
    kartyaa.disabled = false;
    kartyab.disabled = false;
  })
}

function valaszt(choiceIdx) {
  if (allapot.zarolt) return;
  allapot.zarolt = true;
  allapot.valasztott = choiceIdx;

  const valasztottKartya = choiceIdx === 0 ? kartyaa : kartyab;
  const masikKartya = choiceIdx === 0 ? kartyab : kartyaa;

  const helyes = valasztottKartya.dataset.correct === 'true';
  if (helyes) {
    allapot.pont += 1;
    pontEl.textContent = String(allapot.pont);
    valasztottKartya.classList.add('correct');
    visszajelzesEl.textContent = 'Helyes válasz';
    visszajelzesEl.classList.add('ok');
  } else {
    valasztottKartya.classList.add('wrong');
    masikKartya.classList.toggle('correct', masikKartya.dataset.correct === 'true');
    visszajelzesEl.textContent = 'Rossz Válasz';
    visszajelzesEl.classList.add('err');
  }

  kartyaa.disabled = true;
  kartyab.disabled = true;
  kovGomb.disabled = false;
}

function tovabb() {
  const total = aktualisSzintek().length;
  allapot.kor = korlat(allapot.kor + 1, 0, total);

  const progress = (allapot.kor / total) * 100;
  haladasEl.style.width = `${progress}%`;

  if (allapot.kor >= total) {
    visszajelzesEl.textContent = `Vége! Pontszám: ${allapot.pont}/${total}`;
    visszajelzesEl.className = 'feedback ok';
    kovGomb.disabled = true;
    ujraGomb.hidden = false;
    return;
  }

  korBetolt();
}

kartyaa.addEventListener('click', () => valaszt(0));
kartyab.addEventListener('click', () => valaszt(1));
kovGomb.addEventListener('click', tovabb);
ujraGomb.addEventListener('click', () => jatekIndit());

window.addEventListener('DOMContentLoaded', () => {
  if (modAblak) {
    modAblakMegnyit();
    const gombok = modAblak.querySelectorAll('.mode-btn');
    gombok.forEach(btn => {
      btn.addEventListener('click', () => {
        const diff = btn.getAttribute('data-diff') || 'konnyu';
        modAblakZar();
        jatekIndit(diff);
      });
    });
  } else {
    jatekIndit('konnyu');
  }
  if (nehezsegSelect) {
    nehezsegSelect.addEventListener('change', (e) => {
      const value = e.target.value;
      jatekIndit(value);
    });
  }
  if (modGomb) {
    modGomb.addEventListener('click', () => {
      modAblakMegnyit();
    });
  }
});

function kepBetolt(url, timeoutMs = 6000) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const to = setTimeout(() => {
      tisztit();
      reject(new Error('timeout'));
    }, timeoutMs);
    function tisztit() {
      clearTimeout(to);
      img.onload = null;
      img.onerror = null;
    }
    img.onload = () => { tisztit(); resolve(true); };
    img.onerror = () => { tisztit(); reject(new Error('error')); };
    img.src = url;
  });
}

function modAblakMegnyit() { modAblak.classList.add('open'); }
function modAblakZar() { modAblak.classList.remove('open'); }

function ervenyesSzint(item) {
  if (!item || typeof item !== 'object') return false;
  if (typeof item.cimke !== 'string') return false;
  if (!Array.isArray(item.opciok) || item.opciok.length !== 2) return false;
  if (![0,1].includes(item.helyes)) return false;
  if (!item.opciok.every(u => typeof u === 'string' && u.length > 0)) return false;
  return true;
}
