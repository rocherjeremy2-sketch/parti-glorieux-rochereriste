// L'étoile de la colonne : on touche la colonne, elle s'ouvre, et ses tambours deviennent les branches d'une étoile de pierre.
// Module autonome, sans bibliothèque. Dessin : WebGL2, sinon WebGL1, sinon canvas 2D.
//
//   import { creeEtoile } from './etoile.js';
//   const etoile = creeEtoile(conteneur, {
//     monde: 'politique' | 'nuit' | 'pgr',
//     branches: [{ id, nom, valeur, parti, commun, vision, visionParti, debut, fin }],   // du bas de la colonne vers le haut
//     pieces: { image: i => ({ image, x, y, w, h }), chapiteau: { image, x, y, w, h }, socle: { … }, president: { … } | null },
//                                   // image : <img> ou <canvas> ; places en px CSS, dans le repère du conteneur.
//                                   // `pieces` peut être une fonction : elle est relue à chaque changement de taille.
//     marge: { haut: 0, bas: 0 },   // px à laisser libres (un en-tête, par exemple)
//     montreParti: false,
//     surChoix: i => {},            // i : la branche choisie, -1 : aucune
//     surOuverture: p => {},        // 0 : colonne fermée, 1 : étoile ouverte
//   });
//   etoile.ouvre(); etoile.ferme();          // chacune rend une promesse, tenue à la fin du mouvement
//   etoile.choisit(i); etoile.montreParti(true); etoile.redimensionne(); etoile.detruit(); etoile.ouvert

const PI = Math.PI;

// ------------------------------------------------------------------ la pierre, l'or et les trois lumières
// Mêmes matières et mêmes lampes que les rendus des colonnes. Repère : x à droite, y en haut, z vers nous.
// cle : la lampe qui porte les ombres (loin : sa distance en rayons d'étoile, 0 pour le soleil ; ecart : son demi-diamètre apparent).
// lampes : les lumières douces, la dernière est le contre-jour. E : éclairement.
const PIERRE = [0.66, 0.585, 0.475], OR = [0.83, 0.55, 0.19];
const MONDES = {
  politique: {
    ciel: { zenith: [0.30, 0.44, 0.70], horizon: [1.0, 0.76, 0.54], sol: [0.40, 0.31, 0.23], force: 0.56 },
    cle: { dir: [-0.895, 0.366, 0.254], loin: 0, ecart: 0.03, E: [6.2, 4.59, 2.85] },
    lampes: [{ dir: [0.62, 0.46, -0.64], E: [0.55, 0.75, 1.15] }],
    encre: '#12193c', halo: 'rgba(247,240,228,.92)', choix: '#6d4606', ombre: 0.30, retrait: [0.58, 1.10],
  },
  nuit: {
    ciel: { zenith: [0.030, 0.055, 0.16], horizon: [0.26, 0.19, 0.13], sol: [0.055, 0.045, 0.045], force: 0.75 },
    cle: { dir: [-0.403, -0.644, 0.650], loin: 4.2, ecart: 0.05, E: [2.23, 1.56, 0.85] },
    lampes: [{ dir: [0.459, -0.659, 0.596], E: [0.63, 0.45, 0.26] }, { dir: [-0.208, -0.592, 0.779], E: [1.38, 1.02, 0.61] }, { dir: [0.694, 0.331, -0.640], E: [0.65, 0.94, 1.81] }],
    encre: '#f4efe4', halo: 'rgba(8,14,38,.88)', choix: '#f3d58c', ombre: 0.16, retrait: [0.40, 1.30],
  },
  pgr: {
    ciel: { zenith: [0.07, 0.08, 0.14], horizon: [0.07, 0.085, 0.16], sol: [0.030, 0.034, 0.060], force: 0.9 },
    cle: { dir: [-0.446, 0.616, 0.649], loin: 4.2, ecart: 0.07, E: [3.12, 2.59, 1.87] },
    lampes: [{ dir: [-0.387, -0.416, 0.823], E: [0.55, 0.47, 0.36] }, { dir: [0.906, 0.272, -0.324], E: [0.84, 1.04, 1.68] }],
    encre: '#f2ead9', halo: 'rgba(9,13,32,.88)', choix: '#f3d58c', ombre: 0.42, retrait: [0.40, 1.30],
  },
};

