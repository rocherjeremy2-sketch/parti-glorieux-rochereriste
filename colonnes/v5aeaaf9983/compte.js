// La connexion au compte PGR, et les colonnes gardées dans ce compte.
//
// La personne se connecte sur la page Espace membre du site, jamais ici : ce module emploie la session que le site a
// rangée dans la mémoire du navigateur, et ne demande aucun secret.
// Rien n'est envoyé sans l'accord daté de la personne ; tout ce que garde le compte s'efface à tout moment.
import { UUID, dateISO, valideColonne } from './memoire.js';
import { typo } from './moteur.js';

const BASE = 'https://drcctfzkludeezasoido.supabase.co', CLE_PUBLIQUE = 'sb_publishable_8Hfagm6807YcFt_ZiXot_g_BK7bxu4h';
const CLE = 'pgr-session', ATTENTE = 20000;

/** La page du site où l'on se connecte et où l'on entre son code d'accès personnel. */
export const adresseConnexion = '/membre/';

/* ---------- les erreurs, prêtes à afficher ---------- */
const MESSAGES = {
  hors_ligne: "Vous semblez hors ligne : vérifiez votre connexion à Internet, puis réessayez.",
  connexion_requise: "Connectez-vous à votre compte PGR depuis l'Espace membre.",
  connexion_expiree: "Votre connexion a expiré : reconnectez-vous depuis l'Espace membre.",
  sceau: "Entrez votre code d'accès personnel dans l'Espace membre : vos colonnes ne s'ouvrent qu'avec lui.",
  limite: "Votre compte garde déjà 60 colonnes : effacez-en une avant d'en ajouter.",
  accord: "Rien n'est envoyé sans votre accord.",
  colonne: "Cette colonne n'est pas reconnue.",
  serveur: "L'opération n'a pas abouti. Merci de réessayer.",
};
/** Toutes les erreurs de ce module : `message` en français, `code` (une clé de MESSAGES), `versConnexion` si le remède est à adresseConnexion. */
export class ErreurCompte extends Error {
  constructor(code, plus) {
    super(typo(MESSAGES[code]));
    this.name = 'ErreurCompte';
    this.code = code;
    this.versConnexion = ['connexion_requise', 'connexion_expiree', 'sceau'].includes(code);
    Object.assign(this, plus);
  }
}

/* ---------- la session du site : { at, rt, exp, mail, nom } ---------- */
const brute = () => { try { return localStorage.getItem(CLE); } catch (e) { return null; } };
let secours = null; // si la mémoire refuse une écriture : la session, valable tant que la mémoire ne change pas

function session() {
  const texte = brute();
  if (secours && secours.texte === texte) return secours.session;
  secours = null;
  let s = null;
  try { s = JSON.parse(texte); } catch (e) { /* abîmée : comme si elle n'existait pas */ }
  return s && typeof s.at === 'string' && typeof s.rt === 'string' ? s : null;
}
function garde(s) {
  try { s ? localStorage.setItem(CLE, JSON.stringify(s)) : localStorage.removeItem(CLE); secours = null; }
  catch (e) { secours = { texte: brute(), session: s }; }
  previens();
}
/** Ce que dit un jeton (sans le vérifier : c'est le travail du serveur). */
const charge = t => {
  try {
    const p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'), b = atob(p + '='.repeat((4 - p.length % 4) % 4));
    return JSON.parse(new TextDecoder().decode(Uint8Array.from(b, c => c.charCodeAt(0)))) || {};
  } catch (e) { return {}; }
};

/** L'état de la connexion, sans appel au réseau. sceau : le code d'accès personnel a été entré (aal2). */
export function etat() {
  const s = session();
  if (!s) return { connecte: false, sceau: false, nom: '', mail: '' };
  const q = charge(s.at), md = q.user_metadata || {};
  return { connecte: true, sceau: q.aal === 'aal2', nom: [md.nom, md.prenom].filter(Boolean).join(' ') || s.nom || '', mail: s.mail || '' };
}

