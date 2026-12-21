// Die Fenster. Spiele: fn(box, L, fertig); fertig({ pts 0–1000, stars 1–3, info, merke: [] })
'use strict';
const leiste = (box, txt) => { const l = h('div', { class: 'leiste' }), a = h('span', {}, txt || ''), b = h('b', { class: 'serie' }), c = h('span', {}); l.append(a, b, c); box.append(l); return { l, a, b, c, serie(n) { b.textContent = n >= 3 ? `🔥 ${n}er-Serie` : ''; } }; };
// Anzeige, welcher Wichtel gerade am Gerät dran ist
const dranWer = (k) => WICHTEL[(S.start + k) % (S.g || 2)];
function dran(k) {
  const e = $('.dran'); if (!e) return;
  const [n, f] = dranWer(k); if (e.dataset.n === n) return;
  e.dataset.n = n; e.style.setProperty('--w', f); e.innerHTML = `<i></i>Lutin ${n} ist dran`;
  e.classList.remove('pop'); void e.offsetWidth; e.classList.add('pop');
}
const ruettel = (...x) => x.forEach((e) => { e.classList.remove('wackel'); void e.offsetWidth; e.classList.add('wackel'); });
const fehlerText = (n) => (n === 0 ? 'ohne Fehler' : `mit ${n} Fehler${n === 1 ? '' : 'n'}`);

// ================================================================ 1 Bild und Wort
function spielPaare(box, L, fertig) {
  const V = mix(lied().vocab).slice(0, 8), l = leiste(box), aus = h('div', { class: 'antwort', 'aria-live': 'polite' }), merke = [];
  let erst = null, ok = 0, fehl = 0;
  const stand = () => { l.a.textContent = `Paare: ${ok} von ${V.length}`; l.c.textContent = `Fehler: ${fehl}`; };
  const knopf = (v, bild) => { const b = h('button', { type: 'button', class: bild ? 'bild' : null, lang: bild ? null : 'fr', 'aria-label': bild ? `Bild: ${v.de}` : null, onclick: () => tipp({ v, bild, b }) }, bild ? v.e : v.fr); return b; };
  box.append(h('div', { class: 'paare' }, h('div', {}, ...mix(V).map((v) => knopf(v, true))), h('div', {}, ...mix(V).map((v) => knopf(v, false)))), aus);
  function tipp(x) {
    if (!erst || erst.bild === x.bild) { const alt = erst; alt?.b.classList.remove('wahl1'); erst = alt?.b === x.b ? null : x; erst?.b.classList.add('wahl1'); return ton('tick'); }
    const y = erst; erst = null; y.b.classList.remove('wahl1');
    if (y.v === x.v) {
      ok++; ton('ok'); if (S.ton) sprich(x.v.fr); [x.b, y.b].forEach((b) => { b.classList.add('paar'); b.disabled = true; });
      aus.innerHTML = `<div class="gut"><b lang="fr">${esc(x.v.fr)}</b> = ${esc(x.v.de)}</div>`;
      if (ok === V.length) L.nach(() => fertig({ pts: Math.max(300, 1000 - fehl * 70), stars: fehl <= 1 ? 3 : fehl <= 4 ? 2 : 1, info: `Alle Paare ${fehlerText(fehl)}`, merke }), 1300);
    } else {
      const w = x.bild ? y.v : x.v, m = `<b lang="fr">${esc(w.fr)}</b> = ${esc(w.de)}`; fehl++; ton('bad'); ruettel(x.b, y.b);
      aus.innerHTML = '<div class="falsch">Das passt nicht zusammen. Schaut noch einmal genau hin.</div>'; if (!merke.includes(m)) merke.push(m);
    }
    dran(ok + fehl); stand();
  }
  dran(0); stand();
}

