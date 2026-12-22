// La scène : le décor et la colonne, assemblée à partir des pièces rendues par une seule caméra.
// Toutes les mesures sont en diamètres de fût (D). Le sol est à 0, l'œil à 2,15 D.
import P from './pieces.js';

const BASE = new URL('../pieces/', import.meta.url);
export const ORDRE = ['heritage', 'nation_monde', 'unite_territoires', 'etat', 'decision', 'individu_communaute', 'merite_egalite', 'liberte_ordre'];
export const Z = { socle: P.z0, tambour: P.dh, fut: P.z0 + 8 * P.dh };
export const HAUT = { toscan: 0.66, dorique: 0.72, ionique: 1.14, corinthien: 1.65, composite: 1.52, parti: 0.78, tete: 1.65 };

// ---------------------------------------------------------------- images
const cache = new Map();
export function image(fichier) {
  if (!cache.has(fichier)) {
    const im = new Image(); im.decoding = 'async';
    const p = new Promise((ok, non) => { im.onload = () => ok(im); im.onerror = () => { cache.delete(fichier); non(new Error('image')); }; });
    im.src = new URL(fichier, BASE).href; p.im = im; p.catch(() => {}); cache.set(fichier, p);
  }
  return cache.get(fichier);
}
const prete = f => { const p = cache.get(f); return p && p.im.complete && p.im.naturalWidth ? p.im : null; };
/** Le décor : le centre seul pour un téléphone, la photo entière pour un grand écran. */
const decorPour = monde => { const M = P.mondes[monde]; return M.decorLarge && matchMedia('(min-aspect-ratio: 3/4)').matches ? M.decorLarge : M.decor; };
export const adresseDecor = monde => new URL(P.mondes[monde].decor.f, BASE).href;

/** Les fichiers nécessaires pour une colonne. */
export function fichiers(monde, c) {
  const M = P.mondes[monde], sol = [M.ombre, M.reflet].filter(Boolean).map(x => x.f), f = [M.socle.f, ...sol];
  if (c.parti) return [M.parti.f, ...sol];
  for (const t of ORDRE) if (c.tambours && c.tambours[t]) f.push(M.tambours[t].f);
  if (c.liane && M.liane && Object.values(c.liane).some(Boolean)) f.push(M.liane.f);
  if (c.chapiteau && M.chapiteaux) f.push(M.chapiteaux[c.chapiteau].f);
  if (c.president && M.president) f.push(M.president.f);
  if (c.tete && M.tetes) f.push(M.tetes[c.tete].f);
  return f;
}
/** Toutes les pièces d'un monde, pour les garder en réserve (hors connexion). */
export const toutes = monde => {
  const f = new Set(), w = o => { if (!o || typeof o !== 'object') return; if (typeof o.f === 'string') f.add(o.f); Object.values(o).forEach(w); }, { decorLarge, ...M } = P.mondes[monde]; w(M); if (monde === 'nuit' && P.temple) w(P.temple);
  return [...f].map(x => new URL(x, BASE).href);
};
export const charge = (monde, c) => Promise.all([...new Set(fichiers(monde, c))].map(image));
export const chargeTheme = (monde, t) => image(P.mondes[monde].tambours[t].f);

// ---------------------------------------------------------------- dessin d'une colonne
const OMBRE = { politique: ['#6d5b49', '#a08c74'], nuit: ['#3d2c1c', '#8d6b45'], pgr: ['#3b352f', '#8d8276'] };
const GRAVURE = { politique: ['#5f4212', '#b98a35', 'rgba(255,250,238,.75)'], nuit: ['#6b4512', '#d9a44c', 'rgba(255,236,205,.55)'], pgr: ['#5f4110', '#b98a35', 'rgba(255,246,226,.55)'] };

/**
 * Dessine une colonne. x, y : le pied de la colonne à l'écran ; k : pixels par diamètre.
 * c : { tambours:{thème:vision}, n (tambours posés, du bas), liane:{thème:bool}, chapiteau, president, tete, nom, parti:bool,
 *       chute:{ i (rang ; 8 : président, 9 : chapiteau ou tête), dz, alpha }, sansSocle:bool }
 */
