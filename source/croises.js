/* Mots croisés : banque de définitions + générateur de grilles aérées */
(function (G) {
'use strict';
const BANQUE_TEXTE = G.BANQUE_TEXTE || '', BANQUE_DUR = G.BANQUE_DUR || '';
const norm = G.DICO.norm;

function chargerBanque(texte) {
  return texte.split('\n').filter(l => l && !l.startsWith('#')).map(l => {
    const [mot, defs] = l.split('|');
    return { mot, lettres: norm(mot), defs: defs.split('||') };
  }).filter(e => e.lettres.length >= 3);
}
const BANQUE = chargerBanque(BANQUE_TEXTE);
// définitions « façon journal » : complètent la banque, et ajoutent des mots plus rares
(function () {
  const index = new Map(BANQUE.map(e => [e.lettres, e]));
  chargerBanque(BANQUE_DUR).forEach(d => {
    const e = index.get(d.lettres);
    if (e) e.durs = (e.durs || []).concat(d.defs);
    else { const n = { mot: d.mot, lettres: d.lettres, defs: [], durs: d.defs }; BANQUE.push(n); index.set(n.lettres, n); }
  });
})();
const NIVEAUX = {
  facile: { nom: 'Facile', ok: e => e.defs.length > 0, def: e => e.defs },
  moyen: { nom: 'Moyen', ok: () => true, def: (e, r) => (e.durs && (!e.defs.length || r() < .5)) ? e.durs : e.defs },
  difficile: { nom: 'Difficile', ok: e => !!e.durs, def: e => e.durs },
};

const TAILLES = {
  petite: { n: 7, max: 9, nom: 'Petite' },
  moyenne: { n: 11, max: 11, nom: 'Moyenne' },
  grande: { n: 15, max: 13, nom: 'Grande' },
};

function melanger(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function essai(cfg, r, niv) {
  const W = 40, grille = new Map(); // "r,c" -> lettre
  const cle = (y, x) => y + ',' + x;
  const places = [];
  let minR = 99, maxR = -1, minC = 99, maxC = -1;
  const pool = melanger(BANQUE.filter(e => e.lettres.length <= cfg.max && niv.ok(e)), r);
  const premier = pool.find(e => e.lettres.length >= Math.min(6, cfg.max - 2) && e.lettres.length <= cfg.max - 1) || pool[0];
  const poser = (e, y, x, h) => {
    for (let i = 0; i < e.lettres.length; i++) {
      const yy = y + (h ? 0 : i), xx = x + (h ? i : 0);
      grille.set(cle(yy, xx), e.lettres[i]);
      minR = Math.min(minR, yy); maxR = Math.max(maxR, yy); minC = Math.min(minC, xx); maxC = Math.max(maxC, xx);
    }
    places.push({ e, r: y, c: x, h });
  };
  poser(premier, 20, 20 - (premier.lettres.length >> 1), true);
  const utilises = new Set([premier.lettres]);
  const deja = l => [...utilises].some(u => u.includes(l) || l.includes(u));
  const tester = (e, y, x, h) => {
    const L = e.lettres, n = L.length;
    const y2 = y + (h ? 0 : n - 1), x2 = x + (h ? n - 1 : 0);
    if (Math.max(maxR, y2) - Math.min(minR, y) + 1 > cfg.max || Math.max(maxC, x2) - Math.min(minC, x) + 1 > cfg.max) return -1;
    // cases avant et après le mot vides
    if (grille.has(cle(y - (h ? 0 : 1), x - (h ? 1 : 0))) || grille.has(cle(y2 + (h ? 0 : 1), x2 + (h ? 1 : 0)))) return -1;
    let croise = 0;
    for (let i = 0; i < n; i++) {
      const yy = y + (h ? 0 : i), xx = x + (h ? i : 0), ex = grille.get(cle(yy, xx));
      if (ex) { if (ex !== L[i]) return -1; croise++; continue; }
      // pas de voisin sur les côtés d'une case nouvelle
      if (h ? (grille.has(cle(yy - 1, xx)) || grille.has(cle(yy + 1, xx))) : (grille.has(cle(yy, xx - 1)) || grille.has(cle(yy, xx + 1)))) return -1;
    }
    if (croise === n) return -1;
    return croise;
  };
  for (const e of pool) {
    if (places.length >= cfg.n) break;
    if (deja(e.lettres)) continue;
    let meilleur = null, score = 0;
    for (const p of places) {
      const h = !p.h; // croiser à angle droit
      for (let i = 0; i < p.e.lettres.length; i++) {
        const py = p.r + (p.h ? 0 : i), px = p.c + (p.h ? i : 0);
        for (let k = 0; k < e.lettres.length; k++) {
          if (e.lettres[k] !== p.e.lettres[i]) continue;
          const y = py - (h ? 0 : k), x = px - (h ? k : 0);
          const s = tester(e, y, x, h);
          if (s > 0) {
            const v = s * 10 + r() * 5;
            if (v > score) { score = v; meilleur = [y, x, h]; }
          }
        }
      }
    }
    if (meilleur) { poser(e, ...meilleur); utilises.add(e.lettres); }
  }
  let croisements = 0;
  const compte = new Map();
  for (const p of places) for (let i = 0; i < p.e.lettres.length; i++) {
    const k = cle(p.r + (p.h ? 0 : i), p.c + (p.h ? i : 0)); compte.set(k, (compte.get(k) || 0) + 1);
  }
  compte.forEach(v => { if (v > 1) croisements++; });
  return { places, minR, maxR, minC, maxC, croisements };
}

function generer(taille, r = Math.random, niveau = 'facile') {
  const cfg = TAILLES[taille] || TAILLES.moyenne;
  const niv = NIVEAUX[niveau] || NIVEAUX.facile;
  let best = null, bestS = -1;
  for (let t = 0; t < 40; t++) {
    const g = essai(cfg, r, niv);
    const aire = (g.maxR - g.minR + 1) * (g.maxC - g.minC + 1);
    const s = g.places.length * 100 + g.croisements * 12 - aire * 0.3;
    if (s > bestS) { bestS = s; best = g; }
    if (g.places.length >= cfg.n && t > 12) break;
  }
  // grille finale recadrée et numérotée
  const h = best.maxR - best.minR + 1, w = best.maxC - best.minC + 1;
  const mots = best.places.map(p => {
    const liste = niv.def(p.e, r);
    return {
    mot: p.e.mot, lettres: p.e.lettres, def: liste[Math.floor(r() * liste.length)],
    simple: p.e.defs.length ? p.e.defs[0] : '',
    r: p.r - best.minR, c: p.c - best.minC, h: p.h,
  }; });
  const debuts = [...new Set(mots.map(m => m.r * 100 + m.c))].sort((a, b) => a - b);
  mots.forEach(m => { m.num = debuts.indexOf(m.r * 100 + m.c) + 1; });
  mots.sort((a, b) => a.num - b.num || (a.h ? -1 : 1));
  const sol = Array.from({ length: h }, () => Array(w).fill(''));
  mots.forEach(m => { for (let i = 0; i < m.lettres.length; i++) sol[m.r + (m.h ? 0 : i)][m.c + (m.h ? i : 0)] = m.lettres[i]; });
  return { w, h, mots, sol, taille, niveau };
}

G.CROISES = { BANQUE, TAILLES, NIVEAUX, generer };
})(typeof window !== 'undefined' ? window : globalThis);