// ================================================================ 2 Buchstabensalat
const kernwort = (v) => v.fr.replace(/^(le |la |les |l’)/i, '');
function spielSalat(box, L, fertig) {
  const W = mix(lied().vocab.filter((v) => !/[\s,()]/.test(kernwort(v)) && kernwort(v).length > 2)).slice(0, 6), l = leiste(box), feld = h('div', { class: 'salat' }), merke = [];
  let i = -1, pts = 0, ohne = 0; box.append(feld);
  function neu() {
    if (++i >= W.length) return fertig({ pts: Math.round(pts / W.length), stars: ohne >= W.length - 1 ? 3 : ohne >= W.length / 2 ? 2 : 1, info: `${ohne} von ${W.length} Wörtern ohne Hilfe`, merke });
    const v = W[i], wort = kernwort(v), art = v.fr.slice(0, v.fr.length - wort.length).trim(), gelegt = []; let wert = 1000, zu = false, b = mix([...wort]);
    for (let k = 0; k < 6 && b.join('') === wort; k++) b = mix([...wort]);
    l.a.textContent = `Wort ${i + 1} von ${W.length}`; l.c.textContent = `✔ ${ohne}`; dran(i);
    const pl = h('div', { class: 'plaetze', lang: 'fr' }, ...[...wort].map(() => h('span', {}))), zeig = () => $$('span', pl).forEach((s, k) => { s.textContent = gelegt[k]?.x || ''; });
    const ende = () => { zu = true; $$('button', feld).forEach((x) => { x.disabled = true; }); if (S.ton) sprich(v.fr); L.nach(neu, 1300); };
    const weg = () => { const g = gelegt.pop(); if (g) { g.e.disabled = false; zeig(); } };
    const legen = (x, e) => {
      if (zu) return; e.disabled = true; gelegt.push({ x, e }); zeig(); ton('tick');
      if (gelegt.length < [...wort].length) return;
      if (gelegt.map((g) => g.x).join('') === wort) { pl.classList.add('ok'); ton('ok'); if (wert === 1000) ohne++; pts += wert; return ende(); }
      zu = true; wert = Math.max(400, wert - 200); ton('bad'); pl.classList.add('no'); L.nach(() => { pl.classList.remove('no'); while (gelegt.length) weg(); zu = false; }, 700);
    };
    feld.replaceChildren(h('div', { class: 'bildgross', 'aria-hidden': 'true' }, v.e), h('p', { class: 'frage' }, v.de, art ? h('small', {}, 'Artikel: ', h('span', { lang: 'fr' }, art)) : null), pl,
      h('div', { class: 'buchst', lang: 'fr' }, ...b.map((x) => h('button', { type: 'button', onclick(e) { legen(x, e.currentTarget); } }, x))),
      h('div', { class: 'zwei' }, h('button', { type: 'button', class: 'btn klein hell', onclick: () => { if (!zu) weg(); } }, 'Zurück'),
        h('button', { type: 'button', class: 'btn klein hell', onclick: () => { wert = Math.min(wert, 700); sprich(v.fr, true); toast(`Das Wort beginnt mit „${wort[0]}“.`); } }, 'Tipp'),
        h('button', { type: 'button', class: 'btn klein hell', onclick: () => { if (zu) return; merke.push(`<b lang="fr">${esc(v.fr)}</b> = ${esc(v.de)}`); toast(`Lösung: ${esc(v.fr)}`); ende(); } }, 'Lösung zeigen')));
  }
  neu();
}