export function dessine(ctx, monde, c, x, y, k) {
  const M = P.mondes[monde], s = k / P.ppd;
  const pose = (f, p, dz = 0, a = 1) => {
    const im = prete(f); if (!im) return false;
    if (a < 1) { ctx.save(); ctx.globalAlpha *= a; }
    ctx.drawImage(im, p[0], p[1], p[2], p[3], x + (p[4] - P.cx) * s, y - (P.sol - p[5]) * s - dz * k, p[2] * s, p[3] * s);
    if (a < 1) ctx.restore();
    return true;
  };
  for (const o of c.sansSocle ? [] : [M.reflet, M.ombre]) {      // ce que la colonne laisse au sol
    const im = o && prete(o.f); if (im) ctx.drawImage(im, x + o.p[0] / o.k * k, y + o.p[1] / o.k * k, o.p[2] / o.k * k, o.p[3] / o.k * k);
  }
  if (c.parti) { pose(M.parti.f, M.parti.p); if (c.nom) grave(ctx, monde, c.nom, x, y, k); return; }
  if (!c.sansSocle) { pose(M.socle.f, M.socle.p); if (c.nom) grave(ctx, monde, c.nom, x, y, k); }
  const n = c.n == null ? 8 : c.n, ch = c.chute;
  const dessous = (z, dz, a) => {     // le dessous d'une pièce en l'air, vu d'en bas
    const h = z + dz, ry = 0.5 * Math.abs(h - P.eye) / P.dist * k, cy = y - h * k, g = ctx.createLinearGradient(x - k / 2, 0, x + k / 2, 0);
    g.addColorStop(0, OMBRE[monde][1]); g.addColorStop(1, OMBRE[monde][0]); ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, cy, 0.5 * k, Math.max(ry, 0.5), 0, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
  };
  for (let i = 0; i < 8; i++) {
    const t = ORDRE[i], v = c.tambours && c.tambours[t], vole = ch && ch.i === i;
    if (!v || (i >= n && !vole)) continue;
    const L = c.liane && c.liane[t] && M.liane, S = L ? M.liane : M.tambours[t], p = L ? M.liane.v[t] : S.v[v];
    if (!p) continue;
    if (vole) { dessous(P.z0 + i * P.dh, ch.dz, ch.alpha ?? 1); pose(S.f, p, ch.dz, ch.alpha ?? 1); } else pose(S.f, p);
  }
  let z = Z.fut;
  if (c.president && M.president && (n > 8 || (ch && ch.i === 8))) {
    const v = ch && ch.i === 8, dz = v ? ch.dz : 0, a = v ? ch.alpha ?? 1 : 1; if (v) dessous(z, dz, a); pose(M.president.f, M.president.v[c.president], dz, a);
  }
  if (c.president || c.tete) z += P.dh;
  const v9 = ch && ch.i === 9, haut = n >= (c.tete ? 10 : 9) || v9;
  if (haut && (c.tete || c.chapiteau)) {
    const E = c.tete ? M.tetes[c.tete] : M.chapiteaux[c.chapiteau], dz = v9 ? ch.dz : 0, a = v9 ? ch.alpha ?? 1 : 1;
    if (v9) dessous(z, dz, a); pose(E.f, E.p, dz, a);
  }
}

/** La date gravée au pied d'une colonne : « 22 DÉC 2026 ». */
export const gravee = d => { const x = new Date(d); return isNaN(x) ? '' : x.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }).replace('.', '').replace(/^1 /, '1er ').toUpperCase(); };

/** Ce qui est gravé et doré sur la plaque du piédestal. */
function grave(ctx, monde, nom, x, y, k) {
  const cy = y - 1.013 * k, G = GRAVURE[monde]; let t = 0.172 * k;
  if (t < 5) return;
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const police = () => { ctx.font = `600 ${t}px Fraunces, Georgia, serif`; if ('letterSpacing' in ctx) ctx.letterSpacing = (t * 0.05) + 'px'; };
  police(); const max = 0.85 * k, l = ctx.measureText(nom).width; if (l > max) { t *= max / l; police(); }
  const g = ctx.createLinearGradient(0, cy - t / 2, 0, cy + t / 2); g.addColorStop(0, G[0]); g.addColorStop(0.55, G[1]); g.addColorStop(1, G[0]);
  ctx.fillStyle = G[2]; ctx.fillText(nom, x, cy + t * 0.055); ctx.fillStyle = 'rgba(40,24,6,.55)'; ctx.fillText(nom, x, cy - t * 0.04); ctx.fillStyle = g; ctx.fillText(nom, x, cy); ctx.restore();
}

