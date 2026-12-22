// Les images à partager : la colonne de la personne, et la page des chapiteaux. Tout est dessiné sur le téléphone, rien n'est envoyé.
import P from './pieces.js';
import { image, charge, dessine, hauteur, Scene, Z, HAUT } from './scene.js';

const TEX = f => new URL('../tex/' + f, import.meta.url).href;
const autres = new Map();
const texture = f => { if (!autres.has(f)) autres.set(f, new Promise((ok, non) => { const i = new Image(); i.onload = () => ok(i); i.onerror = non; i.src = TEX(f); })); return autres.get(f); };
const polices = () => Promise.all(['600 60px Fraunces', '400 30px Fraunces', 'italic 400 30px Fraunces', '600 30px "Archivo Narrow"'].map(f => document.fonts.load(f, 'Éà'))).catch(() => {});
const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
const blob = (c, type = 'image/jpeg', q = 0.92) => new Promise((ok, non) => c.toBlob(b => b ? ok(b) : non(new Error('image')), type, q));
const espace = (g, v) => { if ('letterSpacing' in g) g.letterSpacing = v; };
const ADRESSE = 'parti-glorieux-rochereriste.fr/colonnes';
const EDITE = 'Édité par le Parti Glorieux Rocherériste';

/** Écrit un texte centré en l'ajustant à la largeur ; rend la taille retenue. */
function ligne(g, texte, x, y, taille, max, police = '600 {}px Fraunces, Georgia, serif') {
  let t = taille; const f = () => { g.font = police.replace('{}', t); }; f(); while (g.measureText(texte).width > max && t > 18) { t -= 2; f(); } g.fillText(texte, x, y); return t;
}
/** Coupe un texte en lignes équilibrées. */
function lignes(g, texte, max) { const mots = texte.split(' '), L = []; let l = ''; for (const m of mots) { const e = l ? l + ' ' + m : m; if (g.measureText(e).width > max && l) { L.push(l); l = m; } else l = e; } if (l) L.push(l); return L; }

/** Des lignes de même longueur à peu près : la largeur la plus étroite qui garde le même nombre de lignes. */
function equilibre(g, texte, max) { const n = lignes(g, texte, max).length; let a = max * 0.55, b = max; while (b - a > 8) { const x = (a + b) / 2; if (lignes(g, texte, x).length > n) a = x; else b = x; } return lignes(g, texte, b); }
/** Un texte centré sur trois lignes au plus : la plus grande taille qui tient. Rend { L, t } sans l'écrire. */
function bloc(g, texte, tailles, max, police, nb) { for (const t of tailles) { g.font = police.replace('{}', t); const L = equilibre(g, texte, max); if (L.length <= nb || t === tailles.at(-1)) return { L, t, police: police.replace('{}', t) }; } }

