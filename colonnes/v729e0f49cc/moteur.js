// Le calcul des Colonnes.
//
// Portage de moteur/Colonne.kt et moteur/Temple.kt (application « Politique au PGR ») : mêmes règles, mêmes résultats.
// Le même calcul pour tous : les portraits, les présidents et le Parti sont des colonnes comme les autres,
// sans coefficient, sans bonus, sans seuil qui leur soit propre.
//
// D : le contenu de donnees.js. Une colonne : { thème: vision }. Des réponses : { thème: [visions, de la première à la dernière choisie] }.

/** Sous cette ressemblance (en %), aucun portrait n'est donné : c'est l'Esprit partagé. */
export const SEUIL_PORTRAIT = 55;

/** La typographie française de ce qui s'affiche : apostrophes courbes, espaces insécables avant « ? ! ; : » et « % ». */
export function typo(texte) {
  if (typeof texte !== 'string') return texte;
  return texte.replace(/'/g, '’').replace(/ (?=[?!;:»])/g, '\u00a0').replace(/« /g, '«\u00a0').replace(/(\d) %/g, '$1\u00a0%');
}

/** Le calcul écrit en clair, pour la page qui l'explique. */
export const REGLES = {
  tambour: "Votre réponse donne le tambour du thème. Si vous en gardez deux, le tambour prend la vision la plus proche des deux à la fois. À égalité, c'est la dernière que vous avez choisie.",
  doubles: "Trois visions sont doubles : « Hériter pour refonder », « L'unité et les provinces » et « La diarchie ». Chacune réunit deux visions de son thème : qui garde ses deux moitiés la reçoit. Ce sont aussi les visions du Parti dans ces trois thèmes.",
  ressemblance: "Sur chaque thème, une table dit combien deux visions se ressemblent, de 0 à 100. La ressemblance de deux colonnes est la moyenne de leurs thèmes. Chaque thème compte autant. Le résultat est arrondi à l'unité inférieure.",
  portrait: "Huit colonnes servent de repères, une pour chaque grande façon de voir. La vôtre est comparée à chacune. La plus ressemblante donne votre chapiteau et le texte de votre colonne. À égalité sous un même chapiteau, c'est celle qui a le plus de tambours en commun avec vous. S'il le faut encore, on remonte la colonne depuis le bas : le premier tambour qui les distingue décide.",
  partage: `Vous recevez le chapiteau composite quand aucun ne se détache : soit deux chapiteaux arrivent à égalité, soit aucune des huit colonnes n'atteint ${SEUIL_PORTRAIT} % de ressemblance avec vous.`,
  president: "Le signe de votre président se trouve de la même façon, avec vos cinq réponses sur lui. À égalité, c'est celui qui partage le plus de vos réponses. S'il le faut encore, on reprend les cinq questions dans l'ordre : la première qui les distingue décide.",
  parti: "Le Parti Glorieux Rocherériste est comparé comme les autres : la même table, la même moyenne, aucun avantage.",
};
for (const k in REGLES) REGLES[k] = typo(REGLES[k]);

const connue = (theme, vision) => theme.visions.some(v => v.id === vision);

/** La proximité en demi-points, entière : les comparaisons se font sans arrondi. */
const demis = (theme, a, b) => Math.round(theme.prox[a][b] * 2);

/** Les thèmes, du bas de la colonne vers le haut. questionnaire : 'philosophie', 'president', ou rien pour tous. */
export function themes(D, questionnaire) {
  return D.themes.filter(t => !questionnaire || t.questionnaire === questionnaire);
}

/**
 * Le tambour d'un thème : la vision v qui rend la plus grande la somme des proximités entre v et chaque réponse.
 * En cas d'égalité : 1) les deux faces d'une vision double à parts égales → la vision double ;
 * 2) sinon, une vision que la personne a choisie ; 3) puis la plus proche de sa dernière réponse, de l'avant-dernière…
 * Rien (null) quand il n'y a aucune réponse connue.
 */
export function tambour(theme, reponses) {
  const valides = (Array.isArray(reponses) ? reponses : []).filter(r => connue(theme, r));
  if (!valides.length) return null;
  const compte = new Map();
  for (const r of valides) compte.set(r, (compte.get(r) || 0) + 1);
  const score = new Map(theme.visions.map(v => {
    let s = 0;
    for (const [i, n] of compte) s += n * demis(theme, i, v.id);
    return [v.id, s];
  }));
  const meilleur = Math.max(...score.values());
  let candidats = theme.visions.map(v => v.id).filter(id => score.get(id) === meilleur);
  if (candidats.length === 1) return candidats[0];
  // 1) les deux faces d'une vision double, à parts égales
  for (const w of theme.visions) {
    if (!w.double || w.double.length !== 2 || !candidats.includes(w.id)) continue;
    const [f1, f2] = w.double;
    if (compte.has(f1) && compte.get(f1) === compte.get(f2)) return w.id;
  }
  // 2) une vision que la personne a choisie
  const choisis = candidats.filter(id => compte.has(id));
  if (choisis.length) candidats = choisis;
  // 3) la plus proche de la dernière réponse, puis de l'avant-dernière, et ainsi de suite
  for (let i = valides.length - 1; i >= 0 && candidats.length > 1; i--) {
    const m = Math.max(...candidats.map(id => demis(theme, valides[i], id)));
    candidats = candidats.filter(id => demis(theme, valides[i], id) === m);
  }
  return candidats[0];
}

/** La colonne d'une personne : le tambour de chaque thème où elle a répondu. */
export function colonne(D, reponses, questionnaire) {
  const c = {};
  for (const t of themes(D, questionnaire)) {
    const v = tambour(t, reponses && reponses[t.id]);
    if (v) c[t.id] = v;
  }
  return c;
}

/** La colonne du Parti : sa vision de chaque thème, comme une personne qui aurait toujours répondu de la même façon. */
export function colonneParti(D, questionnaire) {
  const c = {};
  for (const t of themes(D, questionnaire)) if (t.parti) c[t.id] = t.parti;
  return c;
}

/** Le mot qui se lit sous un pourcentage : « proche », « en partie », « éloignée ». */
export function mot(D, pourcent) {
  const l = D.lecture.find(x => pourcent >= x.de && pourcent <= x.a);
  return l ? l.mot : null;
}

/**
 * La ressemblance de deux colonnes : sur chaque thème renseigné des deux côtés (parmi idsThemes, tous par défaut),
 * la proximité entre leurs deux visions ; puis la moyenne des thèmes, chacun du même poids, arrondie à l'unité inférieure.
 * Sous trois thèmes communs, globale et mot sont nuls. La ressemblance de A avec B est celle de B avec A.
 */
export function ressemblance(D, a, b, idsThemes) {
  const A = a || {}, B = b || {}, parTheme = {};
  let somme = 0, communs = 0, enCommun = 0;
  for (const t of themes(D)) {
    if ((idsThemes && !idsThemes.includes(t.id)) || !connue(t, A[t.id]) || !connue(t, B[t.id])) continue;
    const p = t.prox[A[t.id]][B[t.id]];
    parTheme[t.id] = p;
    somme += p;
    communs++;
    if (A[t.id] === B[t.id]) enCommun++;
  }
  const globale = communs < 3 ? null : Math.floor(somme / communs);
  return { globale, parTheme, enCommun, mot: globale === null ? null : mot(D, globale) };
}

/**
 * Des colonnes de référence, de la plus ressemblante à la moins ressemblante. À égalité de pourcentage : le plus de
 * tambours en commun ; puis le premier thème, dans l'ordre de la colonne, qui distingue les deux.
 */
function classement(D, references, questionnaire, tambours) {
  const ids = themes(D, questionnaire).map(t => t.id);
  const liste = references.map(({ colonne: c, texte, ...r }) => ({ ...r, ...ressemblance(D, tambours, c, ids) }));
  if (liste.some(x => x.globale === null)) return null;
  const premierEcart = (x, y) => {
    for (const id of ids) if (x.parTheme[id] !== y.parTheme[id]) return y.parTheme[id] - x.parTheme[id];
    return 0;
  };
  return liste.sort((x, y) => y.globale - x.globale || y.enCommun - x.enCommun || premierEcart(x, y));
}

/**
 * Le portrait d'une colonne : celui qui lui ressemble le plus parmi D.portraits, ou D.partage quand aucune famille
 * (aucun chapiteau) ne se détache :
 *  - raison 'egalite' : deux familles au même pourcentage, en tête (elles sont dans `familles`) ;
 *  - raison 'eloigne' : aucun portrait n'atteint SEUIL_PORTRAIT.
 * Rend le portrait (id, nom, chapiteau, texte…) avec partage, raison, familles, globale, mot, enCommun, et le
 * classement de tous les portraits pour la page du calcul. Rien (null) sous trois thèmes renseignés.
 */
export function portrait(D, tambours) {
  const liste = classement(D, D.portraits, 'philosophie', tambours);
  if (!liste) return null;
  const premier = liste[0];
  const familles = [...new Set(liste.filter(x => x.globale === premier.globale).map(x => x.chapiteau))];
  const raison = premier.globale < SEUIL_PORTRAIT ? 'eloigne' : familles.length > 1 ? 'egalite' : null;
  if (raison) return { ...D.partage, partage: true, raison, familles, globale: null, mot: null, enCommun: null, classement: liste };
  const { globale, mot: m, enCommun } = premier;
  return { ...D.portraits.find(p => p.id === premier.id), partage: false, raison: null, familles, globale, mot: m, enCommun, classement: liste };
}

/** Le président d'une colonne : le plus ressemblant parmi D.presidents, avec le même calcul. Rien (null) sous trois thèmes. */
export function president(D, tambours) {
  const liste = classement(D, D.presidents, 'president', tambours);
  if (!liste) return null;
  const { id, globale, mot: m, enCommun } = liste[0];
  return { ...D.presidents.find(p => p.id === id), globale, mot: m, enCommun, classement: liste };
}

/**
 * L'évolution d'une colonne à une autre, sur les thèmes renseignés dans les deux : ceux qui gardent leur vision, ceux
 * qui en changent, et la fidélité (la ressemblance des deux colonnes ; rien sous trois thèmes communs).
 * avant et apres : des colonnes enregistrées, ou seulement leurs tambours.
 */
export function evolution(D, avant, apres) {
  const a = (avant && avant.tambours) || avant || {}, b = (apres && apres.tambours) || apres || {};
  const gardes = [], changes = [];
  for (const t of themes(D)) {
    if (!connue(t, a[t.id]) || !connue(t, b[t.id])) continue;
    if (a[t.id] === b[t.id]) gardes.push(t.id);
    else changes.push({ theme: t.id, avant: a[t.id], apres: b[t.id] });
  }
  return { gardes, changes, fidelite: ressemblance(D, a, b).globale };
}

/** Le vocabulaire de l'appli : pour la présidentielle, « dirigeant » se lit « président » partout (majuscules et pluriels compris). */
export function mots(appli, texte) {
  if (appli !== 'presidentielle2027' || typeof texte !== 'string') return texte;
  return texte.replace(/dirigeant/gi, m => (m === 'DIRIGEANT' ? 'PRÉSIDENT' : m[0] === 'D' ? 'Président' : 'président'));
}

/** Les textes d'une vision, prêts à afficher dans l'appli : { nom, phrase, reponse, motif } (motif : null pour les thèmes du président). */
export function texteVision(appli, vision) {
  const propres = (appli === 'presidentielle2027' && vision.en2027) || {};
  const lit = champ => propres[champ] || mots(appli, vision[champ]) || null;
  return { nom: lit('nom'), phrase: lit('phrase'), reponse: lit('reponse'), motif: lit('motif') };
}

/**
 * Un ordre mélangé, mais stable : la même graine (nombre ou texte) et la même liste donnent toujours le même ordre.
 * La liste compte dans le tirage : avec une seule graine pour toute la partie, chaque thème a son propre mélange.
 */
export function melange(ids, graine) {
  let e = 0x811c9dc5; // empreinte FNV-1a de la graine et de la liste
  for (const c of `${graine}|${ids.join()}`) e = Math.imul(e ^ c.codePointAt(0), 0x01000193);
  const tire = n => { // un entier de 0 à n - 1 (SplitMix32)
    e = (e + 0x9e3779b9) | 0;
    let z = Math.imul(e ^ (e >>> 16), 0x21f0aaad);
    z = Math.imul(z ^ (z >>> 15), 0x735a2d97);
    return ((z ^ (z >>> 15)) >>> 0) % n;
  };
  const l = [...ids];
  for (let i = l.length - 1; i > 0; i--) {
    const j = tire(i + 1);
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
}
