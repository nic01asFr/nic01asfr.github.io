#!/usr/bin/env node
// Générateur unique du hub. Usage : node generate.mjs [--check] [--preview]
//   --preview : liens vers .../index.html (pour un hébergement qui ne sert pas les dossiers)
import fs from 'node:fs';
import path from 'node:path';
import { SITE } from './data/site.mjs';
import { projets as tous, archive2021 } from './data/projets.mjs';
import { DONNEES_AU } from './data/projets.mjs';
import { details } from './data/details.mjs';
import { PASSERELLE } from './data/passerelle.mjs';
import { MCP } from './data/mcp.mjs';
import { PRODUITS, OUTILS } from './data/outils.mjs';
import { COMPRENDRE } from './data/comprendre.mjs';
import { RECIT, THEMES } from './data/recit.mjs';
import { WIDGETS } from './data/widgets.mjs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { BESOINS } from './data/besoins.mjs';
import { verifierTexte as verifierDS } from './ds/verifier.mjs';

const OUT = path.resolve('out');
const PREVIEW = process.argv.includes('--preview');
const CHECK_ONLY = process.argv.includes('--check');
const RESEAU = process.argv.includes('--reseau'); // découvre ce que publie chaque vitrine (construction en ligne)
const LANGS = ['fr', 'en'];
const L = (o, lang) => (o && typeof o === 'object' && lang in o ? o[lang] : o);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const projets = tous.filter(p => !p.masque); // fiches masquées : gardées dans les données, hors du site
for (const p of projets) p.d = details[p.slug] || null;
const bySlug = Object.fromEntries(projets.map(p => [p.slug, p]));

