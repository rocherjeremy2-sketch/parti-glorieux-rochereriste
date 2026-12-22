// Ce que garde le téléphone : les colonnes posées et la partie en cours de chaque application.
//
// Ces opinions restent dans la mémoire du navigateur : rien ne part d'ici.
// Si cette mémoire est refusée, pleine ou abîmée, tout continue en mémoire vive, jusqu'à la fermeture de la page.
// Tout ce qui est lu est vérifié : seuls passent les thèmes, les visions, les portraits et les applications connus.
import D from './donnees.js';
import { mots, portrait, president, texteVision, themes } from './moteur.js';

export const APPLIS = ['politique', 'presidentielle2027', 'pgr'];
const CLE = 'pgr-colonnes', CLE_ENCOURS = 'pgr-colonnes-encours-';
export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/* ---------- la mémoire du navigateur, qui peut se refuser ---------- */
const lit = cle => { try { return JSON.parse(localStorage.getItem(cle)); } catch (e) { return null; } };
const ecrit = (cle, v) => { try { localStorage.setItem(cle, JSON.stringify(v)); return true; } catch (e) { return false; } };
const ote = cle => { try { localStorage.removeItem(cle); return true; } catch (e) { return false; } };

/* ---------- ce qui est reconnu ---------- */
const objet = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});
const themesDe = appli => themes(D, appli === 'presidentielle2027' ? undefined : 'philosophie');
const connue = (theme, v) => theme.visions.some(x => x.id === v);
/** Une date, remise au format ISO ; rien (null) si elle n'en est pas une. */
export const dateISO = x => {
  const t = x instanceof Date ? x.getTime() : typeof x === 'string' && /^\d{4}-\d\d-\d\d/.test(x) ? Date.parse(x) : NaN;
  return Number.isNaN(t) ? null : new Date(t).toISOString();
};

/** Les réponses reconnues : au plus six par thème, dans leur ordre. */
function reponsesConnues(appli, reponses) {
  const r = {}, source = objet(reponses);
  for (const t of themesDe(appli)) {
    const l = Array.isArray(source[t.id]) ? source[t.id].filter(v => connue(t, v)).slice(0, 6) : [];
    if (l.length) r[t.id] = l;
  }
  return r;
}

/**
 * Une colonne enregistrée, réduite à ce qui est reconnu ; rien (null) si son identifiant, son application ou sa date
 * manquent, ou s'il lui reste moins de trois tambours. Un portrait ou un président inconnu est calculé de nouveau.
 */
export function valideColonne(c) {
  const x = objet(c), faite_le = dateISO(x.faite_le);
  if (typeof x.id !== 'string' || !UUID.test(x.id) || !APPLIS.includes(x.appli) || !faite_le) return null;
  const tambours = {}, source = objet(x.tambours);
  for (const t of themesDe(x.appli)) if (connue(t, source[t.id])) tambours[t.id] = source[t.id];
  if (Object.keys(tambours).length < 3) return null;
  const parmi = (liste, id) => liste.some(p => p.id === id);
  const calcule = p => (p ? p.id : null);
  return {
    id: x.id.toLowerCase(),
    appli: x.appli,
    faite_le,
    tambours,
    reponses: reponsesConnues(x.appli, x.reponses),
    portrait: parmi([...D.portraits, D.partage], x.portrait) ? x.portrait : calcule(portrait(D, tambours)),
    president: x.appli !== 'presidentielle2027' ? null : parmi(D.presidents, x.president) ? x.president : calcule(president(D, tambours)),
    tete: x.tete === 'pgr' ? 'pgr' : null,
    au_compte: dateISO(x.au_compte) || false,
  };
}

/** Un nouvel identifiant de colonne. */
export function nouvelId() {
  const c = globalThis.crypto;
  if (c && c.randomUUID) return c.randomUUID();
  const o = new Uint8Array(16);
  if (c && c.getRandomValues) c.getRandomValues(o); else for (let i = 0; i < 16; i++) o[i] = Math.random() * 256;
  o[6] = (o[6] & 15) | 64; o[8] = (o[8] & 63) | 128;
  const h = [...o].map(n => n.toString(16).padStart(2, '0')).join('');
  return [h.slice(0, 8), h.slice(8, 12), h.slice(12, 16), h.slice(16, 20), h.slice(20)].join('-');
}

/* ---------- les colonnes ---------- */
// Ce que la mémoire n'a pas voulu écrire : gardé ici, et repris à chaque lecture et à la prochaine écriture.
const nonEcrites = new Map(), nonEffacees = new Set();

/** Les colonnes gardées (d'une application, ou toutes), de la plus ancienne à la plus récente. */
export function liste(appli) {
  const vues = new Map();
  const gardees = objet(lit(CLE)).colonnes;
  for (const c of [...(Array.isArray(gardees) ? gardees : []), ...nonEcrites.values()]) {
    const v = valideColonne(c);
    if (v && !(nonEffacees.has(v.id) && !nonEcrites.has(v.id))) vues.set(v.id, v);
  }
  return [...vues.values()].filter(c => !appli || c.appli === appli)
    .sort((a, b) => (a.faite_le < b.faite_le ? -1 : a.faite_le > b.faite_le ? 1 : a.id < b.id ? -1 : 1));
}