// ------------------------------------------------------------------ petit calcul
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const croix = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const moins = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const plus = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const fois = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const unite = a => fois(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1));
const borne = (x, a, b) => x < a ? a : x > b ? b : x;
const mele = (a, b, k) => a + (b - a) * k;
const pas = (a, b, x) => { x = borne((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const doux = (a, b, x) => { x = borne((x - a) / (b - a), 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };
// quaternions [x, y, z, w]
const qMul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qAxe = (v, a) => { const s = Math.sin(a / 2); return [v[0] * s, v[1] * s, v[2] * s, Math.cos(a / 2)]; };
const qInv = q => [-q[0], -q[1], -q[2], q[3]];
const qUni = q => { const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1; return [q[0] / l, q[1] / l, q[2] / l, q[3] / l]; };
const tourne = (q, v) => { const t = fois(croix(q, v), 2); return plus(plus(v, t, q[3]), croix(q, t)); };
function qVers(a, b) {                       // la plus courte rotation de a vers b (vecteurs unitaires)
  const c = dot(a, b);
  if (c < -0.9999) return qAxe(unite(croix(a, Math.abs(a[0]) < 0.8 ? [1, 0, 0] : [0, 0, 1])), PI);
  const v = croix(a, b); return qUni([v[0], v[1], v[2], 1 + c]);
}
function qMele(a, b, k) {
  let c = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], s = 1; if (c < 0) { s = -1; c = -c; }
  let x = 1 - k, y = k;
  if (c < 0.9995) { const t = Math.acos(c), z = Math.sin(t); x = Math.sin(x * t) / z; y = Math.sin(y * t) / z; }
  y *= s; return qUni([a[0] * x + b[0] * y, a[1] * x + b[1] * y, a[2] * x + b[2] * y, a[3] * x + b[3] * y]);
}

// ------------------------------------------------------------------ la taille de l'étoile
const CREUX = 0.34, COURTE = 0.55;           // rayon des creux, longueur de la branche la plus courte (la plus longue vaut 1)
const longueur = v => COURTE + (1 - COURTE) * borne(+v || 0, 0, 1);

/** n directions réparties régulièrement : des points qui se repoussent sur une sphère. */
function repartit(n) {
  const spirale = (i, n) => { const y = 1 - 2 * (i + 0.5) / n, r = Math.sqrt(1 - y * y), a = i * 2.39996; return [r * Math.cos(a), y, r * Math.sin(a)]; };
  let P = Array.from({ length: n }, (_, i) => spirale(i, n));
  for (let t = 0; t < 420; t++) {
    let M = 1e-9;
    const F = P.map((p, i) => {
      let x = 0, y = 0, z = 0;
      for (let j = 0; j < n; j++) if (j !== i) { const q = P[j], a = p[0] - q[0], b = p[1] - q[1], c = p[2] - q[2], d = a * a + b * b + c * c, k = 1 / (d * d * Math.sqrt(d)); x += a * k; y += b * k; z += c * k; }
      const s = x * p[0] + y * p[1] + z * p[2], f = [x - s * p[0], y - s * p[1], z - s * p[2]]; M = Math.max(M, Math.hypot(f[0], f[1], f[2])); return f;
    });
    const k = (0.08 * (1 - t / 420) ** 2 + 1e-5) / M;
    P = P.map((p, i) => unite(plus(p, F[i], k)));
  }
  return P;
}

/** Les creux : les points de la sphère à égale distance de trois branches ou plus. */
function creux(P) {
  const G = [], n = P.length;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
    let m = unite(croix(moins(P[j], P[i]), moins(P[k], P[i]))), s = dot(m, P[i]);
    if (s < 0) { m = fois(m, -1); s = -s; }
    if (!P.every(q => dot(m, q) < s + 0.03)) continue;
    let g = G.find(g => dot(unite(g.d), m) > 0.97);
    if (!g) G.push(g = { d: [0, 0, 0], b: new Set() });
    g.d = plus(g.d, m); g.b.add(i).add(j).add(k);
  }
  return G.map(g => ({ d: unite(g.d), b: g.b }));
}

/** La plus belle vue : toutes les pointes bien séparées, l'une droit vers le haut, comme l'étoile du logo. */
function vue(P, S) {
  const essais = [...S.map(s => s.d), ...P]; let mieux = -9, M = null;
  for (let i = 0; i < 160; i++) { const y = 1 - 2 * (i + 0.5) / 160, r = Math.sqrt(1 - y * y), a = i * 2.39996; essais.push([r * Math.cos(a), y, r * Math.sin(a)]); }
  for (const z of essais) {
    const x = unite(croix(Math.abs(z[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], z)), y = croix(z, x), Q = P.map(p => [dot(p, x), dot(p, y)]);
    let s = 9; Q.forEach((a, i) => { s = Math.min(s, 0.6 * Math.hypot(a[0], a[1])); for (let j = 0; j < i; j++) s = Math.min(s, Math.hypot(a[0] - Q[j][0], a[1] - Q[j][1])); });
    if (s <= mieux + 1e-6) continue;
    let e0 = 99, R = 0;                      // dans le plan : une pointe en haut, et la plus grande symétrie
    Q.forEach((a, i) => {
      const t = PI / 2 - Math.atan2(a[1], a[0]), c = Math.cos(t), d = Math.sin(t), U = Q.map(q => [q[0] * c - q[1] * d, q[0] * d + q[1] * c]);
      let e = -0.02 * dot(P[i], z) - 0.05 * Math.hypot(a[0], a[1]); for (const u of U) e += Math.min(...U.map(w => Math.hypot(w[0] + u[0], w[1] - u[1])));
      if (e < e0) { e0 = e; R = t; }
    });
    mieux = s; const c = Math.cos(R), d = Math.sin(R); M = [plus(fois(x, c), y, -d), plus(fois(x, d), y, c), z];
  }
  return p => [dot(p, M[0]), dot(p, M[1]), dot(p, M[2])];
}

/** Le solide : une pyramide par branche, ses facettes, ses arêtes, ses creux partagés avec les voisines. */
function taille(branches) {
  const n = branches.length; let P = repartit(n), S = creux(P);
  const v = vue(P, S); P = P.map(v); S = S.map(s => ({ d: v(s.d), b: s.b }));
  // les thèmes du bas de la colonne prennent les branches du bas, une à gauche, une à droite
  const rang = P.map((p, i) => i).sort((a, b) => P[a][1] - P[b][1]);
  for (let i = 0; i + 1 < n; i++) if (Math.abs(P[rang[i]][1] - P[rang[i + 1]][1]) < 0.09) { if (P[rang[i]][0] > P[rang[i + 1]][0]) [rang[i], rang[i + 1]] = [rang[i + 1], rang[i]]; i++; }
  const facettes = [], bras = branches.map((b, i) => {
    const k = rang[i], d = P[k], L = longueur(b.valeur), T = fois(d, L), e1 = unite(croix(Math.abs(d[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], d)), e2 = croix(d, e1);
    const angle = a => Math.atan2(dot(a, e2), dot(a, e1)), V = S.filter(s => s.b.has(k)).map(s => s.d).sort((a, c) => angle(a) - angle(c)).map(s => fois(s, CREUX));
    const pied = Math.min(...V.map(p => dot(p, d))), u = unite(V.reduce((a, p, j) => plus(a, croix(p, V[(j + 1) % V.length])), [0, 0, 0])), Z = V.map(p => dot(p, u)), z = Z.reduce((a, x) => a + x, 0) / Z.length;
    const sens = d[1] >= -0.02 ? 1 : -1;     // vers le haut ou vers le bas ; q0 : du bras fini au tambour debout
    const seuil = [...u, z + 0.35 * (Math.max(...Z) - z)];       // le plan moyen des creux : au-dessus, la pyramide sort du cœur et porte ombre
    return { i, d, L, T, V, e1, e2, pied, seuil, centre: (pied * 0.5 + L) / 2, sens, q0: qVers(d, [0, sens, 0]) };
  });
  for (const b of bras) {
    const k = b.V.length, N = b.V.map((A, j) => unite(croix(moins(b.V[(j + 1) % k], A), moins(b.T, A)))); b.f0 = facettes.length; b.nf = k;
    b.V.forEach((A, j) => {
      const B = b.V[(j + 1) % k], n = N[j], t = unite(moins(B, A)), bi = croix(n, t), m = plus(A, B);
      facettes.push({ i: b.i, j, A, B, T: b.T, n, w: dot(n, A), t, bi, uA: croix(unite(moins(b.T, A)), n), uB: croix(n, unite(moins(b.T, B))), nA: unite(plus(n, N[(j + k - 1) % k])), nB: unite(plus(n, N[(j + 1) % k])), h: dot(moins(b.T, A), bi), m: unite(plus(m, b.d, -dot(m, b.d))) });
    });
  }
  for (const b of bras) { b.milieu = fois(b.d, (b.pied + b.L) / 2); b.rayon = Math.max(...[b.T, ...b.V].map(p => Math.hypot(...moins(p, b.milieu)))); }
  return { bras, facettes, nf: Math.max(...bras.map(b => b.nf)), plans: new Float64Array(facettes.flatMap(F => [...F.n, F.w])) };
}

// ------------------------------------------------------------------ la lumière qui remplit et qui rebondit
// Chaque point de la pierre retient, une fois pour toutes, ce qu'il voit du ciel et ce qu'il reçoit des facettes voisines
// (neuf harmoniques sphériques) : les creux s'assombrissent et se réchauffent d'eux-mêmes, quelle que soit la rotation.
const harmo = (x, y, z) => [0.282095, 0.488603 * y, 0.488603 * z, 0.488603 * x, 1.092548 * x * y, 1.092548 * y * z, 0.315392 * (3 * z * z - 1), 1.092548 * x * z, 0.546274 * (x * x - y * y)];

const coup = { g: 1, t: -1, en: 0, f: -1 };
/** Le rayon p + t·l et la branche b : g, le jeu entre eux (négatif : touché) ; t, où ; en et f, le point et la facette d'entrée. */
function touche(E, b, px, py, pz, lx, ly, lz) {
  const m = b.milieu, qx = m[0] - px, qy = m[1] - py, qz = m[2] - pz, v = qx * lx + qy * ly + qz * lz, large = b.rayon + 0.16 * Math.max(v, 0); coup.t = -1;
  if (v < -b.rayon || qx * qx + qy * qy + qz * qz - v * v > large * large) return false;       // il passe loin
  const d = b.seuil, Q = E.plans, c0 = d[0] * lx + d[1] * ly + d[2] * lz, f0 = d[0] * px + d[1] * py + d[2] * pz - d[3]; let en = -1e4, ex = 1e4, sa = 1, sb = 1, fa = -1;
  if (c0 > 0) { sa = c0 > 1e-4 ? c0 : 1e-4; en = -f0 / sa; } else { sb = c0 < -1e-4 ? -c0 : 1e-4; ex = f0 / sb; }
  for (let j = b.f0, z = b.f0 + b.nf; j < z; j++) {
    const i = j * 4, nx = Q[i], ny = Q[i + 1], nz = Q[i + 2], c = nx * lx + ny * ly + nz * lz, k = c > 1e-4 ? c : c < -1e-4 ? -c : 1e-4, f = (nx * px + ny * py + nz * pz - Q[i + 3]) / k;
    if (c < 0) { if (f > en) { en = f; sa = k; fa = j; } } else if (-f < ex) { ex = -f; sb = k; }
  }
  if (ex <= 1e-4) return false;
  coup.t = (sa * en + sb * ex) / (sa + sb); coup.g = sa * sb * (en - ex) / (sa + sb); coup.en = en; coup.f = fa; return coup.t > 0;
}
/** La part de la lampe qui arrive en p (repère de l'étoile). */
function eclaire(E, i, p, l, ecart) {
  let s = 1;
  for (const b of E.bras) if (b.i !== i && touche(E, b, p[0], p[1], p[2], l[0], l[1], l[2])) s = Math.min(s, pas(-1, 1, coup.g / (ecart * coup.t + 0.0025)));
  return s;
}

const GC = 4, GR = 7, GP = (GC + 1) * (GR + 1), PENTE = 1.5;     // la grille de ce calcul sur chaque facette : colonnes, rangées (plus serrées près du creux)

/** Ce calcul s'étale : chaque appel à next() traite une rangée de points. */
function* cuisson(E) {
  const K = 110, W = 4 / K, D = new Float64Array(K * 3), Y = new Float64Array(K * 9), nq = E.facettes.length * GP, T1 = new Float32Array(nq * 9), T2 = new Float32Array(nq * 9), B = new Float32Array(nq), H = [];
  for (let k = 0; k < K; k++) { const y = 1 - 2 * (k + 0.5) / K, r = Math.sqrt(1 - y * y), a = k * 2.39996323, d = [r * Math.cos(a), y, r * Math.sin(a)]; D.set(d, k * 3); Y.set(harmo(d[0], d[1], d[2]), k * 9); }
  for (let fi = 0; fi < E.facettes.length; fi++) {
    const F = E.facettes[fi], n = F.n, voisins = E.bras.filter(b => b.i !== F.i && dot(n, b.T) > F.w + 1e-3);
    for (let r = 0; r <= GR; r++) {
      const h = borne(Math.pow(r / GR, PENTE), 0.012, 0.985);
      for (let c = 0; c <= GC; c++) {
        const q = fi * GP + r * (GC + 1) + c, p = plus(plus(fois(plus(F.A, moins(F.B, F.A), c / GC), 1 - h), F.T, h), n, 0.002);
        for (let k = 0; k < K; k++) {
          const lx = D[k * 3], ly = D[k * 3 + 1], lz = D[k * 3 + 2], cos = n[0] * lx + n[1] * ly + n[2] * lz; if (cos <= 0) continue;
          let vis = 1, hit = -1, ht = 1e9;
          for (let j = 0; j < voisins.length; j++) {
            if (!touche(E, voisins[j], p[0], p[1], p[2], lx, ly, lz)) continue;
            const o = borne(0.5 + 0.5 * coup.g / (coup.t * 0.17 + 1e-3), 0, 1); if (o < vis) vis = o;
            if (coup.g < 0 && coup.f >= 0 && coup.en < ht) { ht = coup.en; hit = coup.f; }
          }
          const w = cos * W, a = q * 9, y = k * 9; for (let m = 0; m < 9; m++) T1[a + m] += w * vis * Y[y + m];
          if (vis > 0.99) continue;
          B[q] += w * (1 - vis); if (hit < 0) continue;            // quel point de quelle facette renvoie la lumière
          const G = E.facettes[hit], g = [p[0] + lx * ht, p[1] + ly * ht, p[2] + lz * ht], da = dot(moins(g, G.A), G.uA), db = dot(moins(g, G.B), G.uB);
          H.push(q, hit * GP + Math.round(GR * Math.pow(borne(dot(moins(g, G.A), G.bi) / G.h, 0, 1), 1 / PENTE)) * (GC + 1) + Math.round(GC * borne(da / (da + db + 1e-6), 0, 1)), w * (1 - vis));
        }
      }
      yield;
    }
  }
  for (let h = 0; h < H.length; h += 3) { const a = H[h] * 9, b = H[h + 1] * 9, w = H[h + 2]; for (let m = 0; m < 9; m++) T2[a + m] += w * T1[b + m]; if (h % 6000 === 0) yield; }
  return { T1, T2, B };
}

/** Le ciel d'un monde réduit à trois nombres par couleur (dégradé du sol au zénith). */
function zones(M) {
  if (M.zones) return M.zones;
  const c = M.ciel, m1 = c.zenith.map((z, i) => (z + 2 * c.horizon[i]) / 3), m2 = c.horizon.map((h, i) => (h + 2 * c.sol[i]) / 3), R = [[-1, c.sol], [-0.03, m2], [0.03, c.horizon], [0.28, m1], [1, c.zenith]], Z = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < 200; i++) {
    const t = -1 + (i + 0.5) / 100; let k = 0; while (k < 3 && t > R[k + 1][0]) k++;
    for (let m = 0; m < 3; m++) { const L = mele(R[k][1][m], R[k + 1][1][m], (t - R[k][0]) / (R[k + 1][0] - R[k][0])) * c.force * 2 * PI / 100; Z[0][m] += L; Z[1][m] += L * t; Z[2][m] += L * (1.5 * t * t - 0.5); }
  }
  return M.zones = Z;
}
/** Les harmoniques de la lumière vues depuis l'étoile tournée (qi : rotation inverse) : le ciel seul, puis tout ce qui rebondit. */
function lumiere(M, qi, ciel, tout) {
  const Z = zones(M), pose = (T, d, a, b, c) => { const y = harmo(d[0], d[1], d[2]); for (let m = 0; m < 9; m++) { const k = m ? m < 4 ? b : c : a; for (let i = 0; i < 3; i++) T[m * 3 + i] += k[i] * y[m]; } };
  ciel.fill(0); pose(ciel, tourne(qi, [0, 1, 0]), Z[0], Z[1], Z[2]); tout.set(ciel);
  for (const l of [M.cle, ...M.lampes]) { const e = fois(l.E, 0.8); pose(tout, tourne(qi, l.dir), e, e, e); }
}

// ------------------------------------------------------------------ la courbe des couleurs (la même que celle des rendus des colonnes)
function courbe(c) {
  const g = [[0.5763, 0.2959, 0.1279], [0.0321, 0.8566, 0.1113], [0.078, 0.1759, 0.7461]].map(m => { const u = Math.log2(Math.max(dot(c, m), 1e-6) / 0.18) - 1.43433; return Math.pow(1 / (1 + Math.exp(-u * (0.78017 + u * (-0.03641 + u * 0.00252)))), 1.16853); });
  return [[1.7087, -0.4805, -0.2282], [-0.0349, 1.0364, -0.0015], [-0.1608, -0.2111, 1.3719]].map(m => Math.pow(Math.max(dot(g, m), 0), 0.45455));
}
const COURBE = `
vec3 courbe(vec3 c) {
  c = vec3(dot(c, vec3(.5763, .2959, .1279)), dot(c, vec3(.0321, .8566, .1113)), dot(c, vec3(.078, .1759, .7461)));
  vec3 u = log2(max(c, vec3(1e-6)) / .18) - 1.43433;
  vec3 g = pow(1. / (1. + exp(-u * (.78017 + u * (-.03641 + u * .00252)))), vec3(1.16853));
  c = vec3(dot(g, vec3(1.7087, -.4805, -.2282)), dot(g, vec3(-.0349, 1.0364, -.0015)), dot(g, vec3(-.1608, -.2111, 1.3719)));
  return pow(max(c, vec3(0.)), vec3(.45455));
}`;

// ------------------------------------------------------------------ les programmes de la carte graphique
// La peau de la pierre, calculée une fois : pentes du relief fin (rouge, vert), hauteur (bleu), marbrure (transparence). Elle se raccorde à ses bords.
const PEAU = `
precision highp float; varying vec2 u;
float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float b(vec2 p, float n) { p *= n; vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f); vec2 j = mod(i + 1., n); i = mod(i, n);
  return mix(mix(h(i + n), h(vec2(j.x, i.y) + n), f.x), mix(h(vec2(i.x, j.y) + n), h(j + n), f.x), f.y); }
float trous(vec2 p, float n, float part) { p *= n; vec2 i = floor(p); float d = 1.;
  for (int x = -1; x < 2; x++) for (int y = -1; y < 2; y++) { vec2 k = i + vec2(float(x), float(y)), c = mod(k, n); float r = h(c + 7.7);
    if (h(c + 19.2) > part) { float R = mix(.08, .29, r * r); vec2 e = k + vec2(h(c + 1.3), h(c + 4.1)) - p; e.x *= mix(.6, 1.6, h(c + 3.3)); d = min(d, smoothstep(R * .5, R, length(e))); } }
  return d; }
float relief(vec2 p) {
  return b(p, 256.) * .30 + b(p, 181.) * .22 + b(p, 83.) * .055 + b(p, 31.) * .06 + b(p, 7.) * .60 - (1. - trous(p, 27., .88)) * .30 - (1. - trous(p + .37, 61., .86)) * .20;
}
void main() {
  float e = 1. / 512., a = relief(u); vec2 p = vec2(relief(u + vec2(e, 0.)) - a, relief(u + vec2(0., e)) - a);
  float m = b(u, 3.) * .40 + b(u, 7.) * .27 + b(u, 15.) * .19 + b(u, 31.) * .14, w = b(u + vec2(b(u, 5.), b(u + .5, 5.)) * .16, 4.);
  m -= .16 * (1. - smoothstep(0., .035, abs(w - .52))) * smoothstep(.4, .7, b(u + .2, 6.));
  gl_FragColor = vec4(clamp(.5 + p * 2.4, 0., 1.), clamp(1. - .55 * (1. - trous(u, 27., .88)) - .45 * (1. - trous(u + .37, 61., .86)) - .16 * b(u, 256.), 0., 1.), clamp(m, 0., 1.));
}`;

// Sommets : la forme passe du tambour rond (aE, rayon et hauteur dans uD) à la branche taillée (aP) ; uC : place et avancement, uR : rotation de chaque bras.
const PIERRE_S = `
attribute vec3 aP, aN, aT, aNa, aNb, aE, aB, aS4; attribute vec4 aI, aS0, aS1, aS2, aS3; attribute vec2 aU, aV;
uniform vec4 uC[NB], uR[NB], uD[NB], uA[NB], uG, uGi; uniform float uEch, uPousse; uniform mat4 uVue;
uniform vec3 uE[9], uF[9], uCz, uCh, uCs, uPierre, uLd[NL], uLe[NL];
varying vec4 v0, v1, v2, v3, v4, v5, v6, v7;
vec3 tourne(vec4 q, vec3 v) { return v + 2. * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main() {
  int i = int(aI.x + .5); vec4 c = uC[i], d = uD[i], a = uA[i], q = uR[i]; vec3 p = aP;
  if (aI.z > 1.5) p -= aE * aI.w * (1. - clamp(aI.y < .5 ? uPousse : aI.y < 1.5 ? uPousse * 1.6 : uPousse * 2.6 - 1.6, 0., 1.));      // une tige d'or qui pousse
  vec3 fini = (p - a.xyz * a.w) * uEch, rond = aE * d.x * (aI.z > .5 ? d.w : 1.) + a.xyz * (aI.y - .5) * (d.y + (aI.z > .5 ? -1.6 : DEBORD));
  vec3 P = tourne(uG, c.xyz + tourne(q, aI.z > 1.5 ? fini : mix(rond, fini, c.w)));
  vec3 n = aI.z > .5 ? aN : normalize(mix(aE, aN, smoothstep(0., .8, c.w)));
  n = tourne(uG, tourne(q, n)); gl_Position = uVue * vec4(P, 1.); gl_Position.z -= aI.x * 4e-4 * (1. - c.w);      // aux joints, le tambour du dessus recouvre celui du dessous
  // le ciel, puis les lampes douces (leur ombre est tirée des mêmes harmoniques), puis le rebond des voisines
  vec3 l = max(uE[0] * aS0.x + uE[1] * aS0.y + uE[2] * aS0.z + uE[3] * aS0.w + uE[4] * aS1.x + uE[5] * aS1.y + uE[6] * aS1.z + uE[7] * aS1.w + uE[8] * aS2.x, vec3(0.));
  vec3 r = max(uF[0] * aS2.y + uF[1] * aS2.z + uF[2] * aS2.w + uF[3] * aS3.x + uF[4] * aS3.y + uF[5] * aS3.z + uF[6] * aS3.w + uF[7] * aS4.x + uF[8] * aS4.y, vec3(0.));
  if (aI.z > .5) l = mix(mix(uCh, uCs, clamp(-n.y, 0., 1.)), uCz, clamp(n.y, 0., 1.)) * .8;
  for (int k = 0; k < NL; k++) {
    float x = dot(n, uLd[k]), o = 1.;
    if (aI.z < .5) { vec3 e = tourne(uGi, uLd[k]);
      o = .282095 * aS0.x + .488603 * (e.y * aS0.y + e.z * aS0.z + e.x * aS0.w) + 1.092548 * (e.x * e.y * aS1.x + e.y * e.z * aS1.y + e.x * e.z * aS1.w) + .315392 * (3. * e.z * e.z - 1.) * aS1.z + .546274 * (e.x * e.x - e.y * e.y) * aS2.x;
      o = clamp(o * 3.14159 / (.09375 + x * (.5 + .46875 * x)), 0., 1.); }
    l += uLe[k] * max(x, 0.) * o * .3183;
  }
  l += r * uPierre / (1. - uPierre * aS4.z);
  v0 = vec4(n, aB.x); v1 = vec4(tourne(uG, tourne(q, aT)), aB.y); v2 = vec4(tourne(uG, tourne(q, aNa)), aB.z); v3 = vec4(tourne(uG, tourne(q, aNb)), aI.z > .5 ? 1. : aS0.x / .2821);
  v4 = vec4(p, aI.z > .5 ? -1. : dot(p, a.xyz) - uA2[i]); v5 = vec4(l, aI.z); v6 = vec4(aU, aV); v7 = vec4(P / uEch, d.z);
}`.replace('uniform mat4 uVue;', 'uniform mat4 uVue; uniform float uA2[NB];');

const PIERRE_F = `
precision highp float;
varying vec4 v0, v1, v2, v3, v4, v5, v6, v7;
uniform sampler2D uPeau, uImage; uniform vec4 uPlans[NB * NF], uBases[NB], uCle, uCleO, uChoix;
uniform vec3 uCleE, uPierre, uOr, uLd[NL], uLe[NL], uCz, uCh, uCs, uOeil; uniform float uOmbre; uniform vec2 uRetrait;
${COURBE}
float ombre(vec3 p, vec3 l) {                                      // chaque branche est un solide convexe : son ombre se calcule, douce au loin, nette au contact
  float s = 1.;
  for (int i = 0; i < NB; i++) {
    vec4 b = uBases[i]; float c = dot(b.xyz, l), f = dot(b.xyz, p) - b.w, en = -1e4, ex = 1e4, sa = 1., sb = 1.;
    if (c > 0.) { sa = max(c, 1e-4); en = -f / sa; } else { sb = max(-c, 1e-4); ex = f / sb; }
    for (int j = 0; j < NF; j++) {
      vec4 q = uPlans[i * NF + j]; c = dot(q.xyz, l); f = dot(q.xyz, p) - q.w;
      if (c < 0.) { c = max(-c, 1e-4); if (f / c > en) { en = f / c; sa = c; } } else { c = max(c, 1e-4); if (-f / c < ex) { ex = -f / c; sb = c; } }
    }
    float t = (sa * en + sb * ex) / (sa + sb);
    if (ex > 1e-3 && t > 0.) s = min(s, smoothstep(-1., 1., (en - ex) * sa * sb / ((sa + sb) * (uCleO.w * t + .0025))));
  }
  return s;
}
float reflet(vec3 n, vec3 v, vec3 l, float a) {                    // éclat d'une lampe sur une surface de rugosité a
  vec3 h = normalize(l + v); float nh = max(dot(n, h), 0.), nl = max(dot(n, l), 0.), nv = max(dot(n, v), .05), a2 = a * a, d = nh * nh * (a2 - 1.) + 1.;
  return nl * a2 * .3183 / (d * d) * .5 / mix(2. * nl * nv, nl + nv, a);
}
vec3 ciel(float y) { return y > 0. ? mix(uCh, uCz, min(y * 1.19, .333 + (y - .28) * .926)) : mix(uCh, uCs, .667 * smoothstep(0., .12, -y) - .333 * y); }
void main() {
  vec3 plat = normalize(v0.xyz), T = normalize(v1.xyz), B = cross(plat, T), n = plat, v = normalize(uOeil - v7.xyz);
  vec4 m = texture2D(uPeau, v6.xy), g = texture2D(uPeau, v6.yx * 2.3 + .17);
  float type = v5.w, ao = v3.w, bord = 0.;
  if (type < .5) {                                                 // les arêtes : franches, à peine usées, inégales comme sous le ciseau
    float us = .006 + .020 * smoothstep(.45, .75, g.a) + .012 * (1. - m.b);
    float ka = clamp(1. - v0.w / us, 0., 1.), kb = clamp(1. - v1.w / us, 0., 1.); bord = max(ka, kb);
    n = normalize(plat + (normalize(v2.xyz) - plat) * ka + (normalize(v3.xyz) - plat) * kb);
  }
  float dore = type > 1.5 ? 1. : smoothstep(-.0035, .0035, v4.w + (g.a - .5) * .010);
  vec2 s = (m.rg - .5) * .54 + (g.gr - .5) * .36; vec3 nf = normalize(n - T * s.x - B * s.y);
  vec3 l = uCle.xyz - v7.xyz; float d2 = dot(l, l), att = uCle.w > 0. ? uCle.w / d2 : 1., o = 1.; l *= inversesqrt(d2);
  float face = smoothstep(0., .05, dot(n, l));
  if (face > 0. && type < .5) o = mix(1., ombre(v4.xyz, normalize(uCleO.xyz - v4.xyz)), uOmbre);
  if (type > .5 && type < 1.5) o = .3;
  vec3 cle = uCleE * att * face * o, c;
  if (dore < 1.) {
    vec3 pierre = uPierre * (.84 + .32 * m.a) * (.62 + .38 * m.b) * (1. + .10 * bord) * mix(.64, 1., smoothstep(.25, .85, ao)) * (1. - .30 * exp(-v2.w * 110.) * step(type, .5));
    vec3 doux = v5.rgb;
    for (int k = 0; k < NL; k++) { float x = dot(plat, uLd[k]); doux += uLe[k] * .3183 * ao * (max(dot(nf, uLd[k]), 0.) - max(x, 0.)) * smoothstep(-.12, .3, x); }
    c = pierre * (max(doux, vec3(0.)) + cle * max(dot(nf, l), 0.) * .3183) + .04 * cle * reflet(nf, v, l, .40);
    for (int k = 0; k < NL; k++) c += .04 * ao * uLe[k] * reflet(nf, v, uLd[k], .40);
    if (type < .5) c *= 1. - .45 * smoothstep(-.022, -.002, v4.w) * step(v4.w, .02);     // l'ombre fine au bord de la feuille d'or
  }
  if (dore > 0.) {
    float bombe = type > 1.5 ? 0. : (v0.w - v1.w) / (v0.w + v1.w + .002); vec3 no = normalize(n - (T * s.x + B * s.y) * .45 + T * bombe * .22), r = reflect(-v, no), e = ciel(r.y) * (.45 + .55 * ao) * 1.25;     // la feuille d'or garde un peu du grain de la pierre
    e += .50 * v5.rgb + cle * (reflet(no, v, l, .15) + .06 * max(dot(no, l), 0.));
    for (int k = 0; k < NL; k++) e += uLe[k] * ao * reflet(no, v, uLd[k], .20);
    e /= 1. + .22 * e;
    vec3 orc = mix(uOr, vec3(1., .80, .46), .5 * pow(1. - max(dot(no, v), 0.), 5.)) * (.78 + .22 * m.b) * (1. + .5 * bord) * e;
    c = mix(c, orc, dore);
  }
  if (uChoix.w > 0.) c *= mix(1., mix(uRetrait.x, uRetrait.y, smoothstep(.70, .93, dot(normalize(v4.xyz), uChoix.xyz))), uChoix.w);
  c = courbe(c) + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5) / 255.;
  gl_FragColor = vec4(c, 1.);
  if (v7.w > 0. && type < .5) { gl_FragColor = mix(gl_FragColor, texture2D(uImage, v6.zw), v7.w); if (gl_FragColor.a < .02) discard; }
}`;

const PLAN_S = 'attribute vec2 aQ; uniform vec4 uRect; varying vec2 u; void main() { u = aQ; gl_Position = vec4(mix(uRect.xy, uRect.zw, aQ), 0., 1.); }';
const IMAGE_F = `precision mediump float; varying vec2 u; uniform sampler2D uImage; uniform float uAlpha; uniform vec4 uNuit, uRond, uRond2;
void main() {
  if (uRond.a > 0.) { vec2 p = u * 2. - 1.; float r = dot(p, p); gl_FragColor = vec4(mix(uRond.rgb, uRond2.rgb, u.x), 1.) * smoothstep(1., .96, r) * uAlpha; return; }
  vec4 c = texture2D(uImage, u); c.rgb *= 1. - uNuit.x * smoothstep(uNuit.z, uNuit.y, u.y); gl_FragColor = c * uAlpha;
}`;

/** Lance la compilation d'un programme ; la fonction rendue l'attend et donne ses entrées. */
function programme(gl, sommet, fragment, defs = '') {
  const p = gl.createProgram(), O = [[gl.VERTEX_SHADER, sommet], [gl.FRAGMENT_SHADER, fragment]].map(([t, s]) => { const o = gl.createShader(t); gl.shaderSource(o, defs + s); gl.compileShader(o); gl.attachShader(p, o); return o; }); let fait = null;
  gl.linkProgram(p);
  return () => {
    if (fait) return fait; const u = {}, a = {};
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { if (gl.isContextLost()) return { p, u, a }; throw Error(O.map(o => gl.getShaderInfoLog(o)).join('') + gl.getProgramInfoLog(p)); }
    O.forEach(o => gl.deleteShader(o));
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const x = gl.getActiveUniform(p, i); u[x.name.replace('[0]', '')] = gl.getUniformLocation(p, x.name); }
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_ATTRIBUTES); i < n; i++) { const k = gl.getActiveAttrib(p, i).name; a[k] = gl.getAttribLocation(p, k); }
    return fait = { p, u, a };
  };
}

