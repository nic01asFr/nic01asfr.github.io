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
    // Couleurs : celles de la page hôte si elle sert le thème maison (--kit-*), sinon un gris neutre qui suit son texte.
    // Planchers : texte >= 14 px, cibles >= 44 px, focus visible.
    var css = '.nfr-bar{font-size:14px;line-height:1.4;font-family:inherit;background:var(--kit-surface,color-mix(in srgb,currentColor 7%,transparent));color:inherit;border-bottom:1px solid var(--kit-bord,color-mix(in srgb,currentColor 22%,transparent));padding:0 16px;display:flex;flex-wrap:wrap;gap:0 12px;align-items:center;min-height:44px}'
      + '.nfr-bar a{color:inherit;text-decoration:none;font-weight:700;display:inline-flex;align-items:center;min-height:44px}.nfr-bar a:hover,.nfr-bar a:focus-visible{text-decoration:underline;text-underline-offset:3px}.nfr-bar .nfr-sep{opacity:.55}'
      + '.nfr-bar a:focus-visible,.nfr-ens a:focus-visible{outline:3px solid var(--kit-focus,currentColor);outline-offset:2px}'
      + '.nfr-ens{font-size:16px;line-height:1.55;font-family:inherit;max-width:1040px;margin:48px auto 24px;padding:0 20px;color:inherit}'
      + '.nfr-ens h2{font-size:22px;margin:0 0 4px}.nfr-ens .nfr-sous{margin:0 0 16px;opacity:.8;font-size:14px}'
      + '.nfr-ens ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}'
      + '.nfr-ens li{border:1px solid var(--kit-bord,color-mix(in srgb,currentColor 25%,transparent));border-radius:4px;padding:12px 14px}.nfr-ens li a{font-weight:700;color:var(--kit-accent,inherit);display:inline-flex;align-items:center;min-height:44px}'
      + '.nfr-ens .nfr-rel{display:block;font-size:14px;opacity:.8;margin-bottom:2px}'
      + '.nfr-ens p{margin:4px 0 0;font-size:14px;opacity:.9}.nfr-ens .nfr-tout{margin-top:14px;font-weight:700}.nfr-ens .nfr-tout a{display:inline-flex;align-items:center;min-height:44px}';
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