// ───────── 1. Garde-fous ─────────
// Noms tenus hors du site public. Seules leurs empreintes SHA-256 figurent ici : les interdire
// ne doit pas les publier. Un terme est cherché comme sous-chaîne (sous) ou comme mot entier (mot).
const EMPREINTES = {
  donnees: { sous: ["88c24b9660b5dd0a79a7207da31bb6aaa3d69ff2b80bb063b6e0a3847cd84206", "fe6752aae628051f16eaa8157c457e47a29daceb73a4e1500f2596cf49916de6", "9d96d9d5b1addd7e7e6119a23b1e5b5f68545312bfecb21d1cdc6af22b8628b8", "d4dbc9f10f11a00080782c0625dece888e0f3a6917c6a8d50976ce58016daae1", "ee687fb3f91f41511dd0ec38c2a575380d4e06872309f20ff63904f781505e1b"] },
  sortie: { sous: ["88c24b9660b5dd0a79a7207da31bb6aaa3d69ff2b80bb063b6e0a3847cd84206", "fe6752aae628051f16eaa8157c457e47a29daceb73a4e1500f2596cf49916de6", "9d96d9d5b1addd7e7e6119a23b1e5b5f68545312bfecb21d1cdc6af22b8628b8", "d4dbc9f10f11a00080782c0625dece888e0f3a6917c6a8d50976ce58016daae1", "ee687fb3f91f41511dd0ec38c2a575380d4e06872309f20ff63904f781505e1b", "8e77830fd41d849e33630e82cccd9ae4d9729e9649a0d541bba83e0af1776ee2"], mot: ["72d0166b5707d129dc321e56692fe454c034552ee9e2b38f5a7f1c1306a632ea"] },
};
const sha = m => createHash('sha256').update(m).digest('hex');
function termeInterdit(texte, regle) {
  const sous = new Set(regle.sous || []), mot = new Set(regle.mot || []);
  const tailles = [6, 9, 10];
  const mots = new Set(texte.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[a-z0-9]+/g) || []);
  for (const m of mots) {
    if (mot.has(sha(m))) return sha(m).slice(0, 8);
    for (const n of tailles) for (let i = 0; i + n <= m.length; i++) { const e = sha(m.slice(i, i + n)); if (sous.has(e)) return e.slice(0, 8); }
  }
  return null;
}
function verifier() {
  const erreurs = [];
  const texte = JSON.stringify({ SITE, projets, archive2021 });
  { const e = termeInterdit(texte, EMPREINTES.donnees); if (e) erreurs.push(`terme interdit dans les données (empreinte ${e})`); }
  for (const p of projets) {
    for (const k of ['slug', 'nom', 'depot', 'statut', 'axe', 'court']) if (!p[k]) erreurs.push(`${p.slug || '?'} : champ manquant ${k}`);
    if (!('licence' in p)) erreurs.push(`${p.slug} : licence absente (mettre null si inconnue)`);
    for (const l of LANGS) if (!p.court?.[l]) erreurs.push(`${p.slug} : court.${l} manquant`);
    if (p.page) {
      for (const l of LANGS) {
        if (!p.resume?.[l]) erreurs.push(`${p.slug} : resume.${l} manquant`);
        if (!p.points?.[l]?.length) erreurs.push(`${p.slug} : points.${l} manquants`);
        if ((p.points?.[l]?.length || 0) !== (p.points?.fr?.length || 0)) erreurs.push(`${p.slug} : points fr/en désalignés`);
      }
      if (!p.maj) erreurs.push(`${p.slug} : maj manquante`);
    }
    if (p.statut === 'fork' && !p.upstream) erreurs.push(`${p.slug} : fork sans source`);
    for (const r of p.relations || []) if (r.cible && !bySlug[r.cible]) erreurs.push(`${p.slug} : relation vers inconnu ${r.cible}`);
  }
  for (const i of BESOINS.items) for (const s of (i.l || [])) if (!bySlug[s]) erreurs.push(`besoins : ${s} inconnu`);
  for (const k of ['ordre_services', 'ordre_bureaux']) for (const s of SITE.atelier[k]) if (!bySlug[s]) erreurs.push(`plateforme.${k} : ${s} inconnu`);
  for (const s of SITE.grist.ordre) if (!bySlug[s]) erreurs.push(`grist : ${s} inconnu`);
  return erreurs;
}
const APPS = new Set(); // fichiers servis depuis apps/
const VERIF_GOOGLE = 'google460b7ca3407239f9.html';
function auditSeo(f, c, erreurs) {
  if (!f.endsWith('.html') || f === '404.html' || f === VERIF_GOOGLE) return;
  const noindex = /name="robots" content="noindex"/.test(c);
  const h1 = (c.match(/<h1[ >]/g) || []).length; if (h1 !== 1) erreurs.push(`${f} : ${h1} balises h1`);
  const titre = (c.match(/<title>([^<]*)<\/title>/) || [])[1] || ''; if (!titre || titre.length > 70) erreurs.push(`${f} : titre absent ou > 70 (${titre.length})`);
  const desc = (c.match(/name="description" content="([^"]*)"/) || [])[1] || ''; if (desc.length < 40 || desc.length > 170) erreurs.push(`${f} : description hors 40–170 (${desc.length})`);
  if (!noindex && !/rel="canonical"/.test(c)) erreurs.push(`${f} : canonical absent`);
  if (!noindex && !/hreflang="fr"/.test(c)) erreurs.push(`${f} : hreflang absent`);
  for (const m of c.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { erreurs.push(`${f} : JSON-LD invalide`); } }
  if (/(projets|widgets)\/[^/]+\/index\.html$/.test(f) && !/"@type":"SoftwareApplication"/.test(c)) erreurs.push(`${f} : SoftwareApplication absent`);
}
function verifierSortie(fichiers) {
  const erreurs = [];
  for (const [f, c] of fichiers) {
    auditSeo(f, c, erreurs);
    if (/\.(html|txt|json|xml|md)$/.test(f) || (APPS.has(f) && typeof c === 'string')) { const e = termeInterdit(c, EMPREINTES.sortie); if (e) erreurs.push(`${f} : terme interdit (empreinte ${e})`); }
    // Planchers du thème maison : aucune couleur en dur, texte >= 14 px, pas d'emoji, pas de boîte native.
    if (/\.(html|css|js)$/.test(f) && !f.startsWith('ds/')) for (const e of verifierDS(String(c), f)) erreurs.push(`${f}:${e.n} : ${e.regle} (${e.detail})`);
    if (f.endsWith('.html')) {
      const ids = new Set([...c.matchAll(/ id="([^"]+)"/g)].map(m => m[1]));
      for (const m of c.matchAll(/href="#([^"]+)"/g)) if (!ids.has(m[1])) erreurs.push(`${f} : ancre #${m[1]} introuvable`);
      for (const m of c.matchAll(/href="((?:\.\.\/|[a-z0-9_.-]+\/)[^"#:]*)"/gi)) {
        const cible = path.posix.normalize(path.posix.join(path.posix.dirname(f), m[1]));
        const ok = fichiers.has(cible) || fichiers.has(path.posix.join(cible, 'index.html'));
        if (!ok) erreurs.push(`${f} : lien mort ${m[1]}`);
      }
    }
  }
  return erreurs;
}

// ───────── 2. Liens ─────────

// Repères technologiques : logos réels des technologies, monochromes (currentColor), mêmes tracés que les étiquettes de marque
// du thème maison (Grist : grist-core, Apache-2.0 ; MCP : simple-icons, CC0 ; SSPCloud : pictogramme propre).
// Un repère n'est posé que si la fiche du projet le nomme ; `tech_seul` limite la fiche aux technologies au cœur du service.
const TECH = {
  grist: { nom: 'Grist', re: /Grist/i, vb: '316 164 394 362', svg: '<g transform="matrix(2.2207784,0,0,2.2207784,176.539,6.0918981)"><g><g transform="matrix(1.22035,0,0,1.18387,65.308,-105.803)"><path fill="currentColor" d="m 142.043,150.384 -22.092,0 c -10.194,0 -18.47,8.531 -18.47,19.039 l 0,18.972 22.266,0 c 10.098,0 18.296,-8.451 18.296,-18.86 l 0,-19.151 z" /></g><g transform="matrix(-1.22035,0,0,1.18387,299.993,-105.803)"><path fill="currentColor" d="m 142.043,150.384 -22.092,0 c -10.194,0 -18.47,8.531 -18.47,19.039 l 0,18.972 22.266,0 c 10.098,0 18.296,-8.451 18.296,-18.86 l 0,-19.151 z" /></g><g transform="matrix(-1.22035,0,0,1.18387,237.493,-47.8026)"><path fill="currentColor" fill-opacity=".7" d="m 142.043,150.384 -22.092,0 c -10.194,0 -18.47,8.531 -18.47,19.039 l 0,18.972 22.266,0 c 10.098,0 18.296,-8.451 18.296,-18.86 l 0,-19.151 z" /></g><g transform="matrix(-1.22035,0,0,1.18387,237.493,10.1974)"><path fill="currentColor" fill-opacity=".7" d="m 142.043,150.384 -22.092,0 c -10.194,0 -18.47,8.531 -18.47,19.039 l 0,18.972 22.266,0 c 10.098,0 18.296,-8.451 18.296,-18.86 l 0,-19.151 z" /></g><g transform="matrix(-1.22035,0,0,1.18387,299.993,-47.8026)"><path fill="currentColor" fill-opacity=".38" d="m 142.043,150.384 -22.092,0 c -10.194,0 -18.47,8.531 -18.47,19.039 l 0,18.972 22.266,0 c 10.098,0 18.296,-8.451 18.296,-18.86 l 0,-19.151 z" /></g><g transform="matrix(1.22035,0,0,1.18387,65.308,-47.8026)"><path fill="currentColor" fill-opacity=".38" d="m 142.043,150.384 -22.092,0 c -10.194,0 -18.47,8.531 -18.47,19.039 l 0,18.972 22.266,0 c 10.098,0 18.296,-8.451 18.296,-18.86 l 0,-19.151 z" /></g><g transform="matrix(-1.22035,0,0,1.18387,299.993,10.1974)"><path fill="currentColor" fill-opacity=".38" d="m 142.043,150.384 -22.092,0 c -10.194,0 -18.47,8.531 -18.47,19.039 l 0,18.972 22.266,0 c 10.098,0 18.296,-8.451 18.296,-18.86 l 0,-19.151 z" /></g><g transform="matrix(1.22035,0,0,1.18387,65.308,10.1974)"><path fill="currentColor" fill-opacity=".38" d="m 142.043,150.384 -22.092,0 c -10.194,0 -18.47,8.531 -18.47,19.039 l 0,18.972 22.266,0 c 10.098,0 18.296,-8.451 18.296,-18.86 l 0,-19.151 z" /></g></g></g>' },
  sspcloud: { nom: 'SSPCloud', re: /SSPCloud|Onyxia/i, vb: '33 19 375 254', svg: '<g fill="currentColor"> <g> <path d="M232.743 88.7774L266.693 122.898C277.502 133.761 295.018 133.761 305.812 122.898L339.762 88.7774L286.253 35L232.743 88.7774Z" /> <path d="M106.253 88.7774L140.204 122.898C151.012 133.761 168.528 133.761 179.322 122.898L213.273 88.7774L159.763 35L106.253 88.7774Z" /> </g> <g> <path d="M43 152.331L76.9508 186.452C87.7594 197.314 105.275 197.314 116.069 186.452L150.02 152.331L96.5099 98.5537L43 152.331Z" /> <path d="M169.49 152.331L203.441 186.452C214.25 197.314 231.765 197.314 242.559 186.452L276.51 152.331L223 98.5537L169.49 152.331Z" /> <path d="M349.49 98.5537L295.98 152.331L329.931 186.452C340.74 197.314 358.256 197.314 369.049 186.452L403 152.331L349.49 98.5537Z" /> </g> <g> <path d="M106.253 215.9L140.204 250.02C151.012 260.883 168.528 260.883 179.322 250.02L213.273 215.9L159.763 162.123L106.253 215.9Z" /> <path d="M232.743 215.9L266.693 250.02C277.502 260.883 295.018 260.883 305.812 250.02L339.762 215.9L286.253 162.123L232.743 215.9Z" /> </g> </g>' },
  qgis: { nom: 'QGIS', re: /QGIS/, vb: '0 0 24 24', svg: '<path fill="currentColor" d="M12.879 13.006v3.65l-3.004-3.048v-3.495h3.582l2.852 2.893h-3.43zm10.886 7.606V24h-3.654l-5.73-5.9v-3.55h3.354l6.03 6.062zm-10.828-1.448l3.372 3.371c-1.309.442-2.557.726-4.325.726C5.136 23.26 0 18.243 0 11.565 0 4.92 5.136 0 11.984 0 18.864 0 24 4.952 24 11.565c0 2.12-.523 4.076-1.457 5.759l-3.625-3.725a8.393 8.393 0 0 0 .24-2.005c0-4.291-3.148-7.527-7.1-7.527-3.954 0-7.248 3.236-7.248 7.527s3.33 7.6 7.247 7.6c.548 0 .661.017.88-.03z"/>' },
  blender: { nom: 'Blender', re: /Blender/, vb: '0 0 24 24', svg: '<path fill="currentColor" d="M12.51 13.214c.046-.8.438-1.506 1.03-2.006a3.424 3.424 0 0 1 2.212-.79c.85 0 1.631.3 2.211.79.592.5.983 1.206 1.028 2.005.045.823-.285 1.586-.865 2.153a3.389 3.389 0 0 1-2.374.938 3.393 3.393 0 0 1-2.376-.938c-.58-.567-.91-1.33-.865-2.152M7.35 14.831c.006.314.106.922.256 1.398a7.372 7.372 0 0 0 1.593 2.757 8.227 8.227 0 0 0 2.787 2.001 8.947 8.947 0 0 0 3.66.76 8.964 8.964 0 0 0 3.657-.772 8.285 8.285 0 0 0 2.785-2.01 7.428 7.428 0 0 0 1.592-2.762 6.964 6.964 0 0 0 .25-3.074 7.123 7.123 0 0 0-1.016-2.779 7.764 7.764 0 0 0-1.852-2.043h.002L13.566 2.55l-.02-.015c-.492-.378-1.319-.376-1.86.002-.547.382-.609 1.015-.123 1.415l-.001.001 3.126 2.543-9.53.01h-.013c-.788.001-1.545.518-1.695 1.172-.154.665.38 1.217 1.2 1.22V8.9l4.83-.01-8.62 6.617-.034.025c-.813.622-1.075 1.658-.563 2.313.52.667 1.625.668 2.447.004L7.414 14s-.069.52-.063.831zm12.09 1.741c-.97.988-2.326 1.548-3.795 1.55-1.47.004-2.827-.552-3.797-1.538a4.51 4.51 0 0 1-1.036-1.622 4.282 4.282 0 0 1 .282-3.519 4.702 4.702 0 0 1 1.153-1.371c.942-.768 2.141-1.183 3.396-1.185 1.256-.002 2.455.41 3.398 1.175.48.391.87.854 1.152 1.367a4.28 4.28 0 0 1 .522 1.706 4.236 4.236 0 0 1-.239 1.811 4.54 4.54 0 0 1-1.035 1.626"/>' },
  n8n: { nom: 'n8n', re: /n8n/i, vb: '0 0 24 24', svg: '<path fill="currentColor" d="M4.8 16.8c.45 0 .6-.15.6-.6V15c0-1.8.6-2.4 2.4-2.4H9c1.8 0 2.4.6 2.4 2.4v1.2c0 .45.15.6.6.6s.6-.15.6-.6V15c0-1.8.6-2.4 2.4-2.4h1.2c1.8 0 2.4.6 2.4 2.4v1.2c0 .45.15.6.6.6s.6-.15.6-.6V15c0-1.8.6-2.4 2.4-2.4h1.2c.45 0 .6-.15.6-.6s-.15-.6-.6-.6h-1.2c-1.8 0-2.4-.6-2.4-2.4V7.8c0-.45-.15-.6-.6-.6s-.6.15-.6.6V9c0 1.8-.6 2.4-2.4 2.4H15c-1.8 0-2.4-.6-2.4-2.4V7.8c0-.45-.15-.6-.6-.6s-.6.15-.6.6V9c0 1.8-.6 2.4-2.4 2.4H7.8c-1.8 0-2.4-.6-2.4-2.4V7.8c0-.45-.15-.6-.6-.6s-.6.15-.6.6V9c0 1.8-.6 2.4-2.4 2.4H.6c-.45 0-.6.15-.6.6s.15.6.6.6h1.2c1.8 0 2.4.6 2.4 2.4v1.2c0 .45.15.6.6.6"/>' },
  github: { nom: 'GitHub', re: /GitHub/, vb: '0 0 24 24', svg: '<path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>' },
  claude: { nom: 'Claude', re: /Claude/, vb: '0 0 24 24', svg: '<path fill="currentColor" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/>' },
  docs: { nom: 'La Suite Docs', re: /La Suite Docs|suitenumerique/i, vb: '0 0 32 32', svg: '<path d="M21.6305 28.8312C22.7983 28.5038 23.9166 27.9062 24.6505 26.8503C25.3749 25.8163 25.5789 24.5047 25.5789 23.2425V4.75099C25.5789 4.42358 25.5611 4.09557 25.5216 3.77148C26.1016 3.99961 26.5486 4.37658 26.8626 4.90239C27.2331 5.50024 27.4184 6.28757 27.4184 7.26435V26.0464C27.4184 27.3684 27.0942 28.3578 26.4458 29.0146C25.7974 29.6714 24.8207 29.9998 23.5155 29.9998H16.4209C16.5889 29.9704 16.7574 29.9401 16.9262 29.909C18.4067 29.6444 19.9713 29.2854 21.6185 28.8346L21.6305 28.8312Z" fill="currentColor" /> <path fill-rule="evenodd" clip-rule="evenodd" d="M4.58203 25.655V6.8477C4.58203 5.70251 4.88938 4.83519 5.50408 4.24575C6.1272 3.65631 6.95242 3.33212 7.97972 3.27318C9.49542 3.18055 10.9311 3.05425 12.2868 2.89425C13.6425 2.72584 14.9393 2.53217 16.1771 2.31324C17.4234 2.0943 18.6359 1.85011 19.8148 1.58065C21.0274 1.29435 21.9578 1.4375 22.6062 2.0101C23.2546 2.58269 23.5788 3.49632 23.5788 4.75099V23.2425C23.5788 24.3456 23.3893 25.1666 23.0104 25.7055C22.6315 26.2529 21.9915 26.6528 21.0905 26.9054C19.4906 27.3433 17.9833 27.6886 16.5687 27.9412C15.154 28.2022 13.7731 28.4001 12.4258 28.5348C11.0785 28.6696 9.69751 28.7748 8.28286 28.8506C7.11241 28.918 6.20299 28.6738 5.5546 28.118C4.90622 27.5707 4.58203 26.7497 4.58203 25.655ZM9.20865 10.2624C11.0635 10.1444 12.7632 9.96305 14.3075 9.71831C14.6822 9.65722 15.0564 9.5936 15.4291 9.52759C15.8192 9.45851 16.1013 9.11859 16.1013 8.72337C16.1013 8.21154 15.638 7.82609 15.135 7.91189C14.846 7.96118 14.5555 8.00909 14.2635 8.05562C12.7346 8.29923 11.0452 8.47998 9.19523 8.5977C8.91819 8.61558 8.69776 8.70188 8.55608 8.87391C8.42209 9.03661 8.35645 9.23229 8.35645 9.45535C8.35645 9.68212 8.43296 9.87951 8.58568 10.0418L8.58783 10.0439C8.75336 10.2095 8.96369 10.2811 9.20865 10.2624ZM9.20801 14.456C11.0631 14.338 12.763 14.1566 14.3075 13.9119C15.8588 13.6589 17.3936 13.3638 18.9112 13.0266C19.2191 12.9581 19.4498 12.8503 19.5652 12.683C19.6786 12.5221 19.7347 12.3376 19.7347 12.1332C19.7347 11.9026 19.6469 11.704 19.476 11.5426C19.2921 11.3689 19.0348 11.3284 18.7304 11.3911L18.7285 11.3915C17.2823 11.7194 15.794 12.0053 14.2635 12.2492C12.7346 12.4928 11.0452 12.6735 9.19523 12.7913C8.91819 12.8091 8.69776 12.8954 8.55608 13.0675C8.42276 13.2294 8.35645 13.4205 8.35645 13.6363C8.35645 13.8703 8.43209 14.0723 8.58558 14.2354L8.59 14.2396C8.75499 14.3949 8.96316 14.4655 9.20551 14.4562L9.20801 14.456ZM9.20847 18.6494C11.0634 18.5229 12.7631 18.3374 14.3075 18.0927C15.8589 17.8482 17.3934 17.5573 18.9112 17.22C19.2199 17.1514 19.4508 17.0391 19.566 16.8627C19.6783 16.7029 19.7347 16.5233 19.7347 16.3266C19.7347 16.0961 19.6469 15.8974 19.476 15.7361C19.2921 15.5623 19.0348 15.5218 18.7304 15.5845L18.729 15.5848C17.2827 15.9043 15.7942 16.1861 14.2635 16.43C12.7345 16.6736 11.045 16.8586 9.19495 16.9847C8.91804 17.0026 8.69771 17.0889 8.55608 17.2609C8.42276 17.4228 8.35645 17.6139 8.35645 17.8297C8.35645 18.0637 8.43209 18.2658 8.58558 18.4289L8.59 18.433C8.75499 18.5883 8.96316 18.6589 9.20551 18.6496L9.20847 18.6494ZM14.3075 22.257C12.7632 22.5018 11.0635 22.6831 9.20867 22.8012C8.9637 22.8198 8.75337 22.7482 8.58783 22.5826L8.58572 22.5805C8.433 22.4182 8.35645 22.2208 8.35645 21.9941C8.35645 21.771 8.42209 21.5753 8.55608 21.4126C8.69776 21.2406 8.91827 21.1543 9.19531 21.1364C11.0453 21.0187 12.7346 20.838 14.2635 20.5943C14.5555 20.5478 14.846 20.4999 15.135 20.4506C15.638 20.3648 16.1013 20.7503 16.1013 21.2621C16.1013 21.6573 15.8192 21.9972 15.4291 22.0663C15.0564 22.1323 14.6822 22.1959 14.3075 22.257Z" fill="currentColor" />' },
  mcp: { nom: 'MCP', re: /\bMCP\b/i, vb: '0 0 24 24', svg: '<path fill="currentColor" d="M13.85 0a4.16 4.16 0 0 0-2.95 1.217L1.456 10.66a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l9.442-9.442a2.49 2.49 0 0 1 3.541 0 2.49 2.49 0 0 1 0 3.541L8.59 12.97l-.1.1a.835.835 0 0 0 0 1.18.835.835 0 0 0 1.18 0l.1-.098 7.03-7.034a2.49 2.49 0 0 1 3.542 0l.049.05a2.49 2.49 0 0 1 0 3.54l-8.54 8.54a1.96 1.96 0 0 0 0 2.755l1.753 1.753a.835.835 0 0 0 1.18 0 .835.835 0 0 0 0-1.18l-1.753-1.753a.266.266 0 0 1 0-.394l8.54-8.54a4.185 4.185 0 0 0 0-5.9l-.05-.05a4.16 4.16 0 0 0-2.95-1.218c-.2 0-.401.02-.6.048a4.17 4.17 0 0 0-1.17-3.552A4.16 4.16 0 0 0 13.85 0m0 3.333a.84.84 0 0 0-.59.245L6.275 10.56a4.186 4.186 0 0 0 0 5.902 4.186 4.186 0 0 0 5.902 0L19.16 9.48a.835.835 0 0 0 0-1.18.835.835 0 0 0-1.18 0l-6.985 6.984a2.49 2.49 0 0 1-3.54 0 2.49 2.49 0 0 1 0-3.54l6.983-6.985a.835.835 0 0 0 0-1.18.84.84 0 0 0-.59-.245"/>' },
};
const techDeTexte = s => Object.keys(TECH).filter(k => TECH[k].re.test(s || ''));
const techsProjet = p => p?.tech_seul ? [...new Set([...(p.tech || []), ...(p.famille === 'mcp' ? ['mcp'] : [])])] : p ? [...new Set([...(p.tech || []), ...techDeTexte([p.nom, p.court?.fr, p.resume?.fr, ...(p.points?.fr || [])].join(' ')), ...(p.famille === 'mcp' ? ['mcp'] : [])])] : [];
const techBadges = ks => ks.length ? `<span class="tks">${ks.map(k => `<span class="tk tk-${k}" title="${TECH[k].nom}">${TECH[k].img ? `<img src="${TECH[k].img}" width="16" height="16" alt="">` : `<svg viewBox="${TECH[k].vb || '0 0 22 22'}" width="16" height="16" aria-hidden="true">${TECH[k].svg}</svg>`}${TECH[k].nom}</span>`).join('')}</span>` : '';
const techsItem = i => [...new Set([...(i.p || []).flatMap(s => techsProjet(bySlug[s])), ...techDeTexte(i.fr)])];
const tkItem = i => techBadges(techsItem(i));
let _usedTech; const techsUtilisees = () => _usedTech ||= Object.keys(TECH).filter(k => k === 'grist' || k === 'sspcloud' || tous.some(p => !p.masque && techsProjet(p).includes(k)) || TECH[k].re.test(JSON.stringify([tous.filter(p => !p.masque).map(p => [p.nom, p.court, p.resume, p.points]), WIDGETS, BESOINS, RECIT])));
const legendeTech = lang => `<p class="legende">${lang === 'fr' ? 'Étiquettes :' : 'Key:'} ${techBadges(techsUtilisees())}</p>`;
function pageHref(from, lang, p) {
  const depth = from.path.split('/').filter(Boolean).length + (from.lang === 'en' ? 1 : 0);
  const prefix = '../'.repeat(depth);
  const base = prefix + (lang === 'en' ? 'en/' : '');
  if (!p) return PREVIEW ? base + 'index.html' : (base || './');
  if (/\.[a-z0-9]+$/.test(p)) return (/^llms/.test(p) ? base : prefix) + p;
  return base + p + (PREVIEW ? 'index.html' : '');
}
const abs = (lang, p) => SITE.url + '/' + (lang === 'en' ? 'en/' : '') + (p || '');

// ───────── 3. Gabarit ─────────
const CSS = fs.readFileSync(new URL('./data/hub.css', import.meta.url), 'utf8');
// Marque : carré à quatre briques, trois bleues, le coin au rouge de la marque.
const MARQUE = '<svg viewBox="0 0 20 20" width="22" height="22" aria-hidden="true"><rect x="1" y="1" width="8" height="8" rx="1.5" fill="var(--marque-coin)"/><rect x="11" y="1" width="8" height="8" rx="1.5" fill="var(--marque-principale)"/><rect x="1" y="11" width="8" height="8" rx="1.5" fill="var(--marque-principale)"/><rect x="11" y="11" width="8" height="8" rx="1.5" fill="var(--marque-principale)" opacity=".55"/></svg>';
// La marque d'un service : la même, son coin à la couleur du service (jeton --coin-<service>).
const marqueService = p => p.coin ? `<span class="marque-service" style="--coin-service:var(--coin-${p.coin})">${MARQUE}</span>` : '';
// Lien sortant : icône au trait plutôt qu'un caractère flèche.
const EXT = '<svg class="ext" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3H3v10h10v-3M9 3h4v4M13 3 7 9"/></svg>';

function titre(texte) {
  return texte.split('|').map((s, i) => `<span class="${i % 2 ? 'w' : 'd'}">${esc(s)}</span>`).join('');
}
function nettoyerTitre(t) { return t.replace(/\|/g, ''); }

function jsonld(page, extra) {
  return `<script type="application/ld+json">${JSON.stringify(extra).replace(/</g, '\\u003c')}</script>`;
}

function layout(page, { titre: t, desc, body, noindex, ld, extraHead = '' }) {
  const { lang } = page;
  const other = lang === 'fr' ? 'en' : 'fr';
  const u = k => L(SITE.ui[k], lang);
  const pied = SITE.nav.filter(n => n.sec).map(n => `<a href="${pageHref(page, lang, n.id + '/')}">${esc(L(n, lang))}</a>`).join(' · ');
  const nav = SITE.nav.filter(n => !n.sec).map(n => {
    const cur = [n.id, ...(n.aussi || [])].some(i => page.path.startsWith(i)) ? ' aria-current="page"' : '';
    return `<a href="${pageHref(page, lang, n.id + '/')}"${cur}>${esc(L(n, lang))}</a>`;
  }).join('');
  const canon = abs(lang, page.path);
  const alt = !noindex ? `
<link rel="alternate" hreflang="fr" href="${abs('fr', page.path)}"><link rel="alternate" hreflang="en" href="${abs('en', page.path)}"><link rel="alternate" hreflang="x-default" href="${abs('fr', page.path)}">` : '';
  return `<!doctype html>
<html lang="${lang}" data-pack="maison"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(t)}</title><meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canon}">`}${alt}
<meta property="og:title" content="${esc(t)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="${canon}">
<meta name="color-scheme" content="light dark"><meta name="theme-color" media="(prefers-color-scheme: light)" content="#FFFFFF"><meta name="theme-color" media="(prefers-color-scheme: dark)" content="#130E09">
<link rel="alternate" type="text/plain" href="${abs(lang, 'llms.txt')}" title="llms.txt">${extraHead}
<meta property="og:image" content="${SITE.url}/og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="nic01asFr"><meta name="twitter:card" content="summary_large_image"><meta property="og:locale" content="${lang === 'fr' ? 'fr_FR' : 'en_GB'}"><meta property="og:site_name" content="nic01asFr">
<link rel="preload" href="${pageHref(page, lang, 'ds/figtree-latin-wght-normal.woff2')}" as="font" type="font/woff2" crossorigin><link rel="preload" href="${pageHref(page, lang, 'ds/atkinson-hyperlegible-latin-400-normal.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${pageHref(page, lang, 'ds/maison.css')}"><style>${CSS}</style>${ld ? '\n' + jsonld(page, ld) : ''}</head>
<body><a class="skip" href="#contenu">${esc(u('skip'))}</a>
<header class="top"><div class="wrap"><a class="brand" href="${pageHref(page, lang, '')}">${MARQUE}<span>nic01asFr</span></a>
<nav aria-label="${lang === 'fr' ? 'Navigation principale' : 'Main navigation'}">${nav}<a class="lang" hreflang="${other}" lang="${other}" href="${pageHref(page, other, page.path)}">${esc(u('lang'))}</a></nav></div></header>
<main id="contenu">${body}</main>
<footer><div class="wrap"><p>${esc(u('pied'))}</p>
<nav aria-label="${lang === 'fr' ? 'Autres pages' : 'Other pages'}"><p>${pied}</p></nav>
<p><a href="${SITE.github}">GitHub</a> · <a href="${pageHref(page, lang, 'llms.txt')}">llms.txt</a> · <a href="${pageHref(page, lang, 'api/index.json')}">api/index.json</a> · ${esc(u('donnees'))} ${DONNEES_AU}</p></div></footer>
</body></html>`;
}

const clair = (page, c) => c.clair ? `<section aria-labelledby="clair"><div class="wrap"><h2 id="clair">${page.lang === 'fr' ? 'En clair' : 'In plain words'}</h2><p class="lead">${esc(L(c.clair, page.lang))}</p></div></section>` : '';
const hero = (page, c) => `<div class="hero"><div class="wrap">${c.eyebrow ? `<p class="eyebrow">${esc(L(c.eyebrow, page.lang))}</p>` : ''}<h1>${titre(L(c.h1, page.lang))}</h1><p class="lead">${esc(L(c.lead, page.lang))}</p>${c.extra || ''}</div></div>`;

const ETAT_LIB = {
  ok: { fr: 'À jour', en: 'Up to date' }, calme: { fr: 'Moins actif', en: 'Less active' },
  pause: { fr: 'En pause', en: 'Paused' }, wip: { fr: 'Non terminé', en: 'Unfinished' },
};
// État déduit de la seule date de dernière mise à jour (≤60 j, ≤180 j, au-delà) ; `p.etat = 'wip'` le force (déclaré par l'auteur).
function etatProjet(p) {
  const jours = Math.round((Date.parse(DONNEES_AU) - Date.parse(p.maj)) / 86400000);
  const cle = p.etat === 'wip' ? 'wip' : jours <= 60 ? 'ok' : jours <= 180 ? 'calme' : 'pause';
  return { cle, jours };
}
function etatBadge(p, lang) {
  const { cle } = etatProjet(p);
  const t = `${L(ETAT_LIB[cle], lang)} — ${lang === 'fr' ? 'dernière mise à jour' : 'last update'} ${p.maj}`;
  return `<span class="etat etat-${cle}" title="${esc(t)}"><i aria-hidden="true"></i>${esc(L(ETAT_LIB[cle], lang))}</span>`;
}
function carte(page, p, { vignette = false } = {}) {
  const lang = page.lang;
  const u = k => L(SITE.ui[k], lang);
  const ks = techsProjet(p);
  const lib = L(p.famille ? SITE.familles[p.famille] : SITE.axes[p.axe], lang);
  const redondant = ks.some(k => lib.replace(/^(Service|Widgets?)\s+|\s+(service|widgets?)$/gi, '').trim().toLowerCase() === TECH[k].nom.toLowerCase());
  const tags = redondant ? '' : `<span class="tag">${esc(lib)}</span>`;
  const forkTitre = p.statut === 'fork' ? `${L(SITE.ui.fork_de, lang)} ${p.upstream?.nom || ''}`.trim() : '';
  const forkMark = p.statut === 'fork' ? `<span class="forkmark" role="img" title="${esc(forkTitre)}" aria-label="${esc(forkTitre)}"><svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"/></svg></span>` : '';
  const img = vignette ? DECOUVERT[p.slug]?.image : null;
  const vig = img ? `<img class="vig" src="${esc(img.src)}" alt="" loading="lazy" decoding="async">` : '';
  const inner = `${vig}${forkMark}<h3>${marqueService(p)}${esc(p.nom)}</h3><p>${esc(p.court[lang])}</p>${p.statut === 'fork' && p.upstream ? `<p class="forkde">${esc(L(SITE.ui.fork_de, lang))} ${p.page || !p.upstream.url ? `<b>${esc(p.upstream.nom)}</b>` : `<a href="${p.upstream.url}" rel="noopener"><b>${esc(p.upstream.nom)}</b></a>`}</p>` : ''}<div class="meta">${etatBadge(p, lang)}${tags}${techBadges(ks)}</div>`;
  if (p.page) return `<a class="card" href="${pageHref(page, lang, 'projets/' + p.slug + '/')}">${inner}</a>`;
  return `<div class="card">${inner}<p><a href="https://github.com/${p.depot}">${esc(u('repo'))}${EXT}</a></p></div>`;
}


function stackAtelier(page, lang, ancrage) {
  const c = SITE.atelier;
  const base = ancrage ? '' : pageHref(page, lang, 'atelier/');
  const bl = c.blocs.map(b => `<a class="st-b" href="${base}#${b.id}"><b>${esc(L(b.t, lang))}</b><span>${esc(L(b.d, lang))}</span></a>`).join('');
  return `<div class="stack" role="group" aria-label="${esc(L(c.s_schema, lang))}"><div class="st-o"><div class="st-h"><b>${esc(L(c.schema_o, lang))}</b><span>${esc(L(c.schema_o_d, lang))}</span></div>
<div class="st-a"><div class="st-h"><b>${esc(L(c.schema_a, lang))}</b><span>${esc(L(c.schema_a_d, lang))}</span></div><div class="st-g">${bl}</div></div></div></div>`;
}
function stackGrist(page, lang) {
  const g = SITE.grist; const base = pageHref(page, lang, 'grist/');
  const bl = [
    { id: 'widgets', t: L(g.s_widgets, lang), d: g.widgets.map(w => w.n).join(' · ') },
    { id: 'mcp', t: lang === 'fr' ? 'Avec un assistant' : 'With an assistant', d: lang === 'fr' ? 'GristCoder crée, mcp-server-grist manipule' : 'GristCoder creates, mcp-server-grist handles data' },
    { id: 'terrain', t: lang === 'fr' ? 'Sur le terrain' : 'In the field', d: 'Atlas · Form Builder · qgis2grist' },
  ].map(b => `<a class="st-b" href="${base}#${b.id}"><b>${esc(b.t)}</b><span>${esc(b.d)}</span></a>`).join('');
  return `<div class="stack"><div class="st-o"><div class="st-h"><b>Grist</b><span>${lang === 'fr' ? 'Libre et souverain' : 'Open and sovereign'}</span></div><div class="st-g" style="grid-template-columns:1fr">${bl}</div></div></div>`;
}

// ───────── 4. Pages ─────────
// Un texte de données avec des liens en ligne : [texte](page/#ancre), cible relative au site.
function avecLiens(page, lang, t) {
  return esc(t).replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, txt, cible) => {
    const [p, ancre] = cible.split('#');
    return `<a href="${pageHref(page, lang, p)}${ancre ? '#' + ancre : ''}">${txt}</a>`;
  });
}