/* ---------- prévenir quand la connexion change ---------- */
const abonnes = new Set();
let dernier = '';
function previens() {
  if (!abonnes.size) return;
  const e = etat(), texte = JSON.stringify(e);
  if (texte === dernier) return;
  dernier = texte;
  for (const cb of abonnes) Promise.resolve(e).then(cb); // une erreur dans l'écran n'arrête rien ici
}
const surMemoire = e => { if (e.key === CLE || e.key === null) previens(); };
const surRetour = () => { if (typeof document === 'undefined' || document.visibilityState !== 'hidden') previens(); };
function ecoute(oui) {
  if (typeof addEventListener !== 'function') return;
  const f = oui ? 'addEventListener' : 'removeEventListener';
  globalThis[f]('storage', surMemoire);
  globalThis[f]('pageshow', surRetour);
  globalThis[f]('focus', surRetour);
  if (typeof document !== 'undefined') document[f]('visibilitychange', surRetour);
}
/**
 * Appelle cb(etat) quand la connexion a changé : dans un autre onglet, au retour au premier plan, ou ici même.
 * Rend une fonction qui arrête d'écouter.
 */
export function surChangement(cb) {
  if (!abonnes.size) { dernier = JSON.stringify(etat()); ecoute(true); }
  abonnes.add(cb);
  return () => { if (abonnes.delete(cb) && !abonnes.size) ecoute(false); };
}

/* ---------- les appels ---------- */
async function api(chemin, { m = 'GET', h = {}, b } = {}, t) {
  const entetes = { apikey: CLE_PUBLIQUE, 'Content-Type': 'application/json', ...h };
  if (t) entetes.Authorization = 'Bearer ' + t;
  const arret = new AbortController(), minuterie = setTimeout(() => arret.abort(), ATTENTE);
  let r, texte;
  try {
    r = await fetch(BASE + chemin, { method: m, headers: entetes, body: b ? JSON.stringify(b) : undefined, cache: 'no-store', signal: arret.signal });
    texte = await r.text();
  } catch (e) { throw new ErreurCompte('hors_ligne'); }
  finally { clearTimeout(minuterie); }
  let j = null;
  try { j = texte ? JSON.parse(texte) : null; } catch (e) { /* une page d'erreur, pas du JSON */ }
  if (r.ok) return j;
  // detail : le code d'erreur tel que le lit le site ; base : celui de la base de données
  throw new ErreurCompte('serveur', { statut: r.status, detail: (j && (j.error_code || j.erreur || j.error)) || String(r.status), base: (j && j.code) || null });
}

/* ---------- le jeton : même renouvellement que le site (PGRA), un seul onglet à la fois ---------- */
/** Fait passer les onglets l'un après l'autre, quand le navigateur sait le faire. */
async function seul(fn) {
  const verrous = typeof navigator !== 'undefined' && navigator.locks;
  if (!verrous || !verrous.request) return fn();
  const arret = new AbortController(), minuterie = setTimeout(() => arret.abort(), ATTENTE);
  let parti = false;
  try {
    return await verrous.request(CLE, { signal: arret.signal }, () => { parti = true; clearTimeout(minuterie); return fn(); });
  } catch (e) {
    if (parti) throw e;
    return fn(); // verrou refusé, ou tenu trop longtemps par un onglet endormi
  } finally { clearTimeout(minuterie); }
}

let enCours = null;
/** Le jeton de la session, renouvelé s'il a expiré, ou si c'est celui que le serveur vient de refuser. */
async function jeton(refuse) {
  const s = session();
  if (!s) throw new ErreurCompte('connexion_requise');
  if (Date.now() < s.exp && s.at !== refuse) return s.at;
  if (!enCours) enCours = seul(() => renouvelle(refuse)).finally(() => { enCours = null; });
  return enCours;
}
async function renouvelle(refuse) {
  const valable = x => Date.now() < x.exp && x.at !== refuse;
  // avant : un autre onglet a pu renouveler la session, ou la fermer, pendant l'attente
  const s = session();
  if (!s) throw new ErreurCompte('connexion_requise');
  if (valable(s)) return s.at;
  let j;
  try {
    j = await api('/auth/v1/token?grant_type=refresh_token', { m: 'POST', b: { refresh_token: s.rt } });
  } catch (e) {
    // après un refus : si un autre onglet a renouvelé entre-temps, sa session est la bonne
    const n = session();
    if (n && n.rt !== s.rt && valable(n)) return n.at;
    if (!e.detail || /^5/.test(e.detail)) throw e; // hors ligne ou serveur en panne : la session reste
    if (n && n.rt === s.rt) garde(null);
    throw new ErreurCompte('connexion_expiree');
  }
  // après un succès : ne pas rouvrir une session fermée entre-temps, ni remplacer celle qu'un autre onglet vient de ranger
  const n = session();
  if (!n) throw new ErreurCompte('connexion_requise');
  if (n.rt !== s.rt) return n.at;
  garde({ at: j.access_token, rt: j.refresh_token, exp: Date.now() + ((j.expires_in || 3600) - 60) * 1000, mail: s.mail, nom: s.nom || '' });
  return j.access_token;
}

