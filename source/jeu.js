/* Interface de « Lettres » */
(function () {
'use strict';
const M = MOTEUR, D = DICO;
const VERSION = '1.1 — Noël 2026';
// Adresse de la base Firebase (Realtime Database). Vide = parties à distance par code à copier.
const FIREBASE_URL = (window.LETTRES_CONFIG && window.LETTRES_CONFIG.firebase || '').replace(/\/+$/, '');
const EN_LIGNE = !!FIREBASE_URL;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const echap = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const auj = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const numJour = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 86400000);

const ZEN = [
  'Chaque lettre trouve sa place, il suffit de lui laisser le temps.',
  'Respirez. Le bon mot arrive souvent quand on ne le cherche plus.',
  'Un thé chaud, sept lettres, et tout le temps du monde.',
  'Les petits mots font parfois les grands points.',
  'Aujourd\'hui est une page blanche : écrivez-y quelque chose de doux.',
  'La patience est la plus jolie des stratégies.',
  'Il n\'y a pas de mauvais tirage, seulement des mots qui se cachent.',
  'Regardez le plateau comme on regarde un jardin : sans se presser.',
  'Un sourire compte double, sur toutes les cases.',
  'Le calme est votre case « mot compte triple ».',
  'Ce qui compte, ce n\'est pas le score, c\'est le plaisir de chercher.',
  'Les plus beaux mots sont souvent les plus simples.',
  'Laissez passer les idées comme des nuages, sans les retenir.',
  'Une lettre à la fois, un jour à la fois.',
  'Même le Q finit toujours par trouver son U.',
  'Savourez ce moment rien qu\'à vous.',
  'Le silence aussi a son vocabulaire.',
  'Douceur et lenteur sont de bonnes compagnes de jeu.',
  'Chaque partie est une petite promenade parmi les mots.',
  'Fermez les yeux un instant, puis regardez vos lettres d\'un œil neuf.',
  'La journée est belle, et vos lettres aussi.',
  'Rien ne presse : le plateau vous attend.',
  'Un mot nouveau, et le monde s\'agrandit un peu.',
  'Le bonheur se cache parfois dans un mot de trois lettres.',
  'Accueillez chaque tirage comme une surprise.',
  'Une tasse, une couverture, une partie : le trio parfait.',
  'Passer son tour n\'est pas grave : même les rivières font des pauses.',
  'La sérénité, c\'est jouer pour le simple plaisir de jouer.',
  'Les lettres sont comme les amies : elles se complètent.',
  'Il fait toujours beau sur le plateau.',
  'Prenez soin de vous, les mots s\'occupent du reste.',
  'Un mot posé avec le sourire vaut tous les points du monde.',
  'Ralentir, c\'est déjà se faire du bien.',
  'Votre esprit est un jardin : chaque mot y plante une graine.',
  'Les jokers sont rares, comme les belles surprises de la vie.',
  'Il y a toujours un mot qui attend d\'être trouvé.',
];
const ZEN_TOUT = ZEN.concat(window.CONTENU ? CONTENU.ZEN_PLUS : []);
// mots du jour : anecdotes et beaux mots rares, en alternance
const MDJ = (() => {
  const a = D.motsDuJour.concat(window.CONTENU ? CONTENU.ANECDOTES : []), b = (window.CONTENU ? CONTENU.BEAUX_MOTS : []).map(([m, d]) => [m, d, '']);
  const r = []; for (let i = 0; i < Math.max(a.length, b.length); i++) { if (a[i]) r.push(a[i]); if (b[i]) r.push(b[i]); }
  return r;
})();
const BRAVO = ['Joli !', 'Bien joué !', 'Très bien !', 'Superbe !', 'Bravo !', 'Quel beau mot !', 'Magnifique !'];
const THEMES = [
  { id: 'noel', nom: 'Noël', seuil: 0, c: ['#b3262e', '#2f5d47', '#fff6e5'] },
  { id: 'bois', nom: 'Bois clair', seuil: 0, c: ['#b5542c', '#d9c39c', '#fbe9c4'] },
  { id: 'jardin', nom: 'Jardin', seuil: 0, c: ['#5b8c32', '#a9c48a', '#e3eed3'] },
  { id: 'mer', nom: 'Bord de mer', seuil: 0, c: ['#1f6f9c', '#8fbcd4', '#dcecf3'] },
  { id: 'provence', nom: 'Provence', seuil: 0, c: ['#7a4fa3', '#c4b1d8', '#c49a1c'] },
  { id: 'nuit', nom: 'Veillée', seuil: 0, c: ['#1e2230', '#e5a64a', '#3a4058'] },
];

/* ---------- Sauvegarde ---------- */
const CLE = 'lettres-v1';
let S;
let memoire = null;
function charger() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(CLE)); } catch (e) { s = memoire; }
  s = s || {};
  s.reglages = Object.assign({ meilleurCoup: 1, notifs: 1, taille: 19, son: 1, musique: 0, volume: 45, inconnu: 'demander', theme: 'noel' }, s.reglages);
  s.stats = Object.assign({ parties: 0, victoires: 0, record: 0, meilleurCoup: 0, scrabbles: 0, defis: 0, indices: 0 }, s.stats);
  s.jours = s.jours || [];
  s.beauxMots = s.beauxMots || [];
  s.mesMots = s.mesMots || [];
  s.distance = s.distance || {};
  s.defi = s.defi || {};
  s.uid = s.uid || ('u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8));
  return s;
}
function sauver() {
  memoire = S;
  try { localStorage.setItem(CLE, JSON.stringify(S)); } catch (e) { /* stockage indisponible : on garde en mémoire */ }
}
function noterJour() {
  const j = auj();
  if (!S.jours.includes(j)) { S.jours.push(j); if (S.jours.length > 400) S.jours.shift(); }
}
function serie() {
  const set = new Set(S.jours);
  let n = 0;
  const d = new Date();
  if (!set.has(auj())) d.setDate(d.getDate() - 1);
  for (;;) {
    const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    if (!set.has(k)) break;
    n++; d.setDate(d.getDate() - 1);
  }
  return n;
}
const progres = () => S.stats.parties + S.stats.defis;
const motValide = m => D.connu(m) || S.mesMots.includes(m);

/* ---------- Pont Android (si l'application est installée) ---------- */
const A = window.Android || null;
function ouvrirLien(url) { if (A && A.ouvrir) A.ouvrir(url); else window.open(url, '_blank'); }
async function copier(texte) {
  if (A && A.copier) { A.copier(texte); return true; }
  try { await navigator.clipboard.writeText(texte); return true; } catch (e) {}
  const t = document.createElement('textarea'); t.value = texte; document.body.appendChild(t); t.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
  t.remove(); return ok;
}
async function lirePressePapiers() {
  if (A && A.lirePressePapiers) return A.lirePressePapiers() || '';
  try { return await navigator.clipboard.readText(); } catch (e) { return ''; }
}
async function partager(texte) {
  if (A && A.partager) { A.partager(texte); return true; }
  if (navigator.share) { try { await navigator.share({ text: texte }); return true; } catch (e) { return false; } }
  return copier(texte);
}

/* ---------- Lecture à voix haute ---------- */
const voixDispo = () => !!(A && A.lire) || ('speechSynthesis' in window);
function lireTexte(t) {
  t = String(t).replace(/<[^>]+>/g, ' ').replace(/…/g, ', blanc,').replace(/\s+/g, ' ').trim();
  if (A && A.lire) { try { A.lire(t); } catch (e) {} return; }
  if (!('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-FR'; u.rate = .9;
    const v = speechSynthesis.getVoices().find(x => /^fr/i.test(x.lang)); if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) {}
}
const boutonVoix = t => voixDispo() ? `<button class="voix" data-lire="${echap(t)}" title="Lire à voix haute">🔊</button>` : '';
document.addEventListener('click', e => { const b = e.target.closest('[data-lire]'); if (b) { e.stopPropagation(); lireTexte(b.dataset.lire); } });

/* ---------- Sons ---------- */
let audio = null, musique = null;
function son(type) {
  if (!S.reglages.son) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = audio.currentTime;
    const note = (f, d, at, vol = .12, forme = 'sine') => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = forme; o.frequency.value = f;
      g.gain.setValueAtTime(0, t0 + at); g.gain.linearRampToValueAtTime(vol, t0 + at + .01);
      g.gain.exponentialRampToValueAtTime(.0001, t0 + at + d);
      o.connect(g).connect(audio.destination); o.start(t0 + at); o.stop(t0 + at + d + .05);
    };
    if (type === 'toc') { note(520, .08, 0, .1, 'triangle'); }
    else if (type === 'ok') { note(660, .35, 0); note(880, .45, .12); }
    else if (type === 'scrabble') { [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, .7, i * .11, .1)); }
    else if (type === 'doux') { note(392, .5, 0, .08); }
  } catch (e) {}
}
// Playlist : musique1.mp3 … musique8.mp3 (et musique.mp3), ordre aléatoire, silence entre deux morceaux
const pistes = [];
let pisteIdx = -1, attentePiste = null;
function morceauSuivant() {
  if (!musique || !pistes.length) return;
  let i = Math.floor(Math.random() * pistes.length);
  if (pistes.length > 1 && i === pisteIdx) i = (i + 1) % pistes.length;
  pisteIdx = i;
  musique.src = pistes[i];
  musique.volume = S.reglages.volume / 100;
  if (S.reglages.musique) musique.play().catch(() => {});
}
function majMusique() {
  if (!musique) return;
  clearTimeout(attentePiste);
  if (S.reglages.musique) { if (pisteIdx < 0) morceauSuivant(); else musique.play().catch(() => {}); }
  else musique.pause();
}
function chercherMusiques() {
  const noms = ['musique.mp3'].concat([1, 2, 3, 4, 5, 6, 7, 8].map(n => `musique${n}.mp3`));
  noms.forEach(nom => {
    const t = new Audio(); t.preload = 'metadata';
    t.onloadedmetadata = () => {
      if (!pistes.includes(nom)) pistes.push(nom);
      if (!musique) {
        musique = new Audio(); musique.preload = 'auto';
        musique.onended = () => { attentePiste = setTimeout(morceauSuivant, 20000 + Math.random() * 40000); };
        if (ecranActuel === 'reglages') afficherReglages();
      }
    };
    t.src = nom;
  });
}

/* ---------- Fenêtres ---------- */
let fermable = true, surFermeture = null;
function fenetre(html, boutons = [], opts = {}) {
  const f = $('#fenetre');
  f.innerHTML = html + (boutons.length ? '<div class="boutons"></div>' : '');
  const zone = f.querySelector('.boutons');
  boutons.forEach(b => {
    const e = document.createElement('button');
    e.className = 'btn ' + (b.cls || '');
    e.innerHTML = b.t;
    e.onclick = () => { if (!b.garder) fermer(); b.f && b.f(); };
    zone.appendChild(e);
  });
  fermable = opts.fermable !== false;
  surFermeture = opts.surFermeture || null;
  $('#voile').classList.add('ouvert');
  return f;
}
function fermer() { $('#voile').classList.remove('ouvert'); const f = surFermeture; surFermeture = null; f && f(); }
$('#voile').addEventListener('click', e => { if (e.target.id === 'voile' && fermable) fermer(); });
const ouvert = () => $('#voile').classList.contains('ouvert');

function confettis(n = 70) {
  const cols = ['#b3262e', '#2f7d5b', '#e5a64a', '#3a83c4', '#f0a6a0', '#ffd76e'];
  for (let i = 0; i < n; i++) {
    const c = document.createElement('div');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = cols[i % cols.length];
    c.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
    c.style.animationDelay = Math.random() * .6 + 's';
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 6000);
  }
}

/* ---------- Navigation ---------- */
let ecranActuel = '', ecranPrecedent = '';
function aller(id) {
  if (id === 'partie-reprise') { ouvrirPartie(ctx); return; }
  ecranPrecedent = ecranActuel;
  $$('.ecran').forEach(e => e.classList.remove('actif'));
  $('#ecran-' + id).classList.add('actif');
  ecranActuel = id;
  window.scrollTo(0, 0);
  $('#neige').style.display = (id === 'accueil' && S.reglages.theme === 'noel') ? 'block' : 'none';
  if (id === 'accueil') afficherAccueil();
  if (id === 'carnet') afficherCarnet();
  if (id === 'reglages') afficherReglages();
  if (id === 'distance') afficherDistance();
  if (id === 'defi') afficherDefi();
  if (id === 'local') afficherLocal();
  if (id === 'croises') afficherCroises();
  if (id === 'mystere') afficherMystere();
  if (id === 'meles') afficherMeles();
  if (id === 'quiz') afficherQuiz();
  if (id === 'aide') { const pr = $('#ecran-aide .retour'), fin = $('#ecran-aide .btn.plein'); const cible = (P && !P.fini && ecranPrecedent === 'partie') ? 'partie-reprise' : 'accueil'; pr.dataset.aller = cible; fin.dataset.aller = cible; }
  majFond();
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-aller]');
  if (!b) return;
  if (ecranActuel === 'croises' && b.closest('#ecran-croises') && $('#cr-jeu').style.display !== 'none') { afficherCroises(); return; }
  const v = b.dataset.aller;
  if (v === 'jouer-ia') {
    if (S.partieIA && !S.partieIA.fini) ouvrirPartie({ mode: 'ia' }); else aller('niveau');
  } else aller(v);
});
// bouton retour d'Android
window.retour = function () {
  if (ouvert()) { if (fermable) fermer(); return true; }
  if (ecranActuel === 'partie') { quitterPartie(); return true; }
  if (ecranActuel === 'croises' && $('#cr-jeu').style.display !== 'none') { afficherCroises(); return true; }
  if (ecranActuel && ecranActuel !== 'accueil' && ecranActuel !== 'prenom') { aller('accueil'); return true; }
  return false;
};

/* ---------- Fonds d'écran optionnels (fond-<thème>.jpg) ---------- */
const fonds = {};
function majFond() {
  const th = S.reglages.theme;
  const appliquer = () => {
    const f = $('#fond-image'), on = !!fonds[th];
    if (fonds[th]) f.style.backgroundImage = `url(fond-${th}.jpg)`;
    f.classList.toggle('visible', on);
    document.body.classList.toggle('avec-fond', on);
  };
  if (fonds[th] === undefined) {
    fonds[th] = false;
    const img = new Image();
    img.onload = () => { fonds[th] = true; appliquer(); };
    img.src = `fond-${th}.jpg`;
  }
  appliquer();
}
function neige() {
  const n = $('#neige'); n.innerHTML = '';
  for (let i = 0; i < 16; i++) {
    const f = document.createElement('i');
    f.textContent = '❄';
    f.style.left = Math.random() * 100 + '%';
    f.style.fontSize = (8 + Math.random() * 12) + 'px';
    f.style.animationDuration = (9 + Math.random() * 10) + 's';
    f.style.animationDelay = (-Math.random() * 15) + 's';
    n.appendChild(f);
  }
}
function appliquerReglages() {
  document.body.dataset.theme = S.reglages.theme;
  document.documentElement.style.setProperty('--taille', S.reglages.taille + 'px');
  const meta = document.querySelector('meta[name=theme-color]');
  const t = THEMES.find(x => x.id === S.reglages.theme);
  if (meta && t) meta.content = t.c[0];
}

/* ---------- Accueil ---------- */
function afficherAccueil() {
  $('#bonjour').textContent = 'Bonjour ' + S.nom + ' !';
  const mdj = MDJ[numJour() % MDJ.length];
  $('#mdj-mot').textContent = mdj[0];
  $('#carte-mdj').onclick = () => fenetre(`<div class="doux">Le mot du jour ${boutonVoix(mdj[0] + '. ' + mdj[1] + ' ' + (mdj[2] || ''))}</div><h3 class="mdj-mot" style="margin:.1em 0 .4em">${echap(mdj[0])}</h3><p style="margin:.3em 0">${echap(mdj[1])}</p>${mdj[2] ? `<p class="doux" style="margin:.3em 0">${echap(mdj[2])}</p>` : '<p class="doux" style="margin:.3em 0">Un beau mot rare à glisser dans la conversation !</p>'}`, [{ t: 'Fermer' }]);
  const p = S.partieIA;
  if (p && !p.fini) {
    $('#lib-ia').textContent = 'Reprendre ma partie';
    $('#sous-ia').textContent = `${p.joueurs[0].nom} ${p.joueurs[0].score} — Ordinateur ${p.joueurs[1].score}`;
  } else {
    $('#lib-ia').textContent = 'Jouer contre l\'ordinateur';
    $('#sous-ia').textContent = 'Une partie tranquille, à votre rythme';
  }
  const cr = S.croise;
  $('#sous-croises').textContent = (cr && !cr.fini) ? `Grille en cours : ${crRemplies(cr)}/${crTotal(cr)}` : ((S.croisesJour || {})[auj()] ? 'Grille du jour faite ✓' : 'Une grille à chaque fois');
  const d = S.defi[auj()];
  $('#sous-defi').textContent = d && d.trouves.length ? `Aujourd'hui : ${d.meilleur} points` : 'Sept lettres, un mot';
  const aMoiListe = Object.values(S.distance).filter(g => { const q = partieDist(g); return q && !q.fini && q.tour === g.moi; });
  const aMoi = aMoiListe.length;
  $('#banniere').innerHTML = aMoiListe.slice(0, 3).map(g => `<button class="gros banniere" data-ban="${echap(g.id)}"><span class="ico">💌</span><span>C'est à vous de jouer avec ${echap(autresNoms(g))} !<small>Touchez ici pour jouer votre coup</small></span></button>`).join('');
  const qzMoi = S.quiz ? Object.values(S.quiz.ligne).filter(g => { const e = etatQuiz(g); return !e.fini && e.tour === g.moi; }) : [];
  $('#banniere').innerHTML += qzMoi.slice(0, 2).map(g => `<button class="gros banniere" data-banq="${echap(g.id)}"><span class="ico">🧀</span><span>À vous de jouer au quiz avec ${echap(g.noms.filter((x, i) => i !== g.moi).map(nomAff).join(', '))} !<small>Touchez ici pour répondre</small></span></button>`).join('');
  $$('[data-banq]').forEach(b => b.onclick = () => { aller('quiz'); ouvrirQuiz(S.quiz.ligne[b.dataset.banq]); });
  $$('[data-ban]').forEach(b => b.onclick = () => ouvrirPartie({ mode: 'distance', id: b.dataset.ban }));
  $('#sous-dist').textContent = aMoi ? `C'est à vous de jouer !` : 'À distance, par message';
}

/* =====================================================================
   PARTIE
   ===================================================================== */
let P = null;            // partie en cours
let ctx = {};            // {mode:'ia'|'local'|'distance', id}
let rackUI = [];         // [{l, pris:bool}]
let pend = [];           // lettres posées non validées [{r,c,l,j,i}]
let dernierMeilleur = null; // pour « Qu'aurais-je pu jouer ? »
let sel = null;          // index de la lettre choisie
let modeEchange = null;  // Set d'index
let niveauIndice = 0, coupIndice = null;
let attenteIA = false, cache = false;
const cellules = [];

