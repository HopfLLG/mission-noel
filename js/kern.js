// Helfer, Spielstand, Töne, Schnee
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const rich = (s) => String(s ?? '');
function h(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) e.append(k.nodeType ? k : document.createTextNode(k));
  return e;
}
const mix = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const zahl = (n) => Number(n).toLocaleString('de-DE');
const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------- Spielstand (nur auf dem Gerät)
const KEY = 'mission-noel-10a';
let S = laden();
function laden() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { extra: {}, kl: {}, ...s }; } catch { /* neu */ } return leer(true); }
function leer(ton) { return { v: 1, n: null, g: 0, start: 0, id: null, song: null, best: {}, rs: {}, extra: {}, kl: {}, hid: [], witz: 0, ton }; }
function sichern() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* privater Modus */ } }
const summe = () => Object.values(S.best).reduce((a, b) => a + b.pts, 0) + S.hid.length * 50 + [...Object.values(S.extra), ...Object.values(S.kl)].reduce((a, b) => a + b, 0);
const rang = (p = summe()) => [...RAENGE].reverse().find((r) => p >= r[0]);
function kopf() { $('#punkte').innerHTML = S.n ? `<b>${zahl(summe())}</b> Punkte` : ''; $('#ton').textContent = S.ton ? '🔔' : '🔕'; $('#ton').setAttribute('aria-pressed', S.ton); melden(); }
// Stand an den Beamer melden (siehe live.js); ohne Verbindung passiert nichts
let LIVE = null, meldeUhr = null;
function melden(ms = 300) {
  clearTimeout(meldeUhr);
  meldeUhr = setTimeout(() => { if (LIVE && S.n) LIVE.sende({ t: 's', id: S.id, n: S.n, g: S.g, l: SONGS.findIndex((s) => s.id === S.song), p: Math.min(8750, summe()), f: SPIELE.map((s) => S.best[s.id]?.stars || 0), z: S.best.finale ? 1 : 0 }); }, ms);
}

// ---------------------------------------------------------------- Töne
let ac = null;
function note(f, t, d = .16, typ = 'triangle', vol = .09) {
  const o = ac.createOscillator(), g = ac.createGain(); o.type = typ; o.frequency.value = f;
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .02);
}
const N = { G4: 392, C5: 523, D5: 587, E5: 659, F5: 698, G5: 784, A5: 880 };
// „Jingle Bells“ (J. Pierpont, 1857, gemeinfrei)
const JINGLE = [['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', .5], ['E5', 4]];
const JINGLE2 = [['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', .5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', .5], ['E5', .5], ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4]];
function ton(k) {
  if (!S.ton) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime + .01;
    if (k === 'ok') { note(784, t); note(1047, t + .08); } else if (k === 'bad') { note(196, t, .2, 'sawtooth', .05); note(147, t + .1, .25, 'sawtooth', .05); }
    else if (k === 'tick') note(1200, t, .05); else if (k === 'platsch') { for (let i = 0; i < 6; i++) note(700 - i * 90, t + i * .035, .09, 'sine', .08); } else if (k === 'hopp') { note(420, t, .08, 'sine'); note(640, t + .06, .1, 'sine'); }
    else if (k === 'knall') { const n = ac.createBufferSource(), b = ac.createBuffer(1, 6000, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < 6000; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / 6000) ** 3 * .35; n.buffer = b; n.connect(ac.destination); n.start(t); }
    else if (k === 'jingle' || k === 'lied') { let x = t; for (const [n, l] of k === 'lied' ? [...JINGLE, ...JINGLE2] : JINGLE) { note(N[n], x, .16 * l + .1, 'triangle', .08); note(N[n] * 2, x, .1, 'sine', .025); x += .16 * l; } }
  } catch { /* ohne Ton weiter */ }
}

// ---------------------------------------------------------------- Schnee, Konfetti, Meldungen
(function schnee() {
  const c = $('#schnee'), g = c.getContext('2d'); let W, H, f;
  const gr = () => { W = c.width = innerWidth; H = c.height = innerHeight; f = Array.from({ length: Math.min(90, Math.round(W / 9)) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.4 + .8, v: Math.random() * .7 + .25, w: Math.random() * 6 })); mal(); };
  const mal = () => { g.clearRect(0, 0, W, H); g.fillStyle = 'rgba(255,255,255,.75)'; for (const p of f) { g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); } };
  addEventListener('resize', gr); gr();
  if (ruhig) return;
  (function tick(t) { if (!document.hidden) { for (const p of f) { p.y += p.v; p.x += Math.sin(t / 1400 + p.w) * .3; if (p.y > H + 4) { p.y = -4; p.x = Math.random() * W; } } mal(); } requestAnimationFrame(tick); })(0);
})();
function konfetti(n = 110) {
  if (ruhig) return;
  const c = h('canvas', { class: 'konfetti' }); document.body.append(c);
  const W = c.width = innerWidth, H = c.height = innerHeight, g = c.getContext('2d'), col = ['#d7263d', '#ffc857', '#2a9d8f', '#ffffff', '#6cc3f5'];
  const ps = Array.from({ length: n }, () => ({ x: W / 2, y: H * .4, vx: (Math.random() - .5) * 16, vy: -Math.random() * 15 - 3, r: Math.random() * 7 + 4, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: pick(col) }));
  let i = 0; (function tick() { g.clearRect(0, 0, W, H); for (const p of ps) { p.vy += .35; p.x += p.vx; p.y += p.vy; p.a += p.va; g.save(); g.translate(p.x, p.y); g.rotate(p.a); g.fillStyle = p.c; g.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); g.restore(); } if (++i < 150) requestAnimationFrame(tick); else c.remove(); })();
}
function toast(html, kl = '') { const t = h('div', { class: 'toast ' + kl, html }); $('#toasts').append(t); setTimeout(() => t.remove(), 2600); }
function fenster(...inhalt) {
  const d = h('dialog', { class: 'fenster' }, ...inhalt); document.body.append(d);
  d.addEventListener('close', () => d.remove()); d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); d.showModal(); return d;
}
// Versteckte goldene Note: 5 Stück, je 50 Punkte
function versteck(id, kl = '') {
  if (S.hid.includes(id)) return null;
  return h('button', { type: 'button', class: 'vnote ' + kl, 'aria-label': 'Versteckte goldene Note', onclick(e) { e.stopPropagation(); fund(id); if (kl === 'im') this.replaceWith(h('b', {}, '🎵 +50')); else this.remove(); } }, '♪');
}
function fund(id) { if (S.hid.includes(id)) return; S.hid.push(id); sichern(); kopf(); ton('ok'); toast(`🎵 Goldene Note gefunden! <b>${S.hid.length} von 5</b> (+50)`, 'gold'); if (S.hid.length === 5) { konfetti(); toast('🏅 Alle 5 goldenen Noten gefunden. Bravo !', 'gold'); } }

