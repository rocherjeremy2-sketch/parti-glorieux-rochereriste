// Les écrans des trois applications : Colonne Politique, Colonnes · Présidentielle 2027, Colonnes au PGR.
import D from './donnees.js';
import * as M from './moteur.js';
import * as memoire from './memoire.js';
import * as compte from './compte.js';
import { Scene, gravee, ORDRE, Z, HAUT, chargeTheme, charge, hauteur, decoupe, toutes } from './scene.js';
import * as P from './partage.js';

const appli = document.documentElement.dataset.appli;
const A = {
  politique: { monde: 'politique', nom: 'Colonne Politique', dossier: 'politique', surtitre: 'Ma colonne politique',
    accueil: ['Élevez votre colonne', 'Huit situations de la vie commune, cinq minutes environ. À chaque réponse, un tambour se pose.'] },
  presidentielle2027: { monde: 'nuit', nom: 'Présidentielle 2027', dossier: 'presidentielle-2027', surtitre: 'Présidentielle 2027',
    accueil: ['Quel président voulez-vous ?', 'Huit situations élèvent votre colonne. Cinq autres disent quel président vous voulez. Huit minutes environ.'] },
  pgr: { monde: 'pgr', nom: 'Colonnes au PGR', dossier: 'pgr', surtitre: 'Ma colonne au PGR',
    accueil: ['Vos idées sont-elles celles du Parti ?', "Élevez votre colonne, en cinq minutes environ. Là où vous pensez comme le Parti, sa liane d'or s'enroule autour du tambour."] },
}[appli];
const NOM = (appli === 'presidentielle2027' ? 'Colonnes · ' : '') + A.nom, monde = A.monde, deux027 = appli === 'presidentielle2027';
const PHILO = M.themes(D, 'philosophie'), PRES = deux027 ? M.themes(D, 'president') : [], TOUS = [...PHILO, ...PRES];
const PARTI = M.colonneParti(D), NOM_PARTI = 'Parti Glorieux Rocherériste';
const theme = id => TOUS.find(t => t.id === id), vision = (t, id) => t.visions.find(v => v.id === id);
const dit = (t, id) => M.texteVision(appli, vision(t, id));
// à l'écran, un nombre ne se sépare pas du mot qui le suit, ni « tambour » de son numéro, ni « sur » du nombre qu'il annonce
const typo = x => { const t = M.typo(x); return typeof t === 'string' ? t.replace(/(\d) (?=[a-zà-ÿ])/g, '$1\u00a0').replace(/(tambour|sur) (?=\d)/gi, '$1\u00a0').replace(/ · /g, '\u00a0· ') : t; }, m = x => M.mots(appli, typo(x));

// ---------------------------------------------------------------- petites fabriques
/** Le texte d'un élément : un mot court à trait d'union (« sont-elles », « lui-même ») ne se coupe pas en bout de ligne. */
const enLignes = x => typo(String(x)).split(/([a-zà-ÿ’]+(?:-[a-zà-ÿ’]+)+)/i).map((t, i) => { if (!(i % 2) || t.length > 14) return t; const e = document.createElement('nobr'); e.textContent = t; return e; });
function h(nom, a, ...enfants) {
  const e = document.createElement(nom);
  for (const [k, v] of Object.entries(a || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'html') e.innerHTML = v; else e.setAttribute(k, v === true ? '' : v);
  }
  for (const x of enfants.flat(3)) if (x != null && x !== false) e.append(...(x.nodeType ? [x] : enLignes(x)));
  return e;
}
const icone = d => h('span', { html: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, style: 'display:contents' });
const I = { retour: 'M15 5l-7 7 7 7', menu: 'M4 7h16M4 12h16M4 17h16', fermer: 'M6 6l12 12M18 6L6 18', va: 'M9 5l7 7-7 7' };
const bouton = (texte, f, cls = '', a = {}) => h('button', { type: 'button', class: 'btn ' + cls, onclick: f, ...a }, h('span', {}, texte));      // le texte d'un seul tenant : « gardez-la » ne s'écarte pas de sa virgule
const ligne = (titre, sous, f) => h('li', {}, h('button', { type: 'button', class: 'ligne', onclick: f }, h('span', {}, h('b', {}, titre), sous && h('small', {}, sous)), icone(I.va)));
const jour = d => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/^1 /, '1er ');
const quand = (c, L) => jour(c.faite_le) + (L.some(x => x !== c && jour(x.faite_le) === jour(c.faite_le)) ? ` à ${new Date(c.faite_le).getHours()} h ${String(new Date(c.faite_le).getMinutes()).padStart(2, '0')}` : '');
const $ = id => document.getElementById(id);
const attend = ms => new Promise(r => setTimeout(r, ms));
const calme = matchMedia('(prefers-reduced-motion: reduce)');
const large = matchMedia('(min-width:900px) and (min-height:520px),(min-width:560px) and (max-height:519px) and (orientation:landscape)');

// ---------------------------------------------------------------- l'ossature
const page = $('page'), annonce = $('annonce'); let scene, moi, sien, etoile = null;
let partie = null;      // la partie en cours : { reponses, ordre, etape }
let col = null;         // la colonne montrée au résultat (une colonne enregistrée)
const va = r => { if (location.hash === '#' + r) route(); else location.hash = r; };
/** Change d'écran sans ajouter de page à l'historique. */
const remplace = r => { history.replaceState(history.state, '', '#' + r); route(); };
/** Un écran qui n'existe plus (partie finie, colonne effacée) : retour au début de la visite, sans piéger le bouton « précédent ». */
const sors = () => { if (dernier > 0) history.go(-dernier); else remplace('accueil'); };

const regleVue = v => { page.style.setProperty('--vue', v + 'vh'); if (CSS.supports('height', '1dvh')) page.style.setProperty('--vue', v + 'dvh'); };
/** La part de la hauteur laissée à la scène : `vue` au plus, et moins s'il le faut pour que le premier bouton se voie sans défiler (jamais moins de 30). */
function place(contenu, vue) {
  const plaque = h('div', { class: 'plaque', style: 'visibility:hidden' }, contenu); page.replaceChildren(plaque); const b = plaque.querySelector('.btn'); if (large.matches || !b) return vue;
  return Math.max(30, Math.min(vue, 100 - (b.getBoundingClientRect().bottom - plaque.getBoundingClientRect().top + 14) / innerHeight * 100));
}
/** Pose le contenu d'un écran dans la plaque. vue : part de l'écran laissée à la scène (téléphone). */
function ecran({ vue = 58, titre, contenu, cadre, duree, tient }) {
  document.title = (titre ? typo(titre) + ' · ' : '') + NOM; annonce.textContent = '';
  regleVue(tient ? place(contenu, vue) : vue);
  const plaque = h('div', { class: 'plaque' }, h('div', { class: 'entre' }, contenu)); page.replaceChildren(plaque); window.scrollTo(0, 0);
  const t = plaque.querySelector('h1'); if (t && ecran.deja) { t.tabIndex = -1; t.focus({ preventScroll: true }); } ecran.deja = true;
  if (cadre) return scene.cadre(cadrage(cadre), duree); return Promise.resolve();
}
/** La zone libre de la scène, entre le haut de l'écran et la plaque. */
function cadrage(c) {
  const el = $('scene').getBoundingClientRect(), tete = document.querySelector('.haut').getBoundingClientRect(), pl = page.querySelector('.plaque'), q = pl && pl.getBoundingClientRect();
  const haut = tete.bottom - el.top + (monde === 'pgr' ? 12 : 8), bas = large.matches || !pl ? el.height - 26 : Math.min(el.height, q.top + window.scrollY - el.top - 12);
  return { haut, bas: Math.max(bas, haut + 90), droite: large.matches && q ? q.left : el.width, couvert: tete.height - (monde === 'pgr' ? 4 : 12), fond: large.matches || !pl ? el.height : Math.min(el.height, q.top + window.scrollY - el.top + 3), ...c };
}
const sortie = async () => { const e = page.querySelector('.plaque>div'); if (e && !calme.matches) { e.classList.add('sort'); await attend(190); } };