// ------------------------------------------------------------------ le maillage
const DEBORD = 9;                             // px : la peau d'un tambour déborde un peu de son image, dont le bord est transparent
const NC = 8, CHAMPS = [['aP', 3], ['aN', 3], ['aT', 3], ['aNa', 3], ['aNb', 3], ['aE', 3], ['aB', 3], ['aI', 4], ['aU', 2]], PAR_POINT = 27;      // colonnes par facette ; nombres par sommet
const LUEURS = [['aS0', 4], ['aS1', 4], ['aS2', 4], ['aS3', 4], ['aS4', 3]], PAR_LUEUR = 19;

const TIGE = 0.0085, FLECHE = 0.0135;        // demi-épaisseur des tiges d'or le long des arêtes, puis au-delà de la pierre
/** La position du Parti : l'or suit les arêtes de la branche, du cœur jusqu'à cette hauteur ; si le Parti va plus loin que la pierre, une fine tige continue seule. */
const tigeDe = (b, parti) => ({ b, L: longueur(parti), loin: longueur(parti) > b.L + 0.01 });

function maillage(E, tiges) {
  const nb = E.bras.length, NR = nb > 9 ? 9 : 13, total = E.facettes.length * ((NC + 1) * (NR + 1) + 2 * (NC + 2)) + tiges.length * 180, V = new Float32Array(total * PAR_POINT), rond = new Float32Array(total * 3), ou = new Float32Array(total * 3).fill(-1), I = [], plages = [];
  let q = 0;
  const pose = (...champs) => { let k = q * PAR_POINT; for (const x of champs) for (let i = 0; i < x.length; i++) V[k++] = x[i]; return q++; };
  for (const b of E.bras) {
    const debut = I.length, s = b.sens, peau = [];
    const qi = qInv(b.q0), angles = b.V.map(p => { const u = tourne(b.q0, plus(p, b.d, -dot(p, b.d))); return Math.atan2(u[2], u[0]); });
    for (let f = b.f0; f < b.f0 + b.nf; f++) {
      const F = E.facettes[f], base = q, dec = [(f * 0.37) % 1, (f * 0.61) % 1], a0 = angles[F.j]; let da = angles[(F.j + 1) % b.nf] - a0; while (da > PI) da -= 2 * PI; while (da < -PI) da += 2 * PI;
      const bord = Array.from({ length: NC + 1 }, (_, c) => { const t = a0 + da * c / NC; return { x: Math.cos(t), z: Math.sin(t), e: tourne(qi, [Math.cos(t), 0, Math.sin(t)]) }; });
      for (let r = 0; r <= NR; r++) for (let c = 0; c <= NC; c++) {
        const h = Math.pow(r / NR, 1.35), P = plus(fois(plus(F.A, moins(F.B, F.A), c / NC), 1 - h), F.T, h), v = moins(P, F.A), k = q * 3;
        rond[k] = bord[c].x; rond[k + 1] = s * (h - 0.5); rond[k + 2] = bord[c].z; ou[k] = f; ou[k + 1] = GR * Math.pow(h, 1 / PENTE); ou[k + 2] = GC * c / NC;
        pose(P, F.n, F.t, F.nA, F.nB, bord[c].e, [dot(v, F.uA), dot(moins(P, F.B), F.uB), dot(v, F.bi)], [b.i, h, 0, 0], [dot(v, F.t) / 1.15 + dec[0], dot(v, F.bi) / 1.15 + dec[1]]);
      }
      for (let r = 0; r < NR; r++) for (let c = 0; c < NC; c++) { const k = base + r * (NC + 1) + c, l = k + NC + 1; peau.push(k, k + 1, l + 1, k, l + 1, l); }
      // les deux bouts du tambour, visibles pendant l'ouverture ; ils se referment à la pointe et au cœur
      for (const h of [0, 1]) {
        const n = h ? b.d : fois(b.d, -1), un = [1, 1, 1], k0 = pose(h ? b.T : fois(b.d, b.pied * 0.4), n, b.e1, n, n, [0, 0, 0], un, [b.i, h, 1, 0], [0.5, 0.5]);
        bord.forEach((x, c) => pose(h ? b.T : plus(F.A, moins(F.B, F.A), c / NC), n, b.e1, n, n, x.e, un, [b.i, h, 1, 0], [0.5 + dot(x.e, b.e1) * 0.2, 0.5 + dot(x.e, b.e2) * 0.2]));
        for (let c = 0; c < NC; c++) h ? I.push(k0, k0 + 1 + c, k0 + 2 + c) : I.push(k0, k0 + 2 + c, k0 + 1 + c);
      }
    }
    for (const k of peau) I.push(k);
    plages.push({ i: b.i, debut, nombre: I.length - debut });
  }
  const debutTiges = I.length;
  const un = [1, 1, 1], face = (P, t, long, phase, e) => {     // une petite face d'or : quatre ou trois points, chacun à la distance `long` qu'il parcourt en poussant
    const n = unite(croix(moins(P[1], P[0]), moins(P[2], P[0]))), g = q; P.forEach((x, i) => pose(x, n, unite(moins(P[1], P[0])), n, n, e, un, [t.b.i, phase, 2, long[i]], [i * 0.21 + g * 0.013, i * 0.12])); for (let i = 2; i < P.length; i++) I.push(g, g + i - 1, g + i);
  };
  for (const t of tiges) {
    const b = t.b, phase = t.loin ? 1 : 0;
    b.V.forEach((A, j) => {
      const F = E.facettes[b.f0 + j], m = F.nA, e = unite(moins(b.T, A)), c = croix(e, m), za = dot(A, b.d), k = t.loin ? 1 : borne((t.L - za) / (b.L - za), 0.12, 1), long = k * Math.hypot(...moins(b.T, A)), x0 = 0.012, tete = Math.min(0.105, long * 0.5);
      const P = (x, h, l) => plus(plus(plus(A, e, x), m, h * TIGE), c, l * TIGE), S = t.loin ? [[x0, 0.9, 1.05], [long, 0.9, 1.05]] : [[x0, 0.9, 1.05], [long - tete, 0.9, 1.05], [long - tete * 0.72, 1.7, 2.3], [long, 0.15, 0]];
      for (let i = 0; i + 1 < S.length; i++) for (const d of [1, -1]) {
        const [xa, ha, la] = S[i], [xb, hb, lb] = S[i + 1], bouge = [i ? long - x0 : 0, long - x0], Q = [P(xa, -0.6, d * la), P(xa, ha, 0), P(xb, hb, 0), P(xb, -0.6, d * lb)], z = [bouge[0], bouge[0], bouge[1], bouge[1]];
        if (!lb) { Q.pop(); z.pop(); } if (d > 0) { Q.reverse(); z.reverse(); } face(Q, t, z, phase, e);
      }
    });
    if (!t.loin) continue;
    const e = b.d, bas = b.L - 0.05, long = t.L - bas, col = t.L - 0.062, coin = (c, x, r) => plus(plus(fois(e, x), b.e1, r * Math.cos(c * PI / 2)), b.e2, r * Math.sin(c * PI / 2));      // un fin obélisque à quatre pans
    for (let c = 0; c < 4; c++) { const C = coin(c, col, FLECHE * 0.8), D = coin(c + 1, col, FLECHE * 0.8); face([coin(c, bas, FLECHE), coin(c + 1, bas, FLECHE), D, C], t, [0, 0, long, long], 2, e); face([C, D, fois(e, t.L)], t, [long, long, long], 2, e); }
  }
  return { V: V.subarray(0, q * PAR_POINT), rond, ou, I: new Uint16Array(I), plages, tiges: [debutTiges, I.length - debutTiges], n: q };
}