function pageAccueil(lang) {
  const page = { lang, path: '' }; const c = RECIT.accueil;
  const btns = `<div class="btns"><a class="btn" href="${pageHref(page, lang, 'solutions/')}">${esc(L(c.btn1, lang))}</a><a class="btn alt" href="${SITE.github}">${esc(L(c.btn2, lang))}${EXT}</a></div>`;
  // Les projets d'abord : ceux qui ont une page, par axe, avec l'image de leur vitrine quand elle existe.
  const A = SITE.atelier;
  const ordreAtelier = ['atelier-sspcloud', 'wikichat', ...A.ordre_services, ...A.ordre_bureaux, 'qgisremotemcp'];
  // Les projets qui ont une image de vitrine passent en premier : les rangées restent homogènes.
  const groupe = slugs => {
    const ps = slugs.map(sl => bySlug[sl]).filter(p => p && p.page);
    const tri = [...ps.filter(p => DECOUVERT[p.slug]?.image), ...ps.filter(p => !DECOUVERT[p.slug]?.image)];
    return `<div class="grid">${tri.map(p => carte(page, p, { vignette: true })).join('')}</div>`;
  };
  const autres = projets.filter(p => p.page && !ordreAtelier.includes(p.slug) && p.axe !== 'grist');
  const evol = RECIT.chrono.filter(x => c.evol_ids.includes(x.id));
  const sec = (id, h, intro, inner) => `<section aria-labelledby="${id}"><div class="wrap"><h2 id="${id}">${esc(L(h, lang))}</h2>${intro ? `<p class="sub">${avecLiens(page, lang, L(intro, lang))}</p>` : ''}${inner}</div></section>`;
  const body = hero(page, { ...c, extra: btns }) +
    sec('atelier', c.s_atelier, c.atelier_intro, groupe(ordreAtelier)) +
    sec('grist', c.s_grist, c.grist_intro, groupe(['widgets-grist', 'gristcoder', 'mcp-server-grist'])) +
    sec('autres', c.s_autres, c.autres_intro, groupe(autres.map(p => p.slug))) +
    sec('evol', c.s_evol, c.s_evol_d, `${tree(evol, lang)}<div class="btns"><a class="btn alt" href="${pageHref(page, lang, 'evolution/')}">${esc(L(c.btn_parcours, lang))}</a><a class="btn alt" href="${pageHref(page, lang, 'demarche/')}">${esc(L(c.btn_demarche, lang))}</a></div>`);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', name: 'nic01asFr', url: SITE.url + '/', inLanguage: lang, description: L(c.desc, lang) },
    { '@type': 'Person', name: 'Nicolas', url: SITE.github, sameAs: [SITE.github, SITE.url + '/'], knowsAbout: ['SSPCloud', 'Onyxia', 'Model Context Protocol', 'Grist', 'AI agents', 'Open source'] }] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