/** Le nom d'une fenêtre, pour un lecteur d'écran : son titre. */
const nomme = d => { const t = d.querySelector('h2'); if (t) d.setAttribute('aria-label', t.textContent); };
function dialogue(...contenu) {
  const d = h('dialog', {}, h('button', { type: 'button', class: 'fermer', 'aria-label': 'Fermer', onclick: () => d.close() }, icone(I.fermer)), contenu);
  d.addEventListener('close', () => d.remove()); d.addEventListener('click', e => { if (e.target === d) d.close(); }); document.body.append(d); nomme(d); new MutationObserver(() => nomme(d)).observe(d, { childList: true, subtree: true }); d.showModal(); return d;
}
const confirme = (titre, texte, oui, non = 'Annuler') => new Promise(r => { let v = false; const d = dialogue(h('h2', {}, titre), h('p', { style: 'margin-top:10px' }, texte), h('div', { class: 'boutons' }, bouton(oui, () => { v = true; d.close(); }), bouton(non, () => d.close(), 'second'))); d.addEventListener('close', () => r(v)); });

// ---------------------------------------------------------------- la colonne à l'écran
const lianes = t => { if (appli !== 'pgr') return null; const l = {}; for (const x of PHILO) if (t[x.id] && t[x.id] === PARTI[x.id]) l[x.id] = true; return l; };
/** La colonne d'une partie en cours : les tambours déjà posés. */
function enCours() { const t = M.colonne(D, partie.reponses, 'philosophie'); let n = 0; while (n < 8 && t[ORDRE[n]]) n++; return { tambours: t, n, liane: lianes(t) }; }
/** La colonne terminée, telle que la dessine la scène : sa date est gravée au pied. */
function entiere(c, nom = true) {
  const p = [...D.portraits, D.partage].find(x => x.id === c.portrait) || D.partage;
  return deux027 ? { tambours: c.tambours, liane: null, president: c.president, tete: c.tete === 'pgr' ? 'pgr' : 'vide', n: 10, nom: nom ? gravee(c.faite_le) : '' }
    : { tambours: c.tambours, liane: lianes(c.tambours), chapiteau: p.chapiteau, n: 9, nom: nom ? gravee(c.faite_le) : '' };
}
const CADRE = c => ({ zBas: 0, zHaut: hauteur(c) + 0.25, largeur: 3 });
/** Le haut de la colonne seul, quand la scène est petite. */
const TETE = c => large.matches ? CADRE(c) : { zBas: Math.max(0, hauteur(c) - 4.2), zHaut: hauteur(c) + 0.3, kMax: 80 };
const sommet = n => Z.socle + Math.min(n, 9) * Z.tambour;

// ---------------------------------------------------------------- 1. l'accueil
function accueil() {
  fermeEtoile(); col = null; partie = memoire.encours(appli); const deja = partie && Object.keys(partie.reponses).length, mes = memoire.liste(appli);
  let c; if (appli === 'pgr') c = { parti: true }; else { const p = D.portraits[Math.floor(Math.random() * D.portraits.length)]; c = { tambours: p.colonne, chapiteau: p.chapiteau, n: 9 }; if (deux027) { c.president = D.presidents[Math.floor(Math.random() * 6)].id; c.tete = 'vide'; c.n = 10; } }
  moi = { c }; scene.montre([moi]);
  const neuve = () => commence(true), suite = () => reprend();
  const dit1 = avis; avis = '';
  ecran({ vue: 57, tient: true, cadre: { ...CADRE(c), zHaut: c.parti ? 10.3 : deux027 ? 11.9 : 11 }, duree: 0, contenu: h('div', { class: 'centre' },
    dit1 ? h('p', { class: 'or', role: 'status', style: 'margin-bottom:14px' }, dit1, ' ', h('a', { class: 'lien', href: compte.adresseConnexion + '?voir=colonnes' }, 'Ouvrir mon Espace membre')) : null, h('h1', {}, A.accueil[0]), h('p', { class: 'doux' }, A.accueil[1]), h('p', { class: 'em or', style: 'margin-top:8px' }, 'Un résultat juste : le même calcul pour tous.'),
    h('div', { class: 'boutons' + (deja ? ' deux' : '') }, deja ? [bouton(prochaine() >= TOUS.length ? 'Voir ma colonne' : prochaine() > 7 ? `Reprendre : votre président, ${prochaine() - 7} sur 5` : `Reprendre au tambour\u00a0${prochaine() + 1}`, suite), bouton('Recommencer', async () => { if (deja < 3 || await confirme('Recommencer ?', `Vos ${deja} réponses déjà données seront effacées.`, 'Recommencer')) neuve(); }, 'second')] : bouton(mes.length ? 'Élever une nouvelle colonne' : 'Commencer', neuve)),
    h('div', { class: 'liens' }, mes.length ? h('a', { class: 'lien', href: '#mes-colonnes' }, deux027 ? 'Mon Temple' : 'Mes colonnes') : null, h('a', { class: 'lien', href: '#apropos' }, 'À propos et données')),
    h('p', { class: 'petit doux', style: 'margin-top:8px' }, `Édité par le ${NOM_PARTI}. Vos réponses restent sur votre appareil.`)) });
}
/** Le rang de la première situation sans réponse. */
const prochaine = () => { const i = TOUS.findIndex(t => !(partie.reponses[t.id] || []).length); return i < 0 ? TOUS.length : i; };
async function commence() {
  const g = Math.random().toString(36).slice(2), ordre = {}; for (const t of TOUS) ordre[t.id] = M.melange(t.visions.map(v => v.id), g);
  partie = { reponses: {}, ordre, etape: 0 }; memoire.gardeEncours(appli, partie); col = null; await sortie();
  if (!calme.matches && moi && !moi.c.parti) { const c = moi.c; for (const i of [9, 8, 7, 6, 5, 4, 3, 2, 1, 0]) { if (i >= c.n || (i === 8 && !c.president)) continue; scene.leve(moi, i, i > 7 ? 200 : 260); await attend(i > 7 ? 110 : 60); } await attend(170); }
  va('situation-1');
}
function reprend() { if (!Object.keys(partie.ordre || {}).length) return commence(); const i = prochaine(); i >= TOUS.length ? termine() : va('situation-' + (i + 1)); }

