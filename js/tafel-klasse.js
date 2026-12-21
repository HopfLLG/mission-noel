// Klassenspiele an der Tafel: Yéti Grognon (Boss) und Schatzsuche. Die Tafel führt den Stand und schickt ihn an alle iPads.
'use strict';
const PRO_TEAM_TREFFER = 18, BOSS_ZEIT = 240, SCHILDE = [60, 25];
const gesehen = new Map(); // Team → zuletzt gehört
const aktive = () => { const n = [...T.keys()].filter((id) => Date.now() - (gesehen.get(id) || 0) < 90000); return n.length ? n : [...T.keys()]; };
let G = null, takt = null;
const Ku = $('#klasse');
const lauf = () => 1 + Math.floor(Math.random() * 999999999);
function senden() {
  if (!G) return;
  K.sende(G.art === 'boss' ? { t: 'spiel', art: 'boss', r: G.r, ph: G.ph, hp: prozent(), s: Math.max(0, Math.ceil(G.rest)), ruf: Math.min(1, G.ruf) } : { t: 'spiel', art: 'schatz', r: G.r, ph: G.ph, q: G.q, a: G.a, f: G.f, o: G.ph === 'auf' ? G.zeigO : -1, ok: G.ok ? 1 : 0, z: G.z });
}
function klasseEmpfang(m) {
  if (typeof m.id !== 'string' || !T.has(m.id)) return; gesehen.set(m.id, Date.now());
  if (!G || m.r !== G.r) return;
  if (m.t === 'b' && G.art === 'boss' && Number.isInteger(m.h) && ['kampf', 'schild'].includes(G.ph)) {
    const alt = G.h.get(m.id) || 0, max = 10 + (Date.now() - G.t0) / 1000 * 3; if (m.h <= alt || m.h > max) return;
    G.h.set(m.id, m.h); treffer(m.id, m.h - alt);
  }
  if (m.t === 'w' && G.art === 'schatz' && G.ph === 'suche' && m.q === G.q && m.a === G.a && Number.isInteger(m.o) && m.o >= 0 && m.o <= 8) { const neu = !G.w.has(m.id); G.w.set(m.id, m.o); if (neu) ton('tick'); stimmen(); }
}
function start(art) {
  const teams = aktive(); if (!teams.length) return toast('Noch kein Team dabei. Erst QR-Code scannen und starten.', 'rot');
  ablaufSpiel(art); clearInterval(takt); Ku.hidden = false; G = { art, r: lauf(), t0: Date.now() };
  if (art === 'boss') bossStart(teams); else { Object.assign(G, { q: -1, f: 0 }); runde(); }
  let v = performance.now(), n = 0; takt = setInterval(() => { const t = performance.now(), dt = (t - v) / 1000; v = t; if (G?.art === 'boss' && G.ph === 'kampf') { G.rest -= dt; bossMalen(); if (G.rest <= 0) bossEnde(false); } if (++n % 4 === 0) senden(); }, 500);
}
function beenden() { clearInterval(takt); G = null; Ku.hidden = true; Ku.replaceChildren(); for (const ms of [0, 800, 2000]) setTimeout(() => { if (!G) K.sende({ t: 'spiel', art: null }); }, ms); ablaufSpielEnde(); }
const kn = (t, fn, kl = '') => h('button', { type: 'button', class: `btn ${kl}`, onclick: fn }, t);
const ende = () => kn('Beenden', beenden, 'klein hell');