(function construirePlateau() {
  const pl = $('#plateau');
  const lib = { T: 'MOT<br>×3', D: 'MOT<br>×2', t: 'LET.<br>×3', d: 'LET.<br>×2' };
  for (let r = 0; r < 15; r++) for (let c = 0; c < 15; c++) {
    const e = document.createElement('div');
    const pr = M.PRIME[r][c];
    e.className = 'case' + (pr !== '.' ? ' ' + pr : '') + (r === 7 && c === 7 ? ' etoile' : '');
    e.dataset.r = r; e.dataset.c = c;
    e.dataset.lib = (r === 7 && c === 7) ? '' : (lib[pr] || '');
    pl.appendChild(e);
    cellules.push(e);
  }
})();

function joueurHumain() {
  if (ctx.mode === 'ia') return 0;
  if (ctx.mode === 'distance') return ctx.moi;
  return P.tour;
}
function aMoiDeJouer() {
  if (!P || P.fini || attenteIA) return false;
  if (ctx.mode === 'ia') return P.tour === 0;
  if (ctx.mode === 'distance') return P.tour === ctx.moi;
  return !cache;
}
function nomAdversaire() {
  const h = joueurHumain();
  if (P.joueurs.length === 2) return P.joueurs[1 - h].nom;
  return P.tour !== h ? P.joueurs[P.tour].nom : 'vos amies';
}
// prénoms des autres joueuses d'une partie à distance (« Martine et Josette »)
function autresNoms(g) {
  const l = g.noms.filter((n, i) => i !== g.moi && n !== '?');
  const manque = g.noms.filter((n, i) => i !== g.moi && n === '?').length;
  if (!l.length) return manque > 1 ? 'vos amies' : 'votre amie';
  return l.length === 1 ? l[0] : l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1];
}

const nomAff = n => (n && n !== '?') ? n : 'votre amie';
function partieDist(g) {
  try { return M.rejouer({ id: g.id, seed: g.seed, noms: g.noms.map(nomAff), coups: decoder(g.coups) }); } catch (e) { return null; }
}
function decoder(s) { return M.decoderCoups(s); }

function ouvrirPartie(c) {
  ctx = c;
  if (c.mode === 'ia') P = S.partieIA;
  else if (c.mode === 'local') P = S.partieLocale;
  else {
    const g = S.distance[c.id];
    P = partieDist(g);
    ctx.moi = g.moi;
    if (!P) { fenetre('<h3>Oups</h3><p>Cette partie n\'a pas pu être relue.</p>', [{ t: 'D\'accord', cls: 'plein' }]); return; }
  }
  pend = []; sel = null; modeEchange = null; niveauIndice = 0; attenteIA = false;
  cache = (c.mode === 'local' && !c.dejaVu);
  rackDepuisPartie();
  dezoomer();
  aller('partie');
  rendre();
  if (P.fini) { messageFin(); return; }
  if (ctx.mode === 'ia' && P.tour === 1) tourIA();
  else if (ctx.mode === 'local' && cache) passerTelephone();
  else if (ctx.mode === 'distance' && P.tour !== ctx.moi) msg(EN_LIGNE ? messageAttente() : `En attente du coup de <b>${echap(nomAdversaire())}</b>. Vous pouvez renvoyer votre dernier coup avec « Plus ».`);
  else msg(P.coups.length ? dernierCoupTexte() : 'À vous de commencer ! Le premier mot passe par l\'étoile ★');
  $('#bulle').classList.remove('vue');
  if (ctx.mode === 'distance' && EN_LIGNE) setTimeout(montrerMots, 500);
}
function rackDepuisPartie() {
  const ch = P.joueurs[joueurHumain()].chevalet.slice();
  // garde l'ordre choisi par la joueuse quand c'est possible
  const ancien = rackUI.map(x => x.l), res = [];
  for (const l of ancien) { const i = ch.indexOf(l); if (i >= 0) { res.push(l); ch.splice(i, 1); } }
  rackUI = res.concat(ch).map(l => ({ l, pris: false }));
}
function sauverPartie() {
  if (ctx.mode === 'ia') S.partieIA = P;
  else if (ctx.mode === 'local') S.partieLocale = P;
  else if (ctx.mode === 'distance') S.distance[P.id].coups = M.encoderCoups(P.coups);
  sauver();
}
function quitterPartie() {
  rappeler();
  if (ctx.mode === 'distance') aller('distance'); else aller('accueil');
}
$('#partie-retour').onclick = quitterPartie;

function msg(h) { $('#message').innerHTML = h; }
function lienMeilleur() { return dernierMeilleur ? ' <a href="#" class="lien-meilleur">Qu\'aurais-je pu jouer ?</a>' : ''; }
$('#message').addEventListener('click', e => {
  const a = e.target.closest('.lien-meilleur'); if (!a || !dernierMeilleur) return;
  e.preventDefault();
  const d = dernierMeilleur;
  fenetre(`<h3>Le meilleur coup possible</h3><p style="font-size:1.15rem">Vous pouviez jouer <b>${d.mot}</b> pour <b>${d.points} points</b> (vous en avez marqué ${d.joue}).</p><p class="doux">Pas de regret : c'est en voyant ces coups qu'on progresse !</p>`, [{ t: 'Merci !' }]);
});
function dernierCoupTexte() {
  const k = P.coups[P.coups.length - 1];
  if (!k) return '';
  const qui = P.joueurs[k.j].nom;
  if (k.type === 'passe') return `${echap(qui)} a passé son tour.`;
  if (k.type === 'echange') return `${echap(qui)} a échangé ${k.lettres.length} lettre${k.lettres.length > 1 ? 's' : ''}.`;
  return `${echap(qui)} a joué <b>${k.mots[0]}</b> : ${k.pts} points.`;
}

/* ---------- Affichage ---------- */
function rendre() {
  if (!P) return;
  const h = joueurHumain();
  $('#scores').className = 'scores n' + P.joueurs.length;
  $('#scores').innerHTML = P.joueurs.map((j, i) =>
    `<div class="score${P.tour === i && !P.fini ? ' actif' : ''}"><div class="nom">${echap(i === h && ctx.mode !== 'local' ? 'Vous' : j.nom)}</div><div class="pts">${j.score}</div></div>`).join('');
  $('#sac').textContent = P.sac.length;
  const der = P.coups.length - 1;
  const derniers = new Set();
  for (let i = P.coups.length - 1; i >= 0 && i >= P.coups.length - 1; i--) if (P.coups[i].pose) P.coups[i].pose.forEach(t => derniers.add(t.r * 15 + t.c));
  const cibles = new Set((niveauIndice >= 1 && coupIndice) ? coupIndice.pose.map(t => t.r * 15 + t.c) : []);
  const pendMap = new Map(pend.map(t => [t.r * 15 + t.c, t]));
  cellules.forEach((e, k) => {
    const r = (k / 15) | 0, c = k % 15;
    const t = P.plateau[r][c] || pendMap.get(k);
    e.classList.toggle('cible', cibles.has(k) && !t);
    if (t) {
      const neuf = pendMap.has(k);
      e.innerHTML = `<div class="tuile${t.j ? ' joker' : ''}${neuf ? ' neuf' : (derniers.has(k) ? ' dernier' : '')}">${t.l}<span class="v">${t.j ? '' : M.valeur(t.l)}</span></div>`;
    } else {
      e.innerHTML = e.dataset.lib;
    }
  });
  const ch = $('#chevalet');
  ch.classList.toggle('cache', cache);
  ch.innerHTML = rackUI.map((x, i) =>
    `<div class="t${x.pris ? ' pris' : ''}${sel === i ? ' sel' : ''}${modeEchange && modeEchange.has(i) ? ' echange' : ''}" data-i="${i}">${x.l === '?' ? '' : x.l}<span class="v">${x.l === '?' ? '' : M.valeur(x.l)}</span></div>`).join('');
  const moi = aMoiDeJouer();
  $('#b-valider').disabled = !moi;
  $('#b-valider').innerHTML = modeEchange ? '<span class="i">✓</span>Échanger' : '<span class="i">✓</span>Valider';
  ['#b-indice', '#b-melanger', '#b-reprendre'].forEach(s => $(s).disabled = !moi && s !== '#b-melanger');
}

/* ---------- Interaction : choisir et poser ---------- */
let glisse = null;
$('#chevalet').addEventListener('pointerdown', e => {
  const t = e.target.closest('.t'); if (!t) return;
  glisse = { i: +t.dataset.i, x: e.clientX, y: e.clientY, actif: false, el: null };
});
window.addEventListener('pointermove', e => {
  if (!glisse) return;
  if (!glisse.actif && Math.hypot(e.clientX - glisse.x, e.clientY - glisse.y) > 10) {
    const x = rackUI[glisse.i];
    if (!x || x.pris || cache) { glisse = null; return; }
    glisse.actif = true;
    glisse.el = document.createElement('div');
    glisse.el.className = 'fantome';
    glisse.el.textContent = x.l === '?' ? '' : x.l;
    document.body.appendChild(glisse.el);
  }
  if (glisse.actif) { glisse.el.style.left = e.clientX + 'px'; glisse.el.style.top = e.clientY + 'px'; }
});
window.addEventListener('pointerup', e => {
  if (!glisse) return;
  const g = glisse; glisse = null;
  if (!g.actif) { toucherChevalet(g.i); return; }
  g.el.remove();
  const sous = document.elementFromPoint(e.clientX, e.clientY);
  const cell = sous && sous.closest('.case');
  const t = sous && sous.closest('.chevalet .t');
  if (cell) { sel = g.i; toucherCase(+cell.dataset.r, +cell.dataset.c); }
  else if (t) { // réordonner
    const j = +t.dataset.i;
    const [x] = rackUI.splice(g.i, 1); rackUI.splice(j, 0, x);
    sel = null; son('toc'); rendre();
  }
});
window.addEventListener('pointercancel', () => { if (glisse && glisse.el) glisse.el.remove(); glisse = null; });

function toucherChevalet(i) {
  if (cache) return;
  const x = rackUI[i]; if (!x) return;
  if (modeEchange) { modeEchange.has(i) ? modeEchange.delete(i) : modeEchange.add(i); son('toc'); rendre(); return; }
  if (x.pris) { // la retirer du plateau
    const k = pend.findIndex(p => p.x === x);
    if (k >= 0) { pend.splice(k, 1); x.pris = false; }
    previsualiser();
    rendre(); return;
  }
  sel = (sel === i) ? null : i;
  son('toc');
  rendre();
}
$('#plateau').addEventListener('click', e => {
  const cell = e.target.closest('.case'); if (!cell) return;
  const r = +cell.dataset.r, c = +cell.dataset.c;
  if (Date.now() - finPincement < 350) return; // pas de pose juste après un pincement
  toucherCase(r, c);
});
/* Zoom du plateau : pincer avec deux doigts, comme pour une photo (ou bouton Loupe) */
let echelle = 1, finPincement = 0;
function appliquerEchelle(e, cx, cy) {
  const cadre = $('#cadre'), avant = echelle;
  echelle = Math.max(1, Math.min(2.6, e));
  const rect = cadre.getBoundingClientRect();
  if (cx == null) { cx = rect.left + rect.width / 2; cy = rect.top + rect.height / 2; }
  const fx = cadre.scrollLeft + (cx - rect.left), fy = cadre.scrollTop + (cy - rect.top);
  $('#plateau').style.width = (echelle * 100) + '%';
  const k = echelle / avant;
  cadre.scrollLeft = fx * k - (cx - rect.left);
  cadre.scrollTop = fy * k - (cy - rect.top);
  cadre.classList.toggle('zoom', echelle > 1.05);
  $('#b-loupe').innerHTML = echelle > 1.05 ? '<span class="i">🔎</span>Tout voir' : '<span class="i">🔍</span>Loupe';
}
function zoomer(r, c) {
  dezoomer(); appliquerEchelle(2.1);
  const cadre = $('#cadre'), cell = cellules[r * 15 + c];
  cadre.scrollLeft = cell.offsetLeft - cadre.clientWidth / 2 + cell.offsetWidth / 2;
  cadre.scrollTop = cell.offsetTop - cadre.clientHeight / 2 + cell.offsetHeight / 2;
}
function dezoomer() { echelle = 1; $('#plateau').style.width = '100%'; $('#cadre').classList.remove('zoom'); $('#b-loupe').innerHTML = '<span class="i">🔍</span>Loupe'; }
(function pincement() {
  const cadre = $('#cadre'); let d0 = 0, e0 = 1;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  cadre.addEventListener('touchstart', e => { if (e.touches.length === 2) { d0 = dist(e.touches); e0 = echelle; } }, { passive: true });
  cadre.addEventListener('touchmove', e => {
    if (e.touches.length !== 2 || !d0) return;
    e.preventDefault();
    const t = e.touches;
    appliquerEchelle(e0 * dist(t) / d0, (t[0].clientX + t[1].clientX) / 2, (t[0].clientY + t[1].clientY) / 2);
  }, { passive: false });
  cadre.addEventListener('touchend', e => {
    if (d0 && e.touches.length < 2) { d0 = 0; finPincement = Date.now(); if (echelle < 1.15) dezoomer(); }
  }, { passive: true });
})();
function toucherCase(r, c) {
  if (!P) return;
  const k = pend.findIndex(p => p.r === r && p.c === c);
  if (k >= 0) { pend[k].x.pris = false; pend.splice(k, 1); son('toc'); rendre(); previsualiser(); return; }
  if (P.plateau[r][c]) { infoMot(r, c); return; }
  if (!aMoiDeJouer() || modeEchange) return;
  if (sel === null) { msg('Touchez d\'abord une lettre en bas, puis la case où la poser.'); return; }
  const x = rackUI[sel];
  const poser = (l, j) => {
    if (P.plateau[r][c] || pend.some(p => p.r === r && p.c === c)) return;
    pend.push({ r, c, l, j, x }); x.pris = true; dernierMeilleur = null;
    sel = null;
    son('toc'); rendre();
    previsualiser();
  };
  if (x.l === '?') choisirJoker(l => poser(l, true));
  else poser(x.l, false);
}
function choisirJoker(f) {
  const lettres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  const w = fenetre('<h3>Quelle lettre pour le joker ?</h3><div class="grille-lettres">' + lettres.map(l => `<button data-l="${l}">${l}</button>`).join('') + '</div>', [{ t: 'Annuler' }]);
  w.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { fermer(); f(b.dataset.l); });
}
function previsualiser() {
  if (!pend.length) { msg(''); return; }
  const a = M.analyserPose(P.plateau, pend);
  if (a.ok) {
    const inconnus = a.mots.filter(m => !motValide(m.mot));
    msg(`<b>${a.mots.map(m => m.mot).join(', ')}</b> : ${a.points} points` + (inconnus.length ? ' <span class="doux">(mot inconnu ?)</span>' : ''));
  } else msg('<span class="doux">' + a.err + '</span>');
}
function rappeler() { pend.forEach(p => { p.x.pris = false; }); pend = []; sel = null; }

/* ---------- Infos sur un mot du plateau ---------- */
function infoMot(r, c) {
  const pl = P.plateau, mots = [];
  for (const [dr, dc] of [[0, 1], [1, 0]]) {
    let a = r, b = c;
    while (pl[a - dr] && pl[a - dr][b - dc]) { a -= dr; b -= dc; }
    let m = '';
    while (pl[a] && pl[a][b]) { m += pl[a][b].l; a += dr; b += dc; }
    if (m.length > 1) mots.push(m);
  }
  if (!mots.length) return;
  let html = '';
  mots.forEach(m => {
    const lem = D.lemme.get(m);
    const mdj = MDJ.find(x => D.norm(x[0]) === m);
    html += `<div class="carte"><div class="mdj-mot">${m.toLowerCase()} ${boutonVoix(lem || m.toLowerCase())}</div>` +
      (lem && D.norm(lem) !== m ? `<div class="doux">forme de « ${echap(lem)} »</div>` : '') +
      (mdj ? `<div>${echap(mdj[1])}</div><div class="doux">${echap(mdj[2])}</div>` : '') +
      `<a class="btn large" style="display:block;text-align:center;text-decoration:none;color:inherit" target="_blank" rel="noopener" href="https://fr.wiktionary.org/wiki/${encodeURIComponent(lem || m.toLowerCase())}">📚 Voir la définition (Internet)</a></div>`;
  });
  const w = fenetre('<h3>Les mots ici</h3>' + html, [{ t: 'Fermer' }]);
  if (A && A.ouvrir) w.querySelectorAll('a[href]').forEach(a => a.onclick = e => { e.preventDefault(); A.ouvrir(a.href); });
}