// ================================================================ Karten wischen (Vrai ou faux, Essentiel ou détail)
// K: [Text, richtig = rechts?, Erklärung]
function karten(box, L, K, o, fertig) {
  let i = 0, ok = 0, serie = 0, zu = false, karte; const merke = [], l = leiste(box), feld = h('div', { class: 'stapel', 'aria-live': 'polite' });
  const bL = h('button', { type: 'button', class: 'btn rot', onclick: () => wahl(false) }, `← ${o.links}`), bR = h('button', { type: 'button', class: 'btn gruen', onclick: () => wahl(true) }, `${o.rechts} →`), reihe = h('div', { class: 'zwei' }, bL, bR);
  box.classList.add('b-karten'); box.append(feld, reihe);
  function neu() {
    if (i >= K.length) return fertig(ok, merke, () => { l.l.remove(); feld.remove(); reihe.remove(); });
    zu = false; bL.disabled = bR.disabled = false; dran(i); l.a.textContent = `${i + 1} von ${K.length}`; l.serie(serie); l.c.textContent = `✔ ${ok}`;
    karte = h('div', { class: 'funk rein' }, h('span', { class: 'fkopf' }, o.kopf), h('p', { lang: o.lang || 'de' }, K[i][0])); feld.replaceChildren(karte); ziehen(karte);
  }
  function ziehen(k) {
    let x0 = null, dx = 0;
    k.addEventListener('pointerdown', (e) => { if (zu) return; x0 = e.clientX; dx = 0; k.classList.remove('rein'); k.setPointerCapture(e.pointerId); k.style.transition = 'none'; });
    k.addEventListener('pointermove', (e) => { if (x0 == null) return; dx = e.clientX - x0; k.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`; k.dataset.dir = dx > 40 ? 'ja' : dx < -40 ? 'nein' : ''; });
    const los = () => { if (x0 == null) return; x0 = null; k.style.transition = ''; if (Math.abs(dx) > 80) wahl(dx > 0); else { k.style.transform = ''; k.dataset.dir = ''; } };
    k.addEventListener('pointerup', los); k.addEventListener('pointercancel', los);
  }
  function wahl(re) {
    if (zu || i >= K.length) return; zu = true; bL.disabled = bR.disabled = true;
    const [txt, soll, ex] = K[i], r = re === soll, name = soll ? o.rechts : o.links; i++;
    karte.dataset.dir = re ? 'ja' : 'nein'; karte.style.transform = `translateX(${re ? 130 : -130}%) rotate(${re ? 24 : -24}deg)`;
    if (r) { ok++; serie++; ton('ok'); } else { serie = 0; ton('bad'); merke.push(`${esc(txt)} <b>${esc(name)}.</b> ${esc(ex)}`); }
    const weiter = h('button', { type: 'button', class: 'btn klein', onclick: neu }, 'Weiter');
    const aus = h('div', { class: 'antwort' }, h('div', { class: r ? 'gut' : 'falsch', html: `<b lang="fr">${r ? pick(['Bravo !', 'C’est ça !', 'Super !']) : `Non : ${esc(name)}`}</b> ${esc(ex)}` }), weiter);
    L.nach(() => { feld.replaceChildren(aus); weiter.focus({ preventScroll: true }); }, ruhig ? 10 : 260);
  }
  L.auf(document, 'keydown', (e) => { if ($('dialog')) return; if (e.key === 'ArrowLeft') wahl(false); if (e.key === 'ArrowRight') wahl(true); });
  neu();
}

// ================================================================ 3 Vrai ou faux
function spielVrai(box, L, fertig) {
  const K = mix(lied().tf), n = K.length;
  karten(box, L, K, { kopf: `${lied().emoji} ${lied().title}`, links: 'Faux', rechts: 'Vrai' }, (ok, merke) => fertig({ pts: Math.max(100, Math.round(ok / n * 1000)), stars: ok >= n - 1 ? 3 : ok >= n / 2 ? 2 : 1, info: `${ok} von ${n} Aussagen richtig beurteilt`, merke }));
}

// ================================================================ 4 Le quiz: Was gehört in ein résumé?
const BEISPIEL = '<span class="x-i">La chanson « Vive le vent » <span class="x-v">parle</span> d’un vieil homme et de ses souvenirs de Noël.</span> <span class="x-c">D’abord</span>, il <span class="x-v">marche</span> dans un paysage tout blanc. <span class="x-c">Ensuite</span>, le vent lui <span class="x-v">rappelle</span> une chanson de son enfance. <span class="x-c">Dans le refrain</span>, on <span class="x-v">fête</span> l’hiver et la nouvelle année. <span class="x-c">Enfin</span>, il <span class="x-v">arrive</span> au village, où les familles <span class="x-v">préparent</span> la fête.';
function anleitung() {
  const b = h('p', { class: 'beispiel', lang: 'fr', html: BEISPIEL });
  const kn = (k, t) => h('button', { type: 'button', class: 'btn klein hell', 'aria-pressed': 'false', onclick(e) { const an = b.classList.toggle('z' + k); e.currentTarget.setAttribute('aria-pressed', an); } }, t);
  return h('div', { class: 'anleitung' },
    h('p', {}, 'Ein résumé gibt einen Text kurz, sachlich und in eigenen Worten wieder. Wer das Lied nicht kennt, weiß danach, worum es geht.'),
    h('div', { class: 'regeln' }, h('div', { html: '<h3>Das gehört hinein</h3><ul><li>Titel und Thema im ersten Satz</li><li>die Kernaussagen in der richtigen Reihenfolge</li><li>Verknüpfungen wie <i lang="fr">d’abord, ensuite, enfin</i></li><li>Verben im présent</li></ul>' }),
      h('div', { class: 'draussen', html: '<h3>Das bleibt draußen</h3><ul><li>eure Meinung (<i lang="fr">je trouve que …</i>)</li><li>Zitate und abgeschriebene Zeilen</li><li>Details und Beispiele</li><li>Informationen über das Lied, z. B. wer es singt</li></ul>' })),
    h('h3', {}, 'Beispiel: „Vive le vent“, das französische „Jingle Bells“'), b,
    h('div', { class: 'zwei' }, kn('i', 'Einleitung'), kn('c', 'Verknüpfungen'), kn('v', 'Verben im présent')), h('br'));
}
function spielQuiz(box, L, fertig) {
  const l = leiste(box), feld = h('div', {}), merke = []; let i = -1, pts = 0, erst = 0; box.append(feld);
  function neu() {
    if (++i >= RS_QUIZ.length) return fertig({ pts, stars: erst >= 4 ? 3 : erst >= 2 ? 2 : 1, info: `${erst} von ${RS_QUIZ.length} im ersten Versuch`, merke });
    const q = RS_QUIZ[i], aus = h('div', { class: 'antwort', 'aria-live': 'polite' }); let fehl = 0;
    l.a.textContent = `Frage ${i + 1} von ${RS_QUIZ.length}`; l.c.textContent = `✔ ${erst}`; dran(i);
    const kn = mix(q.o.map(([t, tipp], k) => h('button', { type: 'button', class: 'btn hell', onclick(e) {
      const b = e.currentTarget;
      if (k !== q.a) { fehl++; ton('bad'); b.disabled = true; b.classList.add('falschw'); merke.push(esc(tipp)); return aus.replaceChildren(h('div', { class: 'falsch', html: `<b>Hinweis:</b> ${esc(tipp)}` })); }
      ton('ok'); b.classList.add('richtig'); kn.forEach((x) => { x.disabled = true; }); pts += fehl ? 200 - fehl * 80 : 200; if (!fehl) erst++;
      const w = h('button', { type: 'button', class: 'btn klein', onclick: neu }, 'Weiter'); aus.replaceChildren(h('div', { class: 'gut' }, fehl ? 'Jetzt stimmt es!' : 'Bravo !'), w); w.focus({ preventScroll: true });
    } }, t)));
    feld.replaceChildren(h('p', { class: 'quizfrage' }, q.q), h('div', { class: 'wahl' }, ...kn), aus);
  }
  neu();
}

// ================================================================ 5 Essentiel ou détail, danach die Reihenfolge
function spielKern(box, L, fertig) {
  const R = RESUME[S.song], K = mix(R.kd), n = K.length;
  karten(box, L, K.map(([t, nr, ex]) => [t, nr > 0, ex]), { kopf: 'Kernaussage oder Detail?', links: 'Détail', rechts: 'Essentiel', lang: 'fr' }, (ok, merke, raeumen) => {
    raeumen(); box.classList.remove('b-karten');
    const E = R.kd.filter((x) => x[1]), aus = h('div', { class: 'antwort', 'aria-live': 'polite' }); let nun = 1, fehl = 0;
    const kn = mix(E).map(([t, nr]) => h('button', { type: 'button', class: 'btn hell', lang: 'fr', onclick(e) {
      const b = e.currentTarget;
      if (nr !== nun) { fehl++; ton('bad'); ruettel(b); aus.innerHTML = '<div class="falsch">Das kommt später im Lied. Schaut im Liedtext nach.</div>'; return; }
      ton('ok'); b.disabled = true; b.classList.add('richtig'); b.prepend(`${nr}.\u00a0`); aus.innerHTML = ''; nun++; dran(n + nun - 1);
      if (nun <= E.length) return;
      const f = n - ok + fehl; aus.innerHTML = '<div class="gut"><b>Das ist das Gerüst für euer résumé!</b></div>';
      L.nach(() => fertig({ pts: Math.round(ok / n * 600) + Math.max(0, 400 - fehl * 80), stars: f <= 1 ? 3 : f <= 4 ? 2 : 1, info: `${ok} von ${n} Sätzen richtig zugeordnet, Reihenfolge ${fehlerText(fehl)}`, merke }), 1900);
    } }, t));
    $('.textknopf', box).before(h('p', { class: 'quizfrage' }, 'Was kommt zuerst? Tippt die Kernaussagen in der Reihenfolge des Lieds an.'), h('div', { class: 'wahl' }, ...kn), aus); dran(n);
  });
  box.append(textKnopf());
}

const SPIELE = [
  { id: 'paare', i: '🖼️', t: 'Mots en images', k: 'Bild und Wort', wie: 'Tippt ein Bild und dann das passende Wort aus eurem Lied an. Weniger Fehler, mehr Punkte.', fn: spielPaare },
  { id: 'salat', i: '🔤', t: 'Salade de lettres', k: 'Buchstabensalat', wie: 'Der Sturm hat die Buchstaben durcheinandergewirbelt. Legt die Wörter wieder richtig. Tipps kosten ein paar Punkte.', fn: spielSalat },
  { id: 'vrai', i: '🕵️', t: 'Vrai ou faux ?', k: 'Die Geschichte eures Lieds', wie: 'Einigt euch, dann wischt ihr nach <b>rechts</b> für „Vrai“ und nach <b>links</b> für „Faux“. Raten ist erlaubt, die Auflösung kommt sofort.', fn: spielVrai },
  { id: 'quiz', i: '💡', t: 'Comment faire ?', k: 'So geht ein résumé', wie: 'Lest zuerst die Anleitung und das Beispiel. Danach kommen fünf Fragen.', vor: anleitung, fn: spielQuiz },
  { id: 'kern', i: '⚖️', t: 'Essentiel ou détail ?', k: 'Kernaussage oder Detail?', wie: 'Lest zuerst euren Liedtext. Sortiert dann die Sätze: Kernaussagen nach <b>rechts</b>, Details nach <b>links</b>. Danach bringt ihr die Kernaussagen in die richtige Reihenfolge.', vor: textKnopf, fn: spielKern },
  { id: 'resume', i: '📜', t: 'Votre résumé', k: 'Euer Text fürs Liederbuch' },
];
const VORHER = ['quiz', 'kern']; // öffnen das Résumé-Fenster
