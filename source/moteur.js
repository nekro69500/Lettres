/* Moteur de jeu : plateau, sac, validation, score, ordinateur adversaire, défi du jour.
   Aucune dépendance à l'affichage (testable seul). */
(function (G) {
'use strict';

const N = 15, C = 7;
const LETTRES = { // [valeur, nombre] — règles françaises
  A:[1,9], B:[3,2], C:[3,2], D:[2,3], E:[1,15], F:[4,2], G:[2,2], H:[4,2], I:[1,8], J:[8,1],
  K:[10,1], L:[1,5], M:[2,3], N:[1,6], O:[1,6], P:[3,2], Q:[8,1], R:[1,6], S:[1,6], T:[1,6],
  U:[1,6], V:[4,2], W:[10,1], X:[10,1], Y:[10,1], Z:[10,1], '?':[0,2],
};
const VOYELLES = 'AEIOUY';
const valeur = l => LETTRES[l] ? LETTRES[l][0] : 0;

// T = mot compte triple, D = mot double, t = lettre triple, d = lettre double
const DEMI = ['T..d...T...d..T', '.D...t...t...D.', '..D...d.d...D..', 'd..D...d...D..d',
              '....D.....D....', '.t...t...t...t.', '..d...d.d...d..', 'T..d...D...d..T'];
const PRIME = [];
for (let r = 0; r < N; r++) PRIME.push(DEMI[r <= 7 ? r : 14 - r].split(''));

/* ---------- Hasard reproductible (même tirage sur deux téléphones) ---------- */
function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function melanger(arr, r) {
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
function sacComplet() {
  const s = [];
  for (const l in LETTRES) for (let i = 0; i < LETTRES[l][1]; i++) s.push(l);
  return s;
}

/* ---------- Partie ---------- */
function nouvellePartie(opts) {
  const seed = opts.seed != null ? opts.seed : Math.floor(Math.random() * 2 ** 31);
  const p = {
    v: 1, id: opts.id || ('p' + seed.toString(36)), mode: opts.mode || 'ia', seed, niveau: opts.niveau || 'normal',
    joueurs: opts.joueurs.map(j => ({ nom: j.nom, ia: !!j.ia, chevalet: [], score: 0 })),
    plateau: Array.from({ length: N }, () => Array(N).fill(null)),
    sac: melanger(sacComplet(), rng(seed)),
    tour: 0, coups: [], blancs: 0, fini: false, debut: Date.now(),
  };
  p.joueurs.forEach(j => piocher(p, j));
  return p;
}
function piocher(p, j) { while (j.chevalet.length < 7 && p.sac.length) j.chevalet.push(p.sac.pop()); }
function plateauVide(pl) { return !pl[C][C]; }
function sommeChevalet(ch) { return ch.reduce((s, l) => s + valeur(l), 0); }

/* ---------- Analyse d'une pose ---------- */
// pose : [{r, c, l, j}] — l = lettre affichée (A-Z), j = true si joker
function analyserPose(pl, pose) {
  if (!pose.length) return { ok: false, err: 'Posez au moins une lettre.' };
  const tmp = new Map(pose.map(t => [t.r * N + t.c, t]));
  for (const t of pose) {
    if (t.r < 0 || t.r >= N || t.c < 0 || t.c >= N) return { ok: false, err: 'Hors du plateau.' };
    if (pl[t.r][t.c]) return { ok: false, err: 'Case déjà occupée.' };
  }
  if (tmp.size !== pose.length) return { ok: false, err: 'Deux lettres sur la même case.' };
  const memeLigne = pose.every(t => t.r === pose[0].r), memeCol = pose.every(t => t.c === pose[0].c);
  if (!memeLigne && !memeCol) return { ok: false, err: 'Les lettres doivent être sur une même ligne ou une même colonne.' };
  const at = (r, c) => (r < 0 || r >= N || c < 0 || c >= N) ? null : (pl[r][c] || tmp.get(r * N + c) || null);
  // continuité
  const horiz = pose.length > 1 ? memeLigne : null;
  if (pose.length > 1) {
    const xs = pose.map(t => horiz ? t.c : t.r), a = Math.min(...xs), b = Math.max(...xs);
    for (let x = a; x <= b; x++) if (!(horiz ? at(pose[0].r, x) : at(x, pose[0].c))) return { ok: false, err: 'Il y a un trou entre vos lettres.' };
  }
  const premier = plateauVide(pl);
  if (premier) {
    if (!tmp.has(C * N + C)) return { ok: false, err: 'Le premier mot doit passer par l\'étoile du centre.' };
    if (pose.length < 2) return { ok: false, err: 'Le premier mot doit avoir au moins deux lettres.' };
  } else {
    const touche = pose.some(t => [[1,0],[-1,0],[0,1],[0,-1]].some(([dr, dc]) => { const r = t.r + dr, c = t.c + dc; return r >= 0 && r < N && c >= 0 && c < N && pl[r][c]; }));
    if (!touche) return { ok: false, err: 'Votre mot doit toucher une lettre déjà posée.' };
  }
  // mots formés
  const vus = new Set(), mots = [];
  const lireMot = (r, c, dr, dc) => {
    while (at(r - dr, c - dc)) { r -= dr; c -= dc; }
    const cle = r + ',' + c + ',' + dr;
    if (vus.has(cle)) return; vus.add(cle);
    const cases = [];
    let rr = r, cc = c;
    while (at(rr, cc)) { cases.push([rr, cc]); rr += dr; cc += dc; }
    if (cases.length < 2) return;
    let pts = 0, mult = 1, mot = '';
    for (const [x, y] of cases) {
      const t = at(x, y), neuf = tmp.has(x * N + y);
      let v = t.j ? 0 : valeur(t.l);
      if (neuf) {
        const pr = PRIME[x][y];
        if (pr === 'd') v *= 2; else if (pr === 't') v *= 3;
        else if (pr === 'D') mult *= 2; else if (pr === 'T') mult *= 3;
      }
      pts += v; mot += t.l;
    }
    mots.push({ mot, r, c, horiz: dc === 1, points: pts * mult, cases });
  };
  for (const t of pose) { lireMot(t.r, t.c, 0, 1); lireMot(t.r, t.c, 1, 0); }
  if (!mots.length) return { ok: false, err: 'Il faut former un mot d\'au moins deux lettres.' };
  const scrabble = pose.length === 7;
  const points = mots.reduce((s, m) => s + m.points, 0) + (scrabble ? 50 : 0);
  return { ok: true, mots, points, scrabble };
}

/* ---------- Appliquer un coup ---------- */
// coup : {type:'pose', pose:[...]} | {type:'echange', lettres:[...]} | {type:'passe'}
function retirer(ch, l) { const i = ch.indexOf(l); if (i < 0) return false; ch.splice(i, 1); return true; }
function appliquerCoup(p, coup, opts = {}) {
  if (p.fini) return { ok: false, err: 'La partie est terminée.' };
  const j = p.joueurs[p.tour], n = p.coups.length;
  let res = { ok: true, points: 0, mots: [] };
  if (coup.type === 'pose') {
    const a = analyserPose(p.plateau, coup.pose);
    if (!a.ok) return a;
    const ch = j.chevalet.slice();
    for (const t of coup.pose) if (!retirer(ch, t.j ? '?' : t.l)) return { ok: false, err: 'Lettre absente du chevalet.' };
    j.chevalet = ch;
    for (const t of coup.pose) p.plateau[t.r][t.c] = { l: t.l, j: !!t.j, n };
    j.score += a.points;
    piocher(p, j);
    p.blancs = 0;
    res = { ok: true, points: a.points, mots: a.mots, scrabble: a.scrabble };
  } else if (coup.type === 'echange') {
    if (p.sac.length < 7) return { ok: false, err: 'Il faut au moins 7 lettres dans le sac pour échanger.' };
    const ch = j.chevalet.slice();
    for (const l of coup.lettres) if (!retirer(ch, l)) return { ok: false, err: 'Lettre absente du chevalet.' };
    j.chevalet = ch; piocher(p, j);
    p.sac.push(...coup.lettres);
    melanger(p.sac, rng(p.seed + 7919 * (n + 1)));
    p.blancs++;
  } else {
    p.blancs++;
  }
  p.coups.push({
    j: p.tour, type: coup.type, pts: res.points,
    pose: coup.pose ? coup.pose.map(t => ({ r: t.r, c: t.c, l: t.l, j: !!t.j })) : undefined,
    lettres: coup.lettres, mots: res.mots.map(m => m.mot),
  });
  // fin de partie
  const vide = j.chevalet.length === 0 && p.sac.length === 0;
  if (vide || p.blancs >= 2 * p.joueurs.length) {
    p.fini = true;
    let bonus = 0;
    p.joueurs.forEach(o => { const s = sommeChevalet(o.chevalet); o.score -= s; o.reste = s; bonus += s; });
    if (vide) { j.score += bonus; j.bonusFin = bonus; }
  } else {
    p.tour = (p.tour + 1) % p.joueurs.length;
  }
  return res;
}

/* ---------- Arbre de mots pour l'ordinateur ---------- */
let ARBRE = null, ARBRE_TAILLE = -1;
function arbre(dico) {
  if (ARBRE && ARBRE_TAILLE === dico.size) return ARBRE;
  const racine = {};
  for (const w of dico) {
    if (w.length > N) continue;
    let n = racine;
    for (const ch of w) n = n[ch] || (n[ch] = {});
    n.$ = 1;
  }
  ARBRE = racine; ARBRE_TAILLE = dico.size;
  return racine;
}

/* Génère tous les coups possibles (algorithme d'Appel & Jacobson simplifié) */
function genererCoups(pl, chevalet, dico, limite = 4000) {
  const racine = arbre(dico);
  const coups = [], cles = new Set();
  const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const vide = plateauVide(pl);
  for (const horiz of [true, false]) {
    const get = horiz ? (r, c) => pl[r] && pl[r][c] : (r, c) => pl[c] && pl[c][r];
    // ensembles de lettres autorisées par les mots croisés
    const croix = [];
    for (let r = 0; r < N; r++) {
      croix.push([]);
      for (let c = 0; c < N; c++) {
        if (get(r, c)) { croix[r].push(null); continue; }
        let haut = '', bas = '', x = r - 1;
        while (x >= 0 && get(x, c)) { haut = get(x, c).l + haut; x--; }
        x = r + 1;
        while (x < N && get(x, c)) { bas += get(x, c).l; x++; }
        if (!haut && !bas) { croix[r].push(true); continue; }
        const ok = new Set();
        for (const l of alpha) if (dico.has(haut + l + bas)) ok.add(l);
        croix[r].push(ok);
      }
    }
    const rack = {};
    chevalet.forEach(l => rack[l] = (rack[l] || 0) + 1);
    for (let r = 0; r < N; r++) {
      const estAncre = c => !get(r, c) && (vide ? (r === C && c === C) :
        (get(r, c - 1) || get(r, c + 1) || get(r - 1, c) || get(r + 1, c)));
      const placees = [];
      const noter = (debut) => {
        if (!placees.length || coups.length >= limite) return;
        const pose = placees.map(([c, l, j]) => horiz ? { r, c, l, j } : { r: c, c: r, l, j });
        const cle = pose.map(t => t.r + '.' + t.c + t.l + (t.j ? '*' : '')).sort().join('|');
        if (cles.has(cle)) return; cles.add(cle);
        const a = analyserPose(pl, pose);
        if (a.ok && a.mots.every(m => dico.has(m.mot))) coups.push({ pose, points: a.points, mots: a.mots.map(m => m.mot), scrabble: a.scrabble });
      };
      const essayer = (c, l, suite) => {
        if (rack[l]) { rack[l]--; placees.push([c, l, false]); suite(); placees.pop(); rack[l]++; }
        if (rack['?']) { rack['?']--; placees.push([c, l, true]); suite(); placees.pop(); rack['?']++; }
      };
      const versDroite = (noeud, c, ancre, debut) => {
        if (c >= N || !get(r, c)) {
          if (noeud.$ && c > ancre) noter(debut);
          if (c >= N) return;
          const cx = croix[r][c];
          for (const l in noeud) {
            if (l === '$') continue;
            if (cx !== true && !cx.has(l)) continue;
            if (!rack[l] && !rack['?']) continue;
            essayer(c, l, () => versDroite(noeud[l], c + 1, ancre, debut));
          }
        } else {
          const l = get(r, c).l;
          if (noeud[l]) versDroite(noeud[l], c + 1, ancre, debut);
        }
      };
      for (let c = 0; c < N; c++) {
        if (!estAncre(c)) continue;
        if (c > 0 && get(r, c - 1)) {
          // préfixe déjà sur le plateau
          let d = c - 1, mot = '';
          while (d >= 0 && get(r, d)) { mot = get(r, d).l + mot; d--; }
          let n = racine;
          for (const ch of mot) { n = n && n[ch]; }
          if (n) versDroite(n, c, c, d + 1);
        } else {
          // nombre de cases libres (non ancres) à gauche
          let lim = 0, d = c - 1;
          while (d >= 0 && !get(r, d) && !estAncre(d)) { lim++; d--; }
          // préfixes de longueur k posés sur c-k..c-1
          const prefixe = (noeud, k, posees) => {
            if (k === posees) { versDroite(noeud, c, c, c - k); return; }
            const col = c - k + posees;
            const cx = croix[r][col];
            for (const l in noeud) {
              if (l === '$') continue;
              if (cx !== true && !cx.has(l)) continue;
              if (!rack[l] && !rack['?']) continue;
              essayer(col, l, () => prefixe(noeud[l], k, posees + 1));
            }
          };
          for (let k = 0; k <= Math.min(lim, 6); k++) prefixe(racine, k, 0);
        }
      }
    }
  }
  coups.sort((a, b) => b.points - a.points);
  return coups;
}

/* Choix du coup selon le niveau */
function choisirCoup(p, dico, r = Math.random) {
  const j = p.joueurs[p.tour];
  const coups = genererCoups(p.plateau, j.chevalet, dico);
  if (!coups.length) {
    if (p.sac.length >= 7) {
      // échanger les lettres difficiles
      const dures = j.chevalet.filter(l => valeur(l) >= 8 || l === 'Q');
      const lettres = dures.length ? dures : j.chevalet.slice(0, 4);
      return { type: 'echange', lettres };
    }
    return { type: 'passe' };
  }
  let choix;
  if (p.niveau === 'detendu') {
    const courts = coups.filter(c => c.pose.length <= 5 && !c.pose.some(t => t.j));
    const liste = courts.length ? courts : coups;
    const a = Math.floor(liste.length * 0.2), b = Math.max(a + 1, Math.floor(liste.length * 0.6));
    choix = liste[a + Math.floor(r() * (b - a))];
  } else if (p.niveau === 'normal') {
    const top = coups.slice(0, Math.max(1, Math.ceil(coups.length * 0.25)));
    // évite de gaspiller les jokers pour peu de points
    const sansJoker = top.filter(c => !c.pose.some(t => t.j) || c.points >= 30);
    const liste = sansJoker.length ? sansJoker : top;
    choix = liste[Math.floor(r() * Math.min(liste.length, 6))];
  } else {
    // coriace : meilleur score, garde les jokers sauf gros coup
    const bon = coups.find(c => !c.pose.some(t => t.j) || c.points >= 40);
    choix = bon || coups[0];
  }
  return { type: 'pose', pose: choix.pose, mots: choix.mots, points: choix.points };
}

/* Indice pour le joueur humain */
function indice(p, dico) {
  const coups = genererCoups(p.plateau, p.joueurs[p.tour].chevalet, dico);
  if (!coups.length) return null;
  // propose un bon coup, pas forcément le maximum absolu
  return coups[Math.min(coups.length - 1, Math.floor(coups.length * 0.05))];
}

/* ---------- Défi du jour ---------- */
function hashTexte(s) { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function tirageDuJour(dateStr) {
  const r = rng(hashTexte('defi' + dateStr));
  for (let essai = 0; essai < 50; essai++) {
    const sac = melanger(sacComplet().filter(l => l !== '?'), r);
    const t = sac.slice(0, 7);
    const v = t.filter(l => VOYELLES.includes(l)).length;
    if (v >= 2 && v <= 4) return t;
  }
  return 'AEIRSTN'.split('');
}
function motsPossibles(lettres, dico) {
  const dispo = {};
  lettres.forEach(l => dispo[l] = (dispo[l] || 0) + 1);
  const res = [];
  for (const w of dico) {
    if (w.length > lettres.length) continue;
    const u = {};
    let ok = true;
    for (const ch of w) { u[ch] = (u[ch] || 0) + 1; if (u[ch] > (dispo[ch] || 0)) { ok = false; break; } }
    if (ok) res.push({ mot: w, points: scoreDefi(w) });
  }
  res.sort((a, b) => b.points - a.points || b.mot.length - a.mot.length);
  return res;
}
function scoreDefi(w) { return [...w].reduce((s, l) => s + valeur(l), 0) + (w.length === 7 ? 50 : 0); }

/* ---------- Parties à distance : code à envoyer par message ---------- */
const B36 = '0123456789abcdefghijklmnopqrstuvwxyz';
function encoderCoups(coups) {
  return coups.map(k => {
    if (k.type === 'passe') return '-';
    if (k.type === 'echange') return '~' + k.lettres.join('');
    return k.pose.map(t => B36[t.r] + B36[t.c] + (t.j ? t.l.toLowerCase() : t.l)).join('');
  }).join('.');
}
function decoderCoups(s) {
  if (!s) return [];
  return s.split('.').map(x => {
    if (x === '-') return { type: 'passe' };
    if (x[0] === '~') return { type: 'echange', lettres: x.slice(1).split('').map(l => l === '_' ? '?' : l) };
    const pose = [];
    for (let i = 0; i + 2 < x.length + 0; i += 3) {
      const l = x[i + 2];
      pose.push({ r: B36.indexOf(x[i]), c: B36.indexOf(x[i + 1]), l: l.toUpperCase(), j: l !== l.toUpperCase() });
    }
    return { type: 'pose', pose };
  });
}
function b64enc(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = ''; bytes.forEach(b => bin += String.fromCharCode(b));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function b64dec(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s), bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
function codePartie(p) {
  const brut = ['1', p.id, p.seed, p.joueurs[0].nom, p.joueurs[1].nom, encoderCoups(p.coups)].join('|');
  return 'LTR1:' + b64enc(brut);
}
function lireCode(texte) {
  const m = /LTR1:([A-Za-z0-9_-]+)/.exec(texte || '');
  if (!m) return null;
  try {
    const parts = b64dec(m[1]).split('|');
    if (parts[0] !== '1' || parts.length < 6) return null;
    return { id: parts[1], seed: +parts[2], noms: [parts[3], parts[4]], coups: decoderCoups(parts.slice(5).join('|')) };
  } catch (e) { return null; }
}
// reconstruit une partie complète à partir du code (même tirage des deux côtés)
function rejouer(info) {
  const p = nouvellePartie({ id: info.id, seed: info.seed, mode: 'distance', joueurs: info.noms.map(nom => ({ nom })) });
  for (const k of info.coups) {
    if (k.type === 'echange') k.lettres = k.lettres.map(l => l);
    const res = appliquerCoup(p, k);
    if (!res.ok) return null;
  }
  return p;
}

G.MOTEUR = {
  N, C, LETTRES, PRIME, valeur, rng, nouvellePartie, analyserPose, appliquerCoup, genererCoups,
  choisirCoup, indice, tirageDuJour, motsPossibles, scoreDefi, codePartie, lireCode, rejouer,
  sommeChevalet, hashTexte, encoderCoups, decoderCoups,
};
})(typeof window !== 'undefined' ? window : globalThis);