/* ---------- Boutons ---------- */
$('#b-reprendre').onclick = () => { rappeler(); modeEchange = null; niveauIndice = 0; msg(''); rendre(); };
$('#b-melanger').onclick = () => {
  if (cache) return;
  rappeler();
  for (let i = rackUI.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [rackUI[i], rackUI[j]] = [rackUI[j], rackUI[i]]; }
  son('toc'); msg(''); rendre();
};
$('#b-loupe').onclick = () => {
  if ($('#cadre').classList.contains('zoom')) dezoomer();
  else { const t = pend[pend.length - 1]; t ? zoomer(t.r, t.c) : zoomer(7, 7); }
};
$('#b-indice').onclick = () => {
  if (!aMoiDeJouer()) return;
  if (niveauIndice === 0 || !coupIndice) {
    rappeler();
    coupIndice = M.indice(P, D.mots);
    if (!coupIndice) { msg('Je ne vois pas de mot possible… Vous pouvez échanger des lettres (bouton « Plus »).'); rendre(); return; }
    niveauIndice = 1; S.stats.indices++; sauver();
    msg('💡 Essayez du côté des cases qui clignotent… Touchez encore « Indice » pour voir le mot.');
  } else if (niveauIndice === 1) {
    niveauIndice = 2;
    msg(`💡 Le mot <b>${coupIndice.mots[0]}</b> rapporte ${coupIndice.points} points. Touchez encore pour que je le pose.`);
  } else {
    // poser l'indice
    rappeler();
    for (const t of coupIndice.pose) {
      const x = rackUI.find(y => !y.pris && y.l === (t.j ? '?' : t.l));
      if (!x) continue;
      x.pris = true; pend.push({ r: t.r, c: t.c, l: t.l, j: t.j, x });
    }
    niveauIndice = 0;
    previsualiser();
  }
  rendre();
};
$('#b-valider').onclick = () => {
  if (!aMoiDeJouer()) return;
  if (modeEchange) { validerEchange(); return; }
  if (!pend.length) { msg('Posez d\'abord des lettres sur le plateau.'); return; }
  const a = M.analyserPose(P.plateau, pend);
  if (!a.ok) { msg('<span class="doux">' + a.err + '</span>'); son('doux'); return; }
  const inconnus = a.mots.filter(m => !motValide(m.mot)).map(m => m.mot);
  if (inconnus.length) {
    const liste = inconnus.map(m => '« ' + m + ' »').join(' et ');
    if (S.reglages.inconnu === 'refuser') { msg(`Je ne connais pas ${liste}. Essayez autre chose !`); son('doux'); return; }
    fenetre(`<h3>Mot inconnu</h3><p>Je ne connais pas ${liste}.</p><p class="doux">Mon dictionnaire n'est pas complet. Si vous êtes sûre de votre mot, vous pouvez le jouer : je m'en souviendrai pour la prochaine fois.</p>`, [
      { t: 'Oui, ce mot existe', cls: 'vert', f: () => { inconnus.forEach(m => { if (!S.mesMots.includes(m)) S.mesMots.push(m); }); sauver(); jouerPose(); } },
      { t: 'Non, je reprends mes lettres', f: () => { $('#b-reprendre').onclick(); } },
    ]);
    return;
  }
  jouerPose();
};
function jouerPose() {
  const pose = pend.map(p => ({ r: p.r, c: p.c, l: p.l, j: p.j }));
  let meilleur = null;
  if (S.reglages.meilleurCoup) { try { meilleur = M.genererCoups(P.plateau, P.joueurs[P.tour].chevalet, D.mots)[0] || null; } catch (e) {} }
  const avant = JSON.stringify(P);
  const res = M.appliquerCoup(P, { type: 'pose', pose });
  if (!res.ok) { msg(res.err); return; }
  if (ctx.mode === 'ia') { S.pile = (S.pile || []).concat([avant]).slice(-3); }
  pend = []; sel = null; niveauIndice = 0; coupIndice = null;
  noterJour();
  // carnet
  const principal = res.mots.slice().sort((a, b) => b.points - a.points)[0];
  S.stats.meilleurCoup = Math.max(S.stats.meilleurCoup, res.points);
  if (res.scrabble) S.stats.scrabbles++;
  {
    S.beauxMots.push({ mot: principal.mot, pts: res.points, d: auj(), s: !!res.scrabble });
    S.beauxMots.sort((a, b) => b.pts - a.pts);
    S.beauxMots = S.beauxMots.slice(0, 25);
  }
  const bravo = BRAVO[Math.floor(Math.random() * BRAVO.length)];
  dernierMeilleur = (meilleur && meilleur.points > res.points) ? { mot: meilleur.mots[0], points: meilleur.points, joue: res.points } : null;
  if (res.scrabble) { son('scrabble'); confettis(); msg(`🎉 <b>SCRABBLE !</b> ${principal.mot} : ${res.points} points (dont 50 de bonus)` + lienMeilleur()); }
  else { son('ok'); msg(`${bravo} <b>${principal.mot}</b> : ${res.points} points` + (meilleur && meilleur.points <= res.points ? ' — <b>le meilleur coup possible !</b> 🏆' : lienMeilleur())); }
  rackDepuisPartie();
  sauverPartie();
  dezoomer();
  rendre();
  apresCoup();
}
function apresCoup() {
  if (P.fini) { setTimeout(finPartie, 900); return; }
  if (ctx.mode === 'ia') setTimeout(tourIA, 900);
  else if (ctx.mode === 'local') setTimeout(passerTelephone, 1100);
  else if (ctx.mode === 'distance') { if (EN_LIGNE) envoyerEnLigne(); else setTimeout(envoyerCoup, 700); }
}
function tourIA() {
  attenteIA = true; rendre();
  msg('<span class="doux">L\'ordinateur réfléchit…</span>');
  setTimeout(() => {
    const k = M.choisirCoup(P, D.mots);
    M.appliquerCoup(P, k);
    attenteIA = false;
    sauverPartie();
    rackDepuisPartie();
    rendre();
    msg(dernierCoupTexte().replace(P.joueurs[1].nom, 'L\'ordinateur') + (k.type === 'pose' ? ' À vous !' : '') + lienMeilleur());
    if (P.fini) setTimeout(finPartie, 900);
  }, 700 + Math.random() * 600);
}
function passerTelephone() {
  cache = true; rackUI = []; rendre();
  const qui = P.joueurs[P.tour].nom;
  fenetre(`<h3>Au tour de ${echap(qui)} !</h3><p>Passez le téléphone à ${echap(qui)}.</p><p class="doux">${dernierCoupTexte()}</p>`, [
    { t: `C'est moi, ${echap(qui)} : je suis prête`, cls: 'vert', f: () => { cache = false; rackDepuisPartie(); rendre(); msg(`À vous, ${echap(qui)} !`); } },
  ], { fermable: false });
}

/* ---------- Menu « Plus » ---------- */
$('#b-plus').onclick = () => {
  const moi = aMoiDeJouer();
  const b = [];
  if (moi) b.push({ t: '🔄 Échanger des lettres', f: debutEchange });
  if (moi) b.push({ t: '⏭ Passer mon tour', f: () => fenetre('<h3>Passer votre tour ?</h3>', [{ t: 'Oui, je passe', cls: 'plein', f: passer }, { t: 'Non' }]) });
  if (ctx.mode === 'ia' && S.pile && S.pile.length && !attenteIA) b.push({ t: '⏪ Annuler mon dernier coup', f: annuler });
  if (ctx.mode === 'distance' && EN_LIGNE) b.push({ t: '💬 Envoyer un petit mot', cls: 'vert', f: choisirMot });
  if (ctx.mode === 'distance' && EN_LIGNE && Object.keys(S.distance[P.id].msgs || {}).length) b.push({ t: '📨 Les petits mots reçus', f: listeMots });
  if (ctx.mode === 'distance' && EN_LIGNE) b.push({ t: '🔑 Code de la partie : ' + P.id, f: () => inviter(P.id) });
  else if (ctx.mode === 'distance' && P.coups.length) b.push({ t: '💌 Renvoyer le dernier message', f: envoyerCoup });
  b.push({ t: '📜 Les coups joués', f: historique });
  b.push({ t: '🎒 Lettres restantes', f: lettresRestantes });
  b.push({ t: '❓ Mode d\'emploi', f: () => { rappeler(); aller('aide'); } });
  b.push({ t: '🏳 Arrêter cette partie', f: abandonner });
  b.push({ t: 'Fermer', cls: '' });
  fenetre('<h3>Que voulez-vous faire ?</h3>', b);
};
function debutEchange() {
  if (P.sac.length < 7) { msg('Il reste moins de 7 lettres dans le sac : l\'échange n\'est plus possible.'); return; }
  rappeler(); modeEchange = new Set();
  msg('Touchez les lettres à échanger, puis « Échanger ». <a href="#" id="annul-ech">Annuler</a>');
  rendre();
  $('#annul-ech').onclick = e => { e.preventDefault(); modeEchange = null; msg(''); rendre(); };
}
function validerEchange() {
  if (!modeEchange.size) { msg('Touchez les lettres que vous voulez changer.'); return; }
  const lettres = [...modeEchange].map(i => rackUI[i].l);
  const avant = JSON.stringify(P);
  const res = M.appliquerCoup(P, { type: 'echange', lettres });
  if (!res.ok) { msg(res.err); return; }
  if (ctx.mode === 'ia') S.pile = (S.pile || []).concat([avant]).slice(-3);
  modeEchange = null;
  rackDepuisPartie(); sauverPartie(); rendre();
  msg(`Vous avez échangé ${lettres.length} lettre${lettres.length > 1 ? 's' : ''}.`);
  apresCoup();
}
function passer() {
  rappeler();
  const avant = JSON.stringify(P);
  M.appliquerCoup(P, { type: 'passe' });
  if (ctx.mode === 'ia') S.pile = (S.pile || []).concat([avant]).slice(-3);
  sauverPartie(); rendre(); msg('Vous avez passé votre tour.');
  apresCoup();
}
function annuler() {
  const avant = S.pile.pop();
  P = JSON.parse(avant); S.partieIA = P; sauver();
  rappeler(); rackDepuisPartie(); rendre();
  msg('Votre dernier coup a été annulé. Rejouez tranquillement.');
}
function historique() {
  const l = P.coups.map((k, i) => {
    const qui = echap(P.joueurs[k.j].nom);
    const quoi = k.type === 'pose' ? `<b>${k.mots.join(', ')}</b>` : (k.type === 'echange' ? 'échange' : 'passe');
    return `<li><span>${qui} : ${quoi}</span><span>${k.pts || 0}</span></li>`;
  }).reverse().join('');
  fenetre('<h3>Les coups joués</h3><ul class="liste">' + (l || '<li>Aucun coup pour l\'instant.</li>') + '</ul>', [{ t: 'Fermer' }]);
}
function lettresRestantes() {
  // lettres que la joueuse ne voit pas : sac + chevalet adverse
  const vus = {};
  [...P.sac].concat(...P.joueurs.filter((j, i) => i !== joueurHumain()).map(j => j.chevalet)).forEach(l => vus[l] = (vus[l] || 0) + 1);
  const txt = Object.keys(M.LETTRES).map(l => vus[l] ? `<span style="display:inline-block;margin:3px 6px"><b>${l === '?' ? 'joker' : l}</b> ×${vus[l]}</span>` : '').join('');
  fenetre('<h3>Lettres pas encore sorties</h3><p class="doux">Dans le sac et chez votre adversaire.</p><div>' + txt + '</div>', [{ t: 'Fermer' }]);
}
function abandonner() {
  fenetre('<h3>Arrêter cette partie ?</h3><p class="doux">Elle sera effacée.</p>', [
    { t: 'Oui, l\'arrêter', cls: 'plein', f: () => {
      if (ctx.mode === 'ia') { S.partieIA = null; S.pile = []; }
      else if (ctx.mode === 'local') S.partieLocale = null;
      else { if (A && A.oublierPartie) try { A.oublierPartie(P.id); } catch (e) {} delete S.distance[P.id]; }
      sauver(); P = null; aller(ctx.mode === 'distance' ? 'distance' : 'accueil');
    } },
    { t: 'Non, je continue' },
  ]);
}

/* ---------- Fin de partie ---------- */
function finPartie() {
  if (!P || !P.fini) return;
  const cle = 'fin-' + P.id + '-' + P.coups.length;
  if (!S.finsComptees) S.finsComptees = [];
  const premiereFois = !S.finsComptees.includes(cle);
  const ancienProgres = progres();
  if (premiereFois) {
    S.finsComptees.push(cle); S.finsComptees = S.finsComptees.slice(-50);
    S.stats.parties++;
    const h = joueurHumain();
    const moi = P.joueurs[ctx.mode === 'local' ? 0 : h];
    S.stats.record = Math.max(S.stats.record, moi.score);
    if (ctx.mode !== 'local' && moi.score >= Math.max(...P.joueurs.map(j => j.score))) S.stats.victoires++;
    if (ctx.mode === 'ia') S.pile = [];
    const autres = P.joueurs.filter(j => j !== moi), autre = autres.reduce((a, b) => b.score > a.score ? b : a);
    const nomAdv = ctx.mode === 'ia' ? 'l\'ordinateur (' + ({ detendu: 'détendu', normal: 'normal', coriace: 'coriace' }[P.niveau] || '') + ')' : autres.map(x => x.nom).join(', ');
    S.historique = [{ d: auj(), mode: ctx.mode, adv: nomAdv, moi: moi.score, lui: autre.score, nomMoi: moi.nom }].concat(S.historique || []).slice(0, 60);
    sauverPartie();
  }
  messageFin(premiereFois ? ancienProgres : null);
}
function messageFin(ancienProgres) {
  const tri = P.joueurs.slice().sort((a, b) => b.score - a.score);
  const egal = tri[0].score === tri[1].score;
  const h = joueurHumain();
  let titre;
  if (egal) titre = 'Égalité parfaite !';
  else if (ctx.mode === 'local') titre = `Bravo ${echap(tri[0].nom)} !`;
  else if (tri[0] === P.joueurs[h]) titre = `Bravo ${echap(S.nom)}, vous avez gagné ! 🎉`;
  else titre = ctx.mode === 'ia' ? 'Belle partie ! L\'ordinateur l\'emporte cette fois.' : `Belle partie ! ${echap(tri[0].nom)} l'emporte cette fois.`;
  if (!egal && tri[0] === P.joueurs[h] && ctx.mode !== 'local') { confettis(90); son('scrabble'); } else son('ok');
  const det = P.joueurs.map(j => `<li><span>${echap(j.nom)}</span><b>${j.score}</b></li>`).join('');
  let nouveau = '';
  if (ancienProgres != null) {
    const t = THEMES.find(t => t.seuil > ancienProgres && t.seuil <= progres());
    if (t) nouveau = `<div class="carte">🎁 Nouveau thème débloqué : <b>${t.nom}</b> ! Retrouvez-le dans votre carnet.</div>`;
  }
  const boutons = [];
  if (ctx.mode === 'ia') boutons.push({ t: 'Rejouer', cls: 'plein', f: () => { S.partieIA = null; sauver(); aller('niveau'); } });
  if (ctx.mode === 'local') boutons.push({ t: 'Rejouer', cls: 'plein', f: () => { S.partieLocale = null; sauver(); aller('local'); } });
  if (ctx.mode === 'distance') boutons.push({ t: 'Envoyer le résultat', cls: 'plein', f: envoyerCoup });
  boutons.push({ t: 'Retour à l\'accueil', f: () => aller('accueil') });
  boutons.push({ t: 'Regarder le plateau' });
  fenetre(`<h3>${titre}</h3><ul class="liste">${det}</ul>${nouveau}`, boutons);
}

/* ---------- Nouvelle partie contre l'ordinateur ---------- */
$$('[data-niveau]').forEach(b => b.onclick = () => {
  S.partieIA = M.nouvellePartie({ mode: 'ia', niveau: b.dataset.niveau, joueurs: [{ nom: S.nom }, { nom: 'Ordinateur', ia: true }] });
  S.pile = []; rackUI = [];
  sauver();
  ouvrirPartie({ mode: 'ia' });
});

/* ---------- Deux joueuses sur ce téléphone ---------- */
function afficherLocal() {
  $('#local-j1').value = S.nom;
  const p = S.partieLocale;
  $('#local-reprendre').innerHTML = (p && !p.fini) ? `<button class="gros principal" id="local-rep"><span class="ico">▶</span><span>Reprendre la partie<small>${p.joueurs.map(j => echap(j.nom) + ' ' + j.score).join(' — ')}</small></span></button>` : '';
  const r = $('#local-rep'); if (r) r.onclick = () => ouvrirPartie({ mode: 'local' });
}
$('#local-go').onclick = () => {
  const a = $('#local-j1').value.trim() || S.nom, b = $('#local-j2').value.trim() || 'Mon amie';
  S.partieLocale = M.nouvellePartie({ mode: 'local', joueurs: [{ nom: a }, { nom: b }] });
  rackUI = []; sauver();
  ouvrirPartie({ mode: 'local', dejaVu: true });
};

/* ---------- À distance ---------- */
function afficherDistance() {
  $('#dist-recu').style.display = EN_LIGNE ? 'none' : '';
  $('#dist-rejoindre').style.display = EN_LIGNE ? '' : 'none';
  $('#comment-code').style.display = EN_LIGNE ? 'none' : '';
  $('#comment-ligne').style.display = EN_LIGNE ? '' : 'none';
  if (!S.tutoDist && !EN_LIGNE) setTimeout(() => tutoDistance(0), 300);
  if (EN_LIGNE && !afficherDistance.sync) { afficherDistance.sync = 1; synchroniser().then(n => { afficherDistance.sync = 0; if (n && ecranActuel === 'distance') afficherDistance(); }); }
  const liste = Object.values(S.distance).sort((a, b) => (b.maj || 0) - (a.maj || 0));
  $('#liste-dist').innerHTML = liste.map(g => {
    const q = partieDist(g); if (!q) return '';
    const autre = autresNoms(g);
    const etat = q.fini ? '<span class="pastille attente">terminée</span>' : (q.tour === g.moi ? '<span class="pastille">à vous !</span>' : (g.noms[q.tour] === '?' ? '<span class="pastille attente">amie attendue</span>' : '<span class="pastille attente">en attente</span>'));
    const pts = q.joueurs.map((j, i) => (i === g.moi ? 'Vous' : echap(nomAff(g.noms[i]))) + ' ' + j.score).join(' — ');
    const mots = nonLus(g) ? ' <span class="pastille">💬 nouveau mot</span>' : '';
    return `<button class="gros" data-dist="${echap(g.id)}"><span class="ico">💌</span><span style="flex:1"><span class="partie-dist"><span>avec ${echap(autre)}</span>${etat}</span><small>${pts}${mots}</small></span></button>`;
  }).join('') || '<p class="doux">Aucune partie en cours.</p>';
  $$('[data-dist]').forEach(b => b.onclick = () => ouvrirPartie({ mode: 'distance', id: b.dataset.dist }));
}
$('#dist-nouvelle').onclick = () => { if (EN_LIGNE) nouvellePartieEnLigne(); else nouvellePartieCode(); };
function nouvellePartieCode() {
  const w = fenetre('<h3>Avec qui voulez-vous jouer ?</h3><input type="text" id="nom-amie" maxlength="20" placeholder="Prénom de votre amie">', [
    { t: 'Commencer', cls: 'plein', garder: true, f: () => {
      const amie = $('#nom-amie').value.trim();
      if (!amie) { $('#nom-amie').focus(); return; }
      fermer();
      const p = M.nouvellePartie({ mode: 'distance', joueurs: [{ nom: S.nom }, { nom: amie }] });
      S.distance[p.id] = { id: p.id, seed: p.seed, noms: [S.nom, amie], coups: '', moi: 0, maj: Date.now() };
      sauver(); rackUI = [];
      ouvrirPartie({ mode: 'distance', id: p.id });
      msg(`C'est vous qui commencez ! Après votre coup, je vous aiderai à l'envoyer à ${echap(amie)}.`);
    } },
    { t: 'Annuler' },
  ]);
  setTimeout(() => w.querySelector('input').focus(), 200);
}

/* ---------- Petits mots entre amies (parties en ligne) ---------- */
const PETITS_MOTS = ['Bravo ! 👏', 'Joli mot ! 😍', 'Bien joué ! 🌟', 'Je réfléchis… 🤔', 'À toi de jouer ! 😊', 'Pas de chance pour moi 😅', 'Je reprends plus tard 🌙', 'Merci pour la partie ! 💐', 'Bisous 😘', 'Bonne journée ! ☀️'];
const listeMsgs = g => Object.values(g.msgs || {}).filter(m => m && m.t).sort((a, b) => (a.h || 0) - (b.h || 0));
const nonLus = g => listeMsgs(g).slice(g.vus || 0).filter(m => m.de !== g.moi).length;
function choisirMot() {
  fenetre('<h3>💬 Envoyer un petit mot</h3><p class="doux">Touchez le mot à envoyer.</p><div class="petits-mots">' +
    PETITS_MOTS.map((t, i) => `<button class="btn" data-pm="${i}">${t}</button>`).join('') + '</div>', [{ t: 'Annuler' }]);
  $$('[data-pm]').forEach(b => b.onclick = () => { fermer(); envoyerMot(PETITS_MOTS[+b.dataset.pm]); });
}
async function envoyerMot(t) {
  const g = S.distance[P.id], m = { de: g.moi, t, h: Date.now() };
  try {
    const r = await fetch(`${FIREBASE_URL}/parties/${encodeURIComponent(g.id)}/msgs.json`, { method: 'POST', body: JSON.stringify(m) });
    if (!r.ok) throw 0;
    const k = (await r.json()).name || ('m' + m.h);
    g.msgs = Object.assign({}, g.msgs, { [k]: m }); g.vus = listeMsgs(g).length; sauver();
    bulle(`Vous : ${echap(t)}`, '✅ envoyé');
  } catch (e) { bulle('Le petit mot n\'est pas parti : pas de connexion.', '📶'); }
}
function bulle(h, ico = '💬') {
  const b = $('#bulle'); b.innerHTML = `<span class="ico">${ico}</span><span>${h}</span>`;
  b.classList.remove('vue'); void b.offsetWidth; b.classList.add('vue');
  clearTimeout(bulle.t); bulle.t = setTimeout(() => b.classList.remove('vue'), 6500);
}
$('#bulle').onclick = () => $('#bulle').classList.remove('vue');
function montrerMots() {
  const g = P && S.distance[P.id]; if (!g) return;
  const l = listeMsgs(g), nouveaux = l.slice(g.vus || 0).filter(m => m.de !== g.moi);
  g.vus = l.length; sauver();
  if (!nouveaux.length) return;
  son('ok');
  bulle(nouveaux.slice(-3).map(m => `<b>${echap(nomAff(g.noms[m.de]))}</b> : ${echap(m.t)}`).join('<br>'));
}
function listeMots() {
  const g = S.distance[P.id];
  const l = listeMsgs(g).slice(-12).reverse().map(m => `<li><span>${m.de === g.moi ? 'Vous' : echap(nomAff(g.noms[m.de]))}</span><span>${echap(m.t)}</span></li>`).join('');
  fenetre(`<h3>📨 Les petits mots</h3><ul class="liste">${l}</ul>`, [{ t: '💬 Répondre', cls: 'vert', f: choisirMot }, { t: 'Fermer' }]);
}

