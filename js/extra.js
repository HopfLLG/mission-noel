// Marché de Noël: drei Spaßspiele für zwischendurch, je bis zu 300 Extrapunkte (S.extra)
'use strict';
const schneemann = '<svg viewBox="0 0 100 92" aria-hidden="true"><circle cx="50" cy="78" r="30" fill="#fff" stroke="#b9c9de" stroke-width="3"/><circle cx="50" cy="42" r="23" fill="#fff" stroke="#b9c9de" stroke-width="3"/><circle cx="42" cy="38" r="3.4" fill="#16233c"/><circle cx="58" cy="38" r="3.4" fill="#16233c"/><path d="M50 43 L70 48 L50 50Z" fill="#ff9f1c"/><path d="M40 53 Q49 60 58 54" fill="none" stroke="#16233c" stroke-width="2.6" stroke-linecap="round"/><path d="M30 24 H70 M37 23 V6 H63 V23Z" fill="#d7263d" stroke="#9e1629" stroke-width="4" stroke-linejoin="round"/></svg>';

// ================================================================ Schneeballschlacht: 45 Sekunden, richtiges Wort treffen
function extraBoules(box, L, fertig) {
  const DAUER = 45, l = leiste(box), auf = h('p', { class: 'frage', 'aria-live': 'polite' }), feld = h('div', { class: 'loecher' }), V = lied().vocab;
  let ziel = null, treffer = 0, fehl = 0, rest = DAUER, aus = false, folge = 0;
  const loch = Array.from({ length: 6 }, () => { const b = h('button', { type: 'button', class: 'loch', lang: 'fr', disabled: true }); b.onclick = () => wurf(b); feld.append(b); return b; });
  box.append(auf, feld);
  const neuZiel = () => { ziel = pick(V.filter((v) => v !== ziel)); auf.innerHTML = `Trefft: ${ziel.e} <b>${esc(ziel.de)}</b>`; folge = 0; };
  const stand = () => { l.a.textContent = `⏱ ${Math.ceil(rest)} s`; l.c.textContent = `Treffer: ${treffer}`; };
  const leeren = (b) => { b.className = 'loch'; b.replaceChildren(); b.disabled = true; b.v = null; };
  function zeigen() {
    if (aus) return;
    const frei = loch.filter((b) => !b.v), da = loch.map((b) => b.v).filter(Boolean);
    if (frei.length > 2) {
      const b = pick(frei), v = !da.includes(ziel) && ++folge % 2 === 0 ? ziel : pick(V.filter((x) => !da.includes(x))), marke = {}; b.v = v; b.m = marke; b.disabled = false;
      b.className = 'loch da'; b.innerHTML = `${schneemann}<span>${esc(v.fr)}</span>`; L.nach(() => { if (b.m === marke && b.v) leeren(b); }, 3000);
    }
    L.nach(zeigen, 650);
  }
  function wurf(b) {
    if (aus || !b.v) return; const gut = b.v === ziel, m = b.m; b.disabled = true; b.classList.add(gut ? 'platsch' : 'frech'); $('span', b).textContent = gut ? 'Splatch !' : pick(['Raté !', 'Même pas mal !', 'Hihihi !']);
    if (gut) { treffer++; ton('platsch'); if (S.ton) sprich(ziel.fr); neuZiel(); } else { fehl++; ton('bad'); }
    stand(); L.nach(() => { if (b.m === m) leeren(b); }, 700);
  }
  let runde = -1;
  L.bild((dt) => {
    rest -= dt; stand(); const r = Math.floor((DAUER - rest) / 15); if (r !== runde) { runde = r; dran(r); }
    if (rest > 0) return true;
    aus = true; loch.forEach((b) => { b.disabled = true; }); fertig({ pts: Math.max(20, Math.min(300, treffer * 22 - fehl * 8)), info: `${treffer} Volltreffer, ${fehl}-mal daneben` }); return false;
  });
  neuZiel(); zeigen();
}