/** Ce que chaque sommet sait de la lumière. Sans C, elle n'est pas encore calculée : chaque point voit tout son horizon. */
function lueurs(E, m, C) {
  const L = new Float32Array(m.n * PAR_LUEUR), ou = m.ou, libre = C ? null : E.facettes.map(F => harmo(F.n[0], F.n[1], F.n[2]).map((y, j) => y * (j ? j < 4 ? 2 / 3 : 1 / 4 : 1)));
  for (let i = 0; i < m.n; i++) {
    const f = ou[i * 3], k = i * PAR_LUEUR; if (f < 0) continue;
    if (!C) { for (let j = 0; j < 9; j++) L[k + j] = libre[f][j]; continue; }
    const y = Math.min(GR - 1e-3, ou[i * 3 + 1]), x = Math.min(GC - 1e-3, ou[i * 3 + 2]), r = y | 0, c = x | 0, v = y - r, u = x - c, q = f * GP + r * (GC + 1) + c, t = q + GC + 1, w0 = (1 - u) * (1 - v), w1 = u * (1 - v), w2 = (1 - u) * v, w3 = u * v, T1 = C.T1, T2 = C.T2, B = C.B;
    for (let j = 0; j < 9; j++) { const a = q * 9 + j, b = t * 9 + j; L[k + j] = w0 * T1[a] + w1 * T1[a + 9] + w2 * T1[b] + w3 * T1[b + 9]; L[k + 9 + j] = w0 * T2[a] + w1 * T2[a + 9] + w2 * T2[b] + w3 * T2[b + 9]; }
    L[k + 18] = w0 * B[q] + w1 * B[q + 1] + w2 * B[t] + w3 * B[t + 1];
  }
  return L;
}

// ------------------------------------------------------------------ les pièces de la colonne
function litPiece(p) {
  if (typeof p === 'function') p = p();
  const im = p && (p.image || p.img || p.canvas), l = im && (im.naturalWidth || im.width), h = im && (im.naturalHeight || im.height);
  return im && l && h && p.w > 0 && p.h > 0 ? { im, l, ht: h, x: +p.x, y: +p.y, w: +p.w, h: +p.h } : null;
}
const mesures = new WeakMap();
/** Le corps du tambour et la courbe de ses deux bords, lus dans son image : ils disent sous quel angle la colonne est vue. */
function mesure(p) {
  if (mesures.has(p.im)) return mesures.get(p.im);
  const W = Math.min(150, p.l), H = Math.max(8, Math.round(W * p.ht / p.l)), c = document.createElement('canvas'); c.width = W; c.height = H; let a = null, m = null;
  try { const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(p.im, 0, 0, W, H); a = x.getImageData(0, 0, W, H).data; } catch (e) { /* image venue d'ailleurs : on s'en passe */ }
  if (a) {
    const A = (i, j) => a[(j * W + i) * 4 + 3] / 255, haut = [], bas = [], plein = []; let G = W, D = 0;
    for (let i = 0; i < W; i++) {
      let j = 0, k = H - 1, n = 0; while (j < H && A(i, j) < 0.5) j++; if (j === H) { plein.push(0); haut.push(0); bas.push(0); continue; }
      while (A(i, k) < 0.5) k--; for (let y = j; y <= k; y++) n += A(i, y); plein.push(n); G = Math.min(G, i); D = i + 1;
      haut.push(j ? j - 0.5 + (0.5 - A(i, j - 1)) / (A(i, j) - A(i, j - 1)) : 0); bas.push(k < H - 1 ? k + 0.5 + (A(i, k) - 0.5) / (A(i, k) - A(i, k + 1)) : H);
    }
    const M = Math.max(...plein); let g = 0, d = W; while (g < W && plein[g] < 0.8 * M) g++; while (d > g && plein[d - 1] < 0.8 * M) d--;
    const r = (d - g) / 2, x0 = (d + g) / 2;
    const arc = Y => {                       // y(u) = côté + creux·√(1 − u²), en deux passes pour écarter ce qui dépasse
      let cote = 0, k = 0, tol = 1e9;
      for (let t = 0; t < 3; t++) { let n = 0, a1 = 0, a2 = 0, b0 = 0, b1 = 0; for (let i = g; i < d; i++) { const u = (i + 0.5 - x0) / r; if (Math.abs(u) > 0.94) continue; const s = Math.sqrt(1 - u * u); if (Math.abs(Y[i] - cote - k * s) > tol) continue; n++; a1 += s; a2 += s * s; b0 += Y[i]; b1 += s * Y[i]; } const z = n * a2 - a1 * a1; if (n < 8 || Math.abs(z) < 1e-6) return null; k = (n * b1 - a1 * b0) / z; cote = (b0 - k * a1) / n; tol = t ? 0.7 : 1.6; }
      return { y: cote / H, k: k / r };
    };
    if (r > 6) { const h = arc(haut), b = arc(bas); if (h && b) m = { x0: x0 / W, r: r / W, large: Math.max(D - x0, x0 - G) / W, h, b }; }
  }
  mesures.set(p.im, m); return m;
}