/* ---------- Parties en ligne (Firebase) ---------- */
const MOTS_CODE = ['SAPIN', 'NEIGE', 'ETOILE', 'BOUGIE', 'HOUX', 'LUNE', 'SOLEIL', 'PERLE', 'ROSE', 'LILAS', 'MIEL', 'PRUNE', 'CERISE', 'OLIVE', 'PLUME', 'GALET', 'NUAGE', 'MENTHE', 'POMME', 'FLEUR', 'TILLEUL', 'PIVOINE', 'LAVANDE', 'MUGUET'];
const fbUrl = code => `${FIREBASE_URL}/parties/${encodeURIComponent(code)}.json`;
async function fbLire(code) {
  const r = await fetch(fbUrl(code), { cache: 'no-store' });
  if (!r.ok) throw new Error('lecture ' + r.status);
  return r.json();
}
async function fbEcrire(code, data, methode = 'PUT') {
  const r = await fetch(fbUrl(code), { method: methode, body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } });
  if (!r.ok) throw new Error('écriture ' + r.status);
  return r.json();
}
function normCode(t) {
  const m = /([A-Za-zÀ-ÿ]+)\s*[-–. ]?\s*(\d{2})/.exec(t || '');
  return m ? D.norm(m[1]) + '-' + m[2] : '';
}
function enregistrement(g) {
  const coups = M.decoderCoups(g.coups);
  const p = partieDist(g);
  return { v: 1, seed: g.seed, noms: g.noms, coups: g.coups || '', nb: coups.length, dernier: p && p.coups.length ? p.coups[p.coups.length - 1].j : -1, tour: p ? (p.fini ? -1 : p.tour) : 0, maj: Date.now() };
}
function suivreNotif(g) {
  if (!A || !A.suivrePartie || !EN_LIGNE) return;
  try { A.suivrePartie(FIREBASE_URL, g.id, g.moi, autresNoms(g), M.decoderCoups(g.coups).length, S.reglages.notifs ? 1 : 0); } catch (e) {}
}
function messageAttente() {
  const g = S.distance[P.id];
  if (g && g.aEnvoyer) return '📶 Pas de connexion pour l\'instant : votre coup partira tout seul dès qu\'Internet revient.';
  const manque = g ? g.noms.filter(n => n === '?').length : 0;
  if (g && g.noms[P.tour] === '?') return (manque > 1 ? `${manque} amies n'ont pas encore rejoint la partie. Donnez-leur` : `Votre amie n'a pas encore rejoint la partie. Donnez-lui`) + ` le code <b>${echap(P.id)}</b> (menu « Plus »).`;
  return `En attente du coup de <b>${echap(nomAdversaire())}</b>. Il s'affichera ici tout seul.`;
}
function nouvellePartieEnLigne() {
  fenetre('<h3>Combien serez-vous ?</h3><p class="doux">En vous comptant.</p>', [
    { t: '👭 À deux : vous et une amie', cls: 'plein', f: () => creerPartieEnLigne(2) },
    { t: '👩‍👩‍👧 À trois', f: () => creerPartieEnLigne(3) },
    { t: '👩‍👩‍👧‍👧 À quatre', f: () => creerPartieEnLigne(4) },
    { t: 'Annuler' },
  ]);
}
async function creerPartieEnLigne(n) {
  fenetre('<h3>Création de la partie…</h3><p class="doux">Un instant.</p>', [], { fermable: false });
  try {
    let code = '';
    for (let i = 0; i < 6 && !code; i++) {
      const c = MOTS_CODE[Math.floor(Math.random() * MOTS_CODE.length)] + '-' + (10 + Math.floor(Math.random() * 90));
      if ((await fbLire(c)) === null) code = c;
    }
    if (!code) throw new Error('code');
    const seed = Math.floor(Math.random() * 2 ** 31);
    const g = { id: code, seed, noms: [S.nom].concat(Array(n - 1).fill('?')), coups: '', moi: 0, maj: Date.now() };
    await fbEcrire(code, enregistrement(g));
    S.distance[code] = g; sauver(); suivreNotif(g);
    if (A && A.demanderNotifications && S.reglages.notifs) try { A.demanderNotifications(); } catch (e) {}
    fermer();
    inviter(code, true);
  } catch (e) {
    fermer();
    fenetre('<h3>Pas de connexion</h3><p>Il faut Internet pour créer une partie à distance. Vérifiez le Wi-Fi ou les données mobiles, puis réessayez.</p>', [{ t: 'D\'accord' }]);
  }
}
function inviter(code, nouvelle) {
  const g = S.distance[code], plusieurs = g && g.noms.length > 2;
  const texte = `🎲 Viens jouer avec moi à Lettres !\n\nDans le jeu, touche « Avec une amie », puis « Rejoindre une partie », et tape ce code :\n\n${code}`;
  fenetre(`<div class="doux" style="text-align:center">${nouvelle ? 'Votre partie est prête !' : 'Code de la partie'}</div><div class="code-partie">${echap(code)}</div><p style="text-align:center">${plusieurs ? `Donnez ce code à vos ${g.noms.length - 1} amies : chacune le tapera une seule fois dans son jeu.` : 'Donnez ce code à votre amie : elle le tapera une seule fois dans son jeu.'}</p>`, [
    { t: '📤 Envoyer le code par WhatsApp ou SMS', cls: 'vert', f: async () => { await partager(texte); if (nouvelle) { rackUI = []; ouvrirPartie({ mode: 'distance', id: code }); msg('C\'est vous qui commencez ! Votre amie verra votre coup en rejoignant la partie.'); } } },
  ].concat(nouvelle ? [{ t: 'Commencer à jouer', f: () => { rackUI = []; ouvrirPartie({ mode: 'distance', id: code }); msg('C\'est vous qui commencez ! Votre amie verra votre coup en rejoignant la partie.'); } }] : [{ t: 'Fermer' }]));
}
$('#dist-rejoindre').onclick = () => {
  const w = fenetre(`<h3>Rejoindre une partie</h3><p>Tapez le code que votre amie vous a envoyé, par exemple <b>SAPIN-27</b>.</p><input type="text" id="code-rej" maxlength="14" autocomplete="off" autocapitalize="characters" placeholder="SAPIN-27" style="text-transform:uppercase;text-align:center;font-size:1.5rem;letter-spacing:.08em">`, [
    { t: 'Rejoindre', cls: 'vert', garder: true, f: () => rejoindre($('#code-rej').value) },
    { t: 'Annuler' },
  ]);
  setTimeout(() => w.querySelector('input').focus(), 200);
};
async function rejoindre(saisie) {
  const code = normCode(saisie);
  if (!code) { $('#code-rej').focus(); return; }
  if (S.distance[code]) { fermer(); rackUI = []; ouvrirPartie({ mode: 'distance', id: code }); return; }
  if (S.quiz && S.quiz.ligne && S.quiz.ligne[code]) { fermer(); aller('quiz'); ouvrirQuiz(S.quiz.ligne[code]); return; }
  let r;
  try { r = await fbLire(code); } catch (e) { fenetre('<h3>Pas de connexion</h3><p>Il faut Internet pour rejoindre une partie. Vérifiez le Wi-Fi ou les données mobiles.</p>', [{ t: 'D\'accord' }]); return; }
  if (!r) { fenetre(`<h3>Code introuvable</h3><p>Je ne trouve pas de partie <b>${echap(code)}</b>. Vérifiez le code avec votre amie.</p>`, [{ t: 'Réessayer', cls: 'plein', f: () => $('#dist-rejoindre').onclick() }, { t: 'Annuler' }]); return; }
  if (r.jeu === 'quiz') return rejoindreQuiz(code, r);
  let moi = r.noms.indexOf(S.nom);
  if (moi < 0) {
    // prend la première place libre, puis vérifie qu'une autre amie ne l'a pas prise au même moment
    for (let essai = 0; essai < 3 && moi < 0; essai++) {
      const k = r.noms.indexOf('?');
      if (k < 0) break;
      try {
        await fetch(`${FIREBASE_URL}/parties/${encodeURIComponent(code)}/noms/${k}.json`, { method: 'PUT', body: JSON.stringify(S.nom) });
        r = await fbLire(code);
      } catch (e) { r.noms[k] = S.nom; }
      if (r.noms[k] === S.nom) moi = k;
    }
  }
  if (moi < 0) { fenetre(`<h3>Partie complète</h3><p>Cette partie a déjà ses ${r.noms.length} joueuses.</p>`, [{ t: 'D\'accord' }]); return; }
  const g = { id: code, seed: r.seed, noms: r.noms.slice(), coups: r.coups || '', moi, maj: Date.now(), msgs: r.msgs || {} };
  g.vus = Object.keys(g.msgs).length;
  S.distance[code] = g; sauver(); suivreNotif(g);
  if (A && A.demanderNotifications && S.reglages.notifs) try { A.demanderNotifications(); } catch (e) {}
  fermer(); son('ok'); rackUI = [];
  ouvrirPartie({ mode: 'distance', id: code });
  const q = partieDist(g);
  msg(`Bienvenue dans la partie de <b>${echap(nomAff(g.noms[0]))}</b> ! ` + (q.tour === moi ? 'C\'est à vous.' : `Attendez le coup de ${echap(nomAff(g.noms[q.tour]))}.`));
}
// envoie le dernier coup joué ; garde-le en attente si pas de réseau
async function envoyerEnLigne() {
  const id = P.id, g = S.distance[id];
  g.aEnvoyer = true; g.maj = Date.now(); sauver();
  msg('Envoi de votre coup…');
  const ok = await pousser(g);
  if (P && P.id === id) g.noms.forEach((n, i) => { if (n !== '?' && P.joueurs[i]) P.joueurs[i].nom = n; }), rendre();
  if (ctx.mode === 'distance' && P && P.id === id) msg(ok ? (P.joueurs.length > 2 ? (g.noms[P.tour] === '?' ? `✅ Coup envoyé. La suite quand la prochaine amie aura rejoint la partie (code <b>${echap(id)}</b>).` : `✅ Coup envoyé. Au tour de <b>${echap(g.noms[P.tour])}</b>.`) : `✅ Coup envoyé à <b>${echap(nomAdversaire())}</b>. Son coup s'affichera ici tout seul.`) : messageAttente());
}
async function pousser(g) {
  try {
    const r = await fbLire(g.id);
    const local = M.decoderCoups(g.coups).length;
    if (r && (r.nb || 0) > local) { // l'amie a déjà joué entre-temps : on reprend sa version
      g.coups = r.coups; g.noms = r.noms; g.aEnvoyer = false; sauver(); return true;
    }
    const noms = (r && r.noms) ? g.noms.map((n, i) => n === '?' ? r.noms[i] : n) : g.noms;
    g.noms = noms;
    await fbEcrire(g.id, enregistrement(g), r ? 'PATCH' : 'PUT');
    g.aEnvoyer = false; sauver(); suivreNotif(g);
    return true;
  } catch (e) { return false; }
}
// récupère les nouveautés de toutes les parties ; renvoie le nombre de parties changées
let syncEnCours = false;
async function synchroniser() {
  if (!EN_LIGNE || syncEnCours) return 0;
  syncEnCours = true; let n = 0;
  try {
    for (const g of Object.values(S.distance)) {
      if (g.aEnvoyer) { if (await pousser(g)) n++; continue; }
      let r; try { r = await fbLire(g.id); } catch (e) { break; }
      if (!r) continue;
      const local = M.decoderCoups(g.coups).length;
      const nomsAvant = g.noms.join('|');
      if (r.noms) g.noms = r.noms.map((x, i) => (x === '?' && g.noms[i] !== '?') ? g.noms[i] : x);
      const nbMsg = Object.keys(g.msgs || {}).length;
      if (r.msgs && Object.keys(r.msgs).length !== nbMsg) { g.msgs = r.msgs; n++; }
      if ((r.nb || 0) > local) { g.coups = r.coups; g.maj = Date.now(); n++; }
      else if (g.noms.join('|') !== nomsAvant) n++;
      suivreNotif(g);
    }
    if (n) sauver();
  } finally { syncEnCours = false; }
  return n;
}
// rafraîchit l'écran courant après une synchronisation
async function rafraichir() {
  const n = await synchroniser();
  if (!n) return;
  if (ecranActuel === 'accueil') afficherAccueil();
  else if (ecranActuel === 'distance') afficherDistance();
  if (ecranActuel === 'partie' && ctx.mode === 'distance' && P) montrerMots();
  if (ecranActuel === 'partie' && ctx.mode === 'distance' && P && !pend.length) {
    const avant = P.coups.length;
    const g = S.distance[P.id]; const q = partieDist(g);
    if (q && (q.coups.length > avant || q.joueurs.some((j, i) => j.nom !== P.joueurs[i].nom))) {
      P = q; rackDepuisPartie(); rendre();
      if (q.coups.length > avant) {
        son('ok');
        if (P.fini) { finPartie(); return; }
        msg(dernierCoupTexte() + (P.tour === ctx.moi ? ' <b>À vous !</b>' : ''));
      } else msg(messageAttente());
    }
  }
}
if (EN_LIGNE) {
  setInterval(() => { if (!document.hidden) rafraichir(); }, 20000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) rafraichir(); });
}

function envoyerCoup() {
  if (ctx.mode !== 'distance') return;
  const autre = nomAdversaire();
  const texte = `🎲 ${S.nom} a joué son coup au jeu Lettres !\n\n👉 Pour le voir : gardez le doigt appuyé sur ce message, touchez « Copier », puis ouvrez Lettres.\n\n(code du coup, à ne pas modifier)\n${M.codePartie(P)}`;
  fenetre(`<h3>Envoyer votre coup à ${echap(autre)}</h3><p class="doux">Choisissez WhatsApp, SMS ou e-mail, puis envoyez-le à ${echap(autre)}.</p>`, [
    { t: '📤 Envoyer le message', cls: 'vert', f: async () => { await partager(texte); msg(`Coup envoyé. En attente de <b>${echap(autre)}</b>…`); } },
    { t: '📋 Copier le message', f: async () => { const ok = await copier(texte); msg(ok ? 'Message copié : collez-le dans WhatsApp ou vos SMS.' : 'La copie n\'a pas marché.'); } },
    { t: 'Plus tard' },
  ]);
}
$('#dist-recu').onclick = recevoir;
const TUTO = [
  { t: 'Envoyer votre coup', i: `<div class="tel"><div class="tel-plateau">L E T T R E S</div><div class="tel-btn vert">📤 Envoyer le message</div></div>`,
    p: 'Après avoir validé votre mot, touchez le bouton vert <b>Envoyer le message</b>, puis <b>WhatsApp</b>, puis le nom de votre amie, et envoyez.' },
  { t: 'Quand votre amie répond', i: `<div class="tel wa"><div class="wa-barre">← &nbsp; 1 &nbsp;&nbsp;&nbsp;&nbsp; <span class="wa-copier">⧉</span></div><div class="bulle sel">🎲 Monique a joué son coup…</div><div class="doigt">👆</div></div>`,
    p: 'Dans WhatsApp, <b>gardez le doigt appuyé</b> sur son message jusqu\'à ce qu\'il se colore. Puis touchez l\'icône <b>Copier</b> ⧉ (deux petites feuilles), en haut de l\'écran.' },
  { t: 'Ouvrez Lettres', i: `<div class="tel"><div class="tel-pop"><div style="font-size:1.6rem">💌</div><b>Monique vous a envoyé son coup !</b><div class="tel-btn vert">Voir son coup et jouer</div></div></div>`,
    p: 'Ouvrez l\'application Lettres : elle trouve le coup toute seule et vous propose de le voir. Touchez le bouton vert.' },
  { t: 'À vous de jouer !', i: `<div class="tel"><div class="tel-plateau">À vous ! ✨</div><div class="tel-btn vert">✓ Valider</div></div>`,
    p: 'Jouez votre mot, validez, et renvoyez-le de la même façon. Chacune joue à son rythme, sans se presser.' },
];
function tutoDistance(n = 0) {
  const e = TUTO[n], der = n === TUTO.length - 1;
  fenetre(`<div class="doux" style="text-align:center">Étape ${n + 1} sur ${TUTO.length}</div><h3 style="text-align:center">${e.t}</h3><div class="illus">${e.i}</div><p style="font-size:1.08rem">${e.p}</p>`, [
    { t: der ? 'J\'ai compris !' : 'Suivant ›', cls: 'plein', f: () => { if (!der) tutoDistance(n + 1); else { S.tutoDist = 1; sauver(); } } },
  ].concat(n ? [{ t: '‹ Précédent', f: () => tutoDistance(n - 1) }] : []));
}
$('#dist-tuto').onclick = () => tutoDistance(0);
function recevoir() {
  const w = fenetre('<h3>J\'ai reçu un coup</h3><p class="doux">Copiez le message reçu de votre amie (appui long sur le message › Copier), puis touchez « Coller ».</p><textarea id="zone-code" placeholder="Le message de votre amie"></textarea>', [
    { t: '📋 Coller', garder: true, f: async () => { const t = await lirePressePapiers(); if (t) $('#zone-code').value = t; else $('#zone-code').focus(); } },
    { t: 'Ouvrir la partie', cls: 'vert', garder: true, f: () => traiterCode($('#zone-code').value) },
    { t: 'Annuler' },
  ]);
}
function traiterCode(texte) {
  const info = M.lireCode(texte);
  if (!info) { fenetre('<h3>Hmm…</h3><p>Je ne trouve pas de coup dans ce message. Vérifiez que vous avez bien copié tout le message.</p>', [{ t: 'Réessayer', cls: 'plein', f: recevoir }, { t: 'Annuler' }]); return; }
  const p = M.rejouer(info);
  if (!p) { fenetre('<h3>Hmm…</h3><p>Ce message semble abîmé. Demandez à votre amie de le renvoyer.</p>', [{ t: 'D\'accord' }]); return; }
  const g = S.distance[info.id];
  if (g) {
    const ancien = partieDist(g);
    if (ancien && ancien.coups.length >= p.coups.length) {
      fenetre('<h3>Déjà reçu</h3><p>Vous avez déjà ce coup. C\'est peut-être un ancien message.</p>', [{ t: 'Voir la partie', cls: 'plein', f: () => ouvrirPartie({ mode: 'distance', id: info.id }) }, { t: 'Fermer' }]);
      return;
    }
    g.coups = M.encoderCoups(p.coups); g.maj = Date.now();
  } else {
    const moi = p.fini ? 1 : p.tour;
    S.distance[info.id] = { id: info.id, seed: info.seed, noms: info.noms, coups: M.encoderCoups(p.coups), moi, maj: Date.now() };
  }
  sauver(); fermer(); rackUI = [];
  ouvrirPartie({ mode: 'distance', id: info.id });
  son('ok');
  if (!p.fini) msg(dernierCoupTexte() + ' <b>À vous !</b>');
}