// ================================================================ Machine à phrases folles
const FOLLES = [
  [['Un pingouin en pyjama', 'Ein Pinguin im Schlafanzug'], ['Le Père Noël', 'Der Weihnachtsmann'], ['Un vampire végétarien', 'Ein vegetarischer Vampir'], ['Une grand-mère ninja', 'Eine Ninja-Oma'], ['Un escargot pressé', 'Eine Schnecke in Eile'], ['Le renne du voisin', 'Das Rentier des Nachbarn'], ['Un bonhomme de neige amoureux', 'Ein verliebter Schneemann']],
  [['mange des chaussettes', 'isst Socken'], ['danse la polka', 'tanzt Polka'], ['repasse des frites', 'bügelt Pommes'], ['cherche des lunettes', 'sucht eine Brille'], ['vend des nuages', 'verkauft Wolken'], ['embrasse un cactus', 'küsst einen Kaktus'], ['peint une vache en bleu', 'malt eine Kuh blau an']],
  [['dans un sapin', 'in einem Tannenbaum'], ['sur le toit de l’école', 'auf dem Dach der Schule'], ['à trois heures du matin', 'um drei Uhr morgens'], ['avec un parapluie', 'mit einem Regenschirm'], ['derrière le frigo', 'hinter dem Kühlschrank'], ['sans pantalon', 'ohne Hose'], ['au milieu du supermarché', 'mitten im Supermarkt']],
];
function extraFolles(box, L, fertig) {
  const N = 5, l = leiste(box), walzen = FOLLES.map(() => h('div', { class: 'walze', lang: 'fr' }, '❄')), feld = h('div', {}), folge = FOLLES.map((f) => mix(f)); let i = -1, pts = 0, satz = '';
  box.append(h('div', { class: 'walzen', 'aria-live': 'polite' }, ...walzen), feld);
  function neu() {
    if (++i >= N) return fertig({ pts, info: 'Zugabe: Spielt der Klasse euren letzten Satz pantomimisch vor!', satz });
    const Z = folge.map((f) => f[i]); l.a.textContent = `Satz ${i + 1} von ${N}`; l.c.textContent = `${pts} Punkte`; dran(i); walzen.forEach((w) => { w.textContent = '❄'; w.classList.remove('fest'); });
    feld.replaceChildren(h('div', { class: 'zwei' }, h('button', { type: 'button', class: 'btn gross rot', onclick(e) { e.currentTarget.disabled = true; drehen(Z); } }, '🎰 Hebel ziehen')));
  }
  function drehen(Z) {
    walzen.forEach((w, k) => {
      const dreh = (n) => { if (n <= 0) { w.textContent = Z[k][0]; w.classList.add('fest'); ton('hopp'); if (k === 2) L.nach(() => frage(Z), 350); return; } w.textContent = pick(FOLLES[k])[0]; if (n % 3 === 0) ton('tick'); L.nach(() => dreh(n - 1), 80); };
      dreh(ruhig ? 0 : 7 + k * 6);
    });
  }
  function frage(Z) {
    satz = `${Z.map((x) => x[0]).join(' ')}.`; let fehl = 0; const de = (z) => `${z.map((x) => x[1]).join(' ')}.`;
    const [k1, k2] = mix([0, 1, 2]), tausch = (k) => Z.map((x, j) => (j === k ? pick(FOLLES[k].filter((y) => y !== x)) : x)), aus = h('div', { class: 'antwort', 'aria-live': 'polite' });
    const kn = mix([Z, tausch(k1), tausch(k2)]).map((z) => h('button', { type: 'button', class: 'btn hell', onclick(e) {
      const b = e.currentTarget; if (z !== Z) { fehl++; ton('bad'); b.disabled = true; b.classList.add('falschw'); return aus.replaceChildren(h('div', { class: 'falsch' }, 'Fast! Ein Teil stimmt nicht.')); }
      ton('ok'); pts += fehl ? 30 : 60; b.classList.add('richtig'); kn.forEach((x) => { x.disabled = true; });
      const w = h('button', { type: 'button', class: 'btn klein', onclick: neu }, 'Weiter'); aus.replaceChildren(h('div', { class: 'gut' }, pick(['Mais oui ! Ganz normaler Dienstag.', 'Bravo ! Und jetzt stellt euch das vor.', 'Exactement ! Sehr realistisch.'])), w); w.focus({ preventScroll: true });
    } }, de(z)));
    feld.replaceChildren(h('p', { class: 'quizfrage' }, 'Was ist hier los?'), h('div', { class: 'wahl' }, ...kn), aus);
  }
  neu();
}

// ================================================================ Lutin à l’hélium: Vokabeln mit verstellter Stimme
function extraHelium(box, L, fertig) {
  const W = mix(lied().vocab).slice(0, 8), l = leiste(box), feld = h('div', { class: 'helium' }); let i = -1, ok = 0; box.append(feld);
  function neu() {
    if (++i >= W.length) return fertig({ pts: Math.round(ok / W.length * 300), info: `${ok} von ${W.length} Stimmen sofort verstanden` });
    const v = W[i], riese = i % 2 === 1; let erst = true, zu = false; l.a.textContent = `Stimme ${i + 1} von ${W.length}`; l.c.textContent = `✔ ${ok}`; dran(i);
    const hoer = async () => { wer.classList.remove('stups'); void wer.offsetWidth; wer.classList.add('stups'); if (!await sprich(v.fr, false, riese ? .62 : 1.75)) toast('Kein Ton? Tippt noch einmal auf die Figur.'); };
    const wer = h('button', { type: 'button', class: 'sprecher', 'aria-label': 'Noch einmal hören', onclick: hoer }, riese ? '👹' : '🧝'), andere = mix(lied().vocab.filter((x) => x.e !== v.e)).slice(0, 3), aus = h('div', { class: 'antwort', 'aria-live': 'polite' });
    const kn = mix([v, ...andere]).map((x) => h('button', { type: 'button', class: 'bildw', 'aria-label': `Bild: ${x.de}`, onclick(e) {
      if (zu) return; const b = e.currentTarget; if (x !== v) { erst = false; ton('bad'); ruettel(b); b.disabled = true; return; }
      zu = true; if (erst) ok++; b.classList.add('richtig'); kn.forEach((y) => { y.disabled = true; }); if (S.ton) sprich(v.fr);
      const w = h('button', { type: 'button', class: 'btn klein', onclick: neu }, 'Weiter'); aus.replaceChildren(h('div', { class: 'gut', html: `<b lang="fr">${esc(v.fr)}</b> = ${esc(v.de)}` }), w); w.focus({ preventScroll: true });
    } }, x.e));
    feld.replaceChildren(wer, h('p', {}, riese ? 'Der Oger hat Schnupfen. Was sagt er?' : 'Der Wichtel hat Helium eingeatmet. Was sagt er?'), h('div', { class: 'bilder4' }, ...kn), aus); hoer();
  }
  neu();
}

