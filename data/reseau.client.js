/* Couche commune des vitrines de nic01asFr.
 * Une vitrine l'inclut d'une ligne :
 *   <script src="https://nic01asfr.github.io/reseau.js" data-projet="SLUG" defer></script>
 * Elle lit api/reseau.json sur le hub et ajoute à la page :
 *   - un bandeau qui renvoie au hub et à la fiche du projet ;
 *   - un bloc « Dans le même ensemble » : les relations documentées du projet,
 *     puis les projets de sa famille sur le hub, présentés comme tels ;
 *   - une donnée structurée (JSON-LD) qui rattache la page au site du hub.
 * Aucun autre rapprochement. Si le hub ne répond pas, la page reste telle quelle. */
(function () {
  var script = document.currentScript || document.querySelector('script[data-projet]');
  if (!script) return;
  var slug = script.getAttribute('data-projet');
  var base = new URL('./', script.src).href;
  var en = /^en/i.test(document.documentElement.lang || '');
  var lg = en ? 'en' : 'fr';
  var T = en
    ? { hub: 'All projects by nic01asFr', fiche: 'Project record', ens: 'In the same set', fam: 'Documented relations, then the family on the hub', tout: 'See all projects' }
    : { hub: 'Tous les projets de nic01asFr', fiche: 'Fiche du projet', ens: 'Dans le même ensemble', fam: 'Relations documentées, puis la famille sur le hub', tout: 'Voir tous les projets' };

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    (kids || []).forEach(function (c) { n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  function style() {
    var css = '.nfr-bar{font:13px/1.4 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:#f3f5f7;color:#2a3138;border-bottom:1px solid #dde3e8;padding:7px 16px;display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center}'
      + '.nfr-bar a{color:inherit;text-decoration:none;font-weight:600}.nfr-bar a:hover,.nfr-bar a:focus{text-decoration:underline}.nfr-bar .nfr-sep{opacity:.45}'
      + '.nfr-ens{font:15px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;max-width:1040px;margin:48px auto 24px;padding:0 20px;color:inherit}'
      + '.nfr-ens h2{font-size:1.25em;margin:0 0 4px}.nfr-ens .nfr-sous{margin:0 0 16px;opacity:.75;font-size:.92em}'
      + '.nfr-ens ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}'
      + '.nfr-ens li{border:1px solid rgba(127,127,127,.3);border-radius:10px;padding:12px 14px}.nfr-ens li a{font-weight:600}'
      + '.nfr-ens .nfr-rel{display:block;font-size:.78em;text-transform:uppercase;letter-spacing:.04em;opacity:.7;margin-bottom:2px}'
      + '.nfr-ens p{margin:4px 0 0;font-size:.92em;opacity:.85}.nfr-ens .nfr-tout{margin-top:14px;font-weight:600}'
      + '@media (prefers-color-scheme:dark){.nfr-bar{background:#1b2024;color:#d7dde2;border-color:#2c343a}}';
    document.head.appendChild(el('style', {}, [css]));
  }
  function lien(p) { return p.vitrine || (p.fiche && p.fiche[lg]) || p.depot; }

  function poser(R) {
    var moi = null;
    R.projets.forEach(function (p) { if (p.slug === slug) moi = p; });
    if (!moi) return;
    var hub = R.hub + (en ? 'en/' : '');
    style();

    var bar = el('nav', { 'class': 'nfr-bar', 'aria-label': 'nic01asFr' }, [
      el('a', { href: hub }, ['nic01asFr']), el('span', { 'class': 'nfr-sep', 'aria-hidden': 'true' }, ['/']),
      el('a', { href: moi.fiche[lg] }, [T.fiche]), el('span', { 'class': 'nfr-sep', 'aria-hidden': 'true' }, ['·']),
      el('a', { href: hub + 'projets/' }, [T.hub])
    ]);
    document.body.insertBefore(bar, document.body.firstChild);

    var par = {}; R.projets.forEach(function (p) { par[p.slug] = p; });
    var vus = {}; vus[slug] = 1;
    var items = [];
    (moi.relations || []).forEach(function (r) {
      var c = par[r.cible]; if (!c || vus[c.slug]) return; vus[c.slug] = 1;
      items.push({ p: c, rel: (R.relations_types[r.type] || {})[lg] || '' });
    });
    R.projets.forEach(function (p) {
      if (vus[p.slug] || p.famille !== moi.famille || items.length >= 6) return; vus[p.slug] = 1;
      items.push({ p: p, rel: '' });
    });
    if (items.length) {
      var fam = (R.familles[moi.famille] || {})[lg] || '';
      var ul = el('ul', {}, items.map(function (it) {
        return el('li', {}, [
          it.rel ? el('span', { 'class': 'nfr-rel' }, [it.rel]) : '',
          el('a', { href: lien(it.p) }, [it.p.nom]),
          el('p', {}, [it.p.court[lg] || ''])
        ].filter(Boolean));
      }));
      var sec = el('section', { 'class': 'nfr-ens', 'aria-labelledby': 'nfr-ens-t' }, [
        el('h2', { id: 'nfr-ens-t' }, [T.ens]),
        el('p', { 'class': 'nfr-sous' }, [T.fam + (fam ? ' · ' + fam : '')]),
        ul,
        el('p', { 'class': 'nfr-tout' }, [el('a', { href: hub + 'projets/' }, [T.tout + ' →'])])
      ]);
      var pied = document.querySelector('footer');
      if (pied && pied.parentNode) pied.parentNode.insertBefore(sec, pied); else document.body.appendChild(sec);
    }

    var ld = { '@context': 'https://schema.org', '@type': 'WebPage', url: location.href.split('#')[0],
      isPartOf: { '@type': 'WebSite', name: 'nic01asFr', url: R.hub },
      about: { '@type': 'SoftwareApplication', name: moi.nom, url: moi.fiche[lg], codeRepository: moi.depot } };
    document.head.appendChild(el('script', { type: 'application/ld+json' }, [JSON.stringify(ld)]));
  }

  fetch(base + 'api/reseau.json').then(function (r) { return r.ok ? r.json() : null; }).then(function (R) { if (R) poser(R); }).catch(function () {});
})();