/* ---------- Défi du jour ---------- */
let defi = null; window.__defi = () => defi;
function afficherDefi() {
  const jour = auj();
  if (!defi || defi.jour !== jour) {
    const lettres = M.tirageDuJour(jour);
    const sol = M.motsPossibles(lettres, D.mots);
    defi = { jour, lettres, ordre: lettres.map((l, i) => i), choix: [], sol, max: sol.length ? sol[0].points : 0 };
  }
  if (!S.defi[jour]) S.defi[jour] = { trouves: [], meilleur: 0 };
  // ne garder que 30 jours
  const cles = Object.keys(S.defi).sort(); while (cles.length > 30) delete S.defi[cles.shift()];
  rendreDefi();
  classementDefi();
}
function rendreDefi() {
  const etat = S.defi[defi.jour];
  $('#defi-lettres').innerHTML = defi.ordre.map(i => `<button data-d="${i}" class="${defi.choix.includes(i) ? 'pris' : ''}">${defi.lettres[i]}<span class="v" style="position:absolute;right:4px;bottom:1px;font-size:.7rem;font-family:Arial">${M.valeur(defi.lettres[i])}</span></button>`).join('');
  $('#defi-mot').innerHTML = defi.choix.map(i => `<span>${defi.lettres[i]}</span>`).join('');
  $('#defi-trouves').innerHTML = etat.trouves.slice().sort((a, b) => b.points - a.points).map(t => `<li><b>${t.mot}</b><span>${t.points} pts</span></li>`).join('') || '<li class="doux">Pas encore de mot.</li>';
  $('#defi-score').textContent = etat.trouves.length ? `— meilleur : ${etat.meilleur} / ${defi.max} points` : `— le maximum possible : ${defi.max} points`;
  $$('[data-d]').forEach(b => b.onclick = () => {
    const i = +b.dataset.d;
    if (defi.choix.includes(i)) defi.choix.splice(defi.choix.indexOf(i), 1); else defi.choix.push(i);
    son('toc'); rendreDefi();
  });
}
/* Classement du défi entre amies (en ligne) */
const urlDefi = (jour, uid) => `${FIREBASE_URL}/defis/${jour}${uid ? '/' + uid : ''}.json`;
async function envoyerDefi() {
  if (!EN_LIGNE) return;
  const jour = defi.jour, etat = S.defi[jour];
  try {
    const r = await fetch(urlDefi(jour, S.uid), { method: 'PUT', body: JSON.stringify({ nom: S.nom.slice(0, 24), pts: etat.meilleur, n: etat.trouves.length }) });
    if (r.ok) { etat.envoye = etat.meilleur; sauver(); }
  } catch (e) {}
  classementDefi();
}
async function classementDefi() {
  const z = $('#defi-classement');
  if (!EN_LIGNE) { z.style.display = 'none'; return; }
  const jour = defi.jour;
  let d = null;
  try { const r = await fetch(urlDefi(jour), { cache: 'no-store' }); if (r.ok) d = await r.json(); } catch (e) {}
  if (!d || defi.jour !== jour) { z.style.display = S.defi[jour].trouves.length ? '' : 'none'; $('#defi-classe').innerHTML = '<li class="doux">Le classement apparaîtra quand Internet sera disponible.</li>'; return; }
  const l = Object.entries(d).filter(([k, v]) => v && typeof v.pts === 'number').map(([k, v]) => ({ moi: k === S.uid, nom: String(v.nom || '?'), pts: v.pts, n: v.n || 0 }))
    .sort((a, b) => b.pts - a.pts || b.n - a.n);
  const medailles = ['🥇', '🥈', '🥉'];
  let rang = 0, prec = null;
  const lignes = l.map((x, i) => { if (!prec || x.pts !== prec.pts || x.n !== prec.n) rang = i; prec = x;
    return { x, h: `<li class="${x.moi ? 'moi' : ''}"><span>${medailles[rang] || (rang + 1) + '.'} ${x.moi ? '<b>Vous</b>' : echap(x.nom)}</span><span>${x.pts} pts <small class="doux">(${x.n} mot${x.n > 1 ? 's' : ''})</small></span></li>` }; });
  let vis = lignes.slice(0, 10); const m = lignes.findIndex(y => y.x.moi);
  if (m >= 10) vis = vis.concat([{ h: '<li class="doux"><span>…</span></li>' }, lignes[m]]);
  z.style.display = '';
  $('#defi-classe').innerHTML = vis.map(y => y.h).join('') || '<li class="doux">Personne n\'a encore joué aujourd\'hui. Soyez la première !</li>';
}
$('#defi-effacer').onclick = () => { defi.choix.pop(); rendreDefi(); };
$('#defi-melanger').onclick = () => { defi.ordre.sort(() => Math.random() - .5); son('toc'); rendreDefi(); };
$('#defi-valider').onclick = () => {
  const mot = defi.choix.map(i => defi.lettres[i]).join('');
  const etat = S.defi[defi.jour];
  if (mot.length < 2) { $('#defi-msg').textContent = 'Touchez au moins deux lettres.'; return; }
  if (etat.trouves.some(t => t.mot === mot)) { $('#defi-msg').textContent = 'Vous avez déjà trouvé ce mot.'; return; }
  if (!motValide(mot)) {
    if (S.reglages.inconnu === 'refuser') { $('#defi-msg').textContent = `Je ne connais pas « ${mot} »… Essayez encore !`; son('doux'); return; }
    fenetre(`<h3>Mot inconnu</h3><p>Je ne connais pas « ${mot} ».</p><p class="doux">Si vous êtes sûre de votre mot, je l'ajoute à mon dictionnaire.</p>`, [
      { t: 'Oui, ce mot existe', cls: 'vert', f: () => { S.mesMots.push(mot); sauver(); $('#defi-valider').onclick(); } },
      { t: 'Non', f: () => { defi.choix = []; rendreDefi(); } },
    ]);
    return;
  }
  const pts = M.scoreDefi(mot);
  const avant = etat.trouves.length;
  etat.trouves.push({ mot, points: pts });
  etat.meilleur = Math.max(etat.meilleur, pts);
  if (!avant) S.stats.defis++;
  noterJour();
  defi.choix = [];
  if (pts >= defi.max) { $('#defi-msg').innerHTML = `🏆 <b>Parfait !</b> ${mot} est le meilleur mot du jour (${pts} points).`; confettis(60); son('scrabble'); }
  else { $('#defi-msg').innerHTML = `${BRAVO[Math.floor(Math.random() * BRAVO.length)]} <b>${mot}</b> : ${pts} points.`; son('ok'); }
  sauver(); rendreDefi();
  envoyerDefi();
};
$('#defi-solutions').onclick = () => {
  const top = defi.sol.slice(0, 8).map(s => `<li><b>${s.mot}</b><span>${s.points} pts</span></li>`).join('');
  fenetre('<h3>Les meilleurs mots du jour</h3><ul class="liste">' + (top || '<li>Aucun mot trouvé.</li>') + '</ul><p class="doux">Un nouveau tirage vous attend demain !</p>', [{ t: 'Fermer' }]);
};


/* =====================================================================
   MOTS CROISÉS
   ===================================================================== */
let CR = null, crSel = null, crFaux = new Set();
const crCle = (r, c) => r + ',' + c;
const INFO_NIV = { facile: 'Des définitions simples et directes.', moyen: 'Un mélange de définitions simples et de définitions à double sens.', difficile: 'Définitions façon journal : sous-entendus, jeux de mots, sans le nombre de lettres.' };
function majNiveauCroise() {
  const n = S.reglages.niveauCroise || 'moyen';
  $$('#cr-niveau button').forEach(b => b.classList.toggle('on', b.dataset.v === n));
  $('#cr-niveau-info').textContent = INFO_NIV[n];
  $('#cr-jour-sous').textContent = (S.croisesJour || {})[auj() + n] ? 'Terminée aujourd\'hui ✓ — revenez demain !' : 'La même pour vous et vos amies (même difficulté)';
}
$('#cr-niveau').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.reglages.niveauCroise = b.dataset.v; sauver(); son('toc'); majNiveauCroise(); });
function afficherCroises() {
  $('#cr-choix').style.display = ''; $('#cr-jeu').style.display = 'none';
  $('#ecran-croises').classList.remove('jeu');
  const c = S.croise;
  $('#cr-reprendre').innerHTML = (c && !c.fini) ? `<button class="gros" id="cr-rep" style="background:var(--accent2);color:#fff"><span class="ico">▶</span><span>Reprendre ma grille<small style="color:rgba(255,255,255,.85)">${c.type === 'jour' ? 'La grille du jour' : CROISES.TAILLES[c.g.taille].nom + ' grille'} — ${crRemplies(c)} lettres sur ${crTotal(c)}</small></span></button>` : '';
  const rb = $('#cr-rep'); if (rb) rb.onclick = () => { CR = S.croise; ouvrirGrille(); };
  majNiveauCroise();
}
const crTotal = c => c.g.sol.flat().filter(Boolean).length;
const crRemplies = c => c.saisie.flat().filter(Boolean).length;
function nouvelleGrille(taille, type) {
  const niveau = S.reglages.niveauCroise || 'moyen';
  const r = type === 'jour' ? M.rng(M.hashTexte('croise' + auj() + niveau)) : Math.random;
  const g = CROISES.generer(type === 'jour' ? 'moyenne' : taille, r, niveau);
  CR = { g, saisie: g.sol.map(l => l.map(() => '')), aide: [], type, date: auj(), fini: false };
  S.croise = CR; sauver();
  ouvrirGrille();
}
$('#cr-jour').onclick = () => {
  const n = S.reglages.niveauCroise || 'moyen';
  if (S.croise && !S.croise.fini && S.croise.type === 'jour' && S.croise.date === auj() && (S.croise.g.niveau || 'facile') === n) { CR = S.croise; ouvrirGrille(); return; }
  nouvelleGrille('moyenne', 'jour');
};
$$('[data-taille]').forEach(b => b.onclick = () => {
  const go = () => nouvelleGrille(b.dataset.taille, 'libre');
  if (S.croise && !S.croise.fini && crRemplies(S.croise) > 0) fenetre('<h3>Commencer une nouvelle grille ?</h3><p class="doux">La grille en cours sera abandonnée.</p>', [{ t: 'Oui, nouvelle grille', cls: 'plein', f: go }, { t: 'Non, je garde l\'autre' }]);
  else go();
});
function ouvrirGrille() {
  const g = CR.g;
  $('#cr-choix').style.display = 'none'; $('#cr-jeu').style.display = '';
  $('#ecran-croises').classList.add('jeu');
  const gr = $('#cr-grille');
  gr.style.gridTemplateColumns = `repeat(${g.w}, minmax(0, 1fr))`;
  gr.style.setProperty('--w', g.w);
  const nums = {};
  g.mots.forEach(m => nums[crCle(m.r, m.c)] = m.num);
  let html = '';
  for (let r = 0; r < g.h; r++) for (let c = 0; c < g.w; c++) {
    html += g.sol[r][c] ? `<div class="cr-case l" data-r="${r}" data-c="${c}">${nums[crCle(r, c)] ? `<span class="n">${nums[crCle(r, c)]}</span>` : ''}<span class="v"></span></div>` : '<div class="cr-case"></div>';
  }
  gr.innerHTML = html;
  crFaux = new Set();
  const m0 = g.mots[0];
  crSel = { r: m0.r, c: m0.c, h: m0.h };
  // premier case vide du premier mot
  rendreCR();
}
function motsEn(r, c) { return CR.g.mots.filter(m => m.h ? (m.r === r && c >= m.c && c < m.c + m.lettres.length) : (m.c === c && r >= m.r && r < m.r + m.lettres.length)); }
function motCourant() { const l = motsEn(crSel.r, crSel.c); return l.find(m => m.h === crSel.h) || l[0]; }
function casesMot(m) { const a = []; for (let i = 0; i < m.lettres.length; i++) a.push([m.r + (m.h ? 0 : i), m.c + (m.h ? i : 0)]); return a; }
function rendreCR() {
  const m = motCourant(); crSel.h = m.h;
  const dans = new Set(casesMot(m).map(([r, c]) => crCle(r, c)));
  const aide = new Set(CR.aide);
  $$('#cr-grille .cr-case.l').forEach(e => {
    const r = +e.dataset.r, c = +e.dataset.c, k = crCle(r, c);
    e.querySelector('.v').textContent = CR.saisie[r][c];
    e.classList.toggle('mot', dans.has(k));
    e.classList.toggle('cur', r === crSel.r && c === crSel.c);
    e.classList.toggle('faux', crFaux.has(k));
    e.classList.toggle('aide', aide.has(k));
    e.classList.toggle('ok', !!CR.fini);
  });
  const dur = CR.g.niveau === 'difficile';
  const aideDef = m.simple && m.simple !== m.def;
  $('#cr-def').innerHTML = `<button class="fl" id="cr-prec">‹</button><span style="flex:1"><b>${m.num} ${m.h ? '→' : '↓'}</b> ${echap(m.def)}${dur ? '' : ` <span class="doux">(${m.lettres.length} lettres)</span>`}</span>${boutonVoix(m.def)}${aideDef ? '<button class="simple" id="cr-simple" title="Définition plus simple">💬</button>' : ''}<button class="fl" id="cr-suiv">›</button>`;
  if (aideDef) $('#cr-simple').onclick = () => fenetre(`<h3>Plus simplement… ${boutonVoix(m.simple)}</h3><p style="font-size:1.15rem">${echap(m.simple)}</p><p class="doux">${m.lettres.length} lettres</p>`, [{ t: 'Merci !' }]);
  $('#cr-prec').onclick = () => crAllerMot(-1);
  $('#cr-suiv').onclick = () => crAllerMot(1);
}
function crAllerMot(d) {
  const l = CR.g.mots, i = l.indexOf(motCourant());
  const m = l[(i + d + l.length) % l.length];
  const vide = casesMot(m).find(([r, c]) => !CR.saisie[r][c]) || [m.r, m.c];
  crSel = { r: vide[0], c: vide[1], h: m.h };
  son('toc'); rendreCR();
}
$('#cr-grille').addEventListener('click', e => {
  const t = e.target.closest('.cr-case.l'); if (!t || !CR) return;
  const r = +t.dataset.r, c = +t.dataset.c;
  if (r === crSel.r && c === crSel.c) { if (motsEn(r, c).some(m => m.h !== crSel.h)) crSel.h = !crSel.h; }
  else { const l = motsEn(r, c); crSel = { r, c, h: l.some(m => m.h === crSel.h) ? crSel.h : l[0].h }; }
  son('toc'); rendreCR();
});
(function clavier() {
  const rangs = ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN'];
  $('#cr-clavier').innerHTML = rangs.map((l, i) => `<div class="rang">${l.split('').map(x => `<button data-k="${x}">${x}</button>`).join('')}${i === 2 ? '<button class="large" data-k="⌫">⌫</button>' : ''}</div>`).join('');
  $('#cr-clavier').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) crTouche(b.dataset.k); });
  document.addEventListener('keydown', e => {
    if (ecranActuel !== 'croises' || !CR || $('#cr-jeu').style.display === 'none' || ouvert()) return;
    if (/^[a-zA-Z]$/.test(e.key)) crTouche(e.key.toUpperCase());
    else if (e.key === 'Backspace') crTouche('⌫');
  });
})();
function crTouche(k) {
  if (!CR || CR.fini) return;
  const m = motCourant(), cases = casesMot(m);
  const i = cases.findIndex(([r, c]) => r === crSel.r && c === crSel.c);
  const aide = new Set(CR.aide);
  crFaux.clear();
  if (k === '⌫') {
    const k0 = crCle(crSel.r, crSel.c);
    if (CR.saisie[crSel.r][crSel.c] && !aide.has(k0)) CR.saisie[crSel.r][crSel.c] = '';
    else if (i > 0) { const [r, c] = cases[i - 1]; crSel.r = r; crSel.c = c; if (!aide.has(crCle(r, c))) CR.saisie[r][c] = ''; }
  } else {
    if (!aide.has(crCle(crSel.r, crSel.c))) CR.saisie[crSel.r][crSel.c] = k;
    // case suivante du mot (de préférence vide)
    const suite = cases.slice(i + 1);
    const nx = suite.find(([r, c]) => !CR.saisie[r][c]) || suite[0];
    if (nx) { crSel.r = nx[0]; crSel.c = nx[1]; }
  }
  son('toc'); sauver(); rendreCR(); crFin();
}
function crFin() {
  const g = CR.g;
  const plein = g.sol.every((l, r) => l.every((x, c) => !x || CR.saisie[r][c]));
  if (!plein) return;
  const juste = g.sol.every((l, r) => l.every((x, c) => !x || CR.saisie[r][c] === x));
  if (!juste) { $('#cr-def').innerHTML = '<span>La grille est remplie, mais quelques lettres sont à revoir. Touchez <b>Vérifier</b> pour les voir en rouge.</span>'; return; }
  CR.fini = true;
  S.stats.croises = (S.stats.croises || 0) + 1;
  if (CR.type === 'jour') { S.croisesJour = S.croisesJour || {}; S.croisesJour[CR.date + (CR.g.niveau || 'facile')] = 1; const k = Object.keys(S.croisesJour).sort(); while (k.length > 40) delete S.croisesJour[k.shift()]; }
  noterJour(); sauver(); rendreCR();
  confettis(70); son('scrabble');
  const n = CR.aide.length;
  fenetre(`<h3>Bravo ${echap(S.nom)}, grille terminée ! 🎉</h3><p>${n ? `Avec ${n} lettre${n > 1 ? 's' : ''} d'aide.` : 'Sans aucune aide, chapeau !'}</p>`, [
    { t: 'Une nouvelle grille', cls: 'plein', f: () => afficherCroises() },
    { t: 'Admirer ma grille' },
    { t: 'Retour à l\'accueil', f: () => aller('accueil') },
  ]);
}
$('#cr-verifier').onclick = () => {
  if (!CR) return;
  crFaux = new Set(); let vides = 0;
  CR.g.sol.forEach((l, r) => l.forEach((x, c) => { if (!x) return; if (!CR.saisie[r][c]) vides++; else if (CR.saisie[r][c] !== x) crFaux.add(crCle(r, c)); }));
  rendreCR();
  $('#cr-def').innerHTML = crFaux.size ? `<span>${crFaux.size} lettre${crFaux.size > 1 ? 's' : ''} à revoir, en rouge.</span>` : `<span>Tout est juste jusqu'ici ! ${vides ? `Encore ${vides} case${vides > 1 ? 's' : ''} à remplir.` : ''}</span>`;
  setTimeout(() => { if (CR && !CR.fini) { crFaux.clear(); rendreCR(); } }, 4000);
};
function crReveler(cases) {
  cases.forEach(([r, c]) => { const k = crCle(r, c); if (CR.saisie[r][c] !== CR.g.sol[r][c]) { CR.saisie[r][c] = CR.g.sol[r][c]; if (!CR.aide.includes(k)) CR.aide.push(k); } });
  crFaux.clear(); sauver(); son('doux'); rendreCR(); crFin();
}
$('#cr-lettre').onclick = () => { if (CR && !CR.fini) crReveler([[crSel.r, crSel.c]]); };
$('#cr-mot').onclick = () => { if (CR && !CR.fini) crReveler(casesMot(motCourant())); };
$('#cr-liste').onclick = () => {
  if (!CR) return;
  const fini = m => casesMot(m).every(([r, c]) => CR.saisie[r][c] === CR.g.sol[r][c]);
  const bloc = (h, titre) => `<h4>${titre}</h4><ul class="liste">` + CR.g.mots.filter(m => m.h === h).map(m =>
    `<li data-m="${CR.g.mots.indexOf(m)}" class="${fini(m) ? 'fini' : ''}"><span><b>${m.num}.</b> ${echap(m.def)} ${CR.g.niveau === 'difficile' ? '' : `<span class="doux">(${m.lettres.length})</span>`}</span><span>${fini(m) ? '✓' : ''}</span></li>`).join('') + '</ul>';
  const w = fenetre('<h3>Les définitions</h3><div class="cr-liste">' + bloc(true, 'Horizontalement →') + bloc(false, 'Verticalement ↓') + '</div>', [{ t: 'Fermer' }]);
  w.querySelectorAll('[data-m]').forEach(li => li.onclick = () => {
    const m = CR.g.mots[+li.dataset.m];
    const vide = casesMot(m).find(([r, c]) => !CR.saisie[r][c]) || [m.r, m.c];
    crSel = { r: vide[0], c: vide[1], h: m.h }; fermer(); rendreCR();
  });
};