// ---------------------------------------------------------------- Boss
const summeH = () => [...G.h.values()].reduce((a, b) => a + b, 0);
const prozent = () => { const p = Math.max(0, 100 - summeH() / G.max * 100); return p > 0 ? Math.max(1, Math.round(p)) : 0; };
function bossStart(teams) {
  Object.assign(G, { ph: 'start', max: Math.max(2, teams.length) * PRO_TEAM_TREFFER, rest: BOSS_ZEIT, ruf: 0, h: new Map() });
  Ku.className = 'boss'; Ku.replaceChildren(h('div', { class: 'klkopf' }, h('h1', { lang: 'fr' }, 'Le Yéti Grognon'), h('span', { id: 'bzeit' }), ende()), h('div', { class: 'hpleiste gross' }, h('i', { id: 'bhp' }), h('b', { id: 'bzahl' })),
    h('div', { class: 'buehne' }, h('div', { id: 'byeti', html: yeti('wut', 430) }), h('div', { id: 'btext', 'aria-live': 'polite' })), h('ul', { id: 'bteams' }));
  $('#btext').replaceChildren(h('h2', { lang: 'fr' }, '« Grrr ! Arrêtez de chanter ! »'), h('p', {}, 'Der Yeti hat dem Chor das Mikrofon geklaut. Jede richtige Antwort auf den iPads ist ein Schneeball. Fünf richtige hintereinander sind ein Super-Schneeball.'), h('p', { class: 'zaehler', id: 'bcount' }, '7'));
  ton('knall'); bossMalen(); senden(); const r = G.r;
  for (let i = 1; i <= 7; i++) setTimeout(() => { if (G?.r !== r) return; if (i < 7) { $('#bcount').textContent = 7 - i; ton('tick'); } else { G.t0 = Date.now(); phase('kampf'); } }, i * 1000);
}
function phase(ph) { G.ph = ph; senden(); bossMalen(); if (ph === 'kampf') $('#btext').replaceChildren(h('h2', { lang: 'fr' }, G.ruf ? '« Aïe ! Mon beau bouclier ! »' : '« Même pas peur ! »'), h('p', {}, 'Werft weiter: Jede richtige Antwort zählt!')); }
function bossMalen() {
  const p = prozent(); $('#bhp').style.width = `${p}%`; $('#bzahl').textContent = `${Math.max(0, G.max - summeH())} von ${G.max}`; $('#bzeit').textContent = `⏱ ${Math.floor(Math.max(0, G.rest) / 60)}:${String(Math.floor(Math.max(0, G.rest) % 60)).padStart(2, '0')}`;
  $('#bteams').replaceChildren(...[...G.h].sort((a, b) => b[1] - a[1]).map(([id, n]) => h('li', {}, `${SONGS[T.get(id)?.l ?? 0].emoji} ${T.has(id) ? teamName(T.get(id).n) : 'Team'} `, h('b', {}, n))));
}
const AUTSCH = ['« Aïe ! »', '« Ouille ! »', '« Pas dans le nez ! »', '« C’est froid ! »', '« Mon brushing ! »', '« Maman ! »'];
function treffer(id, n) {
  bossMalen(); const y = $('#byeti'); y.classList.remove('stups'); void y.offsetWidth; y.classList.add('stups'); ton('platsch');
  if (!ruhig) { const b = h('i', { class: 'wurf' + (n > 1 ? ' super' : ''), style: `left:${25 + Math.random() * 45}%;top:${15 + Math.random() * 55}%` }, n > 1 ? '💥' : '❄️'); y.append(b); setTimeout(() => b.remove(), 700); }
  if (G.ph !== 'kampf') return; const p = prozent();
  if (p <= 0) return bossEnde(true);
  if (Math.random() < .3) $('#btext h2').textContent = pick(AUTSCH);
  if (G.ruf < SCHILDE.length && p <= SCHILDE[G.ruf]) schild();
}
function schild() {
  const i = G.ruf; phase('schild'); ton('knall'); $('#byeti').classList.add('eis'); const [f, d] = RUFE[i];
  $('#btext').replaceChildren(h('h2', {}, '🧊 Eisschild! Alle aufstehen und rufen:'), h('p', { class: 'ruf', lang: 'fr' }, `« ${f} »`), h('p', {}, d), h('div', { class: 'zwei' }, kn('Plus fort !', (e) => { e.currentTarget.textContent = 'Encore plus fort !'; ton('bad'); }, 'hell'), kn('Laut genug: Schild zerbricht!', () => { G.ruf = i + 1; $('#byeti').classList.remove('eis'); ton('knall'); konfetti(60); phase('kampf'); }, 'rot')));
}
function bossEnde(sieg) {
  G.ph = sieg ? 'sieg' : 'aus'; senden(); bossMalen(); $('#byeti').classList.remove('eis'); $('#byeti').innerHTML = yeti(sieg ? 'froh' : 'baff', 430);
  if (sieg) { konfetti(260); ton('lied'); } else ton('bad');
  $('#btext').replaceChildren(h('h2', { lang: 'fr' }, sieg ? '« Je peux chanter avec vous ? »' : '« Zzzz … »'), h('p', {}, sieg ? 'Geschafft! Der Yeti war nur traurig, weil er nie mitsingen durfte. +300 Punkte für alle Teams!' : 'Die Zeit ist um und der Yeti schnarcht. Wagt ihr eine Revanche?'), h('div', { class: 'zwei' }, sieg ? null : kn('Revanche', () => start('boss'), 'rot'), kn('Zurück zur Wettfahrt', beenden)));
}