function pageParcours(lang) {
  const page = { lang, path: 'evolution/' }; const c = RECIT.parcours; const u = k => L(SITE.ui[k], lang);
  const axLab = a => a === 'origine' ? (lang === 'fr' ? 'Origine' : 'Origin') : L(SITE.axes[a], lang);
  const items = RECIT.chrono.map(e => ({ ...e, d: `${e.d} · ${axLab(e.axe)}` }));
  const conv = c.conv.map(v => `<div class="card"><h3>${esc(L(v.t, lang))}</h3><p>${esc(L(v.d, lang))}</p><div class="meta">${v.l.map(sl => `<a class="tag acc" href="${pageHref(page, lang, 'projets/' + sl + '/')}">${esc(bySlug[sl].nom)}</a>`).join('')}</div></div>`).join('');
  const body = hero(page, { ...c, eyebrow: { fr: 'Évolution', en: 'Evolution' }, extra: legendeTech(lang) }) +
    `<section aria-labelledby="chrono"><div class="wrap"><h2 id="chrono">${esc(L(c.s_chrono, lang))}</h2>${chronoVues(RECIT.chrono, lang, page)}</div></section>
<section aria-labelledby="conv"><div class="wrap"><h2 id="conv">${esc(L(c.s_conv, lang))}</h2><p class="sub">${esc(L(c.s_conv_d, lang))}</p><div class="grid">${conv}</div></div></section>`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', name: L(c.titre, lang), description: L(c.desc, lang), url: abs(lang, page.path), inLanguage: lang }, ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: L(c.titre, lang).split(' — ')[0], p: page.path }])] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

const techsWidget = w => [...new Set(['grist', ...techDeTexte(JSON.stringify([w.court, w.desc, w.fonctions.map(f => f.r)]))])];
function pageWidget(lang, w) {
  const page = { lang, path: 'widgets/' + w.id + '/' }; const fr = lang === 'fr';
  const parent = bySlug['widgets-grist'];
  const autres = WIDGETS.filter(x => x.id !== w.id);
  const body = hero(page, { h1: w.h1, lead: w.lead, eyebrow: { fr: 'Widget Grist', en: 'Grist widget' }, extra: techBadges(techsWidget(w)) + (w.vitrine ? `<p style="margin-top:18px"><a class="btn" href="${w.vitrine}">${esc(fr ? 'Voir la vitrine du widget' : 'See the widget’s showcase')}${EXT}</a></p>` : '') }) +
    `<section aria-labelledby="fonc"><div class="wrap"><h2 id="fonc">${esc(fr ? 'Ce que ce widget permet' : 'What this widget does')}</h2><div class="grid">${w.fonctions.map(f => `<div class="card"><h3>${esc(L(f, lang))}</h3><p>${esc(L(f.r, lang))}</p></div>`).join('')}</div></div></section>` +
    `<section aria-labelledby="cadre"><div class="wrap"><h2 id="cadre">${esc(fr ? 'Dans quel cadre' : 'Context')}</h2><ul class="pts">${w.faits[lang].map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="grid" style="margin-top:20px">${carte(page, parent)}</div><p class="sub" style="margin-top:20px"><a class="tag acc" href="${pageHref(page, lang, 'besoins/')}">${esc(fr ? 'Tous les besoins' : 'All needs')}</a> <a class="tag" href="${pageHref(page, lang, 'grist/')}">Grist</a></p></div></section>` +
    `<section aria-labelledby="aut"><div class="wrap"><h2 id="aut">${esc(fr ? 'Les autres widgets' : 'The other widgets')}</h2><div class="grid">${autres.map(x => `<a class="card" href="${pageHref(page, lang, 'widgets/' + x.id + '/')}"><h3>${esc(x.nom)}</h3><p>${esc(x.court[lang])}</p></a>`).join('')}</div></div></section>`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'SoftwareApplication', name: w.nom, description: L(w.desc, lang), url: abs(lang, page.path), inLanguage: lang, applicationCategory: 'BusinessApplication', operatingSystem: 'Web', author: { '@type': 'Person', name: 'nic01asFr', url: SITE.url + '/' }, isPartOf: { '@type': 'SoftwareApplication', name: parent.nom, url: abs(lang, 'projets/widgets-grist/') } }, ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: 'Grist', p: 'grist/' }, { n: w.nom, p: page.path }])] };
  return { page, html: layout(page, { titre: L(w.titre, lang), desc: L(w.desc, lang), body, ld }) };
}

function pageBesoins(lang) {
  const page = { lang, path: 'besoins/' }; const c = BESOINS;
  const bloc = gr => {
    const its = c.items.filter(i => i.g === gr.id);
    return `<section aria-labelledby="b-${gr.id}"><div class="wrap"><h2 id="b-${gr.id}">${esc(L(gr.t, lang))}</h2><div class="grid">${its.map(i => `<div class="card"><h3>${esc(L(i, lang))}</h3><p>${esc(L(i.r, lang))}</p><div class="meta">${techBadges([...new Set([...(i.l || []).flatMap(s => techsProjet(bySlug[s])), ...(i.w || []).flatMap(id => techsWidget(WIDGETS.find(x => x.id === id))), ...techDeTexte(L(i, 'fr') + ' ' + L(i.r, 'fr'))])])}${(i.w || []).map(id => { const w = WIDGETS.find(x => x.id === id); return `<a class="tag acc" href="${pageHref(page, lang, 'widgets/' + id + '/')}">${esc(w.nom)}</a>`; }).join('')}${(i.l || []).map(sl => `<a class="tag acc" href="${bySlug[sl].page ? pageHref(page, lang, 'projets/' + sl + '/') : 'https://github.com/' + bySlug[sl].depot}">${esc(bySlug[sl].nom)}</a>`).join('')}${i.h ? `<a class="tag acc" href="${pageHref(page, lang, i.h)}">${esc(L(SITE.axes[i.h.replace('/', '')] || { fr: 'Grist', en: 'Grist' }, lang))}</a>` : ''}</div></div>`).join('')}</div></div></section>`;
  };
  const N = COMPRENDRE;
  const niv = N.niveaux.map(v => `<div class="stmt"><span class="num">${v.n}</span><div><h3>${esc(L(v.t, lang))}</h3><p>${esc(L(v.d, lang))}</p><div class="meta">${v.l.map(k => `<a class="tag acc" href="${pageHref(page, lang, k.h)}">${esc(L(k, lang))}</a>`).join('')}</div></div></div>`).join('');
  const body = hero(page, { ...c, eyebrow: { fr: 'Par besoin', en: 'By need' }, extra: legendeTech(lang) }) + c.groupes.map(bloc).join('') +
    `<section aria-labelledby="niveaux"><div class="wrap"><h2 id="niveaux">${esc(L(N.s_agent, lang))}</h2><p class="sub">${esc(L(N.s_agent_d, lang))}</p><div class="stmts">${niv}</div></div></section>`;
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CollectionPage', name: L(c.titre, lang), description: L(c.desc, lang), url: abs(lang, page.path), inLanguage: lang,
      mainEntity: { '@type': 'ItemList', itemListElement: c.items.map((i, k) => ({ '@type': 'ListItem', position: k + 1, name: L(i, lang), url: i.w ? abs(lang, 'widgets/' + i.w[0] + '/') : i.h ? abs(lang, i.h) : (bySlug[i.l[0]].page ? abs(lang, 'projets/' + i.l[0] + '/') : 'https://github.com/' + bySlug[i.l[0]].depot) })) } },
    ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: L(c.titre, lang).split(' — ')[0], p: page.path }])] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

function pageDemarche(lang) {
  const page = { lang, path: 'demarche/' }; const c = RECIT.demarche; const u = k => L(SITE.ui[k], lang);
  const idees = c.idees.map(i => `<div class="stmt"><span class="num">${i.n}</span><div><h3>${esc(L(i.t, lang))}</h3><p>${esc(L(i.d, lang))}</p></div></div>`).join('');
  const body = hero(page, { ...c, eyebrow: { fr: 'Démarche', en: 'Approach' } }) +
    `<section aria-labelledby="sens"><div class="wrap"><h2 id="sens">${esc(L(c.s_sens, lang))}</h2>${c.sens[lang].map(x => `<p class="lead" style="margin-bottom:18px">${esc(x)}</p>`).join('')}</div></section>
<section aria-labelledby="idees"><div class="wrap"><h2 id="idees">${esc(L(c.s_idees, lang))}</h2><div class="stmts">${idees}</div></div></section>
<section aria-labelledby="methode"><div class="wrap"><h2 id="methode">${esc(L(c.s_methode, lang))}</h2><p class="lead">${esc(L(c.methode, lang))}</p><div class="btns"><a class="btn alt" href="${pageHref(page, lang, 'evolution/')}">${esc(L(RECIT.accueil.btn_parcours, lang))}</a><a class="btn alt" href="${pageHref(page, lang, 'llms.txt')}">llms.txt</a></div></div></section>` +
    faqHtml(c.lexique, lang, L(c.s_lexique, lang)).replace('id="faq"', 'id="lexique"').replace('aria-labelledby="faq"', 'aria-labelledby="lexique"');
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'AboutPage', name: L(c.titre, lang), description: L(c.desc, lang), url: abs(lang, page.path), inLanguage: lang }, ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: L(c.titre, lang).split(' — ')[0], p: page.path }]), faqLd(c.lexique, lang)] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