// ---------------------------------------------------------------- 2. une situation
function situation(i) {
  const t = TOUS[i]; if (!partie) partie = memoire.encours(appli); if (!partie || !t) return sors(); if (i > prochaine()) return remplace('situation-' + (prochaine() + 1));
  const pres = t.questionnaire === 'president', rang = pres ? i - 8 : i, total = pres ? 5 : 8, c = enCours(); if (!pres) c.n = Math.min(c.n, i);
  moi = { c }; scene.montre([moi]); if (!pres) { chargeTheme(monde, t.id).catch(() => {}); if (c.liane) charge(monde, { ...c, tambours: PARTI, liane: { etat: true } }).catch(() => {}); }
  let choix = [...(partie.reponses[t.id] || [])], hesite = choix.length > 1; const ordre = partie.ordre[t.id] || t.visions.map(v => v.id);
  const reps = h('div', { class: 'reps', role: 'radiogroup', 'aria-labelledby': 'demande' }), pose = h('div', { class: 'boutons' });
  reps.addEventListener('keydown', e => { const s = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!s) return; e.preventDefault(); const l = [...reps.children], k = l.indexOf(document.activeElement); l[(k + s + l.length) % l.length].focus(); });
  const montre = () => { if (hesite) pose.scrollIntoView({ block: 'nearest', behavior: calme.matches ? 'auto' : 'smooth' }); annonce.textContent = hesite ? pose.textContent + '.' : ''; };      // le bouton qui dit quoi faire ne reste pas sous l'écran, et il est lu
  let pris = false; const suite = async () => { if (pris || !partie) return; pris = true; partie.reponses[t.id] = choix; partie.etape = i + 1; memoire.gardeEncours(appli, partie); await sortie(); va((pres && i < TOUS.length - 1 ? 'situation-' + (i + 2) : 'tambour-' + (i + 1))); };
  const rend = () => {
    reps.setAttribute('role', hesite ? 'group' : 'radiogroup');
    reps.replaceChildren(...ordre.map(id => { const sel = choix.includes(id); return h('button', { type: 'button', class: 'rep', role: hesite ? null : 'radio', [hesite ? 'aria-pressed' : 'aria-checked']: String(sel), 'data-v': id, onclick: () => {
      if (pris) return; if (hesite) { choix = sel ? choix.filter(x => x !== id) : [...choix, id].slice(-2); rend(); reps.querySelector(`[data-v="${id}"]`).focus({ preventScroll: true }); montre(); } else { choix = [id]; rend(); reps.querySelector(`[data-v="${id}"]`).focus(); setTimeout(suite, calme.matches ? 0 : 170); }
    } }, h('i', { 'aria-hidden': 'true' }), h('span', {}, m(vision(t, id).reponse))); }));
    pose.replaceChildren(...(hesite ? [bouton(choix.length < 2 ? (choix.length ? 'Choisissez encore une réponse' : 'Choisissez deux réponses') : pres ? 'Garder ces deux réponses' : 'Poser le tambour', suite, '', { disabled: choix.length < 2 })] : choix.length ? [bouton('Garder cette réponse', suite)] : []));
    bascule.setAttribute('aria-checked', String(hesite));
  };
  const bascule = h('button', { type: 'button', class: 'hesite', role: 'switch', onclick: () => { hesite = !hesite; if (!hesite) choix = choix.slice(-1); rend(); bascule.focus({ preventScroll: true }); montre(); } }, h('span', { 'aria-hidden': 'true' }), typo("J'hésite entre deux réponses"));
  rend();
  ecran({ titre: m(t.nom), vue: 30, cadre: pres ? { zBas: 6.6, zHaut: 9.5, kMax: 120 } : { zBas: Math.max(0.9, sommet(i) - 1.9), zHaut: sommet(i) + 0.75, kMax: 118 }, contenu: h('div', {},
    h('p', { class: 'cap' }, `${pres ? 'Votre président' : m(t.nom)} · ${rang + 1} sur ${total}`), h('p', { class: 'situation', id: 'situation' }, m(t.situation)), h('h1', { class: 'demande', id: 'demande', 'aria-labelledby': 'situation demande' }, m(t.demande)), reps, bascule, pose) });
  if (TOUS[i + 1] && !pres && i < 7) chargeTheme(monde, TOUS[i + 1].id).catch(() => {});
}

// ---------------------------------------------------------------- 3. le tambour se pose
async function tambour(i) {
  const t = TOUS[i]; if (!partie) partie = memoire.encours(appli); if (!partie || !t || !(partie.reponses[t.id] || []).length) return sors();
  const moment = tourne, pres = t.questionnaire === 'president'; const tb = M.colonne(D, partie.reponses), v = pres ? null : tb[t.id], w = !pres && dit(t, v), commun = !pres && v === PARTI[t.id];
  const p = pres ? M.president(D, tb) : null, c = enCours(); c.n = pres ? 8 : i; if (pres) c.president = p.id; moi = { c }; scene.montre([moi]);
  const z = sommet(pres ? 8 : i), cadre = { zBas: Math.max(0.2, z - 2.1), zHaut: z + 1.9, kMax: 150 };
  const dernier = i === TOUS.length - 1, suivant = () => { sortie().then(() => dernier ? termine() : va('situation-' + (i + 2))); };
  const deux = partie.reponses[t.id], hesite = !pres && deux.length === 2 ? h('p', { class: 'petit doux', style: 'margin-top:8px' }, `Vous hésitiez entre « ${dit(t, deux[0]).nom} » et « ${dit(t, deux[1]).nom} » : ${deux.includes(v) ? 'à égalité, la dernière choisie l’emporte.' : 'voici la vision la plus proche des deux.'}`) : null;
  const parti = appli === 'pgr' && !pres ? (commun ? h('p', { class: 'note' }, h('b', { class: 'or' }, "Le Parti pense comme vous : sa liane d'or s'enroule.")) : h('p', { class: 'note' }, h('b', { class: 'or' }, `Le Parti voit autrement : ${dit(t, PARTI[t.id]).nom}. `), dit(t, PARTI[t.id]).phrase)) : null;
  const contenu = h('div', { class: 'centre' },
    h('p', { class: 'cap' }, pres ? 'Le neuvième tambour' : `${m(t.nom)} · tambour ${i + 1} sur 8`), h('h1', {}, pres ? 'Votre président' : w.nom), h('p', { class: 'doux' }, pres ? p.voeu : w.phrase),
    h('p', { class: 'em or', style: 'margin-top:8px' }, pres ? `Son signe, taillé dans la pierre : ${p.signe}.` : `Taillé dans la pierre : ${w.motif}.`), hesite, parti,
    h('div', { class: 'boutons' + (pres ? '' : ' deux') }, bouton(dernier ? 'Voir ma colonne' : 'Continuer', suivant), pres ? null : bouton('Ce n’est pas tout à fait moi', () => corrige(t, i), 'second'))), vue = place(contenu, 62);
  regleVue(vue); scene.cadre(cadrage({ ...cadre, fond: innerHeight }), 700);      // la plaque n'est pas encore là : la photo descend jusqu'en bas
  await attend(calme.matches ? 0 : 330);
  if (tourne !== moment) return; await scene.tombe(moi, pres ? 8 : i); if (tourne !== moment) return;
  ecran({ titre: pres ? 'Votre président' : w.nom, vue, cadre, duree: 300, contenu });
  annonce.textContent = pres ? 'Votre président. Le neuvième tambour est posé.' : `${w.nom}. Tambour ${i + 1} posé.`;
  if (i === 7 && deux027) page.querySelector('.btn').textContent = 'Et maintenant, le président';
}
/** Choisir soi-même la vision d'un thème. */
function corrige(t, i, apres) {
  const actuel = apres ? col.tambours[t.id] : M.tambour(t, partie.reponses[t.id]);      // apres : une colonne finie ; sinon, la partie en cours
  const d = dialogue(h('h2', {}, m(t.nom)), h('p', { class: 'doux', style: 'margin-top:8px' }, 'Choisissez la vision qui vous ressemble le plus.'), h('div', { class: 'reps' }, t.visions.map(v => { const x = dit(t, v.id); return h('button', { type: 'button', class: 'rep', 'aria-pressed': String(v.id === actuel), onclick: () => {
    d.close(); if (v.id === actuel) return; if (apres) return apres(v.id); partie.reponses[t.id] = [v.id]; memoire.gardeEncours(appli, partie); moi.c.n = i; const moment = tourne; scene.leve(moi, i).then(() => { if (tourne === moment) tambour(i); });
  } }, h('i', { 'aria-hidden': 'true' }), h('span', {}, h('b', {}, x.nom), h('br'), x.phrase)); })));
}

// ---------------------------------------------------------------- 4. la colonne est élevée
function nouvelle(reponses) {
  const tb = M.colonne(D, reponses, deux027 ? undefined : 'philosophie'), p = M.portrait(D, tb), q = deux027 ? M.president(D, tb) : null, r = M.ressemblance(D, tb, PARTI, TOUS.map(t => t.id));
  return { appli, tambours: tb, reponses, portrait: p.id, president: q ? q.id : null, tete: deux027 && r.globale >= 70 ? 'pgr' : null, au_compte: false };
}
async function termine() {
  col = memoire.ajoute(nouvelle(partie.reponses)); memoire.oublieEncours(appli); partie = null; termine.pose = true; va('colonne-' + col.id);
}
const portraitDe = c => { const p = M.portrait(D, c.tambours); return p && p.id === c.portrait ? p : { ...([...D.portraits, D.partage].find(x => x.id === c.portrait)), ...(p ? { classement: p.classement } : {}) }; };
const presidentDe = c => c.president ? M.president(D, c.tambours) : null;