// ------------------------------------------------------------------ le peintre WebGL
function peintreGL(E, M, tiges) {
  const cv = document.createElement('canvas'), att = { alpha: true, antialias: true, depth: true, stencil: false, premultipliedAlpha: true };
  const gl = cv.getContext('webgl2', att) || cv.getContext('webgl', att);
  if (!gl) throw Error('pas de WebGL');
  const nb = E.bras.length, nf = E.nf, nl = M.lampes.length, defs = `#define NB ${nb}\n#define NF ${nf}\n#define NL ${nl}\n#define DEBORD ${DEBORD}.\n`, libre = k => gl.getParameter(gl[k]);
  const fin = gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
  if (libre('MAX_VERTEX_ATTRIBS') < 15 || libre('MAX_FRAGMENT_UNIFORM_VECTORS') < nb * (nf + 1) + 24 || libre('MAX_VERTEX_UNIFORM_VECTORS') < nb * 5 + 40 || !fin || fin.precision < 20) { perdContexte(gl); throw Error('carte graphique trop limitée'); }
  const mesh = maillage(E, tiges); let R = null, cuite = null, images = {}, L = 0, H = 0;
  const f4 = (l, A) => gl.uniform4fv(l, A), T = n => new Float32Array(n), uC = T(nb * 4), uR = T(nb * 4), uD = T(nb * 4), sh = T(27), shT = T(27);

  function peau(p) {
    const t = gl.createTexture(), N = 512; gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.viewport(0, 0, N, N); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.useProgram(p.p); gl.uniform4f(p.u.uRect, -1, -1, 1, 1); plan(p);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); gl.deleteProgram(p.p); gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); const an = gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    return t;
  }
  function plan(p) { gl.bindBuffer(gl.ARRAY_BUFFER, R.quad); gl.enableVertexAttribArray(p.a.aQ); gl.vertexAttribPointer(p.a.aQ, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.disableVertexAttribArray(p.a.aQ); }
  function tampon(cible, d, usage) { const b = gl.createBuffer(); gl.bindBuffer(cible, b); gl.bufferData(cible, d, usage || gl.STATIC_DRAW); return b; }
  function prepare() {                       // (re)construit tout ce qui vit dans la carte graphique
    R = { quad: tampon(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])) };
    const pi = programme(gl, PLAN_S, IMAGE_F), pp = programme(gl, PIERRE_S, PIERRE_F, defs), pe = programme(gl, PLAN_S, PEAU); R.image = pi(); R.pierre = pp; R.peau = peau(pe()); images = {};
    R.V = tampon(gl.ARRAY_BUFFER, mesh.V); R.L = tampon(gl.ARRAY_BUFFER, lueurs(E, mesh, cuite)); R.I = tampon(gl.ELEMENT_ARRAY_BUFFER, mesh.I); R.uv = tampon(gl.ARRAY_BUFFER, new Float32Array(mesh.n * 2), gl.DYNAMIC_DRAW);
  }
  function texture(k, c) {
    const t = images[k] || (images[k] = gl.createTexture()); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
  }
  prepare();

  return {
    cv, gl, prepare,
    cuit(C) { cuite = C; if (gl.isContextLost()) return; gl.bindBuffer(gl.ARRAY_BUFFER, R.L); gl.bufferData(gl.ARRAY_BUFFER, lueurs(E, mesh, C), gl.STATIC_DRAW); },
    /** Les images des pièces, posées au pixel près, et leur place sur chaque tambour rond. */
    pieces(P, v) {
      for (const p of P.toutes) texture(p.cle, p.net);
      const uv = new Float32Array(mesh.n * 2);
      for (const g of mesh.plages) {
        const p = P.tambours[g.i], t = p && P.rond[g.i]; if (!t) continue;
        for (let k = g.debut; k < g.debut + g.nombre; k++) { const i = mesh.I[k], X = t.x + mesh.rond[i * 3] * t.large, Y = t.y - mesh.rond[i * 3 + 1] * (t.h + DEBORD), Z = mesh.rond[i * 3 + 2] * t.large, w = 1 - Z * v.inv; uv[i * 2] = ((v.x + (X - v.x) / w) - p.X) / p.W; uv[i * 2 + 1] = ((v.y + (Y + v.k * Z - v.y) / w) - p.Y) / p.H; }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, R.uv); gl.bufferData(gl.ARRAY_BUFFER, uv, gl.DYNAMIC_DRAW);
    },
    dessine(s) {
      if (gl.isContextLost()) return;
      const l = Math.round(s.W * s.dpr), h = Math.round(s.H * s.dpr); if (L !== l || H !== h) { cv.width = L = l; cv.height = H = h; }
      gl.viewport(0, 0, L, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
      // ---- les images : socle, chapiteau, et les bouts de pierre qu'ils découvrent
      const im = R.image, u = im.u; gl.useProgram(im.p); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(u.uImage, 0);
      const rect = (x, y, w, h) => gl.uniform4f(u.uRect, x / s.W * 2 - 1, 1 - y / s.H * 2, (x + w) / s.W * 2 - 1, 1 - (y + h) / s.H * 2);
      const image = (p, dy, alpha, nuit) => { if (!p || alpha <= 0 || !images[p.cle]) return; gl.bindTexture(gl.TEXTURE_2D, images[p.cle]); rect(p.X, p.Y + dy, p.W, p.H); gl.uniform4f(u.uRond, 0, 0, 0, 0); gl.uniform4f(u.uNuit, ...(nuit || [0, 0, 1]), 0); gl.uniform1f(u.uAlpha, alpha); plan(im); };
      const bout = (b, dy, alpha) => { if (!b || alpha <= 0 || b.ry < 0.3) return; rect(b.x - b.r, b.y + dy - b.ry, 2 * b.r, 2 * b.ry); gl.uniform4f(u.uRond, ...b.c1, 1); gl.uniform4f(u.uRond2, ...b.c2, 1); gl.uniform1f(u.uAlpha, alpha); plan(im); };
      if (s.pieces) { image(s.pieces.socle, 0, 1, s.ombreSocle); if (s.t > 0) { bout(s.pieces.bouts.socle, 0, 1 - doux(0.45, 0.9, s.t)); bout(s.pieces.bouts.chapiteau, s.leve, s.chapiteau); } }
      const couronne = () => { if (s.pieces) { image(s.pieces.president, s.leve, s.chapiteau); image(s.pieces.chapiteau, s.leve, s.chapiteau); } };
      if (s.t <= 0) { if (s.pieces) s.pieces.tambours.forEach(p => image(p, 0, 1)); couronne(); return; }
      // ---- la pierre
      const p = R.pierre(), w = p.u; gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.CULL_FACE); gl.useProgram(p.p);
      for (const [b, C, pas] of [[R.V, CHAMPS, PAR_POINT], [R.L, LUEURS, PAR_LUEUR]]) { gl.bindBuffer(gl.ARRAY_BUFFER, b); let o = 0; for (const [k, n] of C) { if (p.a[k] >= 0) { gl.enableVertexAttribArray(p.a[k]); gl.vertexAttribPointer(p.a[k], n, gl.FLOAT, false, pas * 4, o * 4); } o += n; } }
      gl.bindBuffer(gl.ARRAY_BUFFER, R.uv); gl.enableVertexAttribArray(p.a.aV); gl.vertexAttribPointer(p.a.aV, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, R.I);
      const v = s.vue, Zm = s.R * 2.6, G = s.G, Gi = qInv(G), ech = s.R;
      gl.uniformMatrix4fv(w.uVue, false, new Float32Array([2 / s.W, 0, 0, 0, 0, 2 / s.H, 0, 0, v.inv * (1 - 2 * v.x / s.W), -v.inv - 2 * v.k / s.H + 2 * v.y * v.inv / s.H, -1 / Zm, -v.inv, 2 * s.cx / s.W - 1, 1 - 2 * s.cy / s.H, 0, 1]));
      s.bras.forEach((b, i) => { uC.set(b.c, i * 4); uC[i * 4 + 3] = b.s; uR.set(b.q, i * 4); uD.set([b.large, b.h, b.image, b.r / b.large], i * 4); });
      f4(w.uC, uC); f4(w.uR, uR); f4(w.uD, uD); f4(w.uA, E.bras.flatMap(b => [...b.d, b.centre])); gl.uniform1fv(w.uA2, s.dores); f4(w.uG, G); f4(w.uGi, Gi); gl.uniform1f(w.uEch, ech); gl.uniform1f(w.uPousse, s.pousse);
      lumiere(M, Gi, sh, shT); gl.uniform3fv(w.uE, sh); gl.uniform3fv(w.uF, shT); const c = M.ciel;
      gl.uniform3fv(w.uCz, fois(c.zenith, c.force)); gl.uniform3fv(w.uCh, fois(c.horizon, c.force)); gl.uniform3fv(w.uCs, fois(c.sol, c.force)); gl.uniform3fv(w.uPierre, PIERRE); gl.uniform3fv(w.uOr, OR);
      gl.uniform3fv(w.uLd, M.lampes.flatMap(x => x.dir)); gl.uniform3fv(w.uLe, M.lampes.flatMap(x => x.E));
      const loin = M.cle.loin || 300, k = fois(M.cle.dir, loin), ko = tourne(Gi, k); gl.uniform4f(w.uCle, ...k, M.cle.loin ? loin * loin : 0); gl.uniform4f(w.uCleO, ...ko, M.cle.ecart); gl.uniform3fv(w.uCleE, M.cle.E); gl.uniform1f(w.uOmbre, s.ombre);
      f4(w.uPlans, E.bras.flatMap(b => Array.from({ length: nf }, (_, j) => { const F = E.facettes[b.f0 + Math.min(j, b.nf - 1)]; return [...F.n, F.w]; }).flat())); f4(w.uBases, E.bras.flatMap(b => b.seuil));
      gl.uniform3f(w.uOeil, (v.x - s.cx) / ech, v.inv ? (s.cy - v.y) / ech : v.k * 60, v.inv ? 1 / (v.inv * ech) : 60); f4(w.uChoix, [...s.axe, s.force]); gl.uniform2fv(w.uRetrait, M.retrait);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, R.peau); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(w.uPeau, 1); gl.uniform1i(w.uImage, 0);
      if (s.t >= 1) gl.drawElements(gl.TRIANGLES, mesh.tiges[0], gl.UNSIGNED_SHORT, 0);
      else for (const g of [...mesh.plages].sort((a, b) => s.bras[a.i].c[2] - s.bras[b.i].c[2])) { const t = s.pieces && s.pieces.tambours[g.i]; if (t) gl.bindTexture(gl.TEXTURE_2D, images[t.cle]); if (s.bras[g.i].s > 0 || t) gl.drawElements(gl.TRIANGLES, g.nombre, gl.UNSIGNED_SHORT, g.debut * 2); }
      if (s.pousse > 0 && mesh.tiges[1]) gl.drawElements(gl.TRIANGLES, mesh.tiges[1], gl.UNSIGNED_SHORT, mesh.tiges[0] * 2);
      for (const [q] of [...CHAMPS, ...LUEURS]) if (p.a[q] >= 0) gl.disableVertexAttribArray(p.a[q]); gl.disableVertexAttribArray(p.a.aV);
      gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); if (s.chapiteau > 0) { gl.useProgram(im.p); couronne(); }
    },
    finit() { perdContexte(gl); },
  };
}
function perdContexte(gl) { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }

// ------------------------------------------------------------------ la mise en scène
/** Où un point de la scène (px, depuis le cœur de l'étoile) se voit dans le conteneur. */
function projette(s, P) { const v = s.vue, w = 1 - P[2] * v.inv; return [v.x + (s.cx + P[0] - v.x) / w, v.y + (s.cy - P[1] + v.k * P[2] - v.y) / w]; }

/** Le segment ab touche-t-il le rectangle de centre (x, y) et de demi-côtés l, h ? */
function traverse(a, b, x, y, l, h) {
  const dx = b[0] - a[0] || 1e-9, dy = b[1] - a[1] || 1e-9, u = (x - a[0]) / dx, v = (y - a[1]) / dy, p = Math.abs(l / dx), q = Math.abs(h / dy);
  return Math.max(0, u - p, v - q) <= Math.min(1, u + p, v + q);
}

/** Le point de vue des images : la courbe des joints change avec la hauteur quand la caméra est proche. */
function perspective(A, x, D, oeil) {
  let a = 0, b = 0, tol = 1e9, n = 0;
  for (let t = 0; t < 3; t++) {
    const B = A.filter(p => Math.abs(p.k - a - b * p.y) < tol); n = B.length; if (n < 4) break;
    const my = B.reduce((u, p) => u + p.y, 0) / n, mk = B.reduce((u, p) => u + p.k, 0) / n, vy = B.reduce((u, p) => u + (p.y - my) ** 2, 0); if (vy < 1) { n = 0; break; }
    b = B.reduce((u, p) => u + (p.y - my) * (p.k - mk), 0) / vy; a = mk - b * my; tol = t ? 0.03 : 0.08;
  }
  if (n < 4) return { x, y: oeil, inv: 1 / (24 * D), k: 0 };
  const Y = A.map(p => p.y), etendue = Math.max(...Y) - Math.min(...Y);
  return b * etendue > 0.04 ? { x, y: -a / b, inv: b, k: 0 } : { x, y: 0, inv: 0, k: a + b * (Math.max(...Y) + Math.min(...Y)) / 2 };
}