// Lebensdauer einer Ansicht: Zeitgeber und Ereignisse enden beim Verlassen
let leben = null;
function neuesLeben() {
  leben?.ende(); const T = new Set(), E = []; let an = true;
  leben = { get an() { return an; }, nach(fn, ms) { const t = setTimeout(() => { T.delete(t); if (an) fn(); }, ms); T.add(t); }, bild(fn) { let v = performance.now(); (function tick(t) { if (!an) return; const dt = Math.min(.05, Math.max(0, (t - v) / 1000)); v = t; if (fn(dt) !== false) requestAnimationFrame(tick); })(v); }, auf(z, ev, fn, o) { z.addEventListener(ev, fn, o); E.push([z, ev, fn, o]); }, ende() { an = false; T.forEach(clearTimeout); E.forEach(([z, ev, fn, o]) => z.removeEventListener(ev, fn, o)); } };
  return leben;
}

// ---------------------------------------------------------------- Lied, Vorlesen, Liedtext
const lied = () => SONGS.find((s) => s.id === S.song) || SONGS[0];
// Vorlesen: fertige Aufnahmen aus stimme/<lied>.js, keine Systemstimme. k = Text → [normal, langsam], c = MP3 als Base64
const stimmLade = {};
function stimmeLaden(id = S.song) {
  if (!id || window.STIMME?.[id]) return Promise.resolve();
  return stimmLade[id] = stimmLade[id] || new Promise((ok) => { const e = h('script', { src: `stimme/${id}.js` }); e.onload = ok; e.onerror = () => { delete stimmLade[id]; e.remove(); ok(); }; document.head.append(e); });
}
// Ein einziger Spieler: Safari erlaubt ihm nach dem ersten Antippen auch verzögertes Abspielen
const sprecher = new Audio(), tonUrl = {}; let sprechNr = 0;
const STILLE = 'data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==';
const still = () => { sprechNr++; sprecher.pause(); };
async function sprich(t, langsam = false, tempo = 1) { // tempo ≠ 1: verstellte Stimme
  const nr = ++sprechNr, id = S.song; sprecher.pause();
  if (!window.STIMME?.[id]) { sprecher.src = STILLE; sprecher.play().catch(() => {}); await stimmeLaden(id); if (nr !== sprechNr) return true; } // Antippen nutzen, solange das Paket lädt
  const P = window.STIMME?.[id], q = P?.k[t.toLowerCase().replace(/’/g, "'")]; if (!q) return false;
  const n = q[langsam ? 1 : 0], u = `${id}:${n}`; tonUrl[u] = tonUrl[u] || URL.createObjectURL(new Blob([Uint8Array.from(atob(P.c[n]), (c) => c.charCodeAt(0))], { type: 'audio/mpeg' }));
  sprecher.src = tonUrl[u]; sprecher.preservesPitch = sprecher.webkitPreservesPitch = tempo === 1; sprecher.defaultPlaybackRate = sprecher.playbackRate = tempo;
  try { await sprecher.play(); return true; } catch { return nr !== sprechNr; } // abgebrochen, weil schon das Nächste angetippt wurde: kein Fehler
}
const sprichEnde = () => new Promise((ok) => { const f = () => { sprecher.removeEventListener('ended', f); sprecher.removeEventListener('pause', f); ok(); }; sprecher.addEventListener('ended', f); sprecher.addEventListener('pause', f); });
function liedtext() {
  const s = lied(), knopf = new Map(); let n = 0, langsam = false, zuletzt = null, laeuft = false;
  const markiere = (l) => { for (const [x, b] of knopf) b.classList.toggle('liest', x === l); };
  const lies = async (l) => { zuletzt = l; markiere(l); const ok = await sprich(l, langsam); if (!ok) toast('Kein Ton. Prüft das WLAN und tippt noch einmal.', 'rot'); return ok; };
  const zeile = (l) => { const b = h('button', { type: 'button', class: 'zeile', lang: 'fr', onclick: () => { laeuft = false; lies(l); } }, h('i', { 'aria-hidden': 'true' }, '▶'), l); if (!knopf.has(l)) knopf.set(l, b); return b; };
  const allesZeigen = () => { alles.textContent = laeuft ? '⏹ Stopp' : '🔊 Lied vorlesen'; };
  const alles = h('button', { type: 'button', class: 'btn klein gruen', onclick: async () => {
    if (laeuft) { laeuft = false; still(); return allesZeigen(); }
    laeuft = true; allesZeigen();
    for (const l of s.parts.flatMap((p) => (p.ref != null ? s.parts[p.ref].lines : p.lines))) { if (!laeuft || !await lies(l)) break; const nr = sprechNr; await sprichEnde(); if (nr !== sprechNr) break; }
    laeuft = false; allesZeigen(); markiere(null);
  } }, '🔊 Lied vorlesen');
  const tempo = h('button', { type: 'button', class: 'btn klein hell', 'aria-pressed': 'false', onclick: () => { langsam = !langsam; tempo.setAttribute('aria-pressed', langsam); if (zuletzt && !laeuft) lies(zuletzt); } }, '🐢 Langsam');
  const teile = s.parts.map((p) => {
    if (p.ref != null) return h('p', { class: 'refrain' }, '(Refrain)');
    const titel = p.label || (p.type === 'R' ? 'Refrain' : `Strophe ${++n}`);
    return h('div', { class: 'strophe' }, h('h3', {}, titel), ...p.lines.map(zeile));
  });
  const d = fenster(h('h2', {}, `${s.emoji} ${s.title}`),
    teile.length ? h('div', {}, h('p', {}, 'Hört das ganze Lied oder tippt auf einzelne Zeilen.'), h('div', { class: 'zwei links' }, alles, tempo), h('div', { class: 'text' }, ...teile)) : h('p', { class: 'hinweis' }, 'Dieser Liedtext ist urheberrechtlich geschützt und darf nicht online stehen. Ihr bekommt ihn von Mme Hopf.'),
    h('h3', {}, 'Wörterhilfe'), h('dl', { class: 'gloss' }, ...s.gloss.flatMap(([f, x]) => [h('dt', { lang: 'fr' }, f), h('dd', {}, x)])),
    h('p', {}, versteck('text', 'im')), h('button', { type: 'button', class: 'btn klein', onclick: () => d.close() }, 'Schließen'),
    h('p', { class: 'quelle' }, 'Vorlesestimme: künstlich erzeugt mit Voxtral TTS (Mistral AI), CC BY-NC 4.0'));
  d.addEventListener('close', () => { laeuft = false; still(); });
  d.classList.add('breit'); d.scrollTop = 0;
}
const textKnopf = () => h('button', { type: 'button', class: 'btn klein hell textknopf', onclick: liedtext }, '📜 Liedtext und Wörterhilfe');