/* ---------- Carnet ---------- */
function afficherCarnet() {
  const s = S.stats;
  const st = [
    ['Parties terminées', s.parties], ['Victoires', s.victoires], ['Meilleur score', s.record], ['Meilleur coup', s.meilleurCoup + ' pts'],
    ['Scrabbles réussis', s.scrabbles], ['Jours de suite', serie()], ['Défis relevés', s.defis], ['Grilles terminées', s.croises || 0],
  ];
  $('#stats').innerHTML = st.map(([a, b]) => `<div class="stat"><b>${b}</b><span>${a}</span></div>`).join('');
  const dateFr = d => { const [a, m, jj] = d.split('-'); return `${+jj} ${['janv.', 'févr.', 'mars', 'avril', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'][+m - 1]} ${a}`; };
  $('#historique').innerHTML = (S.historique || []).slice(0, 20).map(x => {
    const res = x.moi > x.lui ? '🏆' : (x.moi === x.lui ? '🤝' : '🌿');
    const qui = x.mode === 'local' ? `${echap(x.nomMoi)} contre ${echap(x.adv)}` : `contre ${echap(x.adv)}`;
    return `<li><span>${res} ${qui}<br><small class="doux">${dateFr(x.d)}</small></span><b>${x.moi} – ${x.lui}</b></li>`;
  }).join('') || '<li class="doux">Vos parties terminées apparaîtront ici.</li>';
  $('#beaux-mots').innerHTML = S.beauxMots.slice(0, 15).map(m => `<li><b>${m.mot}${m.s ? ' 🎉' : ''}</b><span>${m.pts} pts</span></li>`).join('') || '<li class="doux">Vos plus beaux mots apparaîtront ici.</li>';
  const pr = progres();
  $('#themes').innerHTML = THEMES.map(t => {
    const ok = pr >= t.seuil;
    return `<button class="theme${S.reglages.theme === t.id ? ' actif' : ''}${ok ? '' : ' verrou'}" data-theme="${t.id}" style="background-image:linear-gradient(to bottom, ${t.id === 'nuit' ? '#2a2f40' : '#fffaf0'}f2 0%, ${t.id === 'nuit' ? '#2a2f40' : '#fffaf0'}c8 45%, ${t.id === 'nuit' ? '#2a2f40' : '#fffaf0'}22 100%), url(fond-${t.id}.jpg);${t.id === 'nuit' ? 'color:#f1ece2' : ''}">${ok ? '' : '🔒 '}${t.nom}<div class="pastilles">${t.c.map(c => `<i style="background:${c}"></i>`).join('')}</div>${ok ? '' : `<small class="doux">encore ${t.seuil - pr} partie${t.seuil - pr > 1 ? 's' : ''} ou défi${t.seuil - pr > 1 ? 's' : ''}</small>`}</button>`;
  }).join('');
  $$('.theme').forEach(b => b.onclick = () => {
    const t = THEMES.find(x => x.id === b.dataset.theme);
    if (progres() < t.seuil) { fenetre(`<h3>${t.nom}</h3><p>Ce thème se débloque après ${t.seuil} parties terminées ou défis du jour relevés.</p>`, [{ t: 'D\'accord' }]); return; }
    S.reglages.theme = t.id; sauver(); appliquerReglages(); son('toc'); afficherCarnet(); majFond();
  });
}

/* ---------- Réglages ---------- */
function afficherReglages() {
  $('#r-prenom').textContent = S.nom + ' ✎';
  const seg = (id, v) => $$(id + ' button').forEach(b => b.classList.toggle('on', b.dataset.v === String(v)));
  seg('#r-taille', S.reglages.taille); seg('#r-notifs', S.reglages.notifs); seg('#r-meilleur', S.reglages.meilleurCoup);
  $('#ligne-notifs').style.display = (EN_LIGNE && A && A.suivrePartie) ? '' : 'none'; seg('#r-son', S.reglages.son); seg('#r-musique', S.reglages.musique); seg('#r-inconnu', S.reglages.inconnu);
  $('#mes-mots').innerHTML = S.mesMots.map(m => `<li data-mm="${m}"><b>${m}</b><span>✕</span></li>`).join('') || '<li class="doux">Aucun pour l\'instant.</li>';
  $$('[data-mm]').forEach(li => li.onclick = () => { S.mesMots = S.mesMots.filter(x => x !== li.dataset.mm); sauver(); afficherReglages(); });
  const total = D.complet.size ? new Set([...D.mots, ...D.complet]).size : D.mots.size;
  $('#version').textContent = `Lettres ${VERSION} — ${total.toLocaleString('fr-FR')} mots connus`;
  $('#ligne-musique').style.display = musique ? '' : 'none';
  $('#ligne-volume').style.display = musique ? '' : 'none';
  $('#r-volume').value = S.reglages.volume;
}
[['#r-meilleur', 'meilleurCoup', Number], ['#r-notifs', 'notifs', Number], ['#r-taille', 'taille', Number], ['#r-son', 'son', Number], ['#r-musique', 'musique', Number], ['#r-inconnu', 'inconnu', String]].forEach(([id, k, conv]) => {
  $(id).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    S.reglages[k] = conv(b.dataset.v); sauver(); appliquerReglages(); afficherReglages();
    if (k === 'musique') majMusique();
    if (k === 'notifs') { Object.values(S.distance).forEach(suivreNotif); if (S.reglages.notifs && A && A.demanderNotifications) try { A.demanderNotifications(); } catch (e) {} }
    son('toc');
  });
});
$('#r-volume').addEventListener('input', e => {
  S.reglages.volume = +e.target.value; sauver();
  if (musique) { musique.volume = S.reglages.volume / 100; if (S.reglages.musique && musique.paused) majMusique(); }
});
$('#r-prenom').onclick = () => {
  const w = fenetre('<h3>Votre prénom</h3><input type="text" id="nv-prenom" maxlength="20">', [
    { t: 'Enregistrer', cls: 'plein', f: () => { const v = $('#nv-prenom').value.trim(); if (v) { S.nom = v; sauver(); afficherReglages(); } } },
    { t: 'Annuler' },
  ]);
  w.querySelector('input').value = S.nom;
};

/* ---------- Démarrage ---------- */
function demarrer() {
  S = charger();
  appliquerReglages();
  neige();
  $('#zen').textContent = '« ' + ZEN_TOUT[Math.floor(Math.random() * ZEN_TOUT.length)] + ' »';
  if (!S.nom) {
    aller('prenom');
    const go = () => {
      const v = $('#champ-prenom').value.trim();
      if (!v) { $('#champ-prenom').focus(); return; }
      S.nom = v; sauver(); aller('accueil');
      fenetre(`<h3>Bienvenue ${echap(v)} !</h3><p>C'est votre première fois ? Un petit mode d'emploi vous explique tout, pas à pas.</p>`, [
        { t: 'Lire le mode d\'emploi', cls: 'plein', f: () => aller('aide') }, { t: 'Plus tard' }]);
    };
    $('#ok-prenom').onclick = go;
    $('#champ-prenom').addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
  } else aller('accueil');
  // dictionnaire complet facultatif (mots.txt à côté du jeu)
  fetch('mots.txt').then(r => r.ok ? r.text() : '').then(t => { if (t && t.length > 1000) { D.ajouter(t); if (ecranActuel === 'reglages') afficherReglages(); } }).catch(() => {});
  // musique facultative (musique.mp3 à côté du jeu)
  chercherMusiques();
  document.addEventListener('pointerdown', function premier() { majMusique(); document.removeEventListener('pointerdown', premier); });
  // ouverture d'un message reçu directement (lien partagé vers l'appli)
  if (A && A.codeRecu) { const c = A.codeRecu(); if (c) setTimeout(() => traiterCode(c), 400); else if (!EN_LIGNE) setTimeout(window.verifierPressePapiers, 800); }
  if (EN_LIGNE) setTimeout(rafraichir, 600);
}
window.recevoirCode = t => traiterCode(t);

/* ---------- Appli web installable ---------- */
const WEB = !A && /^https?:/.test(location.protocol);
if (WEB && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
let invitationInstall = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); invitationInstall = e;
  $('#b-installer').style.display = '';
});
window.addEventListener('appinstalled', () => { $('#b-installer').style.display = 'none'; invitationInstall = null; });
$('#b-installer').onclick = async () => {
  if (!invitationInstall) return;
  invitationInstall.prompt();
  const r = await invitationInstall.userChoice;
  if (r.outcome === 'accepted') { $('#b-installer').style.display = 'none'; confettis(40); }
  invitationInstall = null;
};
// bouton « retour » d'Android dans l'appli installée : on navigue dans le jeu au lieu de le quitter
if (WEB) {
  try { history.replaceState({ base: 1 }, ''); history.pushState({ jeu: 1 }, ''); } catch (e) {}
  window.addEventListener('popstate', () => {
    if (window.retour()) { try { history.pushState({ jeu: 1 }, ''); } catch (e) {} }
    else history.back();
  });
}
const codesIgnores = new Set();
window.verifierPressePapiers = function () {
  if (EN_LIGNE) { rafraichir(); return; }
  if (!A || !A.lirePressePapiers || !S || !S.nom || ouvert()) return;
  let t = '';
  try { t = A.lirePressePapiers() || ''; } catch (e) { return; }
  const m = /LTR1:[A-Za-z0-9_-]+/.exec(t);
  if (!m || codesIgnores.has(m[0])) return;
  const info = M.lireCode(t); if (!info) return;
  const g = S.distance[info.id];
  if (g) { const ancien = partieDist(g); if (ancien && ancien.coups.length >= info.coups.length) return; }
  const p = M.rejouer(info); if (!p || !p.coups.length) return;
  const qui = p.joueurs[p.coups[p.coups.length - 1].j].nom;
  if (!g && qui === S.nom) return; // son propre message
  son('ok');
  fenetre(`<div style="text-align:center;font-size:3rem">💌</div><h3 style="text-align:center">${echap(qui)} ${p.fini ? 'a terminé la partie' : 'vous a envoyé son coup'} !</h3>`, [
    { t: p.fini ? 'Voir le résultat' : 'Voir son coup et jouer', cls: 'vert', f: () => traiterCode(t) },
    { t: 'Plus tard', f: () => codesIgnores.add(m[0]) },
  ]);
};
document.addEventListener('visibilitychange', () => { if (!document.hidden && !EN_LIGNE) setTimeout(window.verifierPressePapiers, 300); });
const segMM = (id, v) => $$(id + ' button').forEach(x => x.classList.toggle('on', x.dataset.v === String(v)));
/* ---------- Mot mystère (façon Motus) ---------- */
const MY = { essaisMax: 6 };
let mys = null; // { mot, entree, def, essais:[], fini, gagne, jour }
function poolMystere(min, max) {
  if (!poolMystere.c) poolMystere.c = {};
  const k = min + '-' + max;
  if (!poolMystere.c[k]) poolMystere.c[k] = CROISES.BANQUE.filter(e => e.defs.length && e.lettres.length >= min && e.lettres.length <= max && /^[A-Z]+$/.test(e.lettres) && D.connu(e.lettres))
    .sort((a, b) => a.lettres < b.lettres ? -1 : 1);
  return poolMystere.c[k];
}
function afficherMystere() {
  if (!S.mystere) S.mystere = { joues: 0, gagnes: 0, serie: 0, jours: {} };
  if (!mys || (mys.jour && mys.jour !== auj())) nouveauMystere('jour');
  rendreMystere();
}
function nouveauMystere(type) {
  const r = type === 'jour' ? M.rng(M.hashTexte('mystere' + auj())) : Math.random;
  const pool = type === 'jour' ? poolMystere(6, 6) : poolMystere(5, 7);
  const e = pool[Math.floor(r() * pool.length)];
  const sauve = type === 'jour' ? S.mystere.jours[auj()] : null;
  mys = { mot: e.lettres, def: e.defs[0], affiche: e.mot, jour: type === 'jour' ? auj() : null, essais: sauve ? sauve.essais.slice() : [], entree: e.lettres[0], fini: false, gagne: false };
  if (sauve) { mys.fini = sauve.fini; mys.gagne = sauve.gagne; }
  $('#mys-msg').innerHTML = type === 'jour' ? 'Le mot du jour, le même pour vous et vos amies. La première lettre est donnée.' : `Un mot de ${mys.mot.length} lettres. La première lettre est donnée.`;
  if (mys.fini) finMystere(true);
}
function couleursMystere(essai, mot) {
  const res = Array(mot.length).fill('absent'), reste = {};
  for (let i = 0; i < mot.length; i++) { if (essai[i] === mot[i]) res[i] = 'bien'; else reste[mot[i]] = (reste[mot[i]] || 0) + 1; }
  for (let i = 0; i < mot.length; i++) if (res[i] !== 'bien' && reste[essai[i]]) { res[i] = 'mal'; reste[essai[i]]--; }
  return res;
}
function rendreMystere() {
  const n = mys.mot.length, lignes = [];
  $('#mys-titre').textContent = mys.jour ? 'Le mot mystère du jour' : 'Un mot mystère';
  for (let l = 0; l < MY.essaisMax; l++) {
    let cases = '';
    const e = mys.essais[l];
    const col = e ? couleursMystere(e, mys.mot) : null;
    for (let i = 0; i < n; i++) {
      let lettre = '', cls = '';
      if (e) { lettre = e[i]; cls = col[i]; }
      else if (l === mys.essais.length && !mys.fini) { lettre = mys.entree[i] || (i === 0 ? mys.mot[0] : ''); cls = i < mys.entree.length ? 'tape' : (i === 0 ? 'indice' : ''); if (i === mys.entree.length) cls += ' curseur'; }
      cases += `<div class="mc ${cls}"><span>${lettre}</span></div>`;
    }
    lignes.push(`<div class="mys-ligne" style="grid-template-columns:repeat(${n},1fr)">${cases}</div>`);
  }
  $('#mys-grille').innerHTML = lignes.join('');
  // état des touches
  const etat = {};
  mys.essais.forEach(e => couleursMystere(e, mys.mot).forEach((c, i) => { const l = e[i], p = etat[l]; if (c === 'bien' || (c === 'mal' && p !== 'bien') || !p) etat[l] = c; }));
  $$('#mys-clavier [data-k]').forEach(b => { b.className = 'touche ' + (etat[b.dataset.k] || ''); });
  $('#mys-clavier').style.display = mys.fini ? 'none' : '';
  $('#mys-fin').style.display = mys.fini ? '' : 'none';
  $('#mys-stats').textContent = `${S.mystere.gagnes} mot${S.mystere.gagnes > 1 ? 's' : ''} trouvé${S.mystere.gagnes > 1 ? 's' : ''} · série : ${S.mystere.serie}`;
}
(function clavierMystere() {
  const r = ['AZERTYUIOP', 'QSDFGHJKLM', 'WXCVBN'];
  $('#mys-clavier').innerHTML = r.map((l, i) => `<div class="rang">${[...l].map(c => `<button class="touche" data-k="${c}">${c}</button>`).join('')}${i === 2 ? '<button class="touche large" data-k="⌫">⌫</button>' : ''}</div>`).join('') +
    '<div class="rang"><button class="btn vert large" id="mys-valider">✓ Valider</button></div>';
  $('#mys-clavier').addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b || !mys || mys.fini) return;
    const k = b.dataset.k; son('toc');
    if (k === '⌫') { if (mys.entree.length > 1) mys.entree = mys.entree.slice(0, -1); }
    else if (mys.entree.length < mys.mot.length) mys.entree += k;
    rendreMystere();
  });
  $('#mys-valider').onclick = validerMystere;
})();
function validerMystere() {
  const e = mys.entree, n = mys.mot.length;
  if (e.length < n) { $('#mys-msg').textContent = `Il faut ${n} lettres. Il en manque ${n - e.length}.`; son('doux'); return; }
  if (e[0] !== mys.mot[0]) { $('#mys-msg').textContent = `Le mot commence par ${mys.mot[0]}.`; return; }
  if (!D.connu(e)) { $('#mys-msg').innerHTML = `Je ne connais pas « ${e} ». Essayez un autre mot, cet essai ne compte pas.`; son('doux'); return; }
  mys.essais.push(e); mys.entree = mys.mot[0];
  if (e === mys.mot) { mys.fini = mys.gagne = true; }
  else if (mys.essais.length >= MY.essaisMax) mys.fini = true;
  else { const c = couleursMystere(e, mys.mot); const b = c.filter(x => x === 'bien').length; $('#mys-msg').innerHTML = `${b} lettre${b > 1 ? 's' : ''} bien placée${b > 1 ? 's' : ''}. Encore ${MY.essaisMax - mys.essais.length} essai${MY.essaisMax - mys.essais.length > 1 ? 's' : ''}.`; son('ok'); }
  if (mys.fini) {
    S.mystere.joues++;
    if (mys.gagne) { S.mystere.gagnes++; S.mystere.serie++; } else S.mystere.serie = 0;
    noterJour();
  }
  if (mys.jour) { S.mystere.jours[mys.jour] = { essais: mys.essais, fini: mys.fini, gagne: mys.gagne }; const c = Object.keys(S.mystere.jours).sort(); while (c.length > 20) delete S.mystere.jours[c.shift()]; }
  sauver(); rendreMystere();
  if (mys.fini) finMystere();
}
function finMystere(deja) {
  const t = mys.gagne ? `${deja ? '✅' : '🎉'} <b>Bravo !</b> Trouvé en ${mys.essais.length} essai${mys.essais.length > 1 ? 's' : ''}.` : `Dommage ! Le mot était <b>${mys.mot}</b>.`;
  $('#mys-msg').innerHTML = t;
  $('#mys-def').innerHTML = `<b>${echap(mys.affiche.toUpperCase())}</b> ${boutonVoix(mys.affiche + '. ' + mys.def)}<br><span class="doux">${echap(mys.def)}</span>`;
  if (!deja) { if (mys.gagne) { confettis(60); son('scrabble'); } else son('doux'); }
  $('#mys-jour').style.display = mys.jour ? 'none' : '';
  $('#mys-autre').textContent = mys.jour ? '🎲 Jouer avec un autre mot' : '🎲 Encore un autre mot';
}
$('#mys-autre').onclick = () => { nouveauMystere('libre'); rendreMystere(); };
$('#mys-jour').onclick = () => { nouveauMystere('jour'); rendreMystere(); };
$('#mys-aide').onclick = () => fenetre(`<h3>Comment jouer ?</h3><p>Trouvez le mot caché en ${MY.essaisMax} essais. La première lettre est donnée.</p>
  <p>Tapez un mot avec le clavier puis touchez <b>Valider</b>. Ensuite les cases changent de couleur :</p>
  <ul class="liste"><li><span><span class="mc bien mini"><span>A</span></span> carré rouge</span><span>bonne lettre, bonne place</span></li><li><span><span class="mc mal mini"><span>A</span></span> rond jaune</span><span>bonne lettre, mauvaise place</span></li><li><span><span class="mc absent mini"><span>A</span></span> gris</span><span>lettre absente</span></li></ul>`, [{ t: 'Compris !', cls: 'plein' }]);