/** L'image de la colonne (1080 × 1920). d : { monde, c (colonne pour dessine), surtitre, idee, president, plus } */
export async function imageColonne(d) {
  const M = P.mondes[d.monde], D = M.decor, [cv, g] = toile(1080, 1920);
  const [fond] = await Promise.all([image(D.f), charge(d.monde, d.c), polices()]);
  // ce que dit la colonne : la plaque du bas prend la place qu'il lui faut, la colonne garde le reste
  const I = bloc(g, d.idee, [50, 47, 44, 41], 960, '600 {}px Fraunces, Georgia, serif', 3), Q = d.president ? bloc(g, d.president, [36, 34, 32], 960, '400 {}px Fraunces, Georgia, serif', 3) : null;
  const hI = I.L.length * I.t * 1.24, hQ = Q ? 20 + Q.L.length * Q.t * 1.3 : 0, hP = d.plus ? 58 : 0, y0 = Math.round(Math.min(1450, 1920 - (118 + hI + hQ + hP + 152))), bande = d.monde === 'pgr' ? 118 : 0, v = Scene.prototype.calcule.call({ W: 1080, H: y0, D }, { zBas: 0, zHaut: hauteur(d.c) + 0.1, haut: bande + (bande ? 14 : 112), bas: y0 - 34, couvert: bande ? bande - 10 : 0 }), u = v.k / (D.ppd * D.h);
  g.imageSmoothingQuality = 'high'; g.drawImage(fond, v.x - D.w / 2 * u, v.y - D.pied * D.h * u, D.w * u, D.h * u); dessine(g, d.monde, d.c, v.x, v.y, v.k);
  const S = { politique: ['#fbf6ea', '#1b2a4e', '#825711', '#3a4560'], nuit: ['#0a1030', '#f4f1ea', '#e6cf95', '#cfd4e6'], pgr: ['#0b1030', '#f6eedd', '#e3c07a', '#ddd3bf'] }[d.monde];
  // la plaque du bas
  const o = g.createLinearGradient(0, y0 - 90, 0, y0); o.addColorStop(0, 'rgba(10,14,36,0)'); o.addColorStop(1, d.monde === 'politique' ? 'rgba(40,40,60,.22)' : 'rgba(0,0,0,.55)'); g.fillStyle = o; g.fillRect(0, y0 - 90, 1080, 90);
  g.fillStyle = S[0]; g.fillRect(0, y0, 1080, 1920 - y0);
  if (d.monde === 'pgr') { const v = await texture('velours.webp'), q = g.createPattern(v, 'repeat'); g.fillStyle = q; g.fillRect(0, y0, 1080, 470); g.fillStyle = 'rgba(8,11,34,.62)'; g.fillRect(0, y0, 1080, 470); const c = await texture('cordon.webp'); g.drawImage(c, 0, y0 - 17, 1080, 34); }
  if (bande) { const v2 = await texture('velours.webp'), c = await texture('cordon.webp'); g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 26; g.shadowOffsetY = 8; g.fillStyle = '#0b1030'; g.fillRect(0, 0, 1080, bande); g.restore(); g.fillStyle = g.createPattern(v2, 'repeat'); g.fillRect(0, 0, 1080, bande); g.fillStyle = 'rgba(8,11,34,.5)'; g.fillRect(0, 0, 1080, bande); g.drawImage(c, 0, -8, 1080, 30); g.drawImage(c, 0, bande - 20, 1080, 30);
    const or = g.createLinearGradient(0, 40, 0, 80); or.addColorStop(0, '#f7e3ae'); or.addColorStop(1, '#c99a4a'); g.fillStyle = or; g.textAlign = 'center'; g.textBaseline = 'middle'; espace(g, '7px'); ligne(g, 'PARTI GLORIEUX ROCHERÉRISTE', 543, 61, 36, 960, '600 {}px "Archivo Narrow", sans-serif'); espace(g, '0px'); }
  if (d.monde !== 'pgr') { g.fillStyle = S[1]; g.fillRect(0, y0, 1080, 3); g.globalAlpha = .4; g.fillRect(0, y0 + 12, 1080, 2); g.globalAlpha = 1; }
  if (d.monde === 'nuit') { [['#3355b8', 450], ['#f4f1ea', 510], ['#b5323c', 570]].forEach(([c, x]) => { g.fillStyle = c; g.fillRect(x, y0 + 36, 60, 6); }); }
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.fillStyle = S[2]; espace(g, '4px'); ligne(g, d.surtitre.toUpperCase(), 540, y0 + 88, 34, 960, '600 {}px "Archivo Narrow", sans-serif'); espace(g, '0px');
  const libre = 1920 - y0 - (118 + hI + hQ + hP + 152); let y = y0 + 108 + libre / 2;      // s'il reste de la place, le texte est au milieu
  const ecrit = (B, c, i) => { g.fillStyle = c; g.font = B.police; for (const l of B.L) { y += B.t * i; g.fillText(l, 540, y - B.t * (i - 1)); } };
  ecrit(I, S[1], 1.24); if (Q) { y += 20; ecrit(Q, S[3], 1.3); }
  if (d.plus) { g.fillStyle = S[2]; ligne(g, d.plus, 540, y + 50, 37, 980, 'italic 400 {}px Fraunces, Georgia, serif'); }
  g.fillStyle = S[2]; g.globalAlpha = .55; g.fillRect(500, 1920 - 138, 80, 2); g.globalAlpha = 1;
  g.fillStyle = S[1]; ligne(g, 'Élevez la vôtre : ' + ADRESSE, 540, 1920 - 84, 36, 1000);
  g.fillStyle = S[3]; ligne(g, EDITE, 540, 1920 - 40, 28, 1000, '400 {}px Fraunces, Georgia, serif');
  return blob(cv);
}

/** Un chapiteau (ou le tambour d'un président) seul. g : contexte ; x : axe ; y : bas de l'image ; k : pixels par D. */
export function vignette(g, monde, e, x, y, k) {
  const M = P.mondes[monde], s = k / P.ppd, pose = (f, p, y1) => { const im = image(f).im; if (im.complete && im.naturalWidth) g.drawImage(im, p[0], p[1], p[2], p[3], x + (p[4] - P.cx) * s, y1 - (P.sol - p[5]) * s, p[2] * s, p[3] * s); };
  if (e.president) { pose(M.president.f, M.president.v[e.president], y + (Z.fut - 0.0) * k + (Z.fut - P.eye) * 0.021 * k); return; }
  const t = M.tambours.liberte_ordre, v = e.tambour || 'droit', y1 = y + (Z.fut - 0.62) * k + (Z.fut - P.eye) * 0.02 * k;
  g.save(); g.beginPath(); g.rect(x - 2 * k, y - 4 * k, 4 * k, 4 * k); g.clip(); pose(t.f, t.v[v], y1); g.restore(); const c = M.chapiteaux[e.chapiteau]; pose(c.f, c.p, y1);
}
export const chargeVignettes = (monde, liste) => { const M = P.mondes[monde]; return Promise.all([...new Set(liste.flatMap(e => e.president ? [M.president.f] : [M.chapiteaux[e.chapiteau].f, M.tambours.liberte_ordre.f]))].map(image)); };