function pageComprendre(lang) {
  const page = { lang, path: 'comprendre/' }; const c = COMPRENDRE;
  const sec = (id, h, inner, sous) => `<section aria-labelledby="${id}"><div class="wrap"><h2 id="${id}">${esc(h)}</h2>${sous ? `<p class="sub">${esc(sous)}</p>` : ''}${inner}</div></section>`;
  const flux = arr => `<ol class="flow">${arr.map(s => `<li>${esc(L(s, lang))}</li>`).join('')}</ol>`;
  const liens = l => l ? `<div class="meta">${l.map(k => `<a class="tag acc" href="${pageHref(page, lang, k.h)}">${esc(L(k, lang))}</a>`).join('')}</div>` : '';
  const ragExtra = `<div class="grid sous">${(c.etapes.find(e => e.id === 'rag').sous).map(x => `<div class="card" id="n-${x.id}"><h4>${esc(L(x.t, lang))}</h4><p>${esc(L(x.d, lang))}</p></div>`).join('')}</div>
<h4 class="fl">${esc(L(c.flow_prep, lang))}</h4>${flux(c.prep)}<h4 class="fl">${esc(L(c.flow_q, lang))}</h4>${flux(c.q)}
<h4 class="fl">${esc(L(c.s_quand, lang))}</h4><ul class="pts">${c.quand[lang].map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const etapes = c.etapes.map(e => `<div class="stmt etape" id="n-${e.id}"><span class="num">${e.n}</span><div><h3>${esc(L(e.t, lang))}</h3>${e.lien ? `<p class="lien">${esc(L(e.lien, lang))}</p>` : ''}<p>${esc(L(e.d, lang))}</p><p class="img"><b>${esc(L(c.image, lang))}</b> ${esc(L(e.i, lang))}</p>${e.id === 'rag' ? ragExtra : ''}${liens(e.l)}</div></div>`).join('');
  const body = hero(page, { ...c, eyebrow: { fr: 'Comprendre', en: 'Understand' } }) +
    sec('fil', L(c.s_fil, lang), `<div class="stmts">${etapes}</div>`, L(c.s_fil_d, lang)) +
    `<section aria-labelledby="avant"><div class="wrap"><h2 id="avant">${esc(L(c.s_avant, lang))}</h2><div class="faq">${c.avant.map(f => `<details><summary>${esc(f.q[lang])}</summary><p>${esc(f.a[lang])}</p></details>`).join('')}</div></div></section>` +
    sec('commencer', L(c.s_commencer, lang), `<p class="lead">${esc(L(c.commencer, lang))}</p><div class="btns"><a class="btn" href="${pageHref(page, lang, 'besoins/')}">${esc(L(c.btn_besoins, lang))}</a></div>`);
  const termes = c.etapes.flatMap(e => [e, ...(e.sous || [])]);
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'DefinedTermSet', name: L(c.titre, lang), description: L(c.desc, lang), url: abs(lang, page.path), inLanguage: lang, hasDefinedTerm: termes.map(x => ({ '@type': 'DefinedTerm', name: L(x.t, lang), description: L(x.d, lang), url: abs(lang, page.path) + '#n-' + x.id })) }, ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: L(c.titre, lang).split(' — ')[0], p: page.path }]), faqLd(c.avant, lang)] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

function pageProduits(lang) {
  const page = { lang, path: 'solutions/' }; const c = PRODUITS; const A = SITE.atelier; const u = k => L(SITE.ui[k], lang);
  const sec = (id, h, inner, sous) => `<section aria-labelledby="${id}"><div class="wrap"><h2 id="${id}">${esc(h)}</h2>${sous ? `<p class="sub">${esc(sous)}</p>` : ''}${inner}</div></section>`;
  const ul = arr => `<ul class="pts">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const grille = ids => `<div class="grid">${ids.map(s => carte(page, bySlug[s])).join('')}</div>`;
  const widgets = `<div class="grid">${WIDGETS.map(w => `<a class="card" href="${pageHref(page, lang, 'widgets/' + w.id + '/')}"><h3>${esc(w.nom)}</h3><p>${esc(L(w.court, lang))}</p></a>`).join('')}</div>`;
  const btn = (p, t, alt) => `<a class="btn${alt ? ' alt' : ''}" href="${pageHref(page, lang, p)}">${esc(L(t, lang))}</a>`;
  const body = hero(page, { ...c, eyebrow: { fr: 'Projets', en: 'Projects' } }) +
    sec('amont', L(c.s_amont, lang), `<div class="grid">${carte(page, bySlug['sspcloud-mcp'])}</div><div class="note" style="margin-top:18px">${ul(c.amont[lang])}</div>`) +
    sec('atelier', L(c.s_atelier, lang), stackAtelier(page, lang, false) + `<h3 style="margin-top:28px">${esc(L(c.s_coeur, lang))}</h3>` + grille(['atelier-sspcloud', 'wikichat']) + `<h3 style="margin-top:28px">${esc(L(c.s_services, lang))}</h3>` + grille(A.ordre_services.filter(s => s !== 'sspcloud-mcp')) + `<h3 style="margin-top:28px">${esc(L(c.s_bureaux, lang))}</h3>` + grille([...A.ordre_bureaux, 'qgisremotemcp']) + `<div class="btns">${btn('atelier/', c.btn_atelier)}${btn('atelier/passerelle/', c.btn_passerelle, true)}${btn('mcp/', { fr: 'Les serveurs MCP et comment les brancher', en: 'The MCP servers and how to plug them in' }, true)}</div>`, L(c.atelier_lead, lang)) +
    sec('grist', L(c.s_grist, lang), `<h3>${esc(L(c.s_mcp, lang))}</h3>${grille(['mcp-server-grist', 'gristcoder'])}<h3 style="margin-top:28px">${esc(L(c.s_widgets, lang))}</h3>${grille(['widgets-grist'])}${widgets}<div class="btns">${btn('grist/', c.btn_grist)}</div>`, L(c.grist_lead, lang)) +
    sec('tout', lang === 'fr' ? 'Tout parcourir' : 'Browse everything', `<div class="grid">${[['projets/', SITE.projets], ['besoins/', BESOINS], ['mcp/', MCP]].map(([h, x]) => `<a class="card" href="${pageHref(page, lang, h)}"><h3>${esc(L(x.titre, lang).split(' — ')[0])}</h3><p>${esc(L(x.desc, lang))}</p></a>`).join('')}</div>`, lang === 'fr' ? 'Chaque projet public, les mêmes outils classés par usage, et le savoir-faire MCP qui les relie.' : 'Every public project, the same tools sorted by use, and the MCP know-how that ties them together.');
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'CollectionPage', name: L(c.titre, lang), description: L(c.desc, lang), url: abs(lang, page.path), inLanguage: lang, hasPart: ['sspcloud-mcp', 'atelier-sspcloud', 'wikichat', 'n8n-onyxia', 'webtools', 'mcp-phone-use', 'blenderremotemcp', 'qgis-sspcloud', 'qgisremotemcp', 'mcp-server-grist', 'gristcoder', 'widgets-grist'].map(s => ({ '@type': 'SoftwareApplication', name: bySlug[s].nom, url: bySlug[s].page ? abs(lang, 'projets/' + s + '/') : 'https://github.com/' + bySlug[s].depot })) }, ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: L(c.titre, lang).split(' — ')[0], p: page.path }])] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}
const logo = k => TECH[k].img ? `<img src="${TECH[k].img}" width="24" height="24" alt="">` : `<svg viewBox="${TECH[k].vb || '0 0 22 22'}" width="24" height="24" aria-hidden="true">${TECH[k].svg}</svg>`;
function pageOutils(lang) {
  const page = { lang, path: 'outils/' }; const c = OUTILS;
  const visibles = tous.filter(p => !p.masque);
  const lien = p => `<a class="tag acc" href="${p.page ? pageHref(page, lang, 'projets/' + p.slug + '/') : 'https://github.com/' + p.depot}">${esc(p.nom)}</a>`;
  const cartes = c.ordre.map(k => {
    const ps = visibles.filter(p => techsProjet(p).includes(k));
    const rep = (c.remplace || {})[k] || {};
    const liens = ps.map(p => rep[p.slug] ? rep[p.slug].map(id => { const w = WIDGETS.find(x => x.id === id); return `<a class="tag acc" href="${pageHref(page, lang, 'widgets/' + id + '/')}">${esc(w.nom)}</a>`; }).join('') : lien(p));
    return `<div class="card" id="t-${k}"><h3 style="display:flex;align-items:center;gap:10px">${logo(k)}${esc(TECH[k].nom)}</h3><p>${esc(L(c.role[k], lang))}</p>${liens.length ? `<div class="meta">${liens.join('')}</div>` : ''}</div>`;
  }).join('');
  const body = hero(page, { ...c, eyebrow: { fr: 'Socle', en: 'Foundations' } }) +
    `<section aria-labelledby="outils"><div class="wrap"><h2 id="outils">${esc(lang === 'fr' ? 'Les outils employés' : 'The tools used')}</h2><div class="grid">${cartes}</div></div></section>`;
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'CollectionPage', name: L(c.titre, lang), description: L(c.desc, lang), url: abs(lang, page.path), inLanguage: lang }, ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: L(c.titre, lang).split(' — ')[0], p: page.path }])] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

function pageMcp(lang) {
  const page = { lang, path: 'mcp/' }; const c = MCP;
  const sec = (id, h, inner, sous) => `<section aria-labelledby="${id}"><div class="wrap"><h2 id="${id}">${esc(h)}</h2>${sous ? `<p class="sub">${esc(sous)}</p>` : ''}${inner}</div></section>`;
  const ul = arr => `<ul class="pts">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const lienP = sl => bySlug[sl].page ? `<a class="tag acc" href="${pageHref(page, lang, 'projets/' + sl + '/')}">${esc(bySlug[sl].nom)}</a>` : `<a class="tag" href="https://github.com/${bySlug[sl].depot}">${esc(bySlug[sl].nom)}${EXT}</a>`;
  const serveurs = c.groupes.map(g => `<h3 class="fl">${esc(L(g.t, lang))}</h3><div class="grid">${g.ids.map(sl => carte(page, bySlug[sl])).join('')}</div>`).join('');
  const fil = `<div class="stmts">${c.fil.map((x, i) => `<div class="stmt"><span class="num">${String(i + 1).padStart(2, '0')}</span><div><p class="kicker">${esc(L(x.q, lang))}</p><h3>${esc(L(x.t, lang))}</h3><p>${esc(L(x.d, lang))}</p>${x.ex ? `<p class="img"><b>${lang === 'fr' ? 'Exemple' : 'Example'}</b> ${esc(L(x.ex, lang))}</p>` : ''}<div class="meta">${x.p.map(lienP).join('')}${x.h ? `<a class="tag acc" href="${pageHref(page, lang, x.h)}">${lang === 'fr' ? 'La passerelle' : 'The gateway'}</a>` : ''}</div></div></div>`).join('')}</div>`;
  const transverses = `<div class="grid">${c.transverses.map(x => `<div class="card"><h3>${esc(L(x.t, lang))}</h3><p>${esc(L(x.d, lang))}</p><div class="meta">${x.p.map(lienP).join('')}</div></div>`).join('')}</div>`;
  const brancher = `<div class="grid">${c.brancher.map(b => `<div class="card"><h3>${esc(L(b.t, lang))}</h3><p>${esc(L(b.d, lang))}</p>${b.h ? `<div class="meta"><a class="tag acc" href="${pageHref(page, lang, b.h)}">${lang === 'fr' ? 'La passerelle' : 'The gateway'}</a></div>` : ''}</div>`).join('')}</div>`;
  const body = hero(page, { ...c, eyebrow: { fr: 'MCP', en: 'MCP' }, extra: techBadges(['mcp']) }) + clair(page, c) +
    sec('serveurs', L(c.s_serveurs, lang), serveurs, L(c.s_serveurs_d, lang)) +
    sec('fil', L(c.s_fil, lang), fil, L(c.s_fil_d, lang)) +
    sec('transverses', L(c.s_transverses, lang), transverses) +
    sec('brancher', L(c.s_brancher, lang), brancher) +
    sec('limites', L(c.s_limites, lang), `<div class="note">${ul(c.limites.map(x => L(x, lang)))}</div><div class="btns"><a class="btn" href="${pageHref(page, lang, 'comprendre/')}">${lang === 'fr' ? 'Comprendre MCP pas à pas' : 'Understand MCP step by step'}</a><a class="btn alt" href="${pageHref(page, lang, 'atelier/passerelle/')}">${lang === 'fr' ? 'La passerelle de l’Atelier' : 'The Atelier’s gateway'}</a></div>`);
  const ids = c.groupes.flatMap(g => g.ids);
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'TechArticle', headline: L(c.titre, lang), description: L(c.desc, lang), url: abs(lang, page.path), inLanguage: lang, dateModified: DONNEES_AU, mentions: ids.map(sl => ({ '@type': 'SoftwareSourceCode', name: bySlug[sl].nom, codeRepository: `https://github.com/${bySlug[sl].depot}` })) }, ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: 'MCP', p: page.path }])] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

function pagePasserelle(lang) {
  const page = { lang, path: 'atelier/passerelle/' }; const c = PASSERELLE; const u = k => L(SITE.ui[k], lang);
  const sec = (id, h, inner) => `<section aria-labelledby="${id}"><div class="wrap"><h2 id="${id}">${esc(h)}</h2>${inner}</div></section>`;
  const ul = arr => `<ul class="pts">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const ol = arr => `<ol class="steps">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
  const vs = `<div class="vs"><div class="vs-h"><b>${esc(L(c.sans, lang))}</b><b>${esc(L(c.avec, lang))}</b></div>${c.change.map(r => `<div class="vs-r"><p>${esc(L(r.s, lang))}</p><p>${esc(L(r.a, lang))}</p></div>`).join('')}</div>`;
  const dep = `https://github.com/${bySlug['atelier-sspcloud'].depot}`;
  const extra = techBadges(['mcp', 'sspcloud', 'claude']);
  const fait = `<div class="grid">${c.fait.map(f => `<div class="card"><h3>${esc(L(f.t, lang))}</h3><p>${esc(L(f.d, lang))}</p></div>`).join('')}</div>`;
  const body = hero(page, { ...c, eyebrow: SITE.axes.atelier, extra }) + clair(page, c) +
    sec('fait', L(c.s_fait, lang), fait) +
    sec('change', L(c.s_change, lang), vs) +
    sec('marche', L(c.s_marche, lang), ol(c.marche[lang])) +
    sec('profils', L(c.s_profils, lang), ul(c.profils[lang])) +
    sec('secrets', L(c.s_secrets, lang), ul(c.secrets[lang])) +
    sec('compositions', L(c.s_compo, lang), ul(c.compo[lang])) +
    sec('acces', L(c.s_acces, lang), ul(c.acces[lang])) +
    sec('gardiens', L(c.s_gardiens, lang), ul(c.gardiens[lang])) +
    sec('limites', L(c.s_limites, lang), `<div class="note">${ul(c.limites[lang])}</div>`) +
    sec('code', L(c.s_ou, lang), ul(c.ou[lang]) + `<div class="btns"><a class="btn" href="${dep}">${esc(u('repo'))}${EXT}</a><a class="btn alt" href="${pageHref(page, lang, 'atelier/')}">${esc(u('voir_atelier'))}</a></div>`) +
    faqHtml(c.faq, lang, u('faq'));
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'TechArticle', headline: L(c.titre, lang), description: L(c.desc, lang), url: abs(lang, page.path), inLanguage: lang, author: { '@type': 'Person', name: 'Nicolas', url: SITE.github }, dateModified: DONNEES_AU }, ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: L(PRODUITS.titre, lang).split(' — ')[0], p: 'solutions/' }, { n: L(SITE.axes.atelier, lang), p: 'atelier/' }, { n: L(c.titre, lang).split(' — ')[0], p: page.path }]), faqLd(c.faq, lang)] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