/** Un appel à la table des colonnes. Sans le code d'accès personnel, la base répondrait « rien » : on le dit avant. */
async function appelle(chemin, options) {
  const depart = session(), moi = depart ? charge(depart.at).sub : null;
  let t = await jeton();
  for (let essai = 0; ; essai++) {
    const q = charge(t);
    if (q.sub !== moi) throw new ErreurCompte('serveur'); // un autre compte s'est connecté entre-temps : rien en son nom
    if (q.aal !== 'aal2') throw new ErreurCompte('sceau');
    try { return await api('/rest/v1/colonnes' + chemin(moi), options, t); }
    catch (e) {
      if (e.statut !== 401) throw e;
      if (essai) throw new ErreurCompte('connexion_expiree');
      t = await jeton(t); // l'horloge du téléphone peut se tromper : un jeton refusé est renouvelé une fois
    }
  }
}

/* ---------- les colonnes du compte ---------- */
const CHAMPS = 'id,appli,faite_le,contenu,accord_le';
/** Une ligne de la base, remise au format d'une colonne enregistrée (ou null si elle n'est pas reconnue). */
const deLaBase = x => valideColonne({ ...x.contenu, id: x.id, appli: x.appli, faite_le: x.faite_le, au_compte: x.accord_le });

/** Les colonnes gardées dans le compte, de la plus ancienne à la plus récente ; `au_compte` porte la date de l'accord. */
export async function mesColonnes() {
  const l = await appelle(moi => `?select=${CHAMPS}&membre=eq.${moi}&order=faite_le.asc`);
  return (Array.isArray(l) ? l : []).map(deLaBase).filter(Boolean);
}

/**
 * Garde une colonne dans le compte. accordLe : le moment où la personne a donné son accord (texte ISO ou Date) ; sans lui,
 * rien ne part. Rend la colonne avec `au_compte`. L'envoyer deux fois ne fait rien de plus et n'est pas une erreur ; si elle
 * a été corrigée depuis (même identifiant, autre contenu), la nouvelle version prend la place de l'ancienne.
 */
export async function enregistre(colonne, accordLe) {
  const accord_le = dateISO(accordLe);
  if (!accord_le) throw new ErreurCompte('accord');
  const c = valideColonne(colonne);
  if (!c) throw new ErreurCompte('colonne');
  const { id, appli, faite_le, tambours, reponses, portrait, president, tete } = c;
  const envoie = () => appelle(() => '', { m: 'POST', h: { Prefer: 'return=minimal' }, b: { id, appli, faite_le, contenu: { tambours, reponses, portrait, president, tete }, accord_le } });
  try { await envoie(); }
  catch (e) {
    // déjà là (deux touches, une réponse perdue en route) ? Un compte plein refuse aussi une colonne qu'il garde déjà.
    const pleine = e.base === 'P0001';
    if (!pleine && e.base !== '23505') throw e;
    const l = await appelle(() => `?select=${CHAMPS}&id=eq.${id}`);
    if (!Array.isArray(l) || !l.length) throw pleine ? new ErreurCompte('limite') : e;
    const gardee = deLaBase(l[0]);
    if (gardee && JSON.stringify({ ...gardee, au_compte: 0 }) === JSON.stringify({ ...c, au_compte: 0 })) return gardee;
    await efface(id);
    await envoie();
  }
  return { ...c, au_compte: accord_le };
}

/** Efface une colonne du compte (pas du téléphone). Si elle n'y est plus, ce n'est pas une erreur. */
export async function efface(id) {
  if (typeof id !== 'string' || !UUID.test(id)) throw new ErreurCompte('colonne');
  await appelle(() => `?id=eq.${id.toLowerCase()}`, { m: 'DELETE', h: { Prefer: 'return=minimal' } });
}

/** Efface du compte toutes les colonnes de la personne (pas celles du téléphone). */
export async function effaceTout() {
  await appelle(moi => `?membre=eq.${moi}`, { m: 'DELETE', h: { Prefer: 'return=minimal' } });
}