let avis = '';                      // ce que l'accueil doit dire, une fois
const DOSSIER = { politique: 'politique', presidentielle2027: 'presidentielle-2027', pgr: 'pgr' };
/** La colonne demandée : sur cet appareil, sinon dans le compte. Rend null (et change d'écran) si elle n'est nulle part, si elle est d'une autre application, ou si la personne est déjà ailleurs. */
async function cherche(id) {
  const moment = tourne; let c = memoire.trouve(id) || (col && col.id === id ? col : null);
  if (!c && memoire.UUID.test(id)) {
    scene.montre([]); ecran({ titre: 'Un instant', vue: 57, cadre: { zBas: 0, zHaut: 11, largeur: 3 }, contenu: h('div', { class: 'centre' }, h('h1', {}, 'Un instant…'), h('p', { class: 'doux', role: 'status' }, 'Nous cherchons votre colonne dans votre compte PGR.')) });
    try { c = (await compte.mesColonnes()).find(x => x.id === id.toLowerCase()) || null; if (!c) avis = 'Cette colonne n’est plus dans votre compte PGR, ni sur cet appareil.'; } catch (e) { avis = 'Cette colonne n’est pas sur cet appareil. ' + e.message; }
  }
  if (tourne !== moment) { avis = ''; return null; }
  if (!c) { sors(); return null; }
  if (c.appli !== appli) { location.replace('/colonnes/' + DOSSIER[c.appli] + '/?colonne=' + c.id); return null; }
  return c;
}
async function resultat(id) {
  const moment = tourne, trouvee = await cherche(id); if (!trouvee) return; col = trouvee; if (col.au_compte) relisCompte();
  const p = portraitDe(col), q = presidentDe(col), c = entiere(col), entre = termine.pose; termine.pose = false;
  if (entre) { c.n = deux027 ? 9 : 8; c.nom = ''; } moi = { c }; scene.montre([moi]);
  if (entre) { page.replaceChildren(h('div', { class: 'plaque', style: 'opacity:0' })); page.style.setProperty('--vue', '60vh'); scene.cadre(cadrage({ ...CADRE(entiere(col)), zBas: 3.2, fond: innerHeight, bas: large.matches ? undefined : innerHeight * .6 }), 800); await attend(calme.matches ? 0 : 420); if (tourne !== moment) return; await scene.tombe(moi, 9); c.nom = gravee(col.faite_le); scene.demande(); await attend(calme.matches ? 0 : 200); if (tourne !== moment) return; }
  const r = M.ressemblance(D, col.tambours, PARTI, TOUS.map(t => t.id));
  ecran({ titre: 'Votre colonne', vue: 60, tient: true, cadre: CADRE(c), duree: entre ? 1000 : 700, contenu: h('div', {}, h('div', { class: 'centre' },
    h('p', { class: 'cap' }, deux027 ? 'Présidentielle 2027' : 'Votre colonne'), h('h1', {}, deux027 ? 'Votre colonne' : p.idee), h('p', { class: 'doux' }, deux027 ? q.voeu : p.phrase),
    h('div', { class: 'boutons deux' }, bouton('Ouvrir la colonne', () => ouvreEtoile()), bouton('Partager', () => fenetrePartage(), 'second')),
    deux027 ? h('p', { class: 'em petit', style: 'margin-top:18px' }, col.tete === 'pgr' ? `Taillé dans la tête de la colonne : le signe du ${NOM_PARTI}, proche de vos idées (${r.globale} %). Dès que les candidats seront là, ce sera la marque du plus proche de vous.` : 'Le médaillon attend : il portera la marque du candidat le plus proche de vous, dès que les candidats seront là.') : null),
    h('ul', { class: 'lignes' },
      ligne(deux027 ? 'Mes treize réponses' : 'Tambour par tambour', 'Ce que dit chaque pierre, et comment la changer', () => va('pierres-' + col.id)),
      ligne('Vous et le Parti', r.globale == null ? '' : `${r.globale} % de ressemblance, une pensée ${r.mot === 'en partie' ? 'proche en partie' : r.mot}`, () => va('parti-' + col.id)),
      deux027 ? ligne('Les candidats', 'Ils arrivent, avec leurs sources', () => va('candidats-' + col.id)) : null,
      ligne(deux027 ? 'Les six présidents' : 'Les cinq chapiteaux', deux027 ? 'Six signes, et celui du vôtre' : 'Ce que dit chacun, et le vôtre', () => va('chapiteaux-' + col.id)),
      ligne(deux027 ? 'Mon Temple' : 'Mes colonnes', deux027 ? 'Vos colonnes, une par date' : 'Vos colonnes dans le temps', () => va('mes-colonnes')),
      ligne('Comment c’est calculé', 'Le même calcul pour tous, écrit en clair', () => va('calcul-' + col.id)),
      ligne('Garder dans mon compte PGR', col.au_compte ? 'Gardée le ' + jour(col.au_compte) : 'Seulement si vous le voulez', () => fenetreCompte()),
      ligne('Élever une nouvelle colonne', null, () => commence())),
    h('p', { class: 'note centre' }, `Édité par le ${NOM_PARTI}. ${col.au_compte ? '' : memoire.durable() ? 'Cette colonne n’est gardée que sur votre appareil.' : 'Votre navigateur ne garde rien : cette colonne disparaîtra quand vous fermerez la page. Partagez-la, ou enregistrez son image.'}`)) });
}

// ---------------------------------------------------------------- 5. l'étoile
async function ouvreEtoile() { if (etoile || ouvreEtoile.va) return; ouvreEtoile.va = true; try { await ouvre1(); } finally { ouvreEtoile.va = false; } }
async function ouvre1() {
  const moment = tourne; let mod; try { mod = await import('./etoile.js'); } catch (e) { dialogue(h('h2', {}, 'L’étoile ne s’ouvre pas'), h('p', { style: 'margin-top:10px' }, 'Vérifiez votre connexion à Internet, puis réessayez.')); return; }
  if (!col || tourne !== moment) return; window.scrollTo({ top: 0, behavior: calme.matches ? 'auto' : 'smooth' }); const c = entiere(col);
  let i = -1; const info = h('div', { 'aria-hidden': 'true' }), T = PHILO, bs = T.map(t => { const a = vision(t, col.tambours[t.id]), b = vision(t, PARTI[t.id]), s = t.visions.filter(v => !v.double); return { id: t.id, nom: t.nom, valeur: a.valeur, parti: b.valeur, commun: a.id === b.id, vision: dit(t, a.id).nom, visionParti: dit(t, b.id).nom, debut: dit(t, s[0].id).nom, fin: dit(t, s.at(-1).id).nom }; });
  let avecParti = appli === 'pgr'; const montre = () => { const b = bs[i]; info.replaceChildren(...(b ? [h('p', { class: 'cap' }, b.nom), h('h2', { style: 'margin-top:4px' }, b.vision), h('p', { class: 'doux', style: 'margin-top:6px' }, `Au cœur : ${b.debut}. À la pointe : ${b.fin}.`), avecParti ? h('p', { class: 'or', style: 'margin-top:4px' }, b.commun ? 'Le Parti pense comme vous.' : `Le Parti : ${b.visionParti}.`) : null].filter(Boolean) : [h('p', { class: 'doux' }, matchMedia('(pointer:coarse)').matches ? 'Faites tourner l’étoile du doigt. Touchez une pointe pour lire le thème.' : 'Faites tourner l’étoile. Cliquez sur une pointe pour lire le thème.')])); };
  await sortie(); if (tourne !== moment) return;
  const voir = bouton(avecParti ? 'Cacher le Parti' : 'Voir le Parti en or', () => { avecParti = !avecParti; etoile.montreParti(avecParti); voir.textContent = typo(avecParti ? 'Cacher le Parti' : 'Voir le Parti en or'); montre(); }, 'second');
  await ecran({ titre: 'La forme de vos idées', vue: 64, cadre: CADRE(c), duree: 420, contenu: h('div', { class: 'centre' }, h('h1', { class: 'cap' }, 'La forme de vos idées'), h('div', { style: 'min-height:104px;margin-top:8px' }, info), h('div', { class: 'boutons deux' }, bouton('Refermer la colonne', () => fermeEtoile(true)), voir)) }); if (tourne !== moment) return;
  montre(); const el = h('div', { class: 'etoile' }); $('scene').removeAttribute('aria-hidden'); $('scene').append(el); const v = scene.vue, pc = decoupe(monde, c, v.x, v.y, v.k, Math.min(2, devicePixelRatio || 1));
  const pl = page.querySelector('.plaque'), bas = large.matches ? scene.H : pl.getBoundingClientRect().top, haut = cadrage({}).haut; el.style.bottom = Math.max(0, scene.H - bas) + 'px';
  etoile = mod.creeEtoile(el, { monde, branches: bs, pieces: { ...pc, image: k => pc.tambours[k] }, montreParti: avecParti, marge: { haut }, surChoix: k => { i = k; montre(); }, surOuverture: u => { moi.alpha = u > 0.02 ? 0 : 1; scene.demande(); } });
  el.addEventListener('keydown', e => { if (e.key === 'Escape') fermeEtoile(true); }); el.querySelector('.et-porte')?.focus({ preventScroll: true }); etoile.ouvre();
}
async function fermeEtoile(anime) {
  if (!etoile) return; const e = etoile; etoile = null; if (anime) { try { await e.ferme(); } catch (x) { /* fermée quand même */ } }
  e.detruit(); document.querySelector('#scene .etoile')?.remove(); $('scene').setAttribute('aria-hidden', 'true'); if (moi) moi.alpha = 1; scene.demande(); if (anime && col) resultat(col.id);
}