function range(colonnes) {
  if (!ecrit(CLE, { v: 1, colonnes })) return false;
  nonEcrites.clear(); nonEffacees.clear();
  return true;
}

/**
 * Garde une colonne, ou remplace celle qui porte le même identifiant (pour y noter au_compte, par exemple).
 * L'identifiant, la date, le portrait et le président sont ajoutés s'ils manquent.
 * Rend la colonne telle qu'elle est gardée, ou rien (null) si elle n'est pas reconnue.
 */
export function ajoute(colonne) {
  const x = objet(colonne);
  const c = valideColonne({ ...x, id: x.id || nouvelId(), faite_le: x.faite_le || new Date() });
  if (!c) return null;
  if (!range([...liste().filter(y => y.id !== c.id), c])) nonEcrites.set(c.id, c);
  return c;
}

export function trouve(id) {
  return liste().find(c => c.id === String(id).toLowerCase()) || null;
}

/** Efface une colonne de ce téléphone (pas du compte). Rend vrai si elle y était. */
export function efface(id) {
  const c = trouve(id);
  if (!c) return false;
  if (!range(liste().filter(y => y.id !== c.id))) { nonEcrites.delete(c.id); nonEffacees.add(c.id); }
  return true;
}

/** Efface de ce téléphone toutes les colonnes et toutes les parties en cours (pas le compte). */
export function effaceTout() {
  const ids = liste().map(c => c.id);
  nonEcrites.clear(); nonEffacees.clear();
  if (!ote(CLE)) ids.forEach(id => nonEffacees.add(id));
  APPLIS.forEach(oublieEncours);
}

/* ---------- la partie en cours ---------- */
const encoursVifs = new Map(); // appli → partie que la mémoire n'a pas voulu écrire, ou null si elle n'a pas voulu l'oublier

function valideEncours(appli, e) {
  const x = objet(e), ordre = {}, source = objet(x.ordre);
  for (const t of themesDe(appli)) { // un ordre n'est gardé que s'il contient chaque vision du thème, une seule fois
    const l = source[t.id];
    if (Array.isArray(l) && l.length === t.visions.length && new Set(l).size === l.length && l.every(v => connue(t, v))) ordre[t.id] = [...l];
  }
  const reponses = reponsesConnues(appli, x.reponses);
  if (!Object.keys(ordre).length && !Object.keys(reponses).length) return null;
  const etape = Number.isInteger(x.etape) && x.etape >= 0 && x.etape < 100 ? x.etape : 0;
  return { v: 1, reponses, ordre, etape, maj: dateISO(x.maj) };
}

/** La partie en cours d'une application : { v, reponses, ordre, etape, maj }, ou rien (null). */
export function encours(appli) {
  if (!APPLIS.includes(appli)) return null;
  return valideEncours(appli, encoursVifs.has(appli) ? encoursVifs.get(appli) : lit(CLE_ENCOURS + appli));
}

/** Garde la partie en cours ; la date est mise ici. Rend la partie telle qu'elle est gardée, ou rien (null) si elle est vide. */
export function gardeEncours(appli, e) {
  if (!APPLIS.includes(appli)) return null;
  const x = valideEncours(appli, { ...objet(e), maj: new Date() });
  if (!x) return null;
  if (ecrit(CLE_ENCOURS + appli, x)) encoursVifs.delete(appli); else encoursVifs.set(appli, x);
  return x;
}

export function oublieEncours(appli) {
  if (!APPLIS.includes(appli)) return;
  if (ote(CLE_ENCOURS + appli)) encoursVifs.delete(appli); else encoursVifs.set(appli, null);
}

/* ---------- pour la personne ---------- */
/** Faux si le navigateur a refusé d'écrire : ce qui est montré disparaîtra à la fermeture de la page. */
export function durable() {
  return !nonEcrites.size && !nonEffacees.size && !encoursVifs.size;
}

/** Tout ce que ce téléphone garde, dans un texte JSON lisible : les colonnes, leurs tambours en clair, les parties en cours. */
export function exporte() {
  const enClair = c => Object.fromEntries(themesDe(c.appli).filter(t => c.tambours[t.id])
    .map(t => [mots(c.appli, t.nom), texteVision(c.appli, t.visions.find(v => v.id === c.tambours[t.id])).nom]));
  return JSON.stringify({
    v: 1,
    editeur: 'Parti Glorieux Rocherériste',
    contenu: 'Vos colonnes, telles que cet appareil les garde',
    exporte_le: new Date().toISOString(),
    colonnes: liste().map(c => ({ ...c, en_clair: enClair(c) })),
    en_cours: Object.fromEntries(APPLIS.map(a => [a, encours(a)]).filter(([, e]) => e)),
  }, null, 1);
}