/** Un bout de pierre vu pendant l'ouverture (dessous du chapiteau, dessus du socle) : sa couleur dans ce monde. */
function teinteBout(M, ny) {
  const c = M.ciel, L = fois(plus(fois(ny > 0 ? c.zenith : c.sol, 0.8), [0, 0, 0]), c.force);
  for (const [l, k] of [[M.cle, 0.3], ...M.lampes.map(l => [l, 1])]) { const x = Math.max(0, l.dir[1] * ny) * k / PI; for (let i = 0; i < 3; i++) L[i] += l.E[i] * x; }
  return [1.08, 0.9].map(k => courbe(L.map((x, i) => x * PIERRE[i] * k)));
}

// ------------------------------------------------------------------ le repli : un canvas 2D, les mêmes facettes en aplats dégradés
function peintre2D(E, M, tiges) {
  const cv = document.createElement('canvas'), x = cv.getContext('2d'), sh = new Float32Array(27), shT = new Float32Array(27); let cuit = null;
  const rgb = c => `rgb(${c.map(v => Math.round(255 * Math.min(1, v))).join()})`;
  function teinte(F, h, Gi) {
    const c = F.i, q = E.facettes.indexOf(F) * GP + Math.round(GR * Math.pow(h, 1 / PENTE)) * (GC + 1) + GC / 2, L = [0, 0, 0], p = plus(plus(fois(plus(F.A, F.B), 0.5 * (1 - h)), F.T, h), F.n, 0.002);
    for (let i = 0; i < 3; i++) { let a = 0, r = 0; for (let m = 0; m < 9; m++) { a += sh[m * 3 + i] * cuit.T1[q * 9 + m]; r += shT[m * 3 + i] * cuit.T2[q * 9 + m]; } L[i] = Math.max(0, a) + Math.max(0, r) * PIERRE[i] / (1 - PIERRE[i] * cuit.B[q]); }
    for (const l of [M.cle, ...M.lampes]) { const d = tourne(Gi, l.dir), k = Math.max(0, dot(d, F.n)); if (k > 0) { const o = eclaire(E, c, p, d, 0.2) * k / PI; for (let i = 0; i < 3; i++) L[i] += l.E[i] * o; } }
    return courbe(L.map((v, i) => v * PIERRE[i] * (h < 0.1 ? 0.72 : 1)));
  }
  return {
    cv, cuit(C) { cuit = C; }, pieces() {}, finit() {},
    dessine(s) {
      cv.width = Math.round(s.W * s.dpr); cv.height = Math.round(s.H * s.dpr); x.scale(s.dpr, s.dpr);
      const image = (p, dx, dy, k, a) => { if (!p || a <= 0) return; x.globalAlpha = a; const X = p.x + p.w / 2, Y = p.y + p.h / 2; x.drawImage(p.im, X + dx - p.w * k / 2, Y + dy - p.h * k / 2, p.w * k, p.h * k); x.globalAlpha = 1; };
      const P = s.pieces; if (P) { image(P.socle, 0, 0, 1, 1); if (s.t < 1) P.tambours.forEach((t, i) => { const b = s.bras[i], r = P.rond[i], q = t && projette(s, b.c); image(t, t && s.t > 0 ? q[0] - r.x : 0, t && s.t > 0 ? q[1] - r.y : 0, 1 + 0.5 * b.s, s.t > 0 ? b.image : 1); }); image(P.president, 0, s.leve, 1, s.chapiteau); image(P.chapiteau, 0, s.leve, 1, s.chapiteau); }
      if (s.t <= 0 || !cuit) return;
      const Gi = qInv(s.G); lumiere(M, Gi, sh, shT);
      const place = (b, p) => { const t = s.bras[b.i]; return tourne(s.G, plus(t.c, tourne(t.q, fois(plus(p, b.d, -b.centre), s.R * t.s)))); };
      const forme = (Q, f) => { x.beginPath(); Q.forEach((q, i) => i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1])); x.closePath(); x.fillStyle = f; x.fill(); x.strokeStyle = f; x.lineWidth = 0.7; x.stroke(); };
      const z = v => tourne(s.G, v)[2], trait = (P, l) => { x.strokeStyle = '#c9973d'; x.lineWidth = l; x.beginPath(); P.forEach((p, i) => { const q = projette(s, tourne(s.G, fois(p, s.R))); i ? x.lineTo(q[0], q[1]) : x.moveTo(q[0], q[1]); }); x.stroke(); };
      for (const b of [...E.bras].sort((a, c) => z(a.T) - z(c.T))) {
        if (s.bras[b.i].s <= 0.01) continue; x.globalAlpha = pas(0.05, 0.4, s.bras[b.i].s);
        const clair = s.force > 0 ? mele(1, dot(b.d, s.axe) > 0.9 ? 1.06 : 0.62, s.force) : 1;
        for (let f = b.f0; f < b.f0 + b.nf; f++) {
          const F = E.facettes[f]; if (tourne(s.G, tourne(s.bras[b.i].q, F.n))[2] < 0) continue;
          const A = projette(s, place(b, F.A)), B = projette(s, place(b, F.B)), T = projette(s, place(b, F.T)), g = x.createLinearGradient((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, T[0], T[1]);
          for (const h of [0, 0.25, 1]) g.addColorStop(h, rgb(teinte(F, h, Gi).map(v => v * clair)));
          forme([A, B, T], g);
          const k = borne((b.L - s.dores[b.i]) / (b.L - b.pied), 0, 1);
          if (k > 0 && s.t >= 1) { const v = teinte(F, 1, Gi)[0] * clair, C = p => projette(s, place(b, plus(fois(p, k), F.T, 1 - k))); forme([C(F.A), C(F.B), T], rgb([0.30 + 0.72 * v, 0.17 + 0.62 * v, 0.02 + 0.34 * v])); }
        }
        const t = tiges.find(t => t.b === b); if (!t || s.pousse <= 0) continue;
        b.V.forEach((A, j) => { if (z(E.facettes[b.f0 + j].nA) > 0) { const k = (t.loin ? 1 : borne((t.L - dot(A, b.d)) / (b.L - dot(A, b.d)), 0.12, 1)) * s.pousse; trait([A, plus(fois(A, 1 - k), b.T, k)], Math.max(1.5, s.R * 0.014)); } });
        if (t.loin) trait([b.T, fois(b.d, mele(b.L, t.L, s.pousse))], Math.max(1.6, s.R * 0.018));
      }
    },
  };
}

// ------------------------------------------------------------------ l'étoile, en vie
const STYLE = `
.et-racine{position:absolute;inset:0;overflow:hidden;pointer-events:none;isolation:isolate;-webkit-tap-highlight-color:transparent}
.et-racine canvas{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
.et-porte{position:absolute;margin:0;padding:0;border:0;background:none;color:inherit;pointer-events:auto;cursor:pointer;touch-action:manipulation}
.et-tour{position:absolute;inset:0;pointer-events:auto;cursor:grab;touch-action:none;outline:none;-webkit-user-select:none;user-select:none}
.et-tour.prise{cursor:grabbing}
.et-porte[hidden],.et-tour[hidden]{display:none}
.et-porte:focus-visible,.et-tour:focus-visible{outline:3px solid var(--etoile-choix);outline-offset:-5px}
.et-nom{position:absolute;left:0;top:0;width:max-content;max-width:7.7em;font:600 16px/1.14 var(--etoile-police,Fraunces),Georgia,serif;text-align:center;text-wrap:balance;color:var(--etoile-encre);text-shadow:0 0 2px var(--etoile-halo),0 0 3px var(--etoile-halo),0 0 5px var(--etoile-halo),0 0 9px var(--etoile-halo);opacity:0;transition:opacity .22s,color .22s;will-change:transform,opacity}
.et-nom::before{content:"";position:absolute;z-index:-1;inset:-11px -24px;background:radial-gradient(closest-side,var(--etoile-halo),transparent);opacity:.6}
.et-nom.vu{opacity:1}
.et-nom.choisi{color:var(--etoile-choix)}
.et-voix{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (min-width:700px) and (min-height:600px){.et-nom{font-size:18px}}
@media (prefers-reduced-motion:reduce){.et-nom{transition:none}}`;
function habille() {
  if (document.getElementById('et-style')) return;
  const e = document.createElement('style'); e.id = 'et-style'; e.textContent = STYLE; document.head.appendChild(e);
}
const elt = (n, c, p) => { const e = document.createElement(n); if (c) e.className = c; if (p) p.appendChild(e); return e; };

const OUVRE = 1650, FERME = 1450, ALLURE = 0.17, REPOS = 26000;       // durées (ms), rotation de repos (rad/s) et le temps avant qu'elle ne s'arrête
const PRESENTE = unite([-0.10, 0.80, 0.59]);                          // là où vient la branche choisie : en haut, un peu vers nous
const ECART = 9;                                                      // px entre un nom et sa pointe (jamais moins de 6)
const DROIT = [0, 0, 0, 1];