// ---------------------------------------------------------------- 6. les pages du résultat
async function avecColonne(id, f) { const c = await cherche(id || ''); if (!c) return; col = c; fermeEtoile(); f(); }
const montreMoi = c => { moi = { c }; scene.montre([moi]); };

/** Une pierre change dans une colonne que garde aussi le compte PGR. Rend la colonne à garder ici, ou null si la personne renonce. */
const versionDuCompte = neuve => new Promise(fin => {
  let rendue = null, envoi = false; const msg = h('p', { class: 'msg', role: 'status' });
  const accepte = bouton('J’accepte, mettez-la à jour', async () => {
    envoi = accepte.disabled = true; msg.textContent = 'Un instant…';
    try { rendue = await compte.enregistre(neuve, new Date()); } catch (e) { msg.replaceChildren(...[e.message, e.versConnexion && h('a', { class: 'lien', href: compte.adresseConnexion, target: '_blank', rel: 'opener' }, 'Ouvrir l’Espace membre')].filter(Boolean).flatMap(x => [x, ' '])); }
    envoi = accepte.disabled = false; if (rendue || !d.open) { d.close(); fin(rendue); }
  });
  const d = dialogue(h('h2', {}, 'Cette colonne est aussi dans votre compte PGR'), h('p', { style: 'margin-top:10px' }, 'Si vous l’acceptez, la nouvelle version y prend la place de l’ancienne. Sinon, la pierre change seulement ici, et votre compte garde l’ancienne version.'), msg,
    h('div', { class: 'boutons' }, accepte, bouton('Non, changer seulement ici', () => { rendue = { ...neuve, id: null, faite_le: null }; d.close(); }, 'second')));
  d.addEventListener('close', () => { if (!envoi) fin(rendue); });
});
function pierres() {
  montreMoi(entiere(col)); const change = t => corrige(t, 0, async v => { const rep = { ...col.reponses, [t.id]: [v] }; for (const x of TOUS) if (!rep[x.id]) rep[x.id] = [col.tambours[x.id]];
    const moment = tourne, y = scrollY, avant = col.portrait, neuve = { ...nouvelle(rep), id: col.id, faite_le: col.faite_le }, choisie = col.au_compte ? await versionDuCompte(neuve) : neuve; if (!choisie) return;
    const gardee = memoire.ajoute(choisie); if (tourne !== moment) return; col = gardee || col; history.replaceState(history.state, '', '#pierres-' + col.id); await route(); scrollTo(0, y); const b = page.querySelector(`[data-t="${t.id}"]`); if (b) b.focus({ preventScroll: true }); annonce.textContent = col.portrait === avant ? 'La pierre a changé.' : 'La pierre a changé, et ce que dit votre colonne aussi.'; });
  ecran({ titre: 'Tambour par tambour', vue: 44, cadre: CADRE(moi.c), contenu: h('div', {}, h('p', { class: 'cap' }, 'Du bas vers le haut'), h('h1', {}, deux027 ? 'Mes treize réponses' : 'Tambour par tambour'),
    h('ol', { class: 'themes' }, TOUS.map((t, i) => { const v = dit(t, col.tambours[t.id]); return h('li', {}, h('p', { class: 'cap' }, i < 8 ? `${i + 1} · ${m(t.nom)}` : `Le président · ${m(t.nom)}`), h('h3', {}, v.nom), h('p', { class: 'doux' }, v.phrase), v.motif ? h('p', { class: 'petit em or' }, `Dans la pierre : ${v.motif}.`) : null,
      h('div', { style: 'display:flex;gap:22px;flex-wrap:wrap' }, i < 8 ? h('button', { type: 'button', class: 'btx', onclick: () => { window.scrollTo({ top: 0, behavior: 'smooth' }); scene.cadre(cadrage({ zBas: sommet(i) - 0.55, zHaut: sommet(i + 1) + 0.45, kMax: 230 }), 800); } }, 'La voir de près') : null, h('button', { type: 'button', class: 'btx', 'data-t': t.id, onclick: () => change(t) }, 'La changer'))); })),
    retourColonne()) });
}
const retourColonne = () => h('div', { class: 'boutons' }, bouton('Revenir à ma colonne', () => va('colonne-' + col.id), 'second'));

function parti() {
  const ids = TOUS.map(t => t.id), r = M.ressemblance(D, col.tambours, PARTI, ids); moi = { c: entiere(col), dx: -1.35 }; sien = { c: { parti: true }, dx: 1.35 }; scene.montre([moi, sien]);
  const communs = PHILO.filter(t => col.tambours[t.id] === PARTI[t.id]).length;
  ecran({ titre: 'Vous et le Parti', vue: 50, cadre: { zBas: 0, zHaut: Math.max(hauteur(moi.c), 10) + 0.3, largeur: 5.4 }, contenu: h('div', {}, h('div', { class: 'centre' }, h('p', { class: 'cap' }, 'Votre colonne et celle du Parti'), h('h1', {}, 'Vous et le Parti'),
    h('p', { class: 'grand or', style: 'margin-top:12px' }, r.globale + ' %'), h('p', { class: 'doux', style: 'margin-top:4px' }, `de ressemblance : une pensée ${r.mot === 'proche' ? 'proche' : r.mot === 'en partie' ? 'proche en partie' : 'éloignée'}. ${communs ? `${communs} tambour${communs > 1 ? 's' : ''} sur 8 en commun.` : 'Aucun tambour en commun.'}`),
    h('p', { class: 'petit doux', style: 'margin-top:8px' }, `À gauche, votre colonne. À droite, celle du ${NOM_PARTI}${deux027 ? ', qui ne se présente pas en 2027 et vise 2032' : ''}. Elle est comparée à la vôtre exactement comme toute autre colonne.`)),
    h('ol', { class: 'themes' }, TOUS.map(t => { const a = dit(t, col.tambours[t.id]), b = dit(t, PARTI[t.id]), x = r.parTheme[t.id], c = col.tambours[t.id] === PARTI[t.id]; return h('li', {}, h('p', { class: 'cap' }, m(t.nom)),
      c ? [h('h3', {}, a.nom), h('p', { class: 'or' }, 'La même vision : 100 %.')] : h('div', { class: 'face' }, h('div', {}, h('p', { class: 'qui' }, 'Vous'), h('h3', {}, a.nom)), h('div', {}, h('p', { class: 'qui' }, 'Le Parti'), h('h3', {}, b.nom))), c ? null : h('p', { class: 'petit doux', style: 'margin-top:8px' }, `Le Parti : ${b.phrase}`), c ? null : h('p', { class: 'petit', style: 'margin-top:8px' }, `Ressemblance sur ce thème : ${String(x).replace('.', ',')} %`), h('div', { class: 'jauge', style: `--v:${x}`, 'aria-hidden': 'true' })); })),
    h('div', { class: 'boutons deux' }, h('a', { class: 'btn', href: '/histoire/' }, 'Découvrir le Parti'), h('a', { class: 'btn second', href: '/recrutement/' }, 'Rejoindre le Parti')), retourColonne()) });
}