function pageAtelier(lang) {
  const page = { lang, path: 'atelier/' }; const c = SITE.atelier; const u = k => L(SITE.ui[k], lang);
  const liste = ids => ids.map(s => carte(page, bySlug[s])).join('');
  const sec = (id, titreS, sousTitre, contenu) => `<section aria-labelledby="${id}"><div class="wrap"><p class="kicker">${esc(L(SITE.axes.atelier, lang))}</p><h2 id="${id}">${esc(titreS)}</h2>${sousTitre ? `<p class="sub">${esc(sousTitre)}</p>` : ''}${contenu}</div></section>`;
  const ul = arr => `<ul class="pts">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
  const body = hero(page, { ...c, eyebrow: SITE.axes.atelier }) + clair(page, c) +
    `<section aria-labelledby="schema"><div class="wrap"><h2 id="schema">${esc(L(c.s_schema, lang))}</h2>${stackAtelier(page, lang, true)}</div></section>` +
    sec('coeur', L(c.s_atelier, lang), L(c.s_atelier_d, lang), `<div class="grid">${carte(page, bySlug['atelier-sspcloud'])}</div>`) +
    sec('passerelle', L(c.s_passerelle, lang), '', ul(c.passerelle[lang]) + `<div class="btns"><a class="btn alt" href="${pageHref(page, lang, 'atelier/passerelle/')}">${esc(lang === 'fr' ? 'Voir son fonctionnement détaillé' : 'See how it works in detail')}</a></div>`) +
    sec('coordination', L(c.s_coord, lang), '', `<div class="grid">${carte(page, bySlug['wikichat'])}</div>`) +
    sec('services', L(c.s_services, lang), L(c.s_services_d, lang), `<div class="grid">${liste(c.ordre_services)}</div>`) +
    sec('bureaux', L(c.s_bureaux, lang), L(c.s_bureaux_d, lang), `<div class="grid">${liste(c.ordre_bureaux)}${carte(page, bySlug['qgisremotemcp'])}</div>`) +
    sec('env', L(c.s_env, lang), L(c.s_env_d, lang), `<h3>${esc(L(c.s_convention, lang))}</h3>${ul(c.convention[lang])}<h3 style="margin-top:28px">${esc(L(c.s_acces, lang))}</h3><div class="note">${ul(c.acces[lang])}</div>`) +
    faqHtml(c.faq, lang, u('faq'));
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'CollectionPage', name: L(c.titre, lang), description: L(c.desc, lang), url: abs(lang, page.path), inLanguage: lang, hasPart: [...c.ordre_services, ...c.ordre_bureaux, 'atelier-sspcloud', 'wikichat'].map(s => ({ '@type': 'SoftwareApplication', name: bySlug[s].nom, url: bySlug[s].page ? abs(lang, 'projets/' + s + '/') : `https://github.com/${bySlug[s].depot}` })) }, ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: 'Atelier', p: page.path }]), faqLd(c.faq, lang)] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

function tree(items, lang) {
  const src = i => [i.u, i.u2].filter(Boolean).map((h, k) => ` <a class="src" href="${h}" rel="noopener">source${i.u2 ? ' ' + (k + 1) : ''}</a>`).join('');
  const axLab = a => a === 'origine' ? (lang === 'fr' ? 'Origine' : 'Origin') : L(SITE.axes[a], lang);
  const years = [...new Set(items.map(i => i.d.slice(0, 4)))];
  const ordre = ['atelier', 'grist', 'origine'];
  return `<ul class="tree">${years.map(y => {
    const ofY = items.filter(i => i.d.slice(0, 4) === y);
    const debut = a => ofY.filter(i => (i.axe || 'grist') === a).map(i => i.d.length > 4 ? i.d : i.d + '-99').sort()[0];
    const axes = ordre.filter(a => ofY.some(i => (i.axe || 'grist') === a)).sort((x, z) => debut(x).localeCompare(debut(z)));
    return `<li class="ty"><span class="yr">${y}</span><ul>${axes.map(a => `<li class="tb tb-${a}"><span class="br">${esc(axLab(a))}</span><ul>${ofY.filter(i => (i.axe || 'grist') === a).map(i => `<li class="tn"><time>${esc(i.d.length > 4 ? i.d.slice(5) : '—')}</time><span>${esc(i[lang])}${src(i)} ${tkItem(i)}</span></li>`).join('')}</ul></li>`).join('')}</ul></li>`;
  }).join('')}</ul>`;
}

function deroule(items, lang, page) {
  const fr = lang === 'fr';
  const src = i => [i.u, i.u2].filter(Boolean).map((h, k) => ` <a class="src" href="${h}" rel="noopener">source${i.u2 ? ' ' + (k + 1) : ''}</a>`).join('');
  const axLab = a => a === 'origine' ? (fr ? 'Origine' : 'Origin') : L(SITE.axes[a], lang);
  const tags = i => (i.p || []).map(s => { const p = bySlug[s]; return p.page ? `<a class="tag acc" href="${pageHref(page, lang, 'projets/' + s + '/')}">${esc(p.nom)}</a>` : `<a class="tag" href="https://github.com/${p.depot}" rel="noopener">${esc(p.nom)}${EXT}</a>`; }).join('');
  const enfants = id => items.filter(x => x.de === id);
  const noeud = i => {
    const kids = enfants(i.id);
    return `<li class="dn" id="e-${i.id}"><div class="dh"><time>${esc(i.d)}</time><span class="dk">${esc(L(i.k, lang))}</span><span class="dax dax-${i.axe}">${esc(axLab(i.axe))}</span></div>` +
      (i.why ? `<p class="dw">${esc(fr ? 'Découle de ' : 'Follows from ')}<a href="#e-${i.de}">${esc(L(items.find(x => x.id === i.de).k, lang))}</a> · ${esc(L(i.why, lang))}</p>` : '') +
      `<p class="dt">${esc(i[lang])}${src(i)}</p><div class="meta">${tkItem(i)}${tags(i)}</div>` +
      (kids.length ? `<ul>${kids.map(noeud).join('')}</ul>` : '') + `</li>`;
  };
  const racines = items.filter(x => !x.de);
  return `<ul class="tree deroule">${racines.map(noeud).join('')}</ul>`;
}

function chronoVues(items, lang, page) {
  const fr = lang === 'fr';
  const src = i => [i.u, i.u2].filter(Boolean).map((h, k) => ` <a class="src" href="${h}" rel="noopener">source${i.u2 ? ' ' + (k + 1) : ''}</a>`).join('');
  const noeud = i => `<li class="tn"><time>${esc(i.d)}</time><span>${esc(i[lang])}${src(i)} ${tkItem(i)}</span></li>`;
  const groupe = (lab, its, cls = '') => `<li class="ty"><span class="yr yr-s">${lab}</span><ul>${its.map(noeud).join('')}</ul></li>`;
  const AXES_CHRONO = { origine: { fr: 'Origine', en: 'Origin' }, sspcloud: { fr: 'SSPCloud', en: 'SSPCloud' }, atelier: SITE.axes.atelier, mcp: { fr: 'MCP', en: 'MCP' }, grist: SITE.axes.grist };
  const axesDe = i => i.ax || [i.axe];
  const parAxe = Object.keys(AXES_CHRONO).filter(a => items.some(i => axesDe(i).includes(a))).map(a => groupe(esc(L(AXES_CHRONO[a], lang)), items.filter(i => axesDe(i).includes(a)))).join('');
  const slugs = [...new Set(items.flatMap(i => i.p))];
  const parProjet = slugs.map(s => { const p = bySlug[s]; const lab = p.page ? `<a href="${pageHref(page, lang, 'projets/' + s + '/')}">${esc(p.nom)}</a>` : esc(p.nom); return groupe(lab, items.filter(i => i.p.includes(s))); }).join('');
  const parTheme = Object.keys(THEMES).filter(t => items.some(i => i.t.includes(t))).map(t => groupe(esc(L(THEMES[t], lang)), items.filter(i => i.t.includes(t)))).join('');
  const tabs = [[fr ? 'Arbre par année' : 'Tree by year', tree(items, lang)], [fr ? 'Par axe' : 'By axis', `<ul class="tree">${parAxe}</ul>`], [fr ? 'Par projet' : 'By project', `<ul class="tree">${parProjet}</ul>`], [fr ? 'Par thème' : 'By theme', `<ul class="tree">${parTheme}</ul>`]];
  return `<div class="vues">${tabs.map((t, k) => `<input type="radio" name="vue" id="v${k}"${k === 0 ? ' checked' : ''}><label for="v${k}">${esc(t[0])}</label>`).join('')}${tabs.map((t, k) => `<div class="vp p${k}">${t[1]}</div>`).join('')}</div>`;
}

function tl(items, lang) {
  const src = i => [i.u, i.u2].filter(Boolean).map((h, k) => ` <a class="src" href="${h}" rel="noopener">${lang === 'fr' ? 'source' : 'source'}${i.u2 ? ' ' + (k + 1) : ''}</a>`).join('');
  return `<ol class="tl">${items.map(i => `<li><time>${esc(i.d)}</time>${esc(i[lang])}${src(i)}</li>`).join('')}</ol>`;
}

function pageGrist(lang) {
  const page = { lang, path: 'grist/' }; const c = SITE.grist;
  const liste = ids => ids.map(s => carte(page, bySlug[s])).join('');
  const configs = c.configs.map(x => `<div class="row"><div class="k"><span class="num" style="font-size:2rem">${x.k}</span> ${esc(L(x.t, lang))}</div><div class="v">${esc(L(x.d, lang))}</div></div>`).join('');
  const body = hero(page, { ...c, eyebrow: SITE.axes.grist }) +
    `<section aria-labelledby="trois"><div class="wrap"><h2 id="trois">${esc(L(c.s_trois, lang))}</h2><p class="sub">${esc(L(c.s_trois_d, lang))}</p><div class="grid">${liste(c.ordre)}</div></div></section>
<section aria-labelledby="widgets"><div class="wrap"><p class="kicker">Grist</p><h2 id="widgets">${esc(L(c.s_widgets, lang))}</h2><p class="sub">${esc(L(c.s_widgets_d, lang))}</p><div class="grid">${WIDGETS.map(w => `<a class="card" href="${pageHref(page, lang, 'widgets/' + w.id + '/')}"><h3>${esc(w.nom)}</h3><p>${esc(w.court[lang])}</p><div class="meta"><span class="tag">${esc(L(w.usage, lang))}</span>${techBadges(techsWidget(w))}<span class="tag acc">${w.fonctions.length} ${esc(lang === 'fr' ? (w.fonctions.length > 1 ? 'fonctions' : 'fonction') : (w.fonctions.length > 1 ? 'functions' : 'function'))}</span></div></a>`).join('')}</div></div></section>
<section aria-labelledby="usages"><div class="wrap"><p class="kicker">Grist</p><h2 id="usages">${esc(L(c.s_usages, lang))}</h2><div class="cols">${c.usages.map(us => `<div class="card" id="${us.id}">${us.k ? `<p class="kicker">${esc(L(us.k, lang))}</p>` : ''}<h3>${esc(L(us.t, lang))}</h3><p>${esc(L(us.d, lang))}</p><ul class="pts">${us.pts[lang].map(x => `<li>${esc(x)}</li>`).join('')}</ul><div class="meta">${us.liens.map(sl => bySlug[sl].page ? `<a class="tag acc" href="${pageHref(page, lang, 'projets/' + sl + '/')}">${esc(bySlug[sl].nom)}</a>` : `<a class="tag" href="https://github.com/${bySlug[sl].depot}">${esc(bySlug[sl].nom)}${EXT}</a>`).join('')}</div></div>`).join('')}</div></div></section>
<section aria-labelledby="chrono"><div class="wrap"><h2 id="chrono">${esc(L(c.s_chrono, lang))}</h2>${tl(c.chrono, lang)}</div></section>
<section aria-labelledby="configs"><div class="wrap"><h2 id="configs">${esc(L(c.s_configs, lang))}</h2><div class="rows">${configs}</div><p class="note" style="margin-top:24px"><strong>${esc(L(c.s_piste, lang))}.</strong> ${esc(L(c.piste, lang))}</p></div></section>` + faqHtml(c.faq, lang, L(SITE.ui.faq, lang));
  const ld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'CollectionPage', name: L(c.titre, lang), description: L(c.desc, lang), url: abs(lang, page.path), inLanguage: lang, hasPart: c.ordre.map(s => ({ '@type': 'SoftwareApplication', name: bySlug[s].nom, url: abs(lang, 'projets/' + s + '/') })) }, ariane(page, lang, [{ n: 'nic01asFr', p: '' }, { n: 'Grist', p: page.path }]), faqLd(c.faq, lang)] };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

function pageCatalogue(lang) {
  const page = { lang, path: 'projets/' }; const c = SITE.projets;
  const sections = c.ordre_axes.map(ax => {
    const items = projets.filter(p => p.axe === ax);
    if (!items.length) return '';
    return `<section aria-labelledby="ax-${ax}"><div class="wrap"><h2 id="ax-${ax}">${esc(L(SITE.axes[ax], lang))}</h2><div class="grid">${items.map(p => carte(page, p).replace(/^<(a|div) class="card"/, `<$1 class="card" id="p-${p.slug}"`)).join('')}</div></div></section>`;
  }).join('');
  const body = hero(page, { ...c, eyebrow: { fr: 'Catalogue', en: 'Catalogue' }, extra: legendeTech(lang) }) + sections +
    `<section aria-labelledby="meth"><div class="wrap"><h2 id="meth">${esc(L(c.s_methode, lang))}</h2><p class="lead">${esc(L(c.methode, lang))}</p></div></section>`;
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: L(c.titre, lang), itemListElement: projets.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.nom, url: `https://github.com/${p.depot}` })) };
  return { page, html: layout(page, { titre: L(c.titre, lang), desc: L(c.desc, lang), body, ld }) };
}