const EXTRA = [
  { id: 'boules', i: '☃️', t: 'Bataille de boules de neige', k: '45 Sekunden Schneeballschlacht', wie: 'Oben steht ein deutsches Wort. Tippt auf den Schneemann mit dem passenden <b>französischen</b> Wort, bevor er wieder abtaucht.', fn: extraBoules },
  { id: 'folles', i: '🎰', t: 'Phrases folles', k: 'Die Maschine für verrückte Sätze', wie: 'Zieht am Hebel. Die Maschine baut einen völlig verrückten Satz. Findet heraus, was da los ist.', fn: extraFolles },
  { id: 'helium', i: '🎈', t: 'Le lutin à l’hélium', k: 'Ton an! Wer versteht den Wichtel?', wie: 'Ein Wichtel mit Heliumstimme und ein verschnupfter Oger sprechen Wörter aus eurem Lied. Tippt auf das richtige Bild. <b>Lautsprecher an!</b>', fn: extraHelium },
];
function vExtra(id) {
  const s = EXTRA.find((x) => x.id === id); if (!s) return gehe('#/haus');
  zeige('spiel', h('section', { class: 'karte intro' }, h('div', { class: 'gi', 'aria-hidden': 'true' }, s.i), h('h1', { lang: 'fr' }, s.t), h('p', { html: s.wie }), h('p', { class: 'regel' }, 'Nur zum Spaß: bis zu 300 Extrapunkte.'),
    S.extra[id] ? h('p', { class: 'rekord' }, `Euer Rekord: ${S.extra[id]} Extrapunkte`) : null, h('div', { class: 'zwei' }, h('a', { class: 'btn hell', href: '#/haus' }, 'Zurück'), h('button', { type: 'button', class: 'btn gruen', onclick: () => losExtra(s) }, 'C’est parti !'))));
}
function losExtra(s) {
  const L = neuesLeben(), box = h('section', { class: 'karte brett' }, h('div', { class: 'dran', 'aria-live': 'polite' })); S.start = (S.start || 0) + 1; sichern(); zeige('spiel', box);
  s.fn(box, L, (e) => {
    if (!L.an) return; neuesLeben(); const alt = S.extra[s.id] || 0; S.extra[s.id] = Math.max(alt, e.pts); sichern(); kopf(); ton('jingle'); if (e.pts >= 200) konfetti();
    zeige('spiel', h('section', { class: 'karte ergebnis' }, h('div', { class: 'gi', 'aria-hidden': 'true' }, s.i), h('h1', {}, `${e.pts} Extrapunkte`), alt && e.pts > alt ? h('p', { class: 'rekord' }, 'Neuer Rekord!') : null, e.satz ? h('p', { class: 'seite', lang: 'fr' }, e.satz) : null, h('p', {}, e.info),
      h('div', { class: 'zwei' }, h('button', { type: 'button', class: 'btn hell', onclick: () => losExtra(s) }, 'Nochmal spielen'), h('a', { class: 'btn gruen', href: '#/haus' }, 'Zum Atelier'))));
  });
}
const markt = () => h('section', { class: 'markt' }, h('h2', { lang: 'fr' }, 'Marché de Noël'), h('p', {}, 'Spaß für zwischendurch, bis zu 300 Extrapunkte pro Bude'),
  h('div', { class: 'fensterreihe' }, ...EXTRA.map((s) => h('a', { href: `#/extra/${s.id}`, class: 'bude' }, h('span', { class: 'fi', 'aria-hidden': 'true' }, s.i), h('b', { lang: 'fr' }, s.t), h('small', {}, s.k), h('span', { class: 'fs' }, S.extra[s.id] ? `+${S.extra[s.id]}` : 'Offen')))));