function calcul() {
  montreMoi(entiere(col)); const p = portraitDe(col), q = presidentDe(col), R = M.REGLES; const para = k => R[k] ? h('p', {}, m(R[k])) : null;
  const table = l => h('div', { class: 'table' }, h('table', {}, h('tbody', {}, l.map(x => h('tr', {}, h('th', { scope: 'row' }, x.idee), h('td', {}, `${x.globale} %`))))));
  ecran({ titre: 'Le calcul', vue: 36, cadre: TETE(moi.c), contenu: h('div', { class: 'texte' }, h('p', { class: 'cap' }, 'Un résultat juste'), h('h1', {}, 'Comment c’est calculé'), h('p', { class: 'doux' }, 'Le même calcul pour tous, sans exception. Rien n’est caché.'),
    h('h2', {}, 'Votre tambour'), para('tambour'), para('doubles'), h('h2', {}, 'La ressemblance'), para('ressemblance'), para('parti'), h('h2', {}, 'Ce que dit votre colonne'), para('portrait'), para('partage'), h('p', { class: 'em' }, p.texte), p.classement ? table(p.classement) : null, q ? [h('h2', {}, 'Votre président'), para('president'), h('p', { class: 'em' }, q.texte), table(q.classement)] : null,
    h('h2', {}, 'Les tables de ressemblance'), h('p', {}, `Les situations, les visions et ces tables sont écrites par le ${NOM_PARTI}, qui édite l’application. Elles sont ici en entier, pour que chacun puisse les lire et refaire le calcul.`), h('p', { class: 'doux' }, '100 : la même vision. Autour de 75 : la même famille. Près de 0 : deux visions contraires.'),
    TOUS.map(t => h('details', {}, h('summary', {}, m(t.nom)), h('div', { class: 'table' }, h('table', {}, h('thead', {}, h('tr', {}, h('td'), t.visions.map(v => h('th', { scope: 'col' }, dit(t, v.id).nom)))), h('tbody', {}, t.visions.map(a => h('tr', {}, h('th', { scope: 'row' }, dit(t, a.id).nom), t.visions.map(b => h('td', {}, String(t.prox[a.id][b.id]).replace('.', ','))))))))) ), retourColonne()) });
}

function listeChapiteaux(c) {
  if (deux027) return D.presidents.map(x => ({ president: x.id, signe: x.signe, nom: x.idee, texte: x.phrase, mien: c && c.president === x.id }));
  const F = {}; for (const x of [...D.portraits, D.partage]) (F[x.chapiteau] = F[x.chapiteau] || []).push(x); const p = c && [...D.portraits, D.partage].find(x => x.id === c.portrait);
  return Object.keys(D.ordres).map(k => ({ chapiteau: k, tambour: (F[k][0].colonne || { liberte_ordre: 'moeurs' }).liberte_ordre, nom: D.ordres[k].nom, texte: D.ordres[k].idee, mien: !!p && p.chapiteau === k }));
}
function chapiteaux() {
  montreMoi(entiere(col)); const L = listeChapiteaux(col), dpr = Math.min(3, devicePixelRatio || 1), K = deux027 ? 108 : 58, haute = i => deux027 ? 118 : Math.ceil((0.62 + Math.max(...L.slice(i - i % 2, i - i % 2 + 2).map(e => HAUT[e.chapiteau])) * 1.04) * K) + 4;
  const ul = h('ul', { class: 'chaps' + (deux027 ? ' six' : '') }, L.map((e, i) => h('li', { class: e.mien ? 'mien' : '' }, h('canvas', { width: 180 * dpr, height: haute(i) * dpr, role: 'img', 'aria-label': typo(e.signe ? 'Taillé dans la pierre : ' + e.signe : e.nom) }), h('h3', {}, e.nom), h('p', {}, e.texte))));
  ecran({ titre: deux027 ? 'Les six présidents' : 'Les cinq chapiteaux', vue: 40, cadre: { ...CADRE(moi.c), zBas: deux027 ? 7.6 : 7.4, kMax: 110 }, contenu: h('div', {}, h('div', { class: 'centre' }, h('p', { class: 'cap' }, deux027 ? 'Le neuvième tambour' : 'Le chapeau de la colonne'), h('h1', {}, deux027 ? 'Les six présidents' : 'Les cinq chapiteaux'), h('p', { class: 'doux' }, deux027 ? 'Chaque président a son signe, taillé dans la pierre.' : 'Le chapiteau dit ce qui compte le plus pour vous.')), ul, h('div', { class: 'boutons deux' }, bouton('Partager cette page', () => fenetrePartage('chapiteaux')), bouton('Revenir à ma colonne', () => va('colonne-' + col.id), 'second'))) });
  P.chargeVignettes(monde, L).then(() => ul.querySelectorAll('canvas').forEach((cv, i) => { const g = cv.getContext('2d'); g.scale(dpr, dpr); g.imageSmoothingQuality = 'high'; P.vignette(g, monde, L[i], 90, deux027 ? 110 : haute(i), K); })).catch(() => {});
}

function candidats() {
  montreMoi(entiere(col)); const r = M.ressemblance(D, col.tambours, PARTI, TOUS.map(t => t.id));
  ecran({ titre: 'Les candidats', vue: 44, cadre: { ...CADRE(moi.c), zBas: 7.4, kMax: 110 }, contenu: h('div', { class: 'texte' }, h('p', { class: 'cap' }, 'Présidentielle 2027'), h('h1', {}, 'Les candidats arrivent'),
    h('p', {}, 'Bientôt, chaque candidat aura sa colonne, élevée avec ce qu’il a lui-même écrit ou déclaré. Vous verrez lequel est le plus proche de vous, et sa marque sera taillée dans la tête de votre colonne.'),
    h('ul', {}, h('li', {}, 'Chaque position aura sa source et sa date.'), h('li', {}, 'Tous les candidats seront traités de la même façon, avec le même calcul.'), h('li', {}, 'Une position que nous ne trouvons pas restera vide : rien ne sera deviné.')),
    h('p', {}, 'Votre colonne est gardée : vous n’aurez pas à recommencer.'),
    h('ul', { class: 'lignes', style: 'margin-top:18px' }, ligne(NOM_PARTI, `Vise 2032 · ${r.globale} % de ressemblance avec vous`, () => va('parti-' + col.id))), retourColonne()) });
}

