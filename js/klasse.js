// Klassenspiele: gemeinsame Texte und die Ansicht auf den iPads. Gesteuert wird an der Tafel (tafel-klasse.js).
// Übertragen werden nur Nummern, alle Texte stehen hier.
'use strict';
const RUFE = [['Laisse-nous chanter !', 'Lass uns singen!'], ['Rends-nous le micro !', 'Gib uns das Mikro zurück!']];
function yeti(laune = 'wut', w = 360) {
  const froh = laune === 'froh', baff = laune === 'baff';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 330" width="${w}" class="yeti ${laune}" role="img" aria-label="Yéti Grognon, ${froh ? 'glücklich' : baff ? 'verdattert' : 'wütend'}">
  <path d="M64 170 Q8 170 14 ${froh ? 90 : 236} Q30 ${froh ? 70 : 258} 48 ${froh ? 92 : 236} Q50 200 90 206Z M256 170 Q312 170 306 ${froh ? 90 : 236} Q290 ${froh ? 70 : 258} 272 ${froh ? 92 : 236} Q270 200 230 206Z" fill="#dfeefb" stroke="#7fa3c9" stroke-width="5" stroke-linejoin="round"/>
  <path d="M160 34 L182 22 L188 44 L214 40 L212 64 L238 70 L230 94 L254 110 L244 134 L262 158 L250 182 L266 208 L252 232 L262 260 L242 276 L238 304 L82 304 L78 276 L58 260 L68 232 L54 208 L70 182 L58 158 L76 134 L66 110 L90 94 L82 70 L108 64 L106 40 L132 44 L138 22Z" fill="#f6fbff" stroke="#7fa3c9" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="116" cy="308" rx="38" ry="15" fill="#8fb4da"/><ellipse cx="204" cy="308" rx="38" ry="15" fill="#8fb4da"/>
  <path d="M160 74 Q232 74 226 134 Q222 192 160 192 Q98 192 94 134 Q88 74 160 74Z" fill="#8fb4da" stroke="#5e86b0" stroke-width="4"/>
  <circle cx="132" cy="122" r="17" fill="#fff"/><circle cx="188" cy="122" r="17" fill="#fff"/><circle cx="${baff ? 126 : 135}" cy="${baff ? 116 : 124}" r="7.5" fill="#16233c"/><circle cx="${baff ? 194 : 185}" cy="${baff ? 128 : 124}" r="7.5" fill="#16233c"/>
  <path d="${froh || baff ? 'M112 98 Q132 86 150 98 M170 98 Q188 86 208 98' : 'M108 92 L152 112 M212 92 L168 112'}" fill="none" stroke="#2f4c70" stroke-width="9" stroke-linecap="round"/>
  <path d="${froh ? 'M126 152 Q160 188 194 152Z' : baff ? 'M146 162 a14 12 0 1 0 28 0 a14 12 0 1 0 -28 0' : 'M122 170 Q160 138 198 170 Q160 162 122 170Z'}" fill="#7c1420" stroke="#2f4c70" stroke-width="4" stroke-linejoin="round"/>
  ${froh ? '' : '<path d="M140 158 l6 12 l6 -14 M168 156 l6 14 l6 -12" fill="#fff" stroke="#2f4c70" stroke-width="2"/>'}
  ${froh ? '<path d="M96 62 Q150 -14 222 50 Q160 36 96 62Z" fill="#d7263d"/><circle cx="228" cy="56" r="13" fill="#fff"/><path d="M92 66 Q160 34 226 62" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>' : '<path d="M106 58 L84 26 M214 58 L236 26" stroke="#5e86b0" stroke-width="13" stroke-linecap="round"/>'}
  <g transform="translate(${froh ? '30 82' : '30 246'}) rotate(-20)"><rect x="-5" y="0" width="10" height="42" rx="4" fill="#2b2f3a"/><circle cy="-6" r="13" fill="#9aa4b5" stroke="#2b2f3a" stroke-width="4"/></g></svg>`;
}

// ---------------------------------------------------------------- Boss: Fragen
const B_VERBEN = [['il chante', 'il a chanté', 'il chantait'], ['elle raconte', 'elle a raconté', 'elle racontait'], ['ils attendent', 'ils ont attendu', 'ils attendaient'], ['il vient', 'il est venu', 'il venait'], ['elle fait', 'elle a fait', 'elle faisait'], ['ils annoncent', 'ils ont annoncé', 'ils annonçaient'], ['il dort', 'il a dormi', 'il dormait'], ['on voit', 'on a vu', 'on voyait'], ['elle demande', 'elle a demandé', 'elle demandait'], ['il parle', 'il a parlé', 'il parlait']];
const B_FEST = [
  ['„Zuerst“ heißt …', 'd’abord', 'enfin', 'ensuite'], ['„Schließlich“ heißt …', 'enfin', 'd’abord', 'parce que'], ['„Dann“ heißt …', 'ensuite', 'pourtant', 'd’abord'], ['„Im Refrain“ heißt …', 'dans le refrain', 'sur le refrain', 'chez le refrain'],
  ['Was ist richtig?', 'Dans cette chanson, il s’agit d’un arbre.', 'La chanson s’agit d’un arbre.', 'Cette chanson s’agit un arbre.'], ['Welcher Satz passt in ein résumé?', 'La chanson parle d’un enfant.', 'J’adore cette chanson.', 'Cette chanson est nulle.'],
  ['Was gehört in den ersten Satz?', 'Titel und Thema', 'eure Meinung', 'ein Zitat'], ['In welcher Zeit steht das résumé?', 'présent', 'imparfait', 'passé composé'], ['„Das Lied handelt von …“', 'La chanson parle de …', 'La chanson parle à …', 'La chanson parle pour …'], ['Was fehlt? „Il est triste … il fait froid.“ (weil)', 'parce qu’', 'alors', 'mais'],
];
let bossBeutel = [];
function bossFrage() {
  if (!bossBeutel.length) {
    const V = lied().vocab, vok = mix(V).map((v) => [`${v.e} ${v.de}`, v.fr, ...mix(V.filter((x) => x !== v && x.e !== v.e)).slice(0, 2).map((x) => x.fr)]);
    bossBeutel = mix([...vok, ...B_VERBEN.map((v) => ['Welche Form ist présent?', ...v]), ...B_FEST]);
  }
  return bossBeutel.pop();
}

// ---------------------------------------------------------------- Schatzsuche: Orte (3 × 3) und Hinweise
// [Name, Bild, Hinweis Runde 1, Übersetzung, Rätsel ab Runde 2, Übersetzung]
const ORTE = [
  ['la montagne', '🏔️', 'J’ai cherché à la montagne : rien, seulement une chèvre fatiguée.', 'Nicht auf dem Berg, da ist nur eine müde Ziege.', 'Là-bas, on ne peut pas faire de ski.', 'Dort kann man nicht Ski fahren.'],
  ['le château', '🏰', 'J’ai cherché au château : rien, seulement un fantôme en pyjama.', 'Nicht im Schloss, da ist nur ein Gespenst im Schlafanzug.', 'Là-bas, il n’y a pas de chevalier.', 'Dort gibt es keinen Ritter.'],
  ['l’église', '⛪', 'J’ai cherché à l’église : rien, seulement une souris qui chante.', 'Nicht in der Kirche, da ist nur eine singende Maus.', 'Là-bas, on n’entend pas de cloches.', 'Dort hört man keine Glocken.'],
  ['la forêt', '🌲', 'J’ai cherché dans la forêt : rien, seulement un loup végétarien.', 'Nicht im Wald, da ist nur ein vegetarischer Wolf.', 'Là-bas, il n’y a pas de loup.', 'Dort gibt es keinen Wolf.'],
  ['la boulangerie', '🥐', 'J’ai cherché à la boulangerie : rien, on a déjà tout mangé.', 'Nicht in der Bäckerei, da ist schon alles aufgegessen.', 'Là-bas, on n’achète pas de croissants.', 'Dort kauft man keine Croissants.'],
  ['le marché de Noël', '🎪', 'J’ai cherché au marché de Noël : rien, seulement trois lutins perdus.', 'Nicht auf dem Weihnachtsmarkt, da sind nur drei verirrte Wichtel.', 'Là-bas, il n’y a pas de marchands.', 'Dort gibt es keine Händler.'],
  ['l’étable', '🐄', 'J’ai cherché dans l’étable : rien, et la vache a mangé mon bonnet.', 'Nicht im Stall, und die Kuh hat meine Mütze gefressen.', 'Là-bas, il n’y a pas de vache.', 'Dort gibt es keine Kuh.'],
  ['la gare', '🚂', 'J’ai cherché à la gare : rien, le trésor n’a pas pris le train.', 'Nicht am Bahnhof, der Schatz hat nicht den Zug genommen.', 'Là-bas, on ne prend pas le train.', 'Dort nimmt man nicht den Zug.'],
  ['le lac gelé', '⛸️', 'J’ai cherché au lac gelé : rien, et maintenant j’ai froid aux fesses.', 'Nicht am zugefrorenen See, und jetzt ist mein Po kalt.', 'Là-bas, on ne peut pas patiner.', 'Dort kann man nicht Schlittschuh laufen.'],
];
const LINIEN = [
  ['Le trésor n’est pas dans la rangée du haut.', 'Nicht in der oberen Reihe.'], ['Le trésor n’est pas dans la rangée du milieu.', 'Nicht in der mittleren Reihe.'], ['Le trésor n’est pas dans la rangée du bas.', 'Nicht in der unteren Reihe.'],
  ['Le trésor n’est pas dans la colonne de gauche.', 'Nicht in der linken Spalte.'], ['Le trésor n’est pas dans la colonne du milieu.', 'Nicht in der mittleren Spalte.'], ['Le trésor n’est pas dans la colonne de droite.', 'Nicht in der rechten Spalte.'],
];
// Hinweis-Code: 0–5 = Reihe/Spalte ausgeschlossen, 10–18 = Ort ausgeschlossen
const hinweisText = (c, q) => (c < 10 ? LINIEN[c] : q === 0 ? ORTE[c - 10].slice(2, 4) : ORTE[c - 10].slice(4, 6));
const FUNDE = [['une clé en chocolat', 'ein Schlüssel aus Schokolade', '🗝️'], ['une carte pleine de confiture', 'eine Karte voller Marmelade', '🗺️'], ['le trésor : mille macarons', 'der Schatz: tausend Macarons', '🎁']];

// ---------------------------------------------------------------- iPad
let KL = null, klZeichen = '', klVorher = '#/haus', klUhr = null, klWahl = -1, klWahlZ = '';
const ganzZ = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
const klLaeuft = () => !!KL && !['sieg', 'aus', 'ende'].includes(KL.ph);
function klasseMsg(m) {
  if (!S.n || !S.song) return;
  if (m.art === null) { const da = location.hash === '#/klasse'; KL = null; klZeichen = ''; clearTimeout(klUhr); klHinweis(); if (da) gehe(klVorher); return; }
  if (!['boss', 'schatz'].includes(m.art) || !ganzZ(m.r, 1, 1e9) || !(m.art === 'boss' ? ['start', 'kampf', 'schild', 'sieg', 'aus'] : ['suche', 'auf', 'ende']).includes(m.ph)) return;
  if (m.art === 'boss' && !(ganzZ(m.hp, 0, 100) && ganzZ(m.s, 0, 999) && ganzZ(m.ruf, 0, 1))) return;
  if (m.art === 'schatz' && !(ganzZ(m.q, 0, 2) && ganzZ(m.a, 0, 9) && ganzZ(m.f, 0, 3) && ganzZ(m.o, -1, 8) && m.z && typeof m.z === 'object')) return;
  KL = m; clearTimeout(klUhr); klUhr = setTimeout(() => klasseMsg({ art: null }), 20000); // Tafel weg: zurück zum eigenen Stand
  if (m.ph === 'sieg') S.kl.boss = 300; if (m.art === 'schatz' && m.f) S.kl.schatz = Math.max(S.kl.schatz || 0, m.f * 100); sichern();
  if (S.klr !== m.r && klLaeuft()) { S.klr = m.r; S.klh = 0; sichern(); klZeichen = ''; if (location.hash !== '#/klasse') { klVorher = location.hash || '#/haus'; ton('jingle'); gehe('#/klasse'); return; } }
  klHinweis(); if (location.hash === '#/klasse') vKlasse(false);
}
function klHinweis() { const e = $('#klhinweis'); if (e) e.hidden = !klLaeuft(); }
function vKlasse(neu = true) {
  if (!KL) return gehe('#/haus');
  const z = [KL.art, KL.r, KL.ph, KL.ruf, KL.q, KL.a].join('/'); if (!neu && z === klZeichen) return klStand(); klZeichen = z; kopf(); neuesLeben(); // beendet laufende Zeitgeber der letzten Phase
  const zurueck = () => h('a', { class: 'btn hell', href: klVorher }, 'Zurück zu eurer Mission');
  const karte = (...k) => zeige('spiel', h('section', { class: 'karte klkarte' }, ...k));
  if (KL.art === 'boss') {
    if (KL.ph === 'start') karte(h('div', { html: yeti('wut', 200) }), h('h1', { lang: 'fr' }, 'Alerte ! Le Yéti Grognon !'), h('p', {}, 'Er hat das Mikrofon des Chors geklaut. Besiegt ihn zusammen mit der ganzen Klasse! Jede richtige Antwort ist ein Schneeball.'), h('p', { class: 'regel' }, 'Gleich geht es los …'));
    else if (KL.ph === 'schild') { ton('hopp'); karte(h('div', { class: 'gi' }, '🧊'), h('h1', {}, 'Eisschild!'), h('p', {}, 'Eure Schneebälle prallen ab. Steht alle auf und ruft gemeinsam zur Tafel:'), h('p', { class: 'ruf', lang: 'fr' }, `« ${RUFE[KL.ruf][0]} »`), h('p', {}, RUFE[KL.ruf][1])); }
    else if (KL.ph === 'kampf') kampf(karte);
    else if (KL.ph === 'sieg') { ton('lied'); konfetti(160); karte(h('div', { html: yeti('froh', 200) }), h('h1', {}, 'Gewonnen!'), h('p', {}, 'Der Yeti war nur traurig, weil er nie mitsingen durfte. Jetzt ist er im Chor.'), h('p', { class: 'aufstieg' }, `+300 Punkte für alle · euer Team: ${S.klh || 0} Treffer`), zurueck()); }
    else karte(h('div', { html: yeti('baff', 180) }), h('h1', {}, 'Der Yeti ist eingeschlafen'), h('p', {}, 'Die Zeit ist um, aber er schnarcht im Takt. Vielleicht gibt es eine Revanche.'), zurueck());
    return klStand();
  }
  if (KL.ph === 'suche') return suche(karte);
  if (KL.ph === 'auf') { const gut = KL.o >= 0 && KL.ok === 1; ton(gut ? 'jingle' : 'bad'); if (gut) konfetti(); return karte(h('div', { class: 'gi' }, gut ? FUNDE[KL.q][2] : '🧦'), h('h1', {}, gut ? 'Gefunden!' : 'Nur eine alte Socke!'), h('p', {}, gut ? h('b', { lang: 'fr' }, FUNDE[KL.q][0]) : 'Der Schatz ist woanders. Schaut zur Tafel.')); }
  ton('lied'); if (KL.f) konfetti(160); karte(h('div', { class: 'gi' }, '🎁'), h('h1', {}, KL.f === 3 ? 'Schatz gehoben!' : `${KL.f} von 3 Funden`), h('p', { class: 'aufstieg' }, `+${KL.f * 100} Punkte für alle`), zurueck());
}
function klStand() { const b = $('#klhp'); if (b && KL?.art === 'boss') { b.style.width = `${KL.hp}%`; $('#klzeit').textContent = `⏱ ${KL.s} s`; } }
const klSende = (o) => LIVE?.sende({ id: S.id, r: KL.r, ...o });
function kampf(karte) {
  const L = neuesLeben(), feld = h('div', {}), l = h('div', { class: 'leiste' }, h('span', { id: 'klzeit' }), h('b', { class: 'serie' }), h('span', { id: 'kltreffer' })); let serie = 0, n = 0;
  S.start = (S.start || 0) + 1; karte(h('div', { class: 'dran', 'aria-live': 'polite' }), h('div', { class: 'hpleiste', 'aria-label': 'Kraft des Yetis' }, h('i', { id: 'klhp' })), l, feld);
  const stand = () => { $('#kltreffer').textContent = `Treffer: ${S.klh || 0}`; $('.serie', l).textContent = serie >= 3 ? `🔥 ${serie}er-Serie` : ''; };
  function neu() {
    const [f, gut, ...falsch] = bossFrage(); let zu = false; dran(n++); stand();
    const kn = mix([gut, ...falsch]).map((t) => h('button', { type: 'button', class: 'btn hell', onclick(e) {
      if (zu) return; zu = true; const b = e.currentTarget; kn.forEach((x) => { x.disabled = true; });
      if (t === gut) { serie++; const plus = serie % 5 === 0 ? 3 : 1; S.klh = (S.klh || 0) + plus; sichern(); klSende({ t: 'b', h: S.klh }); b.classList.add('richtig'); ton('platsch'); if (plus > 1) toast('💥 Super-Schneeball: 3 Treffer!', 'gold'); stand(); return L.nach(neu, 450); }
      serie = 0; stand(); ton('bad'); b.classList.add('falschw'); kn.find((x) => x.textContent === gut).classList.add('richtig');
      feld.append(h('div', { class: 'falsch eis' }, h('b', {}, '🥶 Der Yeti hat euch eingeschneit!'), ' Kurz auftauen …')); L.nach(neu, 3000);
    } }, t));
    feld.replaceChildren(h('p', { class: 'quizfrage' }, f), h('div', { class: 'wahl' }, ...kn));
  }
  neu();
}
function suche(karte) {
  neuesLeben(); const meine = (Array.isArray(KL.z[S.id]) ? KL.z[S.id] : []).filter((c) => ganzZ(c, 0, 5) || ganzZ(c, 10, 18)), q = KL.q, z = [KL.r, q, KL.a].join('/'); if (klWahlZ !== z) { klWahlZ = z; klWahl = -1; }
  const info = h('p', { class: 'regel', 'aria-live': 'polite' }), felder = ORTE.map(([n, e], i) => h('button', { type: 'button', class: 'ort', onclick: () => { klWahl = i; ton('tick'); klSende({ t: 'w', q, a: KL.a, o: i }); mal(); } }, h('i', { 'aria-hidden': 'true' }, e), h('span', { lang: 'fr' }, n)));
  const mal = () => { felder.forEach((b, i) => b.setAttribute('aria-pressed', i === klWahl)); info.textContent = klWahl < 0 ? 'Einigt euch mit der Klasse und tippt auf den Ort.' : 'Markiert! Ihr könnt noch wechseln, bis gegraben wird.'; };
  karte(h('h1', { lang: 'fr' }, `La chasse au trésor ${q + 1}/3`), h('p', {}, meine.length ? 'Nur ihr habt diesen Hinweis. Lest ihn der Klasse laut auf Französisch vor und hört den anderen gut zu.' : 'Ihr seid die Kartenprofis: Hört allen Hinweisen zu und streicht Orte.'),
    ...meine.map((c) => { const [f, d] = hinweisText(c, q), de = h('small', { hidden: true }, d); return h('div', { class: 'zettel' }, h('p', { lang: 'fr' }, f), de, h('button', { type: 'button', class: 'btn klein hell', onclick(e) { de.hidden = false; e.currentTarget.remove(); } }, 'Hilfe auf Deutsch')); }),
    h('div', { class: 'schatzkarte' }, ...felder), info); mal();
  if (klWahl >= 0) klSende({ t: 'w', q, a: KL.a, o: klWahl });
}