/** La hauteur totale (D) d'une colonne telle qu'elle est posée. */
export function hauteur(c) {
  if (c.parti) return Z.fut + HAUT.parti;
  const n = c.n == null ? 8 : c.n;
  if (c.tete || c.president) return n >= 10 ? Z.fut + P.dh + HAUT.tete : P.z0 + Math.min(n, 9) * P.dh;
  return n >= 9 && c.chapiteau ? Z.fut + HAUT[c.chapiteau] : P.z0 + Math.min(n, 8) * P.dh;
}
// à l'écran, une hauteur au-dessus de l'œil paraît un peu plus haute au bord avant
const ecran = z => (z - P.eye) * (P.dist / (P.dist - 0.75)) + P.eye;

// ---------------------------------------------------------------- la scène d'une page
const lisse = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
/** Un grain de poussière aux bords fondus. */
const grain = monde => { const cv = document.createElement('canvas'); cv.width = cv.height = 64; const g = cv.getContext('2d'), c = monde === 'politique' ? '236,222,198' : '214,196,168', o = g.createRadialGradient(32, 32, 0, 32, 32, 32); o.addColorStop(0, `rgba(${c},1)`); o.addColorStop(0.5, `rgba(${c},.36)`); o.addColorStop(1, `rgba(${c},0)`); g.fillStyle = o; g.fillRect(0, 0, 64, 64); return cv; };
export class Scene {
  constructor(conteneur, monde) {
    this.el = conteneur; this.monde = monde; this.D = this.base = decorPour(monde);
    this.decor = document.createElement('img'); this.decor.className = 'decor'; this.decor.alt = ''; this.decor.decoding = 'async'; this.decor.src = new URL(this.D.f, BASE).href; this.decor.width = this.D.w; this.decor.height = this.D.h;
    this.cv = document.createElement('canvas'); this.ctx = this.cv.getContext('2d'); this.el.append(this.decor, this.cv);
    this.colonnes = []; this.vue = null; this.but = null; this.poussiere = []; this.secousse = 0; this.taches = new Set(); this.boucle = 0;
    this.calme = matchMedia('(prefers-reduced-motion: reduce)');
    this.ro = new ResizeObserver(() => { const d = decorPour(monde); if (d.w > this.base.w) this.change(d); this.taille(); this.recadre(); this.demande(); }); this.ro.observe(this.el); this.taille();
  }
  taille() { this.W = this.el.clientWidth || 1; this.H = this.el.clientHeight || 1; this.dpr = Math.min(3, window.devicePixelRatio || 1); this.cv.width = Math.round(this.W * this.dpr); this.cv.height = Math.round(this.H * this.dpr); }
  /** Un décor plus large, quand il faut reculer davantage que ne le permet le premier. */
  change(d) { if (this.vers === d.f || d.f === this.base.f) return; this.vers = d.f; image(d.f).then(() => { this.base = d; this.D = { ...d, ...(this.reglee || {}) }; this.decor.src = new URL(d.f, BASE).href; this.decor.width = d.w; this.decor.height = d.h; if (this.but) this.cadre(this.but, 260); this.demande(); }).catch(() => { this.vers = null; }); }
  /** Les colonnes à montrer : [{ c, dx (décalage en D) }] */
  async montre(liste) { this.colonnes = liste; this.surDessin = null; if (this.reglee) { this.reglee = null; this.D = this.base; } this.demande(); await Promise.all(liste.map(l => charge(this.monde, l.c))).catch(() => {}); this.demande(); }
  /**
   * Le cadrage : zBas et zHaut (D) tiennent entre `haut` et `bas` (px depuis le haut de la scène). Le décor couvre toujours tout ce qui se voit.
   * largeur : largeur utile en D (deux colonnes côte à côte, par exemple).
   */
  calcule(d) {
    const { W, H, D } = this, haut = d.haut ?? 60, bas = Math.min(d.bas ?? H, H), zh = ecran(d.zHaut), zb = d.zBas < 0.5 ? d.zBas - 0.12 : d.zBas;
    let k = (bas - haut) / Math.max(zh - zb, 0.5); k = Math.min(k, d.kMax ?? 400);
    const u = 1 / (D.ppd * D.h);                                   // 1 px du décor en D
    const cx = (d.droite ?? W) / 2, cote = Math.max(cx, W - cx) * 2;      // la colonne est au milieu de la partie libre
    if (d.largeur) k = Math.min(k, cx * 2 / d.largeur); const G = this.change && P.mondes[this.monde].decorLarge; if (G && cote / (D.w * u) > k * 1.01) this.change(G); const couvert = d.couvert || 0, fond = Math.min(d.fond ?? H, H);  // la photo couvre toujours de `couvert` à `fond`
    k = Math.max(k, cote / (D.w * u), (fond - couvert) / (D.h * u), d.kMin ?? 0);
    let y = (zh - zb) * k > bas - haut + 1 ? haut + zh * k : (haut + bas) / 2 + (zh + zb) / 2 * k;  // y du sol ; si tout ne tient pas, on montre le haut
    y = Math.min(Math.max(y, fond - (1 - D.pied) * D.h * u * k), D.pied * D.h * u * k + couvert);
    return { k, x: cx + (d.x || 0) * k, y };
  }
  /** Un autre éloignement (le Temple) : la même photo, vue de plus loin. */
  regle(r) { this.reglee = r; this.D = { ...this.base, ...r }; }
  recadre() { if (this.but) { this.vue = this.calcule(this.but); this.anim = null; } }
  cadre(d, duree = 900) {
    this.but = d; const a = this.vue, b = this.calcule(d);
    if (!a || !duree || this.calme.matches) { this.vue = b; this.anim = null; this.demande(); return Promise.resolve(); }
    return this.anime(duree, t => { const e = lisse(t), k = a.k * Math.pow(b.k / a.k, e), q = b.k === a.k ? e : (k - a.k) / (b.k - a.k); this.vue = { k, x: a.x + (b.x - a.x) * q, y: a.y + (b.y - a.y) * q }; }, 'cadre');
  }
  anime(duree, pas, cle) {
    if (cle) for (const x of this.taches) if (x.cle === cle) { this.taches.delete(x); x.fin(); }
    return new Promise(fin => { this.taches.add({ t0: null, duree, pas, fin, cle }); this.demande(); });
  }
  /** Une pièce tombe et se pose. i : 0 à 7 un tambour, 8 le tambour du président, 9 le chapiteau ou la tête. */
  async tombe(l, i, apres) {
    const c = l.c; await Promise.race([charge(this.monde, c).catch(() => {}), new Promise(ok => setTimeout(ok, 5000))]);
    if (this.calme.matches) { c.n = Math.max(c.n ?? 0, i + 1); c.chute = null; this.demande(); apres && apres(); return; }
    const H0 = 3.4; c.chute = { i, dz: H0, alpha: 0 };
    await this.anime(620, t => { const e = t * t * t * 0.55 + t * t * 0.45; c.chute = { i, dz: H0 * (1 - e), alpha: Math.min(1, t * 4) }; }, 'chute');
    c.chute = null; c.n = Math.max(c.n ?? 0, i + 1); apres && apres(); this.choc(l, i);
    await this.anime(260, () => {}, 'pose');
  }
  /** Une pièce se retire vers le haut. */
  async leve(l, i, duree = 420) {
    const c = l.c; if (this.calme.matches) { c.n = i; this.demande(); return; }
    c.n = i; await this.anime(duree, t => { c.chute = { i, dz: 2.6 * t * t, alpha: 1 - t }; }, 'chute'); c.chute = null; this.demande();
  }
  choc(l, i) {
    const z = i < 8 ? P.z0 + i * P.dh : i === 8 ? Z.fut : Z.fut + (l.c.tete ? P.dh : 0); this.secousse = 1; try { navigator.vibrate && navigator.vibrate(i < 9 ? 16 : [22, 40, 30]); } catch (e) { /* sans vibration */ }
    for (let j = 0; j < 26; j++) { const a = Math.random() * Math.PI * 2, v = 0.35 + Math.random() * 0.9; this.poussiere.push({ x: (l.dx || 0) + Math.cos(a) * 0.5, z: z + 0.02, vx: Math.cos(a) * v, vz: 0.15 + Math.random() * 0.5, r: 0.03 + Math.random() * 0.07, t: 0, d: 0.5 + Math.random() * 0.6 }); }
  }
  demande() { if (!this.boucle) this.boucle = requestAnimationFrame(t => this.image(t)); }
  image(t) {
    this.boucle = 0; const dt = Math.min(0.05, (t - (this.t || t)) / 1000); this.t = t;
    for (const x of [...this.taches]) { if (x.t0 == null) x.t0 = t; const u = Math.min(1, (t - x.t0) / x.duree); x.pas(u); if (u >= 1) { this.taches.delete(x); x.fin(); } }
    this.secousse = Math.max(0, this.secousse - dt * 6); this.poussiere = this.poussiere.filter(p => (p.t += dt) < p.d);
    this.dessine(); if (this.taches.size || this.secousse > 0 || this.poussiere.length) this.demande(); else this.t = 0;
  }
  dessine() {
    const { ctx, dpr, D, W, H } = this, v = this.vue; if (!v) return; const u = v.k / (D.ppd * D.h), dy = this.secousse > 0 ? Math.sin(this.secousse * 18) * this.secousse * 1.6 : 0;
    this.decor.style.transform = `translate(${(v.x - D.w / 2 * u).toFixed(2)}px, ${(v.y - D.pied * D.h * u + dy * 0.4).toFixed(2)}px) scale(${u.toFixed(5)})`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); ctx.imageSmoothingQuality = 'high';
    for (const l of this.colonnes) { ctx.save(); ctx.globalAlpha = l.alpha ?? 1; dessine(ctx, this.monde, l.c, v.x + (l.dx || 0) * v.k, v.y + dy, v.k); ctx.restore(); }
    if (this.poussiere.length) { this.grain = this.grain || grain(this.monde); ctx.save(); for (const p of this.poussiere) { const q = p.t / p.d, R = p.r * (1 + q * 2) * v.k * 1.7; ctx.globalAlpha = 0.22 * (1 - q); ctx.drawImage(this.grain, v.x + (p.x + p.vx * p.t * (1 - q * 0.5)) * v.k - R, v.y - (p.z + p.vz * p.t * (1 - q)) * v.k - R, 2 * R, 2 * R); } ctx.restore(); }
    this.surDessin && this.surDessin(v);
  }
  /** La position à l'écran d'une hauteur z (D). */
  y(z) { return this.vue ? this.vue.y - ecran(z) * this.vue.k : 0; }
  detruit() { this.ro.disconnect(); cancelAnimationFrame(this.boucle); this.decor.remove(); this.cv.remove(); }
}