/** La page des chapiteaux, dans le style du Parti (1080 × 1920). d : { titre, sous, surtitre, monde, liste:[{chapiteau|president, tambour, nom, texte, mien}] (sans nom, le texte prend sa place), fin } */
export async function imageChapiteaux(d) {
  const [cv, g] = toile(1080, 1920); const [v] = await Promise.all([texture('velours.webp'), polices(), chargeVignettes(d.monde, d.liste)]);
  g.fillStyle = g.createPattern(v, 'repeat'); g.fillRect(0, 0, 1080, 1920);
  const o = g.createRadialGradient(540, 820, 200, 540, 900, 1250); o.addColorStop(0, 'rgba(14,20,62,.42)'); o.addColorStop(1, 'rgba(3,5,18,.88)'); g.fillStyle = o; g.fillRect(0, 0, 1080, 1920);
  // le cadre d'or, à pans coupés
  const cadre = (m, c, l) => { g.beginPath(); g.moveTo(m + c, m); g.lineTo(1080 - m - c, m); g.lineTo(1080 - m, m + c); g.lineTo(1080 - m, 1920 - m - c); g.lineTo(1080 - m - c, 1920 - m); g.lineTo(m + c, 1920 - m); g.lineTo(m, 1920 - m - c); g.lineTo(m, m + c); g.closePath(); g.lineWidth = l; g.stroke(); };
  const or = g.createLinearGradient(0, 0, 1080, 1920); or.addColorStop(0, '#f0d79c'); or.addColorStop(.45, '#b78a3c'); or.addColorStop(.7, '#ecd08d'); or.addColorStop(1, '#a8792f'); g.strokeStyle = or; cadre(40, 46, 5); g.globalAlpha = .65; cadre(56, 42, 1.6); g.globalAlpha = 1;
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#e3c07a'; espace(g, '7px'); ligne(g, d.surtitre.toUpperCase(), 540, 142, 34, 860, '600 {}px "Archivo Narrow", sans-serif'); espace(g, '0px');
  g.fillStyle = '#f6eedd'; ligne(g, d.titre, 540, 236, 80, 900); g.fillStyle = '#ddd3bf'; ligne(g, d.sous, 540, 294, 37, 880, 'italic 400 {}px Fraunces, Georgia, serif');
  const L = d.liste, n = L.length, R = []; for (let i = 0; i < n; i += 2) R.push(L.slice(i, i + 2));
  const haut = e => e.president ? 0.9 : 0.62 + HAUT[e.chapiteau] * 1.03, H = R.map(r => Math.max(...r.map(haut))), TX = 132, LB = 64, k = Math.min(L[0].president ? 246 : 170, (1722 - 338 - R.length * (TX + LB)) / H.reduce((a, b) => a + b, 0)), reste = (1722 - 338 - R.length * (TX + LB) - k * H.reduce((a, b) => a + b, 0)) / R.length;
  let y = 338; R.forEach((r, j) => { const base = y + reste / 2 + LB + H[j] * k; y += reste + LB + H[j] * k + TX;
    r.forEach((e, i) => { const x = r.length < 2 ? 540 : i ? 772 : 308, m = base - haut(e) * k / 2;
      if (e.mien) { const o2 = g.createRadialGradient(x, m, 10, x, m, 270); o2.addColorStop(0, 'rgba(240,206,130,.32)'); o2.addColorStop(1, 'rgba(240,206,130,0)'); g.fillStyle = o2; g.fillRect(x - 280, m - 280, 560, 560); }
      vignette(g, d.monde, e, x, base, k);
      const b2 = base + (e.president ? 34 : 0); g.fillStyle = e.mien ? '#f0d08a' : '#f6eedd'; if (e.nom) { ligne(g, e.nom, x, b2 + 52, 41, 440); g.fillStyle = '#d5cbb8'; g.font = '400 29px Fraunces, Georgia, serif'; equilibre(g, e.texte, 430).slice(0, 2).forEach((l, q) => g.fillText(l, x, b2 + 89 + q * 34)); }
      else { g.font = '600 35px Fraunces, Georgia, serif'; equilibre(g, e.texte, 440).slice(0, 2).forEach((l, q) => g.fillText(l, x, b2 + 54 + q * 42)); }
      if (e.mien) { g.fillStyle = '#e3c07a'; espace(g, '4px'); ligne(g, d.mot || 'LE MIEN', x, base - haut(e) * k - 22, 28, 300, '600 {}px "Archivo Narrow", sans-serif'); espace(g, '0px'); }
    }); });
  g.fillStyle = '#f0d79c'; ligne(g, 'Élevez la vôtre : ' + ADRESSE, 540, 1786, 37, 900); g.fillStyle = '#d5cbb8'; ligne(g, EDITE, 540, 1832, 29, 860, '400 {}px Fraunces, Georgia, serif');
  return blob(cv);
}

/** Partage une image déjà prête, ou l'enregistre si le téléphone ne sait pas la partager. Rend 'partage', 'enregistre' ou 'annule'. */
export async function partage(b, nom, titre, texte) {
  const f = new File([b], nom, { type: b.type });
  if (navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: titre, text: texte }); return 'partage'; } catch (e) { if (e && e.name === 'AbortError') return 'annule'; } }
  enregistre(b, nom); return 'enregistre';
}
export function enregistre(b, nom) { const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = nom; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 20000); }
