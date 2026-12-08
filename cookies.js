/* La Clé d’Orfèvre — choix des cookies (règles CNIL) et balise Google G-QH8DDCKHYG (Google Analytics, reliée à Google Ads).
   Mode Consentement « de base » : rien n'est chargé chez Google tant que le visiteur n'a pas accepté.
   Choix (accord ou refus) gardé 6 mois dans le navigateur, puis redemandé. Lien « Gérer les cookies » en bas de chaque page.
   Une fois accepté, chaque appui sur Appeler, SMS, WhatsApp ou l'envoi du devis est compté (événement « contact »). */
(function () {
  'use strict';
  var ID = 'G-QH8DDCKHYG';
  var CLE = 'acsd-cookies';
  var VERSION = 1;
  var SIX_MOIS = 182 * 24 * 3600 * 1000;
  var charge = false;                       // balise Google chargée dans cette page
  var actuel = { stats: false, pub: false }; // accord appliqué dans cette page

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
  });

  function lire() {
    try {
      var c = JSON.parse(window.localStorage.getItem(CLE));
      if (c && c.v === VERSION && Date.now() - c.t < SIX_MOIS) return c;
    } catch (e) {}
    return null;
  }

  function garder(stats, pub) {
    var c = { v: VERSION, t: Date.now(), stats: !!stats, pub: !!pub };
    try { window.localStorage.setItem(CLE, JSON.stringify(c)); } catch (e) {}
    return c;
  }

  // Supprime les cookies Google déjà déposés (retrait de l'accord). Renvoie true s'il y en avait.
  function effacer(motif) {
    var hote = location.hostname;
    var domaines = ['', hote, '.' + hote, '.' + hote.replace(/^www\./, '')];
    var trouve = false;
    document.cookie.split(';').forEach(function (morceau) {
      var nom = morceau.split('=')[0].trim();
      if (!motif.test(nom)) return;
      trouve = true;
      domaines.forEach(function (d) {
        document.cookie = nom + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
    return trouve;
  }

  function appliquer(c) {
    if (!c.stats && !c.pub) return;
    gtag('consent', 'update', {
      analytics_storage: c.stats ? 'granted' : 'denied',
      ad_storage: c.pub ? 'granted' : 'denied',
      ad_user_data: c.pub ? 'granted' : 'denied',
      ad_personalization: 'denied'
    });
    gtag('set', 'ads_data_redaction', !c.pub);
    actuel = { stats: c.stats, pub: c.pub };
    if (charge) return;
    charge = true;
    gtag('js', new Date());
    gtag('config', ID, {
      cookie_expires: 34128000,             // 13 mois
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  function choisir(stats, pub) {
    var c = garder(stats, pub);
    fermer();
    if (!c.stats) effacer(/^_ga/);
    if (!c.pub) effacer(/^(_gcl|_gac)/);
    // Accord retiré alors que la balise tourne déjà : on recharge la page pour l'arrêter.
    if (charge && ((actuel.stats && !c.stats) || (actuel.pub && !c.pub))) {
      location.reload();
      return;
    }
    appliquer(c);
  }

  // ---------- Bandeau ----------
  var CSS =
    '#ck{position:fixed;left:0;right:0;bottom:58px;z-index:90;padding:0 10px 10px;font-family:var(--texte,"Karla",system-ui,sans-serif)}' +
    '@media(min-width:760px){#ck{bottom:16px;padding:0 16px}}' +
    '#ck .ck-in{max-width:680px;margin:0 auto;background:#0F1E3D;color:#fff;border:2px solid #A9801F;border-radius:14px;padding:16px 16px 10px;box-shadow:0 10px 30px rgba(15,30,61,.35);max-height:calc(100vh - 90px);overflow:auto}' +
    '#ck .ck-t{font-family:var(--titre,"Archivo",system-ui,sans-serif);font-weight:800;color:#E2BE62;font-size:18px;line-height:1.3;margin:0 0 6px}' +
    '#ck .ck-p,#ck .ck-n,#ck .ck-l{font-size:15px;line-height:1.5;font-weight:500;color:#fff;margin:0 0 12px}' +
    '#ck .ck-l{display:flex;gap:10px;align-items:flex-start;cursor:pointer}' +
    '#ck .ck-l input{width:20px;height:20px;margin-top:2px;flex:none;accent-color:#E2BE62;cursor:pointer}' +
    '#ck .ck-l b,#ck .ck-n b{color:#E2BE62}' +
    '#ck .ck-bt{display:flex;gap:10px}' +
    '#ck .ck-b{flex:1;min-height:46px;border:0;border-radius:10px;background:#E2BE62;color:#0F1E3D;font-family:var(--titre,"Archivo",system-ui,sans-serif);font-weight:800;font-size:16px;line-height:1.2;padding:10px 12px;cursor:pointer}' +
    '#ck .ck-b.ck-ok{display:block;width:100%;margin:0 0 10px;background:#fff}' +
    '#ck .ck-lien{display:block;margin:8px auto 0;background:none;border:0;padding:6px;color:#E2BE62;font:inherit;font-size:15px;font-weight:700;text-decoration:underline;cursor:pointer}' +
    '#ck[hidden],#ck [hidden]{display:none!important}' +
    '.ck-gerer{background:none;border:0;padding:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}' +
    '@media print{#ck{display:none}}';

  var N = ' '; // espace insécable (typographie française)
  var HTML =
    '<div class="ck-in">' +
      '<p class="ck-t">Cookies</p>' +
      '<p class="ck-p">Avec votre accord, La Clé d’Orfèvre utilise des cookies de Google (Analytics et Ads) pour compter les visites du site et savoir si ses annonces amènent des appels ou des messages. Pas de publicité ciblée. Choix gardé 6' + N + 'mois, modifiable à tout moment via «' + N + 'Gérer les cookies' + N + '» en bas de page.</p>' +
      '<div class="ck-det" hidden>' +
        '<label class="ck-l"><input type="checkbox" id="ck-stats"><span><b>Statistiques de visite</b> (Google Analytics)' + N + ': visiteurs, pages vues, provenance des visites. Cookies _ga, 13' + N + 'mois.</span></label>' +
        '<label class="ck-l"><input type="checkbox" id="ck-pub"><span><b>Mesure des annonces</b> (Google Ads)' + N + ': savoir si une visite venue d\'une annonce Google se termine par un appel, un SMS, un WhatsApp ou un devis. Cookies _gcl, 90' + N + 'jours.</span></label>' +
        '<p class="ck-n"><b>Partenaire' + N + ':</b> Google Ireland Limited (données pouvant être traitées aux États-Unis par Google LLC, cadre «' + N + 'Data Privacy Framework' + N + '»). Choix gardé 6' + N + 'mois. Refuser n\'empêche pas d\'utiliser le site ni d\'appeler.</p>' +
        '<button type="button" class="ck-b ck-ok" data-ck="perso">Enregistrer mes choix</button>' +
      '</div>' +
      '<div class="ck-bt">' +
        '<button type="button" class="ck-b" data-ck="non">Tout refuser</button>' +
        '<button type="button" class="ck-b" data-ck="oui">Tout accepter</button>' +
      '</div>' +
      '<button type="button" class="ck-lien" data-ck="det" aria-expanded="false">Personnaliser</button>' +
    '</div>';

  var boite = null;
  var styleMis = false;

  function style() {
    if (styleMis) return;
    styleMis = true;
    var st = document.createElement('style');
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  function construire() {
    if (boite) return;
    style();
    boite = document.createElement('div');
    boite.id = 'ck';
    boite.setAttribute('role', 'region');
    boite.setAttribute('aria-label', 'Choix des cookies');
    boite.setAttribute('data-nosnippet', '');
    boite.innerHTML = HTML;
    boite.hidden = true;
    document.body.appendChild(boite);
    boite.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-ck]') : null;
      if (!b) return;
      var quoi = b.getAttribute('data-ck');
      if (quoi === 'oui') choisir(true, true);
      else if (quoi === 'non') choisir(false, false);
      else if (quoi === 'perso') choisir(document.getElementById('ck-stats').checked, document.getElementById('ck-pub').checked);
      else if (quoi === 'det') detail(true);
    });
  }

  function detail(ouvert) {
    boite.querySelector('.ck-p').hidden = ouvert;
    boite.querySelector('.ck-det').hidden = !ouvert;
    boite.querySelector('[data-ck="det"]').hidden = ouvert;
    boite.querySelector('[data-ck="det"]').setAttribute('aria-expanded', ouvert ? 'true' : 'false');
  }

  function ouvrir(avecDetail) {
    construire();
    var c = lire() || { stats: false, pub: false };
    document.getElementById('ck-stats').checked = !!c.stats;
    document.getElementById('ck-pub').checked = !!c.pub;
    detail(!!avecDetail);
    boite.hidden = false;
  }

  function fermer() {
    if (boite) boite.hidden = true;
  }

  function lienPied() {
    var bas = document.querySelectorAll('footer .bas');
    for (var i = 0; i < bas.length; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'ck-gerer';
      b.textContent = 'Gérer les cookies';
      b.addEventListener('click', function () { ouvrir(true); });
      bas[i].appendChild(document.createTextNode(' · '));
      bas[i].appendChild(b);
    }
  }

  // ---------- Contacts comptés (seulement après accord) ----------
  function moyen(a) {
    var h = (a.getAttribute('href') || '').toLowerCase();
    if (h.indexOf('tel:') === 0) return 'appel';
    if (h.indexOf('sms:') === 0) return 'sms';
    if (h.indexOf('wa.me/') > -1) return 'whatsapp';
    return null;
  }

  document.addEventListener('click', function (e) {
    if (!charge || !e.target.closest) return;
    var a = e.target.closest('a[href]');
    if (a) {
      var m = moyen(a);
      if (m) gtag('event', 'contact', { moyen: m });
      return;
    }
    if (e.target.closest('#btn-mail')) gtag('event', 'contact', { moyen: 'devis_mail' });
  }, true);

  document.addEventListener('submit', function (e) {
    if (charge && e.target && e.target.id === 'form-devis') gtag('event', 'contact', { moyen: 'devis_sms' });
  }, true);

  // ---------- Démarrage ----------
  function demarrer() {
    style();
    lienPied();
    var c = lire();
    if (c) appliquer(c);
    else ouvrir(false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
