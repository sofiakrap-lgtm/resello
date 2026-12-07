/* Resella: "Tulossa pian" -näkymä koko sivun päälle.
   Päälle/pois: muuta TULOSSA_PAALLA. Esikatselu ohi näkymän: lisää osoitteeseen ?esikatselu=1
   (muistetaan tässä selaimessa, poisto ?esikatselu=0). Odotuslista ja tietosuoja/ehdot eivät lataa tätä tiedostoa. */
(function () {
  var TULOSSA_PAALLA = false;
  if (!TULOSSA_PAALLA) return;

  var KEY = 'rs-esikatselu';
  try {
    var q = new URLSearchParams(location.search).get('esikatselu');
    if (q === '1') localStorage.setItem(KEY, '1');
    if (q === '0') localStorage.removeItem(KEY);
    if (localStorage.getItem(KEY) === '1') return;
  } catch (e) {}

  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var t = en ? {
    h: 'Coming soon.',
    p: 'A point of sale system for self-service flea markets, and an app that brings every find into one search. Join the waitlist and you will hear first.',
    b: 'Join the waitlist', bh: 'waitlist.html',
    priv: 'Privacy', privh: 'privacy.html', ck: 'Cookie settings'
  } : {
    h: 'Tulossa pian.',
    p: 'Kassajärjestelmä itsepalvelukirppiksille ja sovellus, joka tuo löydöt yhteen hakuun. Liity odotuslistalle, niin kuulet ensimmäisenä.',
    b: 'Liity odotuslistalle', bh: 'odotuslista.html',
    priv: 'Tietosuoja', privh: 'tietosuoja.html', ck: 'Evästeasetukset'
  };

  var css =
    'html.rs-tp,html.rs-tp body{overflow:hidden!important;height:100%;background:#ECECDC}' +
    'html.rs-tp body>*:not(.rs-tp-wrap):not(.rs-ck){display:none!important}' +
    '.rs-tp-wrap{position:fixed;inset:0;z-index:199;background:#ECECDC;color:#3E2520;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;padding:clamp(20px,4.4vw,63px);box-sizing:border-box;text-align:center;font-family:"Inter Tight",Arial,sans-serif;overflow:auto}' +
    '.rs-tp-logo{width:clamp(120px,16vw,180px);height:auto}' +
    '.rs-tp-h{margin:0;font-weight:600;font-size:clamp(40px,17.71px + 5.714vw,100px);line-height:.95;letter-spacing:-.035em;text-wrap:balance}' +
    '.rs-tp-p{margin:0;max-width:460px;font-weight:400;font-size:clamp(16px,1.4vw,20px);line-height:1.4;color:#6E5E56}' +
    '.rs-tp-btn{display:inline-block;padding:12px 26px;border-radius:999px;background:#3E2520;color:#ECECDC;font:600 17px/1.2 "Inter Tight",Arial,sans-serif;letter-spacing:-.2px;text-decoration:none;transition:background-color 200ms cubic-bezier(.45,0,.55,1),color 200ms cubic-bezier(.45,0,.55,1)}' +
    '.rs-tp-btn:hover{background:#C5D0D3;color:#3E2520}' +
    '.rs-tp-btn:focus-visible,.rs-tp-links a:focus-visible,.rs-tp-links button:focus-visible{outline:2px solid #3A4961;outline-offset:2px}' +
    '.rs-tp-links{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 20px;font-size:13px;color:#6E5E56}' +
    '.rs-tp-links a,.rs-tp-links button{color:inherit;font:inherit;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:3px}' +
    '@media (prefers-reduced-motion:reduce){.rs-tp-btn{transition:none}}';

  var st = document.createElement('style');
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);
  document.documentElement.classList.add('rs-tp');

  function build() {
    if (document.querySelector('.rs-tp-wrap')) return;
    var w = document.createElement('div');
    w.className = 'rs-tp-wrap';
    w.setAttribute('role', 'dialog');
    w.setAttribute('aria-modal', 'true');
    w.setAttribute('aria-labelledby', 'rs-tp-h');
    w.innerHTML =
      '<img class="rs-tp-logo" src="assets/logot/ReSella_paalogo_pysty_ruskea.svg" alt="Resella">' +
      '<h1 class="rs-tp-h" id="rs-tp-h">' + t.h + '</h1>' +
      '<p class="rs-tp-p">' + t.p + '</p>' +
      '<a class="rs-tp-btn" href="' + t.bh + '">' + t.b + '</a>' +
      '<div class="rs-tp-links"><a href="mailto:info@resella.fi">info@resella.fi</a>' +
      '<a href="' + t.privh + '">' + t.priv + '</a>' +
      '<button type="button" data-evasteet>' + t.ck + '</button></div>';
    document.body.appendChild(w);
    // Sivun muu sisältö pois ruudunlukijoilta ja näppäimistöltä
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el !== w && !/rs-ck/.test(el.className || '')) el.setAttribute('inert', '');
    });
  }
  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();