export function creeEtoile(conteneur, options = {}) {
  const branches = options.branches || [], n = branches.length, monde = MONDES[options.monde] || MONDES.politique, calme = matchMedia('(prefers-reduced-motion: reduce)');
  if (n < 4) throw Error('etoile : il faut au moins quatre branches');
  const E = taille(branches), tiges = branches.flatMap((b, i) => b.parti == null || b.commun ? [] : [tigeDe(E.bras[i], b.parti)]);

  // ---- le conteneur
  habille(); if (getComputedStyle(conteneur).position === 'static') conteneur.style.position = 'relative';
  const racine = elt('div', 'et-racine', conteneur); for (const k of ['encre', 'halo', 'choix']) racine.style.setProperty('--etoile-' + k, monde[k]);
  const couche = elt('div', '', racine), etiquettes = elt('div', '', racine), porte = elt('button', 'et-porte', racine), tour = elt('div', 'et-tour', racine), voix = elt('p', 'et-voix', racine);
  etiquettes.setAttribute('aria-hidden', 'true'); voix.setAttribute('aria-live', 'polite'); voix.setAttribute('role', 'status');
  porte.type = 'button'; porte.setAttribute('aria-label', 'Ouvrir votre colonne');
  tour.tabIndex = 0; tour.hidden = true; tour.setAttribute('role', 'application'); tour.setAttribute('aria-label', `L’étoile de vos idées, ${n} branches, une par thème. Flèches : passer d’un thème à l’autre. Échap : refermer la colonne.`);
  const noms = branches.map(b => { const e = elt('span', 'et-nom', etiquettes); e.textContent = b.nom || ''; return { e, l: 0, h: 0, x: 0, y: 0, cote: -1, vu: false, attend: 0 }; });

  // ---- l'état : s est ce que le peintre dessine
  const s = { t: 0, W: 0, H: 0, dpr: 1, cx: 0, cy: 0, R: 1, G: DROIT, vue: { x: 0, y: 0, inv: 0, k: 0 }, bras: [], pieces: null, chapiteau: 1, leve: 0, ombre: 0, ombreSocle: [0, 0, 1], pousse: 0, dores: new Float32Array(n).fill(9), axe: [0, 0, 1], force: 0 };
  let cible = 0, choix = -1, parti = !!options.montreParti, or = parti ? 1 : 0, G0 = null, elan = [0, 0, 0], auto = 0, repos = 0, trajet = null, prise = null, foyer = false;
  let raf = 0, dernier = 0, fini = false, cache = document.hidden, dehors = false, finesse = 1, lent = 0, D = 40, ecart = 6, secours = 0, cuiseur = null, cuite = null, mouvement = null, peintre = null, obstacle = null, plafond = 0, temps = 0;

  function neuf(P) { const a = peintre; peintre = P; couche.replaceChildren(P.cv); if (a) a.finit(); if (cuite) P.cuit(cuite); }
  function neuf2D() { clearTimeout(secours); neuf(peintre2D(E, monde, tiges)); cuit(true); mesureTout(); }
  function neufGL() {
    const P = peintreGL(E, monde, tiges), ici = () => !fini && peintre === P;
    P.cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!ici()) return; secours = setTimeout(() => { if (ici()) neuf2D(); }, 1200); });      // la carte graphique a repris sa mémoire : on attend, puis on se passe d'elle
    P.cv.addEventListener('webglcontextrestored', () => { if (!ici()) return; clearTimeout(secours); try { P.prepare(); mesureTout(); } catch (x) { neuf2D(); } });
    neuf(P);
  }

  // ---- la lumière de la pierre se calcule par petites tranches, pendant que la colonne est regardée ou s'ouvre
  function cuit(tout, ms = 5) {
    if (cuite) return true; if (!cuiseur) cuiseur = cuisson(E); const fin = performance.now() + ms;
    do { const r = cuiseur.next(); if (r.done) { cuite = r.value; peintre.cuit(cuite); return true; } } while (tout || performance.now() < fin);
    return false;
  }
  const oisif = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 300 }) : f => setTimeout(f, 30);
  function tranche() { if (!fini && !cuit()) oisif(tranche); }

  // ---- les places : la colonne donnée par l'application, l'étoile au-dessus de son socle
  function reglage() { const d = Math.min(2, window.devicePixelRatio || 1); s.dpr = Math.min(d, Math.sqrt(4.2e6 / (s.W * s.H || 1))) * finesse; }
  function net(p, cle) {                     // l'image de la pièce, posée au pixel près, avec un bord transparent
    const d = Math.min(2, window.devicePixelRatio || 1), X = Math.floor(p.x * d) - 2, Y = Math.floor(p.y * d) - 2, c = elt('canvas'); c.width = Math.ceil((p.x + p.w) * d) + 2 - X; c.height = Math.ceil((p.y + p.h) * d) + 2 - Y;
    const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(p.im, p.x * d - X, p.y * d - Y, p.w * d, p.h * d);
    return Object.assign(p, { cle, net: c, X: X / d, Y: Y / d, W: c.width / d, H: c.height / d });
  }
  function mesureTout() {
    if (fini) return; s.W = conteneur.clientWidth; s.H = conteneur.clientHeight; if (!s.W || !s.H) return; reglage();
    const donne = typeof options.pieces === 'function' ? options.pieces() : options.pieces, marge = options.marge || {}, haut = marge.haut || 0;
    let axe = s.W / 2, bas = s.H - (marge.bas || 0) - 12; D = s.W * 0.13; s.pieces = null; s.vue = null;
    if (donne) {
      const lit = (p, cle) => { p = litPiece(p); return p && net(p, cle); }, tambours = branches.map((_, i) => lit(donne.image && (() => donne.image(i)), 't' + i)), socle = lit(donne.socle, 's'), chapiteau = lit(donne.chapiteau, 'c'), president = lit(donne.president, 'p');
      const rond = tambours.map(p => {
        if (!p) return null; const m = mesure(p); if (!m) return { x: p.x + p.w / 2, y: p.y + p.h / 2, r: p.w * 0.45, large: p.w / 2, h: p.h * 0.94, yh: p.y, yb: p.y + p.h };
        const yh = p.y + m.h.y * p.h, yb = p.y + m.b.y * p.h; return { x: p.x + m.x0 * p.w, y: (yh + yb) / 2, r: m.r * p.w, large: m.large * p.w, h: yb - yh, yh, yb, kh: m.h.k, kb: m.b.k };
      }), vrais = rond.filter(Boolean), bouts = {};
      if (vrais.length) {
        const un = vrais[0], der = vrais[vrais.length - 1], moyenne = k => vrais.reduce((a, r) => a + r[k], 0) / vrais.length; axe = moyenne('x'); D = 2 * moyenne('r'); if (socle) bas = un.yb;
        s.vue = perspective(vrais.flatMap(r => r.kh == null ? [] : [{ y: r.yh, k: r.kh }, { y: r.yb, k: r.kb }]), axe, D, bas);
        const K = y => s.vue.inv ? (y - s.vue.y) * s.vue.inv : s.vue.k, bout = (r, y, ny) => { const [c1, c2] = teinteBout(monde, ny); return { x: r.x, y, r: r.r * 0.985, ry: Math.abs(K(y)) * r.r, c1, c2 }; };
        if (K(der.yh) < -0.01) bouts.chapiteau = bout(der, der.yh, -1); if (socle && K(un.yb) > 0.01) bouts.socle = bout(un, un.yb, 1);
      } else if (socle) bas = socle.y;
      s.pieces = { tambours, rond, socle, chapiteau, president, bouts, toutes: [...tambours, president, chapiteau, socle].filter(Boolean) }; if (!s.pieces.toutes.length) s.pieces = null;
    }
    ecart = 0.17 * D; if (!s.vue) s.vue = { x: axe, y: bas, inv: 1 / (24 * D), k: 0 };
    mesureNoms(); installe(axe, haut, bas);
    const P = s.pieces ? s.pieces.toutes : [{ x: 0, y: 0, w: s.W, h: s.H }], x0 = Math.min(...P.map(p => p.x)) - 10, y0 = Math.min(...P.map(p => p.y)) - 6;      // la porte : toute la colonne, à peine élargie
    Object.assign(porte.style, { left: x0 + 'px', top: y0 + 'px', width: Math.max(...P.map(p => p.x + p.w)) + 10 - x0 + 'px', height: Math.max(...P.map(p => p.y + p.h)) + 6 - y0 + 'px' });
    if (s.pieces) peintre.pieces(s.pieces, s.vue); demande();
  }
  /** L'étoile remplit la place entre l'en-tête et le socle, moins un nom au-dessus de la plus haute pointe et un nom sous la plus basse (sur un écran minuscule, les noms passent à côté). */
  function installe(axe, haut, bas) {
    const nom = Math.min(Math.max(...noms.map(m => m.h)) + ECART + 8, 0.2 * (bas - haut)), sol = bas - nom, ciel = haut + nom, large = 0.86 * Math.min(axe, s.W - axe);
    const bout = b => { const t = tiges.find(t => t.b === b); return t && t.loin ? t.L : b.L; }, H = E.bras.flatMap(b => [fois(b.d, bout(b)), fois(PRESENTE, bout(b))]), B = E.bras.map(b => fois(b.d, bout(b)));
    s.cx = axe; s.R = large; s.cy = (ciel + sol) / 2; obstacle = s.pieces && s.pieces.socle ? { x0: s.pieces.socle.x, x1: s.pieces.socle.x + s.pieces.socle.w, y: bas } : null; plafond = haut;
    for (let i = 0; i < 8; i++) {            // les pointes de devant paraissent un peu plus loin du regard : on s'ajuste en quelques pas
      const y = p => projette(s, fois(p, s.R))[1], h = Math.min(...H.map(y)), b = Math.max(...B.map(y)); s.R = borne(s.R * (sol - ciel) / (b - h), 36, large);
      const h2 = Math.min(...H.map(y)), b2 = Math.max(...B.map(y)); s.cy += (ciel + sol - h2 - b2) / 2;
    }
  }
  /** Chaque nom est ramené à la largeur de ses lignes : sa boîte ne prend pas plus de place que son texte. */
  function mesureNoms() {
    const lignes = document.createRange(); noms.forEach(m => { m.e.style.width = ''; });
    const L = noms.map(m => { lignes.selectNodeContents(m.e); const r = [...lignes.getClientRects()]; return r.length ? Math.ceil(Math.max(...r.map(q => q.right)) - Math.min(...r.map(q => q.left))) + 1 : 0; });
    noms.forEach((m, i) => { if (L[i]) m.e.style.width = L[i] + 'px'; }); noms.forEach(m => { m.l = m.e.offsetWidth; m.h = m.e.offsetHeight; });
  }

  /** La place de chaque bras pour l'avancement s.t : les joints s'écartent, puis chaque tambour part vers sa branche en se taillant. */
  function chorege() {
    const t = s.t, joints = ecart * doux(0, 0.42, t);
    s.bras = E.bras.map((b, i) => {
      const f = borne((t - 0.20 - 0.10 * (1 - i / (n - 1))) / 0.70, 0, 1), m = doux(0, 1, f), r = s.pieces && s.pieces.rond[i], c0 = r ? [r.x - s.cx, s.cy - r.y + (i + 1) * joints, 0] : [0, 0, 0];
      const c = plus(plus(fois(c0, 1 - m), b.d, m * b.centre * s.R), b.d, Math.sin(PI * m) * s.R * 0.16);
      return { c, q: qMele(b.q0, DROIT, doux(0, 0.86, f)), s: r ? doux(0.10, 1, f) : m, r: r ? r.r : 1, large: r ? r.large : 1, h: r ? r.h : 1, image: r ? 1 - doux(0.12, 0.66, f) : 0 };
    });
    s.leve = -(n + 1) * joints - doux(0.12, 0.8, t) * D * 0.8; s.chapiteau = 1 - pas(0.20, 0.58, t); s.ombre = doux(0.74, 1, t); s.ombreSocle = [monde.ombre * doux(0.45, 1, t), 0.02, 0.5];
    const q = s.pousse = doux(0, 1, or) * pas(0.9, 1, t);
    E.bras.forEach((b, i) => { s.dores[i] = branches[i].commun && q > 0 ? b.L + 0.012 - q * (0.012 + Math.max(0.20, 0.36 * (b.L - b.pied))) : 9; });
  }

  // ---- le temps : la boucle ne tourne que si quelque chose bouge
  const demande = () => { if (!raf && !fini && !cache && !dehors) raf = requestAnimationFrame(trame); };
  const arrete = () => { cancelAnimationFrame(raf); raf = 0; dernier = 0; };
  function peint() { chorege(); peintre.dessine(s); placeNoms(); }
  function trame(la) {
    raf = 0; const ecoule = dernier ? la - dernier : 16; dernier = la; if (cible && !cuite) cuit(s.t > 0.5, 6);
    const bouge = avance(borne(ecoule, 1, 90)); peint();
    if (!bouge) { dernier = 0; if (finesse < 1) { const f = finesse; finesse = 1; reglage(); peintre.dessine(s); finesse = f; reglage(); } return; }      // à l'arrêt, une dernière image en pleine finesse
    if (s.t >= 1 && ecoule < 400) { lent = mele(lent, ecoule, 0.08); if (lent > 27 && finesse > 0.65) { finesse *= 0.85; lent = 12; reglage(); } }                // téléphone lent : moins de points pendant le mouvement
    demande();
  }
  function avance(dt) {
    let bouge = nomsEnAttente(); temps += dt;
    if (s.t !== cible) {
      const v = dt / (cible ? OUVRE : FERME); s.t = cible ? Math.min(1, s.t + v) : Math.max(0, s.t - v); bouge = true;
      if (!cible && G0) s.G = qMele(DROIT, G0, doux(0.18, 1, s.t));
      if (options.surOuverture) options.surOuverture(s.t); if (s.t === cible) arrive();
    }
    if (s.t >= 1 && cible) {
      if (trajet) { trajet.t = Math.min(1, trajet.t + dt / trajet.duree); s.G = qMele(trajet.a, trajet.b, doux(0, 1, trajet.t)); bouge = true; if (trajet.t >= 1) trajet = null; }
      else if (!prise) {
        const v = Math.hypot(elan[0], elan[1]); if (v > 0.004) { s.G = qUni(qMul(qAxe(fois(elan, 1 / v), v * dt / 1000), s.G)); elan = fois(elan, Math.exp(-dt / 620)); bouge = true; } else elan = [0, 0, 0];
        if (choix < 0 && !calme.matches && repos > 0) { repos -= dt; auto = Math.min(auto + dt / 1600, 1, Math.max(0, repos / 3200)); s.G = qUni(qMul(qAxe([0, 1, 0], ALLURE * doux(0, 1, auto) * dt / 1000), s.G)); bouge = true; }
      }
    }
    const k = 1 - Math.exp(-dt / 190), f = choix >= 0 && s.t >= 1 ? 1 : 0, p = parti ? 1 : 0;
    if (choix >= 0) { const d = E.bras[choix].d; if (s.force < 0.03) s.axe = d; else if (dot(s.axe, d) < 0.99999) { s.axe = unite(plus(fois(s.axe, 1 - k), d, k + 1e-3)); bouge = true; } }
    if (Math.abs(s.force - f) > 0.002) { s.force = mele(s.force, f, k); bouge = true; } else s.force = f;
    if (or !== p) { or = s.t < 1 ? p : p > or ? Math.min(1, or + dt / 1100) : Math.max(0, or - dt / 700); bouge = true; }
    return bouge;
  }
  function va(vers) {
    if (cible === vers) return mouvement ? mouvement.p : Promise.resolve();
    cible = vers; trajet = null; prise = null; elan = [0, 0, 0]; if (mouvement) mouvement.fin(); const m = mouvement = {}; m.p = new Promise(f => { m.fin = f; });
    if (calme.matches) fondu(); else { dernier = 0; demande(); if (cache || dehors) { s.t = cible; arrive(); } }
    return m.p;
  }
  function arrive() {
    if (cible) { G0 = null; repos = REPOS; auto = 0; if (choix >= 0) presente(choix); }
    else { G0 = null; s.G = DROIT; tour.hidden = true; porte.hidden = false; if (foyer) porte.focus({ preventScroll: true }); foyer = false; }
    if (mouvement) { mouvement.fin(); mouvement = null; }
  }
  /** Mouvement réduit : un simple fondu entre la colonne et l'étoile. */
  function fondu() {
    peint(); const a = peintre.cv, v = elt('canvas', '', couche), o = { duration: 280, easing: 'linear' }; v.width = a.width; v.height = a.height; v.getContext('2d').drawImage(a, 0, 0); v.style.mixBlendMode = 'plus-lighter';
    s.t = cible; s.G = DROIT; or = parti ? 1 : 0; if (options.surOuverture) options.surOuverture(s.t); arrive(); avance(0); peint();
    if (!v.animate) return v.remove(); a.animate([{ opacity: 0 }, { opacity: 1 }], o); const x = v.animate([{ opacity: 1 }, { opacity: 0 }], { ...o, fill: 'forwards' }); x.onfinish = x.oncancel = () => v.remove(); demande();
  }
  function ouvre() {
    if (cible) return va(1); mesureTout(); foyer = racine.contains(document.activeElement); porte.hidden = true; tour.hidden = false; if (foyer) tour.focus({ preventScroll: true });
    if (calme.matches) cuit(true); return va(1);
  }
  function ferme() { if (!cible) return va(0); choisit(-1); G0 = s.G; foyer = racine.contains(document.activeElement); return va(0); }
  function montreParti(b) {
    b = !!b; if (b === parti) return; parti = b; if (calme.matches || s.t < 1) or = b ? 1 : 0; if (choix >= 0) voix.textContent = phrase(choix); else if (s.t >= 1) repos = Math.max(repos, 9000); demande();
  }

  // ---- les noms, au bout des branches de devant
  function placeNoms() {
    if (s.t < 0.97 || !cible) { noms.forEach(m => { m.attend = 0; if (m.vu) { m.vu = false; m.e.classList.remove('vu'); } }); return; }
    const T = []; E.facettes.forEach(F => { if (tourne(s.G, F.n)[2] > 0.03) T.push([F.A, F.B, F.T].map(p => projette(s, tourne(s.G, fois(p, s.R))))); });
    const cote = (a, b, x, y) => (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]) <= 0, sur = (x, y) => T.some(([a, b, c]) => cote(a, b, x, y) && cote(b, c, x, y) && cote(c, a, x, y));
    const L = E.bras.map((b, i) => { const t = tiges.find(t => t.b === b), P = tourne(s.G, t && t.loin ? fois(b.d, mele(b.L, t.L, s.pousse)) : b.T), q = projette(s, fois(P, s.R)), dx = q[0] - s.cx, dy = q[1] - s.cy, r = Math.hypot(dx, dy) || 1; return { i, bout: projette(s, fois(tourne(s.G, b.T), s.R)), pieds: b.V.map(p => projette(s, fois(tourne(s.G, p), s.R))), z: P[2] + (noms[i].vu ? 0.22 : 0), x: q[0], y: q[1], u: dx / r, v: dy / r, r: r / s.R }; }), faits = [];
    const libre = (x, y, l, h, p) => Math.hypot(Math.max(Math.abs(p.x - x) - l, 0), Math.max(Math.abs(p.y - y) - h, 0));       // distance d'une pointe à un nom
    for (const a of L.sort((a, b) => (b.i === choix) - (a.i === choix) || b.z - a.z)) {
      const m = noms[a.i], elu = a.i === choix, l = m.l / 2, h = m.h / 2, g = ECART; let mieux = null;
      if (elu || (a.z > -0.12 && a.r > 0.30)) {
        // dans le prolongement ; au-dessus ; au-dessous ; en biais ; à côté d'une pointe verticale. Chaque place a son prix.
        const flanc = a.y - a.v * h * 0.62, k = g + 12 * Math.abs(a.u), loin = g + 27 * Math.abs(a.u), debout = Math.abs(a.v) > 0.75 ? 0.9 : 6, droite = a.x + l + 15, gauche = a.x - l - 15;
        [[a.x + a.u * (l + g), a.y + a.v * (h + g), 0], [a.x + a.u * l * 0.5, a.y - h - k, 0.4], [a.x + a.u * l * 0.5, a.y + h + k, 0.5], [a.x + a.u * (l + g), a.y - h - g, 0.3], [a.x + a.u * (l + g), a.y + h + g, 0.4], [droite, flanc, debout - 0.4 * a.u], [gauche, flanc, debout + 0.4 * a.u], [droite, a.y, 3], [gauche, a.y, 3], [a.x + a.u * l * 0.5, a.y - h - loin, 0.8], [a.x + a.u * l * 0.5, a.y + h + loin, 0.9]].forEach(([X, Y, prix], c) => {
          const x = borne(X, l + 6, s.W - l - 6), y = borne(Y, plafond + h + 2, s.H - h - 6); let e = Math.abs(X - x) / 40 + Math.abs(Y - y) / 7 + (c === m.cote ? 0 : 0.7) + prix;
          if (libre(x, y, l, h, a) < 6.5 || a.pieds.some(p => traverse(a.bout, p, x, y, l + 5, h + 5)) || faits.some(f => Math.abs(f.x - x) < f.l + l + 7 && Math.abs(f.y - y) < f.h + h + 4)) return;      // jamais sur sa branche, jamais sur un autre nom
          if (obstacle && y + h > obstacle.y - 7 && x + l > obstacle.x0 - 6 && x - l < obstacle.x1 + 6) return;                                                          // jamais sur le piédestal
          for (const i of [-0.94, 0, 0.94]) for (const j of [-0.86, 0, 0.86]) if (sur(x + i * l, y + j * h)) e += 0.75;
          for (const p of L) if (p !== a) { if (libre(x, y, l, h, p) < 4) e += 1.6; else if (p.pieds.some(q => traverse(p.bout, q, x, y, l, h))) e += 0.8; }
          if (!mieux || e < mieux.e) mieux = { e, x, y, l, h, c };
        });
        if (mieux && !elu && mieux.e > (n > 9 ? 2.6 : 3.8)) mieux = null;
      }
      if (mieux) {
        faits.push(mieux); if (m.vu && mieux.c !== m.cote) m.attend = temps + 210;       // il change de côté : il s'efface, puis reparaît à sa nouvelle place
        m.cote = mieux.c; if (temps < m.attend) mieux = null; else { m.x = mieux.x; m.y = mieux.y; m.e.style.transform = `translate(${(m.x - l).toFixed(1)}px,${(m.y - h).toFixed(1)}px)`; }
      }
      if (m.vu !== !!mieux) { m.vu = !!mieux; m.e.classList.toggle('vu', m.vu); }
    }
  }
  const nomsEnAttente = () => noms.some(m => temps < m.attend);

  // ---- le choix
  const phrase = i => { const b = branches[i], p = v => /[.!?…]$/.test(v) ? v : v + '.'; return p(`${b.nom} : ${b.vision || ''}`) + (parti && b.visionParti ? ` Le Parti : ${p(b.visionParti)}` : ''); };
  function presente(i) {
    const v = tourne(s.G, E.bras[i].d), a = Math.acos(borne(dot(v, PRESENTE), -1, 1)), b = qUni(qMul(qVers(v, PRESENTE), s.G)); elan = [0, 0, 0];
    if (calme.matches || a < 0.01) { s.G = b; trajet = null; } else trajet = { a: s.G, b, t: 0, duree: 420 + 260 * a };
  }
  function choisit(i) {
    i = Number.isInteger(i) && i >= 0 && i < n ? i : -1; if (i === choix) return; choix = i;
    noms.forEach((m, k) => m.e.classList.toggle('choisi', k === i)); voix.textContent = i < 0 ? '' : phrase(i);
    if (i < 0) { trajet = null; repos = REPOS; auto = 0; } else if (s.t >= 1 && cible) presente(i);
    if (options.surChoix) options.surChoix(i); demande();
  }

  // ---- le doigt, la souris, le clavier
  const ici = e => { const r = racine.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  porte.addEventListener('click', ouvre);
  tour.addEventListener('pointerdown', e => {
    if (prise || e.button > 0) return; const [x, y] = ici(e); prise = { id: e.pointerId, x, y, x0: x, y0: y, la: e.timeStamp, long: 0 }; elan = [0, 0, 0];
    try { tour.setPointerCapture(e.pointerId); } catch (x) { /* le doigt est déjà reparti */ }
  });
  tour.addEventListener('pointermove', e => {
    if (!prise || e.pointerId !== prise.id || s.t < 1) return; const [x, y] = ici(e), k = 1 / (0.82 * s.R); prise.long = Math.max(prise.long, Math.hypot(x - prise.x0, y - prise.y0)); if (prise.long < 6) return;
    const w = [(y - prise.y) * k, (x - prise.x) * k, 0], a = Math.hypot(w[0], w[1]); if (a < 1e-5) return; tour.classList.add('prise'); trajet = null; s.G = qUni(qMul(qAxe(fois(w, 1 / a), a), s.G));
    elan = plus(fois(elan, 0.55), w, 450 / Math.max(4, e.timeStamp - prise.la)); prise.x = x; prise.y = y; prise.la = e.timeStamp; demande();
  });
  const lache = e => {
    if (!prise || e.pointerId !== prise.id) return; const p = prise, v = Math.hypot(elan[0], elan[1]); prise = null; tour.classList.remove('prise');
    if (e.timeStamp - p.la > 90 || calme.matches) elan = [0, 0, 0]; else if (v > 7) elan = fois(elan, 7 / v);
    if (choix < 0) { repos = REPOS; auto = 0; } if (e.type === 'pointerup' && p.long < 6 && s.t >= 1) { const i = vise(...ici(e)); choisit(i === choix ? -1 : i); } demande();
  };
  tour.addEventListener('pointerup', lache); tour.addEventListener('pointercancel', lache);
  /** Quelle branche est sous le doigt : son nom, sa pierre, ou la pointe la plus proche. */
  function vise(x, y) {
    let i = noms.findIndex(m => m.vu && Math.abs(x - m.x) < m.l / 2 + 6 && Math.abs(y - m.y) < m.h / 2 + 6), z0 = -9, d0 = 46; if (i >= 0) return i;
    for (const F of E.facettes) {
      if (tourne(s.G, F.n)[2] <= 0) continue; const P = [F.A, F.B, F.T].map(p => tourne(s.G, p)), [a, b, c] = P.map(p => projette(s, fois(p, s.R))), d = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(d) < 1e-6) continue;
      const u = ((x - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (y - a[1])) / d, v = ((b[0] - a[0]) * (y - a[1]) - (x - a[0]) * (b[1] - a[1])) / d, z = P[0][2] * (1 - u - v) + P[1][2] * u + P[2][2] * v; if (u >= 0 && v >= 0 && u + v <= 1 && z > z0) { z0 = z; i = F.i; }
    }
    if (i < 0) for (const b of E.bras) { const P = tourne(s.G, b.T), q = projette(s, fois(P, s.R)), d = Math.hypot(q[0] - x, q[1] - y) - 10 * P[2]; if (d < d0) { d0 = d; i = b.i; } }
    return i;
  }
  tour.addEventListener('keydown', e => {
    const k = e.key, v = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[k];
    if (v) choisit(choix < 0 ? (v > 0 ? 0 : n - 1) : (choix + v + n) % n); else if (k === 'Home') choisit(0); else if (k === 'End') choisit(n - 1); else if (k === 'Escape') ferme(); else return;
    e.preventDefault();
  });

  // ---- la page vit autour
  const surVisible = () => { cache = document.hidden; if (cache) arrete(); else demande(); }; document.addEventListener('visibilitychange', surVisible);
  const taillee = window.ResizeObserver && new ResizeObserver(() => { if (conteneur.clientWidth !== s.W || conteneur.clientHeight !== s.H) mesureTout(); }); if (taillee) taillee.observe(conteneur);
  const paraitre = window.IntersectionObserver && new IntersectionObserver(l => { dehors = !l[l.length - 1].isIntersecting; if (dehors) arrete(); else demande(); }); if (paraitre) paraitre.observe(racine);

  try { if (options.dessin === '2d') throw 0; neufGL(); mesureTout(); } catch (x) { neuf2D(); }
  oisif(tranche);
  if (document.fonts && document.fonts.status === 'loading') document.fonts.ready.then(mesureTout);      // la police arrive : les noms changent de taille

  return {
    ouvre, ferme, choisit, montreParti, redimensionne: mesureTout,
    detruit() { if (fini) return; fini = true; arrete(); clearTimeout(secours); document.removeEventListener('visibilitychange', surVisible); if (taillee) taillee.disconnect(); if (paraitre) paraitre.disconnect(); peintre.finit(); racine.remove(); if (mouvement) mouvement.fin(); },
    get ouvert() { return cible === 1; },
  };
}