/** Chaque pièce d'une colonne dans sa propre image, avec sa place, pour l'ouverture sur l'étoile. x, y, k : comme dans dessine(). */
export function decoupe(monde, c, x, y, k, dpr = 2) {
  const M = P.mondes[monde], s = k / P.ppd, sort = (f, p) => {
    const im = prete(f); if (!im) return null; const cv = document.createElement('canvas'), w = p[2] * s, h = p[3] * s; cv.width = Math.max(1, Math.ceil(w * dpr)); cv.height = Math.max(1, Math.ceil(h * dpr));
    const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, p[0], p[1], p[2], p[3], 0, 0, cv.width, cv.height); return { image: cv, x: x + (p[4] - P.cx) * s, y: y - (P.sol - p[5]) * s, w, h };
  };
  const tambours = ORDRE.map(t => { const v = c.tambours[t]; if (!v) return null; const L = c.liane && c.liane[t] && M.liane; return L ? sort(M.liane.f, M.liane.v[t]) : sort(M.tambours[t].f, M.tambours[t].v[v]); });
  const president = c.president && M.president ? sort(M.president.f, M.president.v[c.president]) : null;
  const E = c.tete ? M.tetes[c.tete] : c.chapiteau ? M.chapiteaux[c.chapiteau] : null;
  return { tambours, president, chapiteau: E ? sort(E.f, E.p) : null, socle: sort(M.socle.f, M.socle.p) };
}
