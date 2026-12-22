// Le Temple : une colonne de la personne par place, sa date gravée au piédestal. Quatre places par façade.
import P from './pieces.js';
import { image, ORDRE } from './scene.js';

const T = P.temple, U = 1 / (T ? T.ppx : 1);
export const PLACES = 4;
const jour = d => new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }).replace('.', '').toUpperCase();

/** Dessine le Temple. x, y : le milieu de la façade au sol ; k : pixels par D. L : [{ tambours, president, tete, date, alpha }] (au plus quatre). */
export function dessine(ctx, L, x, y, k) {
  const s = k * U, prete = f => { const p = image(f); return p.im.complete && p.im.naturalWidth ? p.im : null; }, pose = (im, p, a = 1) => { ctx.globalAlpha = a; ctx.drawImage(im, p[0], p[1], p[2], p[3], x + (p[4] - T.cx) * s, y - (T.sol - p[5]) * s, p[2] * s, p[3] * s); ctx.globalAlpha = 1; };
  const f = prete(T.facade.f); if (!f) return; ctx.drawImage(f, x - T.cx * s, y - T.sol * s, T.w * s, T.h * s);
  L.slice(0, PLACES).forEach((c, i) => {
    const E = T.places[i], im = prete(E.f), a = c.alpha ?? 1; if (!im || a <= 0) return;
    ORDRE.forEach(t => { const p = E.v[t][c.tambours[t]]; if (p) pose(im, p, a); });
    if (c.president) pose(im, E.v.president[c.president], a); pose(im, E.v.tete[c.tete === 'pgr' ? 'pgr' : 'vide'], a);
    if (c.date) { let t = 0.20 * k; const X = x + (E.plaque[0] - T.cx) * s, Y = y - (T.sol - E.plaque[1]) * s, max = E.plaque[2] * s, pol = () => { ctx.font = `600 ${t}px Fraunces, Georgia, serif`; }; ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; pol(); const l = ctx.measureText(c.date).width; if (l > max) { t *= max / l; pol(); }
      ctx.fillStyle = 'rgba(255,232,196,.5)'; ctx.fillText(c.date, X, Y + t * 0.06); ctx.fillStyle = '#5d3a0e'; ctx.fillText(c.date, X, Y); ctx.restore(); }
  });
}
export const charge = n => T ? Promise.all([T.facade.f, ...T.places.slice(0, Math.max(1, n)).map(p => p.f)].map(image)) : Promise.reject(new Error('temple'));
export const existe = !!T;

/** Montre le Temple dans la scène de la page. colonnes : de la plus ancienne à la plus récente. */
export async function montre(scene, colonnes, cadre, duree = 700) {
  if (!T) return false; const L = colonnes.slice(-PLACES).map(c => ({ tambours: c.tambours, president: c.president, tete: c.tete, date: jour(c.faite_le), alpha: 1 }));
  scene.colonnes = []; const D = scene.D, q = T.ppd * 1920 / D.h; scene.regle({ ppd: q, pied: D.horizon + T.eye * q }); await charge(L.length).catch(() => {});
  if (!scene.calme.matches) L.at(-1).alpha = 0; scene.surDessin = v => dessine(scene.ctx, L, v.x, v.y, v.k); await scene.cadre({ ...cadre, zBas: -0.35, zHaut: 17.1, largeur: 14.4 }, duree);
  if (L.at(-1).alpha === 0) await scene.anime(900, t => { L.at(-1).alpha = t; }, 'temple'); scene.demande(); return true;
}