// ---------------------------------------------------------------- Schatzsuche
function runde() {
  const o = Math.floor(Math.random() * 9), zr = Math.floor(o / 3), sp = o % 3, teams = mix(aktive()); Object.assign(G, { q: G.q + 1, a: 0, ph: 'suche', o, ok: false, w: new Map(), z: {}, weg: new Set() });
  const r1 = pick([0, 1, 2].filter((x) => x !== zr)), s1 = pick([0, 1, 2].filter((x) => x !== sp)), rest = [], schon = [];
  for (let i = 0; i < 9; i++) if (i !== o) (Math.floor(i / 3) === r1 || i % 3 === s1 ? schon : rest).push(10 + i);
  let C = [...mix([r1, 3 + s1, ...rest]), ...mix(schon)]; const noetig = 2 + rest.length, n = Math.max(noetig, teams.length); while (C.length < n) C = [...C, ...C];
  teams.forEach((id) => { G.z[id] = []; }); C.slice(0, n).forEach((c, i) => G.z[teams[i % teams.length]].push(c));
  schatzMalen(); senden();
}
function schatzMalen() {
  Ku.className = 'schatz'; Ku.replaceChildren(h('div', { class: 'klkopf' }, h('h1', { lang: 'fr' }, 'La chasse au trésor'), h('span', {}, `Runde ${G.q + 1} von 3 · Funde: ${FUNDE.slice(0, 3).map((x, i) => (G.funde?.includes(i) ? x[2] : '▫️')).join(' ')}`), ende()),
    h('div', { class: 'schatzbuehne' }, h('div', { class: 'schatzkarte gross' }, ...ORTE.map(([n, e], i) => h('div', { class: 'ort' + (G.weg.has(i) ? ' weg' : '') }, h('i', { 'aria-hidden': 'true' }, G.weg.has(i) ? '🧦' : e), h('span', { lang: 'fr' }, n), h('em', {})))),
      h('div', { id: 'stext', 'aria-live': 'polite' }, h('h2', {}, G.a ? 'Zweiter Versuch!' : 'Wo ist der Schatz?'), h('ol', {}, h('li', {}, 'Jedes Team liest seinen Hinweis laut auf Französisch vor.'), h('li', {}, 'Alle streichen Orte, die nicht passen.'), h('li', {}, 'Jedes Team markiert den Ort auf dem iPad.')), h('p', { class: 'zaehler', id: 'sstimmen' }), kn('⛏️ Graben!', graben, 'gross rot'))));
  stimmen();
}
function stimmen() { const e = $('#sstimmen'); if (e) e.textContent = `${G.w.size} von ${Math.max(G.w.size, Object.keys(G.z).length)} Teams`; }
function graben() {
  if (G.ph !== 'suche') return; if (!G.w.size) return toast('Noch hat kein Team einen Ort markiert.', 'rot');
  const Z = Array(9).fill(0); for (const o of G.w.values()) Z[o]++; const max = Math.max(...Z), wahl = pick(Z.map((x, i) => (x === max ? i : -1)).filter((i) => i >= 0)), gut = wahl === G.o, F = $$('.schatzkarte .ort', Ku), r = G.r, q = G.q;
  G.ph = 'grabe'; Z.forEach((x, i) => { if (x) $('em', F[i]).textContent = `${x} ${x === 1 ? 'Team' : 'Teams'}`; }); F[wahl].classList.add('grabt'); $('#stext').replaceChildren(h('h2', {}, 'Es wird gegraben …'), h('p', { class: 'zaehler' }, '⛏️')); [0, 350, 700, 1050].forEach((ms) => setTimeout(() => ton('tick'), ms));
  setTimeout(() => {
    if (!G || G.r !== r || G.q !== q || G.ph !== 'grabe') return; G.ph = 'auf'; G.ok = gut; F[wahl].classList.remove('grabt'); if (gut) { G.f++; (G.funde = G.funde || []).push(q); } const letzter = !gut && G.a >= 1; const zeig = gut || letzter;
    const geheim = G.o; G.zeigO = zeig ? geheim : wahl; senden();
    if (zeig) { F[geheim].classList.add('fund'); $('i', F[geheim]).textContent = FUNDE[q][2]; } if (!gut) { F[wahl].classList.add('weg'); $('i', F[wahl]).textContent = '🧦'; G.weg.add(wahl); }
    if (gut) { konfetti(180); ton('jingle'); } else ton('bad');
    const weiter = q < 2 ? kn('Nächste Runde', runde, 'gross') : kn('Zum Ergebnis', schatzEnde, 'gross');
    $('#stext').replaceChildren(...(gut ? [h('h2', {}, 'Gefunden!'), h('p', { class: 'ruf', lang: 'fr' }, FUNDE[q][0]), h('p', {}, FUNDE[q][1]), weiter]
      : letzter ? [h('h2', {}, 'Wieder nur eine Socke!'), h('p', {}, 'Der Fund war hier: ', h('b', { lang: 'fr' }, ORTE[geheim][0]), '.'), weiter]
        : [h('h2', { lang: 'fr' }, 'Rien ! Une vieille chaussette !'), h('p', {}, 'Vergleicht eure Hinweise noch einmal. Ihr habt einen zweiten Versuch.'), kn('Zweiter Versuch', () => { G.a = 1; G.ph = 'suche'; G.w = new Map(); schatzMalen(); senden(); }, 'gross')]));
  }, ruhig ? 300 : 1700);
}
function schatzEnde() {
  G.ph = 'ende'; senden(); konfetti(G.f ? 260 : 0); ton('lied');
  $('#stext').replaceChildren(h('h2', {}, G.f === 3 ? 'Der Schatz ist komplett!' : `${G.f} von 3 Funden`), h('p', { class: 'ruf' }, FUNDE.map((x, i) => (G.funde?.includes(i) ? x[2] : '🧦')).join(' ')), h('p', {}, `+${G.f * 100} Punkte für alle Teams`), kn('Zurück zur Wettfahrt', beenden, 'gross'));
}
$('#bossknopf').onclick = () => start('boss');
$('#schatzknopf').onclick = () => start('schatz');