function titreSeo(p, lang) {
  if (p.d?.titre) return p.d.titre[lang];
  const t = `${p.nom} — ${p.court[lang]}`;
  return t.length <= 68 ? t : `${p.nom} — ${L(p.famille ? SITE.familles[p.famille] : SITE.axes[p.axe], lang)}`;
}
function descSeo(p, lang) { return (p.resume?.[lang] && p.resume[lang].length <= 165) ? p.resume[lang] : p.court[lang]; }
function ariane(page, lang, items) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.n, item: abs(lang, it.p) })) };
}
function faqLd(faq, lang) {
  return { '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q[lang], acceptedAnswer: { '@type': 'Answer', text: f.a[lang] } })) };
}
function faqHtml(faq, lang, titreS) {
  return `<section aria-labelledby="faq"><div class="wrap"><h2 id="faq">${esc(titreS)}</h2><div class="faq">${faq.map(f => `<details><summary>${esc(f.q[lang])}</summary><p>${esc(f.a[lang])}</p></details>`).join('')}</div></div></section>`;
}

function pageProjet(lang, p) {
  const page = { lang, path: `projets/${p.slug}/` }; const u = k => L(SITE.ui[k], lang); const d = p.d;
  const lignes = [];
  lignes.push(`<div class="row"><div class="k">${esc(u('repo'))}</div><div class="v"><a href="https://github.com/${p.depot}">github.com/${esc(p.depot)}</a></div></div>`);
  if (p.site) lignes.push(`<div class="row"><div class="k">${esc(u('site'))}</div><div class="v"><a href="${p.site}">${esc(p.site.replace('https://', ''))}</a></div></div>`);
  lignes.push(`<div class="row"><div class="k">${esc(u('licence'))}</div><div class="v">${p.licence ? esc(p.licence) : '—'}</div></div>`);
  if (p.etoiles) lignes.push(`<div class="row"><div class="k">${esc(u('etoiles'))}</div><div class="v">${p.etoiles}</div></div>`);
  lignes.push(`<div class="row"><div class="k">${esc(u('maj'))}</div><div class="v"><time datetime="${p.maj}">${p.maj}</time> · ${etatBadge(p, lang)}</div></div>`);
  const rel = (p.relations || []).filter(r => r.cible).map(r => `<li>${esc(L(SITE.relations[r.type], lang))}${lang === 'fr' ? ' :' : ':'} <a href="${pageHref(page, lang, bySlug[r.cible].page ? 'projets/' + r.cible + '/' : 'projets/')}">${esc(bySlug[r.cible].nom)}</a></li>`).join('');
  const parent = p.partie_de === 'atelier' ? { h: 'atelier/', n: L(SITE.axes.atelier, lang), v: u('voir_atelier') } : p.partie_de === 'grist' ? { h: 'grist/', n: 'Grist', v: u('voir_grist') } : null;
  const voisins = p.famille ? projets.filter(q => q.famille === p.famille && q.slug !== p.slug) : [];
  const idx = projets.filter(q => q.page); const i = idx.findIndex(q => q.slug === p.slug);
  const prev = idx[(i - 1 + idx.length) % idx.length], next = idx[(i + 1) % idx.length];
  const sec = (id, h, inner) => `<section aria-labelledby="${id}"><div class="wrap"><h2 id="${id}">${esc(h)}</h2>${inner}</div></section>`;
  const ol = arr => `<ol class="steps">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
  const enBref = `<section aria-labelledby="bref"><div class="wrap"><h2 id="bref">${esc(u('en_bref'))}</h2><div class="note"><p style="margin:0 0 8px"><strong>${esc(p.nom)}</strong> — ${esc(p.resume[lang])}</p>${d?.pour_qui ? `<p style="margin:0"><strong>${esc(u('pour_qui'))}</strong> ${esc(d.pour_qui[lang])}</p>` : ''}</div></div></section>`;
  const img = DECOUVERT[p.slug]?.image;
  const fig = img ? `</div><figure class="hero-fig"><img src="${esc(img.src)}" alt="${esc(L(img.alt, lang) || '')}" decoding="async"></figure>` : '';
  const body = `<div class="hero"><div class="wrap${img ? ' hero-g' : ''}">${img ? '<div>' : ''}${parent ? `<a class="inpart" href="${pageHref(page, lang, parent.h)}">${esc(u('partie_de'))} <b>${esc(parent.n)}</b> →</a>` : ''}<p class="crumb"><a href="${pageHref(page, lang, 'projets/')}">${esc(u('retour'))}</a> / ${esc(p.nom)}</p>
<p class="eyebrow">${esc(L(p.famille ? SITE.familles[p.famille] : SITE.axes[p.axe], lang))}</p><h1>${marqueService(p)}${titre('|' + p.nom)}</h1>${techBadges(techsProjet(p))}<p class="lead">${esc(p.resume[lang])}</p>
<div class="btns"><a class="btn" href="https://github.com/${p.depot}">${esc(u('repo'))}${EXT}</a>${p.site ? `<a class="btn alt" href="${p.site}">${esc(u('site'))}${EXT}</a>` : ''}</div>${fig}</div></div>` +
    enBref +
    (d?.comment ? sec('comment', u('comment'), ol(d.comment[lang])) : '') +
    sec('pts', u('points'), `<ul class="pts">${p.points[lang].map(x => `<li>${esc(x)}</li>`).join('')}</ul>`) +
    (d?.usage ? sec('usage', u('usage'), `<p class="lead" style="font-size:1.05rem">${esc(d.usage[lang])}</p>`) : '') +
    ((p.limites?.[lang] || []).length ? sec('lim', u('limites'), `<div class="note"><ul class="pts">${p.limites[lang].map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`) : '') +
    (d?.faq ? faqHtml(d.faq, lang, u('faq')) : '') +
    (voisins.length ? `<section aria-labelledby="voisins"><div class="wrap"><h2 id="voisins">${esc(u('voisins'))}${p.famille ? ' · ' + esc(L(SITE.familles[p.famille], lang)) : ''}</h2><div class="grid">${voisins.map(q => carte(page, q)).join('')}</div>${parent ? `<div class="btns"><a class="btn alt" href="${pageHref(page, lang, parent.h)}">${esc(parent.v)}</a></div>` : ''}</div></section>` : '') +
    `<section aria-labelledby="fiche"><div class="wrap"><h2 id="fiche">${esc(u('infos'))}</h2><div class="rows">${lignes.join('')}</div>${rel ? `<h3 style="margin-top:32px">${esc(u('lies'))}</h3><ul class="clean">${rel}</ul>` : ''}
<p style="margin-top:28px"><a href="${pageHref(page, lang, 'api/projets/' + p.slug + '.json')}">${esc(u('fiche'))} (JSON)</a> · <a href="index.md">Markdown</a></p></div></section>
<section><div class="wrap pager"><a class="card" style="flex:1;min-width:220px" href="${pageHref(page, lang, 'projets/' + prev.slug + '/')}"><span class="kicker">← ${esc(u('precedent'))}</span><h3>${esc(prev.nom)}</h3></a><a class="card" style="flex:1;min-width:220px;text-align:right" href="${pageHref(page, lang, 'projets/' + next.slug + '/')}"><span class="kicker">${esc(u('suivant'))} →</span><h3>${esc(next.nom)}</h3></a></div></section>`;
  const crumbs = [{ n: 'nic01asFr', p: '' }, { n: L(SITE.nav.find(n => n.id === 'projets'), lang), p: 'projets/' }, { n: p.nom, p: page.path }];
  const app = { '@type': 'SoftwareApplication', '@id': abs(lang, page.path) + '#app', name: p.nom, description: p.resume[lang], applicationCategory: 'DeveloperApplication', operatingSystem: 'Linux', url: abs(lang, page.path), codeRepository: `https://github.com/${p.depot}`, author: { '@type': 'Person', name: 'Nicolas', url: SITE.github }, inLanguage: lang, dateModified: p.maj, isAccessibleForFree: true,
    keywords: (p.topics || []).join(', ') || undefined, featureList: p.points[lang], audience: d?.pour_qui ? { '@type': 'Audience', audienceType: d.pour_qui[lang] } : undefined,
    ...(p.licence ? { license: `https://spdx.org/licenses/${p.licence}` } : {}), ...(p.site ? { sameAs: [p.site] } : {}) };
  const ld = { '@context': 'https://schema.org', '@graph': [app, ariane(page, lang, crumbs), ...(d?.faq ? [faqLd(d.faq, lang)] : [])] };
  const md = `<link rel="alternate" type="text/markdown" href="index.md"><link rel="alternate" type="application/json" href="${pageHref(page, lang, 'api/projets/' + p.slug + '.json')}">`;
  const html = layout(page, { titre: titreSeo(p, lang), desc: descSeo(p, lang), body, ld, extraHead: md });
  return { page, html };
}
function markdownProjet(lang, p) {
  const u = k => L(SITE.ui[k], lang); const d = p.d; const o = [];
  o.push(`# ${p.nom}`, '', `> ${p.resume[lang]}`, '');
  if (d?.pour_qui) o.push(`**${u('pour_qui')}** ${d.pour_qui[lang]}`, '');
  const sep = lang === 'fr' ? ' : ' : ': ';
  const axeLib = L(SITE.axes[p.axe], lang), famLib = p.famille ? L(SITE.familles[p.famille], lang) : '';
  o.push(`- ${u('repo')}${sep}https://github.com/${p.depot}`);
  if (p.site) o.push(`- ${lang === 'fr' ? 'Site du projet' : 'Project site'}${sep}${p.site}`);
  o.push(`- ${u('licence')}${sep}${p.licence || '—'}`, `- ${u('maj')}${sep}${p.maj}`, `- ${axeLib}${famLib && famLib !== axeLib ? ' / ' + famLib : ''}`, '');
  if (d?.comment) o.push(`## ${u('comment')}`, '', ...d.comment[lang].map((x, i) => `${i + 1}. ${x}`), '');
  o.push(`## ${u('points')}`, '', ...p.points[lang].map(x => `- ${x}`), '');
  if (d?.usage) o.push(`## ${u('usage')}`, '', d.usage[lang], '');
  if ((p.limites?.[lang] || []).length) o.push(`## ${u('limites')}`, '', ...p.limites[lang].map(x => `- ${x}`), '');
  if (d?.faq) { o.push(`## ${u('faq')}`, ''); for (const f of d.faq) o.push(`### ${f.q[lang]}`, '', f.a[lang], ''); }
  o.push(`${lang === 'fr' ? 'Fiche sur le hub : ' : 'Record on the hub: '}${abs(lang, `projets/${p.slug}/`)}`, '');
  return o.join('\n');
}


// ───────── 5. Surfaces pour machines ─────────
const AXES_LLMS = ['atelier', 'grist', 'sig', 'outils'];
function llms(lang, full) {
  const l = [];
  l.push('# nic01asFr', '', `> ${L(RECIT.accueil.desc, lang)}`, '');
  l.push(lang === 'fr'
    ? 'Les liens entre projets indiqués ici sont documentés dans les dépôts ; ce qui reste exploratoire est dit comme tel.'
    : 'Links between projects shown here are documented in the repositories; anything still exploratory is labelled as such.', '');
  l.push(`## ${lang === 'fr' ? 'Pages' : 'Pages'}`, '', `- [${lang === 'fr' ? 'Accueil' : 'Home'}](${abs(lang, '')})`, `- [${L(RECIT.demarche.titre, lang)}](${abs(lang, 'demarche/')})`, `- [${L(COMPRENDRE.titre, lang)}](${abs(lang, 'comprendre/')})`, `- [${L(PRODUITS.titre, lang)}](${abs(lang, 'solutions/')})`, `- [${L(OUTILS.titre, lang)}](${abs(lang, 'outils/')})`, `- [${L(RECIT.parcours.titre, lang)}](${abs(lang, 'evolution/')})`, `- [${L(BESOINS.titre, lang)}](${abs(lang, 'besoins/')})`, `- [${L(SITE.atelier.titre, lang)}](${abs(lang, 'atelier/')})`, `- [${L(PASSERELLE.titre, lang)}](${abs(lang, 'atelier/passerelle/')})`, `- [${L(MCP.titre, lang)}](${abs(lang, 'mcp/')})`, `- [${L(SITE.grist.titre, lang)}](${abs(lang, 'grist/')})`, `- [${L(SITE.projets.titre, lang)}](${abs(lang, 'projets/')})`, '');
  for (const ax of AXES_LLMS) {
    const items = projets.filter(p => p.axe === ax); if (!items.length) continue;
    l.push(`## ${L(SITE.axes[ax], lang)}`, '');
    for (const p of items) {
      const url = p.page ? abs(lang, `projets/${p.slug}/index.md`) : `https://github.com/${p.depot}`;
      l.push(`- [${p.nom}](${url}): ${p.court[lang]}${p.statut === 'fork' ? (lang === 'fr' ? ' (fork)' : ' (fork)') : ''}`);
      if (full && p.page) { for (const x of p.points[lang]) l.push(`  - ${x}`); for (const x of (p.limites?.[lang] || [])) l.push(`  - ${lang === 'fr' ? 'Limite' : 'Limit'}${lang === 'fr' ? ' :' : ':'} ${x}`); }
    }
    l.push('');
  }
  l.push(`## ${lang === 'fr' ? 'Widgets Grist' : 'Grist widgets'}`, '');
  for (const w of WIDGETS) { l.push(`- [${w.nom}](${abs(lang, 'widgets/' + w.id + '/')}): ${w.court[lang]}`); if (full) for (const f of w.fonctions) l.push(`  - ${L(f, lang)}`); }
  l.push('');
  if (decouverts('llms').length) { l.push(`## ${lang === 'fr' ? 'Ce que publient les vitrines' : 'What the showcases publish'}`, ''); for (const p of decouverts('llms')) l.push(`- [${p.nom} — llms.txt](${DECOUVERT[p.slug].llms})`); l.push(''); }
  l.push(`## ${L(SITE.ui.machine, lang)}`, '', `- [api/index.json](${SITE.url}/api/index.json)`, `- [api/reseau.json](${SITE.url}/api/reseau.json)`, `- [llms-full.txt](${abs(lang, 'llms-full.txt')})`, `- [${lang === 'fr' ? 'llms.txt (English)' : 'llms.txt (français)'}](${abs(lang === 'fr' ? 'en' : 'fr', 'llms.txt')})`, `- [sitemap.xml](${SITE.url}/sitemap.xml)`, '');
  return l.join('\n');
}
function fichejson(p) {
  return {
    slug: p.slug, nom: p.nom, depot: `https://github.com/${p.depot}`, statut: p.statut, axe: p.axe, licence: p.licence,
    site: p.site || null, mis_a_jour: p.maj, etat: etatProjet(p).cle, etoiles: p.etoiles ?? null,
    upstream: p.upstream || null, ai_train: p.ai_train ?? null,
    court: p.court, resume: p.resume || null, points: p.points || null, limites: p.limites || null,
    relations: (p.relations || []).filter(r => r.cible),
    page: p.page ? { fr: abs('fr', `projets/${p.slug}/`), en: abs('en', `projets/${p.slug}/`) } : null,
  };
}

// ───────── 5b. Ce que chaque vitrine publie pour les agents ─────────
// Avec --reseau (construction en ligne), le hub relit chaque vitrine de ce domaine :
// son llms.txt, son plan du site, son catalogue IA. Il les relie au lieu de les recopier.
const DECOUVERT = {};
async function lire(url) { try { const r = await fetch(url, { signal: AbortSignal.timeout(10000), redirect: 'follow', headers: { 'User-Agent': 'nic01asfr-hub' } }); return r.ok ? await r.text() : null; } catch { return null; } }
if (RESEAU) {
  for (const p of projets.filter(q => q.site && q.site.startsWith(SITE.url + '/'))) {
    const d = {};
    const llmsT = await lire(p.site + 'llms.txt'); if (llmsT && !/<html/i.test(llmsT)) d.llms = p.site + 'llms.txt';
    const sm = await lire(p.site + 'sitemap.xml'); if (sm && /<(urlset|sitemapindex)/.test(sm)) d.sitemap = p.site + 'sitemap.xml';
    const cat = await lire(p.site + '.well-known/ai-catalog.json'); if (cat) { try { JSON.parse(cat); d.catalogue = p.site + '.well-known/ai-catalog.json'; } catch {} }
    // Image principale de la vitrine (apercu.json, publié par le moteur des vitrines) : reprise en tête de la fiche.
    const ap = await lire(p.site + 'apercu.json'); if (ap) { try { const j = JSON.parse(ap); if (j.image?.src?.startsWith(SITE.url + '/')) d.image = { src: j.image.src, alt: j.image.alt || {} }; } catch {} }
    DECOUVERT[p.slug] = d;
  }
}
const decouverts = (k) => projets.filter(p => DECOUVERT[p.slug]?.[k]);
function chemin(url) { return url && url.startsWith(SITE.url + '/') ? url.slice(SITE.url.length) : null; }

// ───────── 6. Construction ─────────
const erreurs = verifier();
if (erreurs.length) { console.error('ÉCHEC garde-fous :\n- ' + erreurs.join('\n- ')); process.exit(1); }

const fichiers = new Map();
const sitemap = [];
function ajouter(rel, contenu) { fichiers.set(rel, contenu); }
for (const lang of LANGS) {
  const pages = [pageAccueil(lang), pageDemarche(lang), pageComprendre(lang), pageParcours(lang), pageBesoins(lang), pageProduits(lang), pageOutils(lang), pageMcp(lang), pageAtelier(lang), pagePasserelle(lang), pageGrist(lang), ...WIDGETS.map(w => pageWidget(lang, w)), pageCatalogue(lang),
    ...projets.filter(p => p.page).map(p => pageProjet(lang, p))];
  for (const { page, html } of pages) {
    const rel = (lang === 'en' ? 'en/' : '') + page.path + 'index.html';
    ajouter(rel, html);
    if (page.path !== 'archive/') sitemap.push({ path: page.path, lang, lastmod: page.path.startsWith('projets/') && page.path !== 'projets/' ? bySlug[page.path.split('/')[1]].maj : DONNEES_AU });
  }
  for (const p of projets.filter(q => q.page)) ajouter((lang === 'en' ? 'en/' : '') + `projets/${p.slug}/index.md`, markdownProjet(lang, p));
  ajouter(lang === 'fr' ? 'llms.txt' : 'en/llms.txt', llms(lang, false));
  ajouter(lang === 'fr' ? 'llms-full.txt' : 'en/llms-full.txt', llms(lang, true));
}
// Applications autonomes : construites dans leur dépôt, posées dans apps/ (FR) et apps/en/ (EN), servies telles quelles après les mêmes contrôles.
for (const [chemin, maj] of [['geoocr/', '2026-12-23']]) for (const lang of LANGS) sitemap.push({ path: chemin, lang, lastmod: maj });
{
  const racine = new URL('./apps/', import.meta.url);
  for (const e of fs.readdirSync(racine, { recursive: true, withFileTypes: true })) if (e.isFile()) {
    const p = path.join(e.parentPath, e.name), rel = path.relative(fileURLToPath(racine), p).split(path.sep).join('/');
    APPS.add(rel); ajouter(rel, fs.readFileSync(p, /\.(png|zip|woff2)$/.test(rel) ? undefined : 'utf8'));
  }
}
const urls = [...new Set(sitemap.map(s => s.path))];
ajouter('sitemap-hub.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
  sitemap.map(s => `<url><loc>${abs(s.lang, s.path)}</loc><lastmod>${s.lastmod}</lastmod>` +
    LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${abs(l, s.path)}"/>`).join('') + `</url>`).join('\n') + '\n</urlset>\n');
// Plan du site : un index qui renvoie au plan du hub et à celui de chaque vitrine qui en publie un.
ajouter('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  [`  <sitemap><loc>${SITE.url}/sitemap-hub.xml</loc><lastmod>${DONNEES_AU}</lastmod></sitemap>`, ...decouverts('sitemap').map(p => `  <sitemap><loc>${DECOUVERT[p.slug].sitemap}</loc></sitemap>`)].join('\n') + '\n</sitemapindex>\n');
// Robots : tout est lisible ; les robots d'entraînement suivent la règle de chaque dépôt (ai_train: false).
const ROBOTS_ENTRAINEMENT = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot', 'Bytespider'];
const refusEntrainement = tous.filter(p => p.ai_train === false && chemin(p.site)).map(p => chemin(p.site));
ajouter('robots.txt', ['# Règles du domaine nic01asfr.github.io : le hub et chaque vitrine de projet.', '# Lecture et navigation ouvertes à tous ; les robots d\'entraînement suivent la règle de chaque dépôt.', '', 'User-agent: *', 'Allow: /', 'Content-Signal: search=yes, ai-input=yes', '',
  ...(refusEntrainement.length ? ROBOTS_ENTRAINEMENT.flatMap(ua => [`User-agent: ${ua}`, ...refusEntrainement.map(c => `Disallow: ${c}`), '']) : []),
  `Sitemap: ${SITE.url}/sitemap.xml`, ''].join('\n'));
// Réseau : ce que chaque vitrine lit pour se rattacher au hub (« Dans le même ensemble », JSON-LD).
ajouter('api/reseau.json', JSON.stringify({
  version: 1, hub: SITE.url + '/', donnees_au: DONNEES_AU,
  consigne: { fr: 'Chaque vitrine renvoie au hub et à sa fiche, cite ses relations documentées et les projets de sa famille sur le hub, présentés comme tels ; aucun autre rapprochement.', en: 'Each showcase links to the hub and to its record, cites its documented relations and the projects of its family on the hub, presented as such; no other connection.' },
  familles: SITE.axes, relations_types: SITE.relations,
  projets: projets.map(p => ({ slug: p.slug, nom: p.nom, depot: `https://github.com/${p.depot}`, vitrine: p.site || null,
    fiche: p.page ? { fr: abs('fr', `projets/${p.slug}/`), en: abs('en', `projets/${p.slug}/`) } : { fr: abs('fr', `projets/#p-${p.slug}`), en: abs('en', `projets/#p-${p.slug}`) },
    court: p.court, famille: p.axe, statut: p.statut, licence: p.licence, upstream: p.upstream || null,
    relations: (p.relations || []).filter(r => r.cible && bySlug[r.cible]).map(r => ({ type: r.type, cible: r.cible })),
    agents: DECOUVERT[p.slug] || {} })),
  widgets: WIDGETS.map(w => ({ id: w.id, nom: w.nom, vitrine: w.vitrine || null, fiche: { fr: abs('fr', `widgets/${w.id}/`), en: abs('en', `widgets/${w.id}/`) }, court: w.court, partie_de: 'widgets-grist' })),
}, null, 2));
// Script commun que chaque vitrine inclut d'une ligne (« Dans le même ensemble », JSON-LD).
ajouter('reseau.js', fs.readFileSync(new URL('./data/reseau.client.js', import.meta.url), 'utf8'));
ajouter('api/index.json', JSON.stringify({ nom: 'nic01asFr', url: SITE.url, donnees_au: DONNEES_AU, axes: SITE.axes, projets: projets.map(fichejson), widgets: WIDGETS.map(w => ({ id: w.id, nom: w.nom, url: SITE.url + '/widgets/' + w.id + '/', partie_de: 'widgets-grist', fonctions: w.fonctions.map(f => ({ fr: f.fr, en: f.en })) })) }, null, 2));
for (const p of projets) ajouter(`api/projets/${p.slug}.json`, JSON.stringify(fichejson(p), null, 2));
ajouter('.well-known/ai-catalog.json', JSON.stringify({ name: 'nic01asFr', description: RECIT.accueil.desc.en, entries: [
  { type: 'llms-txt', url: SITE.url + '/llms.txt' }, { type: 'llms-full-txt', url: SITE.url + '/llms-full.txt' }, { type: 'llms-txt', url: SITE.url + '/en/llms.txt', lang: 'en' }, { type: 'llms-full-txt', url: SITE.url + '/en/llms-full.txt', lang: 'en' }, { type: 'catalog', url: SITE.url + '/api/index.json' }, { type: 'catalog', url: SITE.url + '/api/reseau.json', name: 'network' }, ...decouverts('llms').map(p => ({ type: 'llms-txt', url: DECOUVERT[p.slug].llms, name: p.nom })), ...decouverts('catalogue').map(p => ({ type: 'ai-catalog', url: DECOUVERT[p.slug].catalogue, name: p.nom })), { type: 'sitemap', url: SITE.url + '/sitemap.xml' }] }, null, 2));
for (const lang of ['fr', 'en']) {
  const cible = PREVIEW ? '../evolution/index.html' : '../evolution/';
  const t = lang === 'fr' ? 'Évolution — page déplacée' : 'Evolution — page moved';
  const d = lang === 'fr' ? 'Cette page a changé d’adresse : la chronologie des outils est désormais sur /evolution/.' : 'This page has moved: the timeline of the tools now lives at /evolution/.';
  ajouter((lang === 'en' ? 'en/' : '') + 'parcours/index.html', `<!doctype html><html lang="${lang}"><meta charset="utf-8"><meta name="robots" content="noindex"><title>${t}</title><meta name="description" content="${d}"><link rel="canonical" href="${abs(lang, 'evolution/')}"><meta http-equiv="refresh" content="0; url=${cible}"><body><h1>${t}</h1><p><a href="${cible}">${lang === 'fr' ? 'Aller à la page Évolution' : 'Go to the Evolution page'}</a></p></body></html>`);
}
// Fichier de validation de la Search Console de Google, servi tel quel à la racine.
ajouter(VERIF_GOOGLE, 'google-site-verification: ' + VERIF_GOOGLE);
// Thème maison (copie à l'identique, jamais modifiée ici) et ses polices, servis sous /ds/.
for (const f of fs.readdirSync(new URL('./ds/', import.meta.url))) if (/\.(css|woff2|txt)$/.test(f)) ajouter('ds/' + f, fs.readFileSync(new URL('./ds/' + f, import.meta.url), /\.woff2$/.test(f) ? undefined : 'utf8'));
// Image de partage commune (1200 x 630).
ajouter('og.png', fs.readFileSync(new URL('./data/og.png', import.meta.url)));
ajouter('404.html', `<!doctype html><html lang="fr" data-pack="maison"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>404</title><link rel="stylesheet" href="/ds/maison.css"><style>${CSS}</style><body><main id="contenu"><div class="hero"><div class="wrap"><p class="eyebrow">404</p><h1><span class="d">Page </span><span class="w">introuvable.</span></h1><p class="lead">Cette adresse n’existe pas. / This address does not exist.</p><div class="btns"><a class="btn" href="/">Accueil</a><a class="btn alt" href="/en/">Home</a></div></div></div></main></body></html>`);

const errSortie = verifierSortie(fichiers);
if (errSortie.length) { console.error('ÉCHEC contrôle de sortie :\n- ' + errSortie.join('\n- ')); process.exit(1); }
if (CHECK_ONLY) { console.log(`OK : ${fichiers.size} fichiers, garde-fous passés`); process.exit(0); }

fs.rmSync(OUT, { recursive: true, force: true });
for (const [rel, c] of fichiers) { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, c); }
console.log(`OK : ${fichiers.size} fichiers écrits dans out/ (${PREVIEW ? 'aperçu' : 'production'})`);