/* ---------- Mots mêlés ---------- */
let mm = null; // { n, grille:[], mots:[{m,aff,cases,trouve,coul}], debut:null, theme }
const COUL_MM = ['#f6c6a8', '#bfe0c6', '#c9d8f2', '#f2d38a', '#e6c3e6', '#f4b6b6', '#b9e2e0', '#dcd0b0', '#cfe6a8', '#f0c4d8'];
function afficherMeles() {
  $('#mm-choix').style.display = ''; $('#mm-jeu').style.display = 'none';
  segMM('#mm-niveau', S.melesNiveau || 'facile');
  const auj1 = THEMES_MELES[Math.abs(M.hashTexte('meles' + auj())) % THEMES_MELES.length];
  $('#mm-jour-sous').textContent = `${auj1.i} ${auj1.t}`;
  $('#mm-themes').innerHTML = THEMES_MELES.map((t, i) => `<button class="tuile-menu" data-mmt="${i}"><span class="ico">${t.i}</span><b>${t.t}</b></button>`).join('');
  $$('[data-mmt]').forEach(b => b.onclick = () => lancerMeles(+b.dataset.mmt, Math.random));
  if (S.meles && S.meles.n && !S.meles.fini) {
    $('#mm-reprendre').innerHTML = `<button class="gros principal" id="mm-rep"><span class="ico">▶</span><span>Reprendre la grille<small>${echap(S.meles.theme)} — ${S.meles.mots.filter(m => m.trouve).length} / ${S.meles.mots.length} mots</small></span></button>`;
    $('#mm-rep').onclick = () => { mm = S.meles; ouvrirMeles(); };
  } else $('#mm-reprendre').innerHTML = '';
}
$('#mm-niveau').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; S.melesNiveau = b.dataset.v; sauver(); segMM('#mm-niveau', b.dataset.v); });
$('#mm-jour').onclick = () => { const i = Math.abs(M.hashTexte('meles' + auj())) % THEMES_MELES.length; lancerMeles(i, M.rng(M.hashTexte('meles-grille' + auj() + (S.melesNiveau || 'facile')))); };
function genererMeles(theme, niveau, r) {
  const facile = niveau !== 'difficile', n = facile ? 8 : 10, combien = facile ? 7 : 10;
  const dirs = facile ? [[0, 1], [1, 0]] : [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]];
  const cands = theme.m.split(/\s+/).filter(w => /^[a-zàâäéèêëîïôöûüùçœ]+$/i.test(w)).map(w => ({ aff: w, m: D.norm(w).replace(/[^A-Z]/g, '') })).filter(x => x.m.length >= 3 && x.m.length <= n);
  for (let essai = 0; essai < 40; essai++) {
    const g = Array(n * n).fill(''), mots = [];
    const liste = melangerTab(cands.slice(), r).slice(0, combien + 4).sort((a, b) => b.m.length - a.m.length);
    for (const w of liste) {
      if (mots.length >= combien) break;
      let place = null;
      for (let t = 0; t < 150 && !place; t++) {
        const [dy, dx] = dirs[Math.floor(r() * dirs.length)];
        const y0 = Math.floor(r() * n), x0 = Math.floor(r() * n), cases = [];
        let ok = true;
        for (let k = 0; k < w.m.length; k++) {
          const y = y0 + dy * k, x = x0 + dx * k;
          if (y < 0 || x < 0 || y >= n || x >= n || (g[y * n + x] && g[y * n + x] !== w.m[k])) { ok = false; break; }
          cases.push(y * n + x);
        }
        if (ok) place = cases;
      }
      if (place) { place.forEach((c, k) => g[c] = w.m[k]); mots.push({ m: w.m, aff: w.aff, cases: place, trouve: false }); }
    }
    if (mots.length >= Math.min(combien, cands.length) - 1) {
      const freq = 'EEEEEEAAAAASSSSIIIIINNNNTTTTRRRRUUUULLLOOODDCCPMMVGFBHQ';
      for (let i = 0; i < g.length; i++) if (!g[i]) g[i] = freq[Math.floor(r() * freq.length)];
      mots.sort((a, b) => a.aff.localeCompare(b.aff, 'fr'));
      mots.forEach((m, i) => m.coul = COUL_MM[i % COUL_MM.length]);
      return { n, grille: g, mots, theme: theme.t, ico: theme.i, debut: null, fini: false, niveau };
    }
  }
  return null;
}
function melangerTab(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function lancerMeles(i, r) {
  mm = genererMeles(THEMES_MELES[i], S.melesNiveau || 'facile', r);
  if (!mm) return;
  S.meles = mm; sauver(); ouvrirMeles();
}
function ouvrirMeles() {
  $('#mm-choix').style.display = 'none'; $('#mm-jeu').style.display = '';
  $('#mm-msg').innerHTML = mm.niveau === 'difficile' ? 'Les mots peuvent être dans tous les sens, même à l\'envers ou en diagonale.' : 'Les mots se lisent de gauche à droite ou de haut en bas.';
  rendreMeles(); window.scrollTo(0, 0);
}
function rendreMeles() {
  $('#mm-titre').textContent = `${mm.ico} ${mm.theme}`;
  const g = $('#mm-grille'); g.style.gridTemplateColumns = `repeat(${mm.n},1fr)`;
  const coul = {};
  mm.mots.forEach(m => { if (m.trouve) m.cases.forEach(c => (coul[c] = coul[c] || []).push(m.coul)); });
  g.innerHTML = mm.grille.map((l, i) => {
    const c = coul[i], st = c ? (c.length > 1 ? `background:linear-gradient(135deg,${c[0]} 50%,${c[1]} 50%)` : `background:${c[0]}`) : '';
    return `<div class="ml${mm.debut === i ? ' debut' : ''}${c ? ' trouvee' : ''}" data-i="${i}" style="${st}">${l}</div>`;
  }).join('');
  $('#mm-liste').innerHTML = mm.mots.map(m => `<li class="${m.trouve ? 'barre' : ''}" style="${m.trouve ? 'background:' + m.coul : ''}">${echap(m.aff)}</li>`).join('');
  const t = mm.mots.filter(m => m.trouve).length;
  $('#mm-compte').textContent = `${t} / ${mm.mots.length}`;
}
(function interactionMeles() {
  const g = $('#mm-grille'); let appui = null;
  const caseSous = e => { const el = document.elementFromPoint(e.clientX, e.clientY); return el && el.closest('.ml') ? +el.closest('.ml').dataset.i : null; };
  g.addEventListener('pointerdown', e => { appui = caseSous(e); if (appui != null) { try { g.releasePointerCapture(e.pointerId); } catch (x) {} } });
  g.addEventListener('pointerup', e => {
    const fin = caseSous(e); if (appui == null || fin == null || !mm || mm.fini) { appui = null; return; }
    if (fin !== appui) { essayerMeles(appui, fin); appui = null; return; }
    appui = null;
    if (mm.debut == null) { mm.debut = fin; son('toc'); $('#mm-msg').textContent = 'Touchez maintenant la dernière lettre du mot.'; }
    else if (mm.debut === fin) { mm.debut = null; $('#mm-msg').textContent = 'Touchez la première lettre d\'un mot.'; }
    else essayerMeles(mm.debut, fin);
    rendreMeles();
  });
})();
function essayerMeles(a, b) {
  const n = mm.n, ya = Math.floor(a / n), xa = a % n, yb = Math.floor(b / n), xb = b % n;
  const dy = Math.sign(yb - ya), dx = Math.sign(xb - xa), long = Math.max(Math.abs(yb - ya), Math.abs(xb - xa)) + 1;
  mm.debut = null;
  if (!(ya === yb || xa === xb || Math.abs(yb - ya) === Math.abs(xb - xa))) { $('#mm-msg').textContent = 'Les deux lettres doivent être sur la même ligne, colonne ou diagonale.'; son('doux'); rendreMeles(); return; }
  const cases = []; for (let k = 0; k < long; k++) cases.push((ya + dy * k) * n + xa + dx * k);
  const cle = cases.join(','), inv = cases.slice().reverse().join(',');
  const m = mm.mots.find(w => !w.trouve && (w.cases.join(',') === cle || w.cases.join(',') === inv));
  if (m) {
    m.trouve = true; son('ok');
    const reste = mm.mots.filter(w => !w.trouve).length;
    $('#mm-msg').innerHTML = `${BRAVO[Math.floor(Math.random() * BRAVO.length)]} <b>${echap(m.aff)}</b>` + (reste ? ` — encore ${reste} mot${reste > 1 ? 's' : ''}.` : '');
    if (!reste) {
      mm.fini = true; S.stats.meles = (S.stats.meles || 0) + 1; noterJour(); confettis(70); son('scrabble');
      setTimeout(() => fenetre(`<h3>🎉 Bravo !</h3><p>Vous avez trouvé les ${mm.mots.length} mots du thème « ${echap(mm.theme)} ».</p>`, [{ t: 'Une autre grille', cls: 'plein', f: afficherMeles }, { t: 'Regarder la grille' }]), 700);
    }
  } else {
    const mot = cases.map(c => mm.grille[c]).join('');
    $('#mm-msg').innerHTML = `« ${mot} » n'est pas dans la liste. Essayez encore !`; son('doux');
  }
  sauver(); rendreMeles();
}
$('#mm-indice').onclick = () => {
  const m = mm.mots.find(w => !w.trouve); if (!m) return;
  mm.debut = m.cases[0]; rendreMeles();
  $('#mm-msg').innerHTML = `💡 Le mot <b>${echap(m.aff)}</b> commence par la lettre entourée. Touchez sa dernière lettre.`;
};
$('#mm-retour').onclick = () => afficherMeles();

/* ---------- Le Grand Quiz ---------- */
const THEMES_QZ = [
  { k: 'histoire', n: 'Histoire', i: '🏰', c: '#d9902b' },
  { k: 'geographie', n: 'Géographie', i: '🌍', c: '#2f7fc1' },
  { k: 'arts', n: 'Arts et lettres', i: '🎨', c: '#8a5cc2' },
  { k: 'nature', n: 'Nature et cuisine', i: '🌿', c: '#3c9a5f' },
  { k: 'annees', n: 'Années 60-80', i: '📺', c: '#d6578f' },
  { k: 'chanson', n: 'Chanson française', i: '🎤', c: '#c8323a' },
];
const QZ = (() => {
  const res = {};
  for (const t of THEMES_QZ) {
    res[t.k] = { facile: [], difficile: [] }; let niv = 'facile';
    String((window.QUIZ_TEXTE || {})[t.k] || '').split('\n').forEach(l => {
      if (!l || l.startsWith('# ')) return;
      if (l.startsWith('## ')) { niv = l.slice(3).trim(); return; }
      const p = l.split('|'); if (p.length === 6 && res[t.k][niv]) res[t.k][niv].push({ q: p[0], r: p.slice(1, 5), e: p[5] });
    });
  }
  return res;
})();
let QG = null;   // partie de quiz ouverte : { mode, niveau, noms, coups:[{t,i,ok}], id?, moi? }
let qzQuestion = null; // { t, i, ordre, rep }
function etatQuiz(g) {
  const n = g.noms.length, parts = g.noms.map(() => new Set()), pos = g.noms.map(() => 0), cpt = g.noms.map(() => [0, 0, 0, 0, 0, 0]);
  let tour = 0, fini = false, gagnant = -1;
  const suivant = () => { if (n > 1) tour = (tour + 1) % n; };
  for (const c of g.coups) {
    if (fini) break;
    if (!g.plateau) {
      if (c.ok) { parts[tour].add(c.t); if (parts[tour].size === 6) { fini = true; gagnant = tour; } }
      else suivant();
      continue;
    }
    // version plateau
    if (c.f) { if (c.ok) { fini = true; gagnant = tour; } else suivant(); continue; }
    pos[tour] = c.p;
    if (c.r) continue;                     // case « Rejouez »
    if (c.ok) { const k = CASES_QZ[c.p]; if (k.cam && k.t === c.t) parts[tour].add(c.t); else if (++cpt[tour][c.t] >= 3) parts[tour].add(c.t); }
    else suivant();
  }
  return { parts, tour, fini, gagnant, pos, cpt };
}
/* Plateau : 24 cases autour d'un carré de 7 × 7. Une case « camembert » toutes les 4, puis une couleur, « Rejouez », une couleur. */
const NB_CASES = 24;
const CASES_QZ = Array.from({ length: NB_CASES }, (x, p) => {
  const s = Math.floor(p / 4), o = p % 4;
  if (o === 0) return { t: s, cam: true };
  if (o === 2) return { rejouer: true };
  return { t: (s + (o === 1 ? 2 : 4)) % 6 };
});
function coordCase(p) { // ligne, colonne dans la grille 7 × 7
  if (p < 7) return [0, p];
  if (p < 13) return [p - 6, 6];
  if (p < 19) return [6, 18 - p];
  return [24 - p, 0];
}
window.__qz = () => qzQuestion;
let qzDe = null; // { d, cibles:[p1,p2] } : dé lancé, en attente du choix de la case
const qzCodeCoups = (l, g) => g && g.plateau ? JSON.stringify(l) : l.map(c => c.t + '.' + c.i + '.' + (c.ok ? 1 : 0)).join(',');
const qzDecode = (s, plateau) => plateau ? (() => { try { return JSON.parse(s || '[]'); } catch (e) { return []; } })() : (s || '').split(',').filter(Boolean).map(x => { const [t, i, ok] = x.split('.'); return { t: +t, i: +i, ok: ok === '1' }; });
function camembert(parts, taille = 34) {
  const r = taille / 2, seg = THEMES_QZ.map((t, k) => {
    const a0 = (k / 6) * 2 * Math.PI - Math.PI / 2, a1 = ((k + 1) / 6) * 2 * Math.PI - Math.PI / 2;
    const x0 = r + r * Math.cos(a0), y0 = r + r * Math.sin(a0), x1 = r + r * Math.cos(a1), y1 = r + r * Math.sin(a1);
    return `<path d="M${r},${r} L${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 0 1 ${x1.toFixed(2)},${y1.toFixed(2)} Z" fill="${parts.has(k) ? t.c : 'rgba(0,0,0,.08)'}" stroke="#fff" stroke-width="1.5"/>`;
  }).join('');
  return `<svg class="camembert" width="${taille}" height="${taille}" viewBox="0 0 ${taille} ${taille}">${seg}</svg>`;
}
function afficherQuiz() {
  if (!S.quiz) S.quiz = { niveau: 'facile', vus: {}, record: 0, gagnees: 0, ligne: {} };
  $('#qz-choix').style.display = ''; $('#qz-jeu').style.display = 'none';
  segMM('#qz-niveau', S.quiz.niveau); segMM('#qz-version', S.quiz.plateau ? '1' : '0');
  const loc = S.quiz.partie;
  let h = '';
  if (loc && !etatQuiz(loc).fini) h += `<button class="gros principal" data-qzrep="loc"><span class="ico">▶</span><span>Reprendre la partie<small>${loc.mode === 'solo' ? 'Seule' : loc.noms.map(echap).join(', ')}</small></span></button>`;
  for (const g of Object.values(S.quiz.ligne).sort((a, b) => (b.maj || 0) - (a.maj || 0))) {
    const e = etatQuiz(g), autres = g.noms.filter((x, i) => i !== g.moi).map(nomAff).join(', ');
    const etat = e.fini ? 'terminée' : (e.tour === g.moi ? '<span class="pastille">à vous !</span>' : (g.noms[e.tour] === '?' ? 'amie attendue' : 'en attente'));
    h += `<button class="gros" data-qzrep="${echap(g.id)}"><span class="ico">💌</span><span style="flex:1"><span class="partie-dist"><span>avec ${echap(autres)}</span><span class="doux">${etat}</span></span><small>${g.noms.map((x, i) => camembert(e.parts[i], 22)).join(' ')} · code ${echap(g.id)}</small></span></button>`;
  }
  $('#qz-reprendre').innerHTML = h;
  $$('[data-qzrep]').forEach(b => b.onclick = () => ouvrirQuiz(b.dataset.qzrep === 'loc' ? S.quiz.partie : S.quiz.ligne[b.dataset.qzrep]));
  $('#qz-sous-solo').textContent = S.quiz.record ? `Votre record : les 6 parts en ${S.quiz.record} questions` : 'Gagnez les 6 parts du camembert';
  if (EN_LIGNE) synchroQuiz().then(n => { if (n && ecranActuel === 'quiz' && $('#qz-choix').style.display !== 'none') afficherQuiz(); });
}
$('#qz-version').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; S.quiz.plateau = b.dataset.v === '1'; sauver(); segMM('#qz-version', b.dataset.v); });
$('#qz-niveau').addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (!b) return; S.quiz.niveau = b.dataset.v; sauver(); segMM('#qz-niveau', b.dataset.v); });
$('#qz-solo').onclick = () => { S.quiz.partie = { mode: 'solo', niveau: S.quiz.niveau, plateau: !!S.quiz.plateau, noms: [S.nom], coups: [] }; sauver(); ouvrirQuiz(S.quiz.partie); };
$('#qz-local').onclick = () => {
  const w = fenetre(`<h3>Qui joue ?</h3><p class="doux">De 2 à 4 joueuses, chacune à son tour sur ce téléphone.</p>
    <input type="text" class="qz-nom" maxlength="20" value="${echap(S.nom)}"><input type="text" class="qz-nom" maxlength="20" placeholder="Deuxième joueuse">
    <input type="text" class="qz-nom" maxlength="20" placeholder="Troisième (facultatif)"><input type="text" class="qz-nom" maxlength="20" placeholder="Quatrième (facultatif)">`, [
    { t: 'Commencer', cls: 'plein', garder: true, f: () => {
      const noms = $$('.qz-nom').map(x => x.value.trim()).filter(Boolean);
      if (noms.length < 2) { $$('.qz-nom')[1].focus(); return; }
      fermer(); S.quiz.partie = { mode: 'local', niveau: S.quiz.niveau, plateau: !!S.quiz.plateau, noms, coups: [] }; sauver(); ouvrirQuiz(S.quiz.partie);
    } }, { t: 'Annuler' }]);
  setTimeout(() => w.querySelectorAll('input')[1].focus(), 200);
};
function ouvrirQuiz(g) {
  QG = g; qzQuestion = null;
  $('#qz-choix').style.display = 'none'; $('#qz-jeu').style.display = '';
  rendreQuiz(); window.scrollTo(0, 0);
}
function quiPeutJouer(e) { return QG.mode !== 'ligne' || e.tour === QG.moi; }
function rendreQuiz() {
  const g = QG, e = etatQuiz(g);
  $('#qz-joueurs').innerHTML = g.noms.map((n, i) => `<div class="qz-j${!e.fini && e.tour === i && g.noms.length > 1 ? ' actif' : ''}">${camembert(e.parts[i], 40)}<span>${g.mode === 'ligne' && i === g.moi ? 'Vous' : echap(nomAff(n))}</span></div>`).join('');
  const z = $('#qz-zone');
  if (e.fini) {
    const solo = g.mode === 'solo', nb = g.coups.filter(c => !c.r).length;
    z.innerHTML = `<div class="carte qz-fin"><div style="font-size:3rem">🏆</div><h3>${solo ? (g.plateau ? `Bravo, partie gagnée en ${nb} questions !` : `Bravo, les 6 parts en ${nb} questions !`) : `${g.mode === 'ligne' && e.gagnant === g.moi ? 'Bravo, vous avez gagné !' : echap(nomAff(g.noms[e.gagnant])) + ' a gagné !'}`}</h3>
      <p class="doux">${nb} questions posées dans cette partie.</p><button class="btn plein large" id="qz-rejouer">Rejouer</button></div>`;
    $('#qz-rejouer').onclick = () => { if (g.mode === 'ligne') afficherQuiz(); else { S.quiz.partie = { mode: g.mode, niveau: S.quiz.niveau, plateau: !!g.plateau, noms: g.noms, coups: [] }; sauver(); ouvrirQuiz(S.quiz.partie); } };
    if (!g.finCompte) { g.finCompte = 1; if (g.mode === 'solo' && !g.plateau) { S.quiz.record = S.quiz.record ? Math.min(S.quiz.record, nb) : nb; } if (g.mode !== 'local' && (g.mode === 'solo' || e.gagnant === g.moi)) { S.quiz.gagnees++; confettis(80); son('scrabble'); } sauver(); }
    return;
  }
  if (qzQuestion) return rendreQuestion();
  if (g.plateau) return rendrePlateau(e);
  const nom = nomAff(g.noms[e.tour]);
  if (!quiPeutJouer(e)) {
    const dernier = g.coups.slice(-4).map(c => `<li><span>${THEMES_QZ[c.t].i} ${THEMES_QZ[c.t].n}</span><span>${c.ok ? '✅ bonne réponse' : '❌ raté'}</span></li>`).join('');
    z.innerHTML = `<div class="message">${g.noms[e.tour] === '?' ? `Une amie n'a pas encore rejoint la partie. Code : <b>${echap(g.id)}</b>` : `C'est au tour de <b>${echap(nom)}</b>. Sa réponse s'affichera ici toute seule.`}</div>${dernier ? `<div class="carte"><b>Derniers coups</b><ul class="liste">${dernier}</ul></div>` : ''}`;
    return;
  }
  const libelle = g.mode === 'local' ? `<b>${echap(nom)}</b>, choisissez un thème` : 'Choisissez un thème';
  z.innerHTML = `<div class="message">${libelle}<br><span class="doux">Bonne réponse : vous gagnez la part et rejouez.</span></div><div class="qz-themes">` +
    THEMES_QZ.map((t, k) => { const a = e.parts[e.tour].has(k); return `<button class="qz-theme${a ? ' acquis' : ''}" data-qzt="${k}" style="--c:${t.c}" ${a ? 'disabled' : ''}><span class="ico">${t.i}</span><b>${t.n}</b>${a ? '<small>✓ gagnée</small>' : ''}</button>`; }).join('') + '</div>';
  $$('[data-qzt]').forEach(b => b.onclick = () => poserQuestion(+b.dataset.qzt));
}
function poserQuestion(t, extra) {
  const th = THEMES_QZ[t], niv = QG.niveau, pool = QZ[th.k][niv];
  const cle = th.k + '-' + niv, vus = S.quiz.vus[cle] = S.quiz.vus[cle] || [];
  const dejaPartie = new Set(QG.coups.filter(c => c.t === t).map(c => c.i));
  let libres = pool.map((q, i) => i).filter(i => !vus.includes(i) && !dejaPartie.has(i));
  if (!libres.length) { S.quiz.vus[cle] = []; libres = pool.map((q, i) => i).filter(i => !dejaPartie.has(i)); }
  const i = libres[Math.floor(Math.random() * libres.length)];
  const r = M.rng(M.hashTexte(pool[i].q));
  const ordre = melangerTab([0, 1, 2, 3], r);
  qzQuestion = { t, i, ordre, rep: null, extra: extra || null };
  son('toc'); rendreQuestion();
}
function rendreQuestion() {
  const qq = qzQuestion, th = THEMES_QZ[qq.t], q = QZ[th.k][QG.niveau][qq.i];
  const fait = qq.rep != null;
  $('#qz-zone').innerHTML = `<div class="qz-carte" style="--c:${th.c}"><div class="qz-tete">${th.i} ${th.n}${qq.extra && qq.extra.f ? ' — 🏆 question finale' : (qq.extra && CASES_QZ[qq.extra.p] && CASES_QZ[qq.extra.p].cam && !etatQuiz(QG).parts[etatQuiz(QG).tour].has(qq.t) && qq.rep == null ? ' — 🧀 case camembert' : '')}</div>
    <p class="qz-q">${echap(q.q)} ${boutonVoix(q.q + ' Réponses possibles : ' + qq.ordre.map(k => q.r[k]).join(', ') + '.')}</p>
    <div class="qz-reps">${qq.ordre.map((k, n) => `<button class="qz-rep${fait ? (k === 0 ? ' juste' : (n === qq.rep ? ' faux' : ' eteint')) : ''}" data-qzr="${n}" ${fait ? 'disabled' : ''}>${echap(q.r[k])}</button>`).join('')}</div>
    ${fait ? `<div class="qz-expli"><b>${qq.ordre[qq.rep] === 0 ? '✅ Bonne réponse !' : '❌ Ce n\'était pas ça…'}</b> ${echap(q.e)} ${boutonVoix(q.e)}${progresPart(qq)}</div><button class="btn plein large" id="qz-suite">Continuer</button>` : ''}</div>`;
  if (!fait) $$('[data-qzr]').forEach(b => b.onclick = () => repondre(+b.dataset.qzr));
  else $('#qz-suite').onclick = () => { qzQuestion = null; rendreQuiz(); window.scrollTo(0, 0); };
}
function progresPart(qq) {
  if (!QG.plateau || !qq.extra || qq.extra.f || qq.ordre[qq.rep] !== 0) return '';
  const g = Object.assign({}, QG, { coups: QG.coups.slice(0, -1) }), avant = etatQuiz(g), apres = etatQuiz(QG), j = avant.tour, th = THEMES_QZ[qq.t];
  if (!avant.parts[j].has(qq.t) && apres.parts[j].has(qq.t)) return `<div class="qz-part">🧀 Part « ${th.n} » gagnée !</div>`;
  if (avant.parts[j].has(qq.t)) return '';
  const reste = 3 - apres.cpt[j][qq.t];
  return `<div class="doux" style="margin-top:6px">Encore ${reste} bonne${reste > 1 ? 's' : ''} réponse${reste > 1 ? 's' : ''} en ${th.n} pour la part (ou sa case 🧀).</div>`;
}
function repondre(n) {
  const qq = qzQuestion; if (qq.rep != null) return;
  qq.rep = n; const ok = qq.ordre[n] === 0;
  const cle = THEMES_QZ[qq.t].k + '-' + QG.niveau; (S.quiz.vus[cle] = S.quiz.vus[cle] || []).push(qq.i);
  QG.coups.push(Object.assign({}, qq.extra || {}, { t: qq.t, i: qq.i, ok }));
  son(ok ? 'ok' : 'doux'); noterJour(); sauver();
  if (QG.mode === 'ligne') pousserQuiz(QG);
  rendreQuestion();
  if (ok && etatQuiz(QG).fini) setTimeout(() => { qzQuestion = null; rendreQuiz(); }, 2500);
}
$('#qz-retour').onclick = () => { qzQuestion = null; qzDe = null; afficherQuiz(); };
function rendrePlateau(e) {
  const g = QG, z = $('#qz-zone'), moiPeut = quiPeutJouer(e), nom = nomAff(g.noms[e.tour]);
  const pions = {};
  e.pos.forEach((p, i) => (pions[p] = pions[p] || []).push(i));
  const COUL_PIONS = ['#1f5d8c', '#e2731b', '#2f2f2f', '#c2185b'];
  let cases = '';
  for (let p = 0; p < NB_CASES; p++) {
    const c = CASES_QZ[p], [r, col] = coordCase(p), th = c.t != null ? THEMES_QZ[c.t] : null;
    const cible = qzDe && moiPeut && qzDe.cibles.includes(p);
    const contenu = c.rejouer ? '🎲' : (c.cam ? '🧀' : th.i);
    const ps = (pions[p] || []).map(i => `<span class="pion" style="background:${COUL_PIONS[i]}">${echap(nomAff(g.noms[i]))[0] || '?'}</span>`).join('');
    cases += `<div class="qc${c.cam ? ' cam' : ''}${c.rejouer ? ' rej' : ''}${cible ? ' cible' : ''}" data-qc="${p}" style="grid-row:${r + 1};grid-column:${col + 1};${th ? '--c:' + th.c : ''}"><span class="qc-i">${contenu}</span>${ps ? `<span class="pions">${ps}</span>` : ''}</div>`;
  }
  let centre = `<div class="qz-centre"><div class="qz-legende">` + g.noms.map((n, i) => `<div class="${e.tour === i ? 'actif' : ''}"><span class="pion" style="background:${COUL_PIONS[i]}">${echap(nomAff(n))[0] || '?'}</span>${camembert(e.parts[i], 44)}</div>`).join('') + '</div>';
  const six = e.parts[e.tour].size === 6;
  if (!moiPeut) centre += `<p>${g.noms[e.tour] === '?' ? `Une amie n'a pas encore rejoint.<br>Code : <b>${echap(g.id)}</b>` : `Au tour de <b>${echap(nom)}</b>.<br><span class="doux">Son coup s'affichera tout seul.</span>`}</p>`;
  else if (six) centre += `<p><b>${g.mode === 'local' ? echap(nom) + ', vous avez' : 'Vous avez'} les 6 parts !</b><br>Répondez juste à la question finale pour gagner.</p><button class="btn plein" id="qz-finale">🏆 Question finale</button>`;
  else if (!qzDe) centre += `<p>${g.mode === 'local' ? `À <b>${echap(nom)}</b> de jouer` : 'À vous de jouer'}</p><button class="btn plein de-btn" id="qz-lancer">🎲 Lancer le dé</button>`;
  else centre += `<div class="de-face">${'⚀⚁⚂⚃⚄⚅'[qzDe.d - 1]}</div><p>Vous avancez de <b>${qzDe.d}</b>.<br>Touchez une des cases qui clignotent.</p>`;
  centre += '</div>';
  z.innerHTML = `<div class="qz-plateau">${cases}${centre}</div><p class="doux qz-aide-pl">Pour gagner une part : bonne réponse sur sa case 🧀, ou 3 bonnes réponses dans sa couleur. 🎲 = rejouez.</p>`;
  if ($('#qz-lancer')) $('#qz-lancer').onclick = lancerDe;
  if ($('#qz-finale')) $('#qz-finale').onclick = () => { const t = Math.floor(Math.random() * 6); poserQuestion(t, { f: 1 }); };
  $$('.qc.cible').forEach(el => el.onclick = () => choisirCase(+el.dataset.qc));
}
function lancerDe() {
  const e = etatQuiz(QG), d = 1 + Math.floor(Math.random() * 6), p = e.pos[e.tour];
  son('toc');
  // petite animation du dé
  let n = 0; const b = $('#qz-lancer'); b.disabled = true;
  const anim = setInterval(() => { b.textContent = '⚀⚁⚂⚃⚄⚅'[Math.floor(Math.random() * 6)]; if (++n > 7) { clearInterval(anim); qzDe = { d, cibles: [...new Set([(p + d) % NB_CASES, (p - d + NB_CASES) % NB_CASES])] }; rendreQuiz(); } }, 90);
}
function choisirCase(p) {
  const d = qzDe.d; qzDe = null;
  const c = CASES_QZ[p];
  if (c.rejouer) { QG.coups.push({ d, p, r: 1 }); son('ok'); sauver(); if (QG.mode === 'ligne') pousserQuiz(QG); rendreQuiz(); return; }
  poserQuestion(c.t, { d, p });
}
/* Quiz en ligne : même base que les parties à distance (parties/{code}, jeu: 'quiz') */
function enregQuiz(g) {
  const e = etatQuiz(g), d = g.coups.length ? g.coups.length - 1 : -1;
  let dernier = -1; if (g.coups.length) { const avant = etatQuiz(Object.assign({}, g, { coups: g.coups.slice(0, -1) })); dernier = avant.tour; }
  return { jeu: 'quiz', v: 1, niveau: g.niveau, noms: g.noms, coups: qzCodeCoups(g.coups, g), plateau: g.plateau ? 1 : 0, nb: g.coups.length, dernier, tour: e.fini ? -1 : e.tour, maj: Date.now() };
}
function suivreQuiz(g) {
  if (!A || !A.suivrePartie || !EN_LIGNE) return;
  try { A.suivrePartie(FIREBASE_URL, g.id, g.moi, g.noms.filter((x, i) => i !== g.moi && x !== '?').join(', ') || 'Votre amie', g.coups.length, S.reglages.notifs ? 1 : 0); } catch (e) {}
}
async function pousserQuiz(g) {
  g.maj = Date.now(); g.aEnvoyer = true; sauver();
  try {
    const r = await fbLire(g.id);
    if (r && r.noms) g.noms = g.noms.map((n, i) => n === '?' ? r.noms[i] : n);
    await fbEcrire(g.id, enregQuiz(g), r ? 'PATCH' : 'PUT');
    g.aEnvoyer = false; sauver(); suivreQuiz(g); return true;
  } catch (e) { return false; }
}
async function synchroQuiz() {
  if (!EN_LIGNE || !S.quiz) return 0;
  let n = 0;
  for (const g of Object.values(S.quiz.ligne)) {
    if (g.aEnvoyer) { if (await pousserQuiz(g)) n++; continue; }
    let r; try { r = await fbLire(g.id); } catch (e) { break; }
    if (!r) continue;
    const avant = g.noms.join('|');
    if (r.noms) g.noms = r.noms.map((x, i) => (x === '?' && g.noms[i] !== '?') ? g.noms[i] : x);
    if ((r.nb || 0) > g.coups.length) { g.coups = qzDecode(r.coups, r.plateau); g.maj = Date.now(); n++; }
    else if (g.noms.join('|') !== avant) n++;
    suivreQuiz(g);
  }
  if (n) sauver();
  return n;
}
async function rafraichirQuiz() {
  const n = await synchroQuiz(); if (!n) return;
  if (ecranActuel === 'accueil') afficherAccueil();
  else if (ecranActuel === 'quiz') { if (QG && QG.mode === 'ligne' && $('#qz-jeu').style.display !== 'none') { if (!qzQuestion) { rendreQuiz(); son('ok'); } } else afficherQuiz(); }
}
if (EN_LIGNE) { setInterval(() => { if (!document.hidden) rafraichirQuiz(); }, 20000); document.addEventListener('visibilitychange', () => { if (!document.hidden) rafraichirQuiz(); }); }
$('#qz-ligne').onclick = () => {
  if (!EN_LIGNE) { fenetre('<h3>Pas disponible</h3><p>Le jeu à distance n\'est pas activé.</p>', [{ t: 'D\'accord' }]); return; }
  fenetre('<h3>Combien serez-vous ?</h3><p class="doux">En vous comptant.</p>', [
    { t: '👭 À deux', cls: 'plein', f: () => creerQuizLigne(2) }, { t: '👩‍👩‍👧 À trois', f: () => creerQuizLigne(3) }, { t: '👩‍👩‍👧‍👧 À quatre', f: () => creerQuizLigne(4) }, { t: 'Annuler' }]);
};
async function creerQuizLigne(n) {
  fenetre('<h3>Création de la partie…</h3><p class="doux">Un instant.</p>', [], { fermable: false });
  try {
    let code = '';
    for (let i = 0; i < 6 && !code; i++) { const c = MOTS_CODE[Math.floor(Math.random() * MOTS_CODE.length)] + '-' + (10 + Math.floor(Math.random() * 90)); if ((await fbLire(c)) === null) code = c; }
    if (!code) throw 0;
    const g = { id: code, mode: 'ligne', niveau: S.quiz.niveau, plateau: !!S.quiz.plateau, noms: [S.nom].concat(Array(n - 1).fill('?')), coups: [], moi: 0, maj: Date.now() };
    await fbEcrire(code, enregQuiz(g));
    S.quiz.ligne[code] = g; sauver(); suivreQuiz(g);
    if (A && A.demanderNotifications && S.reglages.notifs) try { A.demanderNotifications(); } catch (e) {}
    fermer();
    const texte = `🧀 Viens jouer au Grand Quiz avec moi dans Lettres !\n\nDans le jeu, touche « Avec une amie », puis « Rejoindre une partie », et tape ce code :\n\n${code}`;
    fenetre(`<div class="doux" style="text-align:center">Votre partie de quiz est prête !</div><div class="code-partie">${echap(code)}</div><p style="text-align:center">Donnez ce code à ${n > 2 ? 'vos amies' : 'votre amie'} : dans Lettres, « Avec une amie » › « Rejoindre une partie ».</p>`, [
      { t: '📤 Envoyer le code par WhatsApp ou SMS', cls: 'vert', f: async () => { await partager(texte); ouvrirQuiz(g); } },
      { t: 'Commencer à jouer', f: () => ouvrirQuiz(g) }]);
  } catch (e) { fermer(); fenetre('<h3>Pas de connexion</h3><p>Il faut Internet pour créer une partie à distance.</p>', [{ t: 'D\'accord' }]); }
}
async function rejoindreQuiz(code, r) {
  if (!S.quiz) S.quiz = { niveau: 'facile', vus: {}, record: 0, gagnees: 0, ligne: {} };
  let moi = r.noms.indexOf(S.nom);
  for (let essai = 0; essai < 3 && moi < 0; essai++) {
    const k = r.noms.indexOf('?'); if (k < 0) break;
    try { await fetch(`${FIREBASE_URL}/parties/${encodeURIComponent(code)}/noms/${k}.json`, { method: 'PUT', body: JSON.stringify(S.nom) }); r = await fbLire(code); } catch (e) { r.noms[k] = S.nom; }
    if (r.noms[k] === S.nom) moi = k;
  }
  if (moi < 0) { fenetre(`<h3>Partie complète</h3><p>Cette partie a déjà ses ${r.noms.length} joueuses.</p>`, [{ t: 'D\'accord' }]); return; }
  const g = { id: code, mode: 'ligne', niveau: r.niveau || 'facile', noms: r.noms.slice(), coups: qzDecode(r.coups, r.plateau), plateau: !!r.plateau, moi, maj: Date.now() };
  S.quiz.ligne[code] = g; sauver(); suivreQuiz(g);
  if (A && A.demanderNotifications && S.reglages.notifs) try { A.demanderNotifications(); } catch (e) {}
  fermer(); son('ok'); aller('quiz'); ouvrirQuiz(g);
}

demarrer();
})();