// ---------------------------------------------------------------- 7. mes colonnes, le Temple
let relu = false;
/** Une colonne effacée du compte ailleurs (Mon Espace sur un autre appareil, l'application du Parti) n'est plus dite « gardée dans votre compte ». */
async function relisCompte() {
  const e = compte.etat(); if (relu || !e.connecte || !e.sceau || !memoire.liste().some(c => c.au_compte)) return; relu = true;
  try { const ids = new Set((await compte.mesColonnes()).map(c => c.id)), L = memoire.liste().filter(c => c.au_compte && !ids.has(c.id)); if (!L.length) return; L.forEach(c => memoire.ajoute({ ...c, au_compte: false })); if (/^#(mes-colonnes|colonne-)/.test(location.hash) && !document.querySelector('dialog[open]')) route(); } catch (er) { relu = false; }
}
async function mesColonnes() {
  relisCompte(); fermeEtoile(); const L = memoire.liste(appli).reverse(); if (!L.length) return remplace('accueil'); if (deux027) return temple(L);
  const l3 = L.slice(0, 3).reverse(); scene.montre(l3.map((c, i) => ({ c: { ...entiere(c), nom: '' }, dx: (i - (l3.length - 1) / 2) * 2.5 }))); moi = scene.colonnes[0];
  ecran({ titre: 'Mes colonnes', vue: 46, cadre: { zBas: 0, zHaut: 11.1, largeur: Math.max(3, l3.length * 2.55) }, contenu: h('div', {}, h('h1', { class: 'centre' }, 'Mes colonnes'), listeColonnes(L), h('div', { class: 'boutons' }, bouton('Élever une nouvelle colonne', () => commence()))) });
}
function listeColonnes(L) {
  return h('ul', { class: 'themes' }, L.map((c, i) => { const e = L[i + 1] ? M.evolution(D, L[i + 1], c) : null;
    return h('li', {}, h('h3', {}, quand(c, L)), deux027 ? null : h('p', { class: 'em' }, portraitDe(c).idee), e ? h('p', { class: 'petit doux' }, e.changes.length ? `Depuis la précédente, ${e.changes.length} pierre${e.changes.length > 1 ? 's' : ''}${e.changes.length > 4 ? ` sur ${TOUS.length}` : ''} ${e.changes.length > 1 ? 'ont' : 'a'} changé${e.changes.length > 4 ? '' : ' : ' + e.changes.map(x => m(theme(x.theme).nom)).join(', ')}.` : 'Rien n’a changé depuis la précédente.') : null, c.au_compte ? h('p', { class: 'petit em or' }, 'Gardée dans votre compte PGR.') : null,
      h('div', { style: 'display:flex;gap:22px' }, h('button', { type: 'button', class: 'btx', onclick: () => va('colonne-' + c.id) }, 'La revoir'), h('button', { type: 'button', class: 'btx', onclick: async () => { if (!await confirme('Effacer cette colonne ?', c.au_compte ? 'Elle sera effacée de cet appareil et de votre compte PGR.' : 'Elle sera effacée de cet appareil. C’est définitif.', 'Effacer')) return; if (c.au_compte) { try { await compte.efface(c.id); } catch (e) { dialogue(h('h2', {}, 'La colonne est encore dans votre compte'), h('p', { style: 'margin-top:10px' }, e.message)); return; } } memoire.efface(c.id); route(); } }, 'L’effacer'))); }));
}
async function temple(L) {
  const moment = tourne, T = await import('./temple.js').catch(() => null), ok = T && T.existe; if (tourne !== moment) return; moi = { c: entiere(L[0]) }; if (!ok) scene.montre([moi]);
  ecran({ titre: 'Mon Temple', vue: 57, cadre: ok ? null : CADRE(moi.c), contenu: h('div', {}, h('div', { class: 'centre' }, h('p', { class: 'cap' }, 'Vos colonnes portent votre Temple'), h('h1', {}, 'Mon Temple'), h('p', { class: 'doux' }, L.length > 1 ? 'Chaque colonne porte sa date, gravée au pied. Le Temple grandit avec vous.' : 'Votre première colonne est debout, sa date gravée au pied. Revenez avant le vote, puis à chaque élection : le Temple grandira avec vous.')), listeColonnes(L), h('div', { class: 'boutons' }, bouton('Élever une nouvelle colonne', () => commence()))) });
  if (ok) T.montre(scene, [...L].reverse(), cadrage({}));
}

// ---------------------------------------------------------------- 8. partager
function fenetrePartage(quoi = 'colonne') {
  const p = portraitDe(col), q = presidentDe(col), r = PHILO.filter(t => col.tambours[t.id] === PARTI[t.id]).length; const img = h('img', { class: 'apercu', alt: '', width: 540, height: 960 }), msg = h('p', { class: 'msg centre', role: 'status' }); let b = null, nom = '', tour = 0;
  const pret = bouton('Partager l’image', async () => { if (!b) return; const x = await P.partage(b, nom, NOM, 'https://parti-glorieux-rochereriste.fr/colonnes/' + A.dossier + '/'); msg.textContent = x === 'enregistre' ? 'L’image est enregistrée.' : x === 'partage' ? 'Merci !' : ''; }, '', { disabled: true });
  const fait = async k => { const n = ++tour; b = null; pret.disabled = true; msg.textContent = 'L’image se prépare…'; img.removeAttribute('src'); try {
    const x = k === 'colonne' ? await P.imageColonne({ monde, c: entiere(col), surtitre: A.surtitre, titre: deux027 ? 'Ma colonne' : p.idee, phrase: deux027 ? q.voeu.replace('Vous voulez', 'Je veux') : p.phrase.replace('vous prenez', 'je prends'), plus: appli === 'pgr' ? !r ? 'Aucun tambour ne porte la liane d’or du Parti' : `${r} tambour${r > 1 ? 's' : ''} sur 8 ${r > 1 ? 'portent' : 'porte'} la liane d’or du Parti` : null })
      : await P.imageChapiteaux({ monde, surtitre: NOM, titre: deux027 ? 'Quel président voulez-vous ?' : 'Quel chapiteau êtes-vous ?', sous: deux027 ? 'Six présidents possibles, un signe pour chacun.' : 'Cinq chapiteaux possibles pour votre colonne.', liste: listeChapiteaux(col) });
    if (n !== tour) return; b = x; nom = k === 'colonne' ? 'ma-colonne.jpg' : deux027 ? 'les-six-presidents.jpg' : 'les-cinq-chapiteaux.jpg'; img.src = URL.createObjectURL(b); img.alt = k === 'colonne' ? 'Votre colonne et ce qu’elle dit' : deux027 ? 'La page des six présidents' : 'La page des cinq chapiteaux'; pret.disabled = false; msg.textContent = ''; } catch (e) { msg.textContent = 'L’image n’a pas pu être préparée. Vérifiez votre connexion, puis réessayez.'; } };
  const choix = (k, t) => h('button', { type: 'button', class: 'rep', role: 'radio', 'aria-checked': String(k === quoi), 'data-k': k, onclick: () => { d.querySelectorAll('[data-k]').forEach(x => x.setAttribute('aria-checked', String(x.dataset.k === k))); fait(k); } }, h('i', { 'aria-hidden': 'true' }), h('span', {}, t));
  const d = dialogue(h('h2', {}, 'Partager'), h('div', { class: 'reps', role: 'radiogroup', 'aria-label': 'Quelle image partager' }, choix('colonne', 'Ma colonne'), choix('chapiteaux', deux027 ? 'La page des six présidents' : 'La page des cinq chapiteaux')), img, msg, h('div', { class: 'boutons deux' }, pret, bouton('Enregistrer l’image', () => { if (b) { P.enregistre(b, nom); msg.textContent = 'L’image est enregistrée.'; } }, 'second')), h('p', { class: 'petit doux', style: 'margin-top:12px' }, 'L’image est faite sur votre appareil. Vous montrez vos idées à qui vous voulez, et à personne d’autre.')); fait(quoi);
}

// ---------------------------------------------------------------- 9. le compte PGR
function fenetreCompte() {
  const corps = h('div', {}), d = dialogue(corps), msg = h('p', { class: 'msg', role: 'status' }); let arret = () => {};
  const rend = () => { const e = compte.etat(); let x;
    if (col.au_compte) x = [h('h2', {}, 'Dans votre compte PGR'), h('p', { style: 'margin-top:10px' }, `Cette colonne est gardée depuis le ${jour(col.au_compte)}. Vous la retrouvez dans Mon Espace, sur tous vos appareils.`), msg, h('div', { class: 'boutons deux' }, h('a', { class: 'btn', href: '/membre/?voir=colonnes' }, 'Ouvrir Mon Espace'), bouton('La retirer du compte', async () => { try { await compte.efface(col.id); col = memoire.ajoute({ ...col, au_compte: false }) || col; rend(); } catch (er) { msg.textContent = er.message; } }, 'second'))];
    else { const texte = [h('h2', {}, 'Garder cette colonne dans votre compte PGR ?'), h('p', { style: 'margin-top:10px' }, 'Vos idées politiques sont des données sensibles. Elles ne quittent votre appareil que si vous l’acceptez ici.'), h('div', { class: 'texte' }, h('ul', {}, h('li', {}, `Ce qui est gardé : vos ${deux027 ? 'treize réponses' : 'huit tambours'}, leur résultat et la date.`), h('li', {}, 'Qui la voit : vous, une fois connecté. Le Parti n’en tire aucune statistique.'), h('li', {}, 'Combien de temps : jusqu’à ce que vous l’effaciez, ou que vous supprimiez votre compte.'), h('li', {}, 'Vous pouvez la retirer à tout moment, ici ou dans Mon Espace.')))];
      x = e.connecte && e.sceau ? [...texte, msg, h('p', { class: 'petit doux', style: 'margin-top:8px' }, `Compte : ${e.nom || e.mail}`), h('div', { class: 'boutons deux' }, bouton('J’accepte, gardez-la', async ev => { const b = ev.currentTarget, quand = new Date(); b.disabled = true; msg.textContent = 'Un instant…'; try { col = memoire.ajoute(await compte.enregistre(col, quand)) || col; msg.textContent = ''; rend(); } catch (er) { b.disabled = false; msg.textContent = er.message; if (er.versConnexion) rend(); } }), bouton('Non merci', () => d.close(), 'second'))]
        : [...texte, h('p', { class: 'note' }, e.connecte ? 'Il reste à valider votre code d’accès personnel, sur le site du Parti.' : 'Connectez-vous d’abord à votre compte PGR. La page s’ouvre à côté : revenez ici ensuite, votre colonne vous attend.'), msg, h('div', { class: 'boutons deux' }, h('a', { class: 'btn', href: compte.adresseConnexion, target: '_blank', rel: 'opener' }, e.connecte ? 'Valider mon code' : 'Me connecter'), bouton('Plus tard', () => d.close(), 'second'))]; }
    corps.replaceChildren(...x); };
  rend(); arret = compte.surChangement(() => rend()) || (() => {}); d.addEventListener('close', () => { arret(); if (location.hash.startsWith('#colonne-')) resultat(col.id); });
}

// ---------------------------------------------------------------- 10. à propos
function apropos() {
  fermeEtoile(); if (!moi) { moi = { c: { parti: true } }; scene.montre([moi]); }
  const n = memoire.liste().length;
  ecran({ titre: 'À propos', vue: 34, cadre: TETE(moi.c), contenu: h('div', { class: 'texte' }, h('p', { class: 'cap' }, A.nom), h('h1', {}, 'À propos'),
    h('p', {}, `Cette application est éditée par le ${NOM_PARTI}. Elle compare des visions du monde, pas des étiquettes. Votre résultat vient de vos réponses, et d’elles seules.`),
    h('h2', {}, 'Vos données'), h('ul', {}, h('li', {}, 'Vos réponses restent sur votre appareil. Rien n’est envoyé au Parti.'), h('li', {}, 'Une colonne ne va dans votre compte PGR que si vous l’acceptez, colonne par colonne.'), h('li', {}, 'Pas de publicité, pas de mesure d’audience, pas de statistiques.')),
    h('div', { class: 'liens', style: 'justify-content:flex-start' }, h('a', { class: 'lien', href: '/confidentialite/' }, 'Confidentialité'), h('a', { class: 'lien', href: '/legales/' }, 'Mentions légales'), h('a', { class: 'lien', href: '/contact/' }, 'Nous écrire')),
    h('h2', {}, 'Sur cet appareil'), h('p', {}, n ? `${n} colonne${n > 1 ? 's' : ''} gardée${n > 1 ? 's' : ''}, toutes applications confondues.` : 'Aucune colonne gardée.'),
    h('div', { class: 'boutons deux' }, n ? bouton('Télécharger mes colonnes', () => P.enregistre(new Blob([memoire.exporte()], { type: 'application/json' }), 'mes-colonnes.json'), 'second') : null, bouton('Tout effacer de cet appareil', async () => { if (await confirme('Tout effacer ?', 'Toutes vos colonnes et vos réponses, dans les trois applications, seront effacées de cet appareil. Celles de votre compte PGR y restent.', 'Tout effacer')) { memoire.effaceTout(); va('accueil'); } }, 'second')),
    h('div', { class: 'boutons' }, bouton('Revenir', () => history.length > 1 ? history.back() : va('accueil')))) });
}

// ---------------------------------------------------------------- le chemin
function menu() {
  const l = (t, r) => h('li', {}, h('a', { class: 'ligne', href: r, onclick: () => d.close() }, h('span', {}, h('b', {}, t)), icone(I.va))); const mes = memoire.liste(appli);
  const d = dialogue(h('h2', {}, NOM), h('ul', { class: 'lignes' }, l('Accueil', '#accueil'), mes.length ? l(deux027 ? 'Mon Temple' : 'Mes colonnes', '#mes-colonnes') : null, l('Les trois applications', '/colonnes/'), installee() ? null : ligne('Installer l’application', 'Sur votre écran d’accueil, comme les autres', () => { d.close(); installe(); }), l('À propos et données', '#apropos'), l(`Le site du ${NOM_PARTI}`, '/')));
}
// Installer : le navigateur le propose lui-même quand il sait le faire, sinon on dit comment.
let offre = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); offre = e; }); addEventListener('appinstalled', () => { offre = null; });
const installee = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
async function installe() {
  if (offre) { const o = offre; offre = null; try { await o.prompt(); return; } catch (e) { /* on explique */ } }
  dialogue(h('h2', {}, 'Installer l’application'), h('div', { class: 'texte' }, h('ul', {}, h('li', {}, h('b', {}, 'Sur iPhone : '), 'dans Safari, touchez Partager, puis « Sur l’écran d’accueil ».'), h('li', {}, h('b', {}, 'Sur Android : '), 'ouvrez le menu de votre navigateur, puis touchez « Ajouter à l’écran d’accueil » ou « Installer ».'), h('li', {}, h('b', {}, 'Sur ordinateur : '), 'ouvrez le menu de votre navigateur, puis choisissez « Installer ».')), h('p', { class: 'doux' }, 'Rien n’est téléchargé en plus, et vos colonnes restent sur votre appareil.')));
}
let tourne = 0, dernier = -1;      // tourne : le numéro de l'écran demandé ; dernier : son rang dans la visite
async function route() {
  if (!history.state || history.state.rang == null) history.replaceState({ rang: dernier + 1 }, ''); dernier = history.state.rang;
  let r = 'accueil'; try { r = decodeURIComponent(location.hash.slice(1)) || 'accueil'; } catch (e) { /* adresse abîmée */ }
  const n = ++tourne, [, nom, reste] = r.match(/^([a-z]+(?:-colonnes)?)(?:-(.+))?$/) || [0, 'accueil'];
  document.querySelectorAll('dialog').forEach(d => d.close()); if (!['colonne'].includes(nom)) fermeEtoile(); $('retour').dataset.vers = nom;
  const f = { accueil, 'mes-colonnes': mesColonnes, apropos, situation: () => situation(+reste - 1), tambour: () => tambour(+reste - 1), colonne: () => { fermeEtoile(); return resultat(reste); },
    pierres: () => avecColonne(reste, pierres), parti: () => avecColonne(reste, parti), calcul: () => avecColonne(reste, calcul), chapiteaux: () => avecColonne(reste, chapiteaux), candidats: () => avecColonne(reste, candidats) }[nom] || accueil;
  await f(); return n;
}
function recule(e) {
  const r = location.hash.slice(1), i = +(r.split('-')[1] || 0); e.preventDefault(); if (etoile) return fermeEtoile(true);
  if (r.startsWith('situation-')) return i > 1 ? va((TOUS[i - 1].questionnaire === 'president' && i > 9 ? 'situation-' : 'tambour-') + (i - 1)) : va('accueil');
  if (r.startsWith('tambour-')) return va('situation-' + i); if (/^(pierres|parti|calcul|chapiteaux|candidats)-/.test(r)) return va('colonne-' + r.replace(/^[a-z]+-/, ''));
  if (!r || r === 'accueil') return location.assign('/colonnes/'); va('accueil');
}

scene = new Scene($('scene'), monde); $('retour').addEventListener('click', recule); $('menu').addEventListener('click', menu); addEventListener('hashchange', route);
const haut = document.querySelector('.haut'); addEventListener('scroll', () => { const pl = page.querySelector('.plaque'); haut.classList.toggle('plein', !!pl && !large.matches && pl.getBoundingClientRect().top < haut.offsetHeight + 6); }, { passive: true });
addEventListener('keydown', e => { if (e.key === 'Escape' && etoile) fermeEtoile(true); });
document.fonts.ready.then(() => scene.demande()); document.fonts.load('600 20px Fraunces').then(() => scene.demande()).catch(() => {});
const demandee = new URLSearchParams(location.search).get('colonne'); if (demandee && memoire.UUID.test(demandee)) history.replaceState(null, '', location.pathname + '#colonne-' + demandee); route();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/colonnes/sw.js').then(() => navigator.serviceWorker.ready).then(() => setTimeout(async () => { if (navigator.connection && navigator.connection.saveData) return; for (const f of toutes(monde)) await fetch(f).catch(() => {}); }, 5000)).catch(() => {});
