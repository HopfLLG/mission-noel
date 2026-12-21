// Ansichten: Start, Atelier (Übersicht), Spiel, Ergebnis, Finale, Urkunde
'use strict';
const M = $('#main');
const alle = new URLSearchParams(location.search).has('alle');
let beamer = false; // Live-Verbindung steht
const NOETIG = 4; // so viele Fenster öffnen das Finale, das Résumé muss dabei sein
const geschafft = () => SPIELE.filter((s) => S.best[s.id]).length;
const finaleOffen = () => alle || (!!S.best.resume && geschafft() >= NOETIG);
const resumeOffen = () => alle || !!S.best.resume || VORHER.every((x) => S.best[x]);
const sterne = (n) => `<span class="sterne" role="img" aria-label="${n} von 3 Sternen">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'an' : ''}">★</i>`).join('')}</span>`;
const zeige = (kl, ...k) => { M.className = kl; M.replaceChildren(...k.filter(Boolean)); scrollTo(0, 0); };
const gehe = (z) => { if (location.hash === z) route(); else location.hash = z; };
const wuerfel = () => [NAME_A, NAME_B, NAME_C].map((l) => Math.floor(Math.random() * l.length));
const neueId = () => Array.from({ length: 16 }, () => pick([...'abcdefghijklmnopqrstuvwxyz0123456789'])).join('');

// ---------------------------------------------------------------- Start
function vStart() {
  let name = S.n || wuerfel(), g = S.g || 3, song = S.song, taps = 0;
  const fest = Object.keys(S.best).length > 0 || !!(S.rs.t || '').trim(); // Lied steht fest, sobald etwas geschafft ist
  const feld = h('b', { class: 'elfname', lang: 'fr' }, teamName(name));
  const r = h('button', { type: 'button', class: 'baumknopf', 'aria-label': 'Am Baum rütteln', html: baumBild(geschafft(), !!S.best.finale) });
  r.onclick = () => {
    r.classList.remove('stups'); void r.offsetWidth; r.classList.add('stups'); ton('hopp');
    if (++taps === 5 && !S.hid.includes('baum')) { toast('🎄 Da fällt etwas aus den Zweigen …'); fund('baum'); }
  };
  const rollen = h('p', { class: 'rollen', 'aria-live': 'polite' });
  const lieder = SONGS.map((s) => h('button', { type: 'button', lang: 'fr', disabled: fest, onclick: () => { song = s.id; stimmeLaden(song); zeigG(); ton('tick'); } }, h('i', { 'aria-hidden': 'true' }, s.emoji), s.title));
  const knoepfe = [2, 3, 4].map((k) => h('button', { type: 'button', 'aria-label': `Zu ${['zweit', 'dritt', 'viert'][k - 2]}`, onclick: () => { g = k; zeigG(); ton('tick'); } }, k));
  const zeigG = () => {
    lieder.forEach((b, i) => b.setAttribute('aria-pressed', SONGS[i].id === song));
    knoepfe.forEach((b, i) => b.setAttribute('aria-pressed', i + 2 === g));
    rollen.innerHTML = 'Verteilt die Farben: ' + WICHTEL.slice(0, g).map(([n, f]) => `<span class="wfarbe" style="--w:${f}"><i></i>${n}</span>`).join(' ');
  };
  zeigG();
  zeige('start',
    h('section', { class: 'held' },
      h('div', { class: 'heldtext' },
        h('h1', {}, 'Das Liederbuch ist leer!'),
        h('p', { class: 'gross' }, 'Ein Schneesturm hat die Seiten aus dem Liederbuch des Père Noël geweht. Jetzt weiß der Chor nicht mehr, wovon seine Lieder handeln, und der Stern auf dem Baum bleibt dunkel. Schreibt die Seite zu eurem Lied neu!'),
        h('div', { class: 'ausweis' }, h('b', {}, fest ? 'Euer Lied (wechseln: im Atelier „Neu anfangen“)' : 'Welches Lied habt ihr?'), h('div', { class: 'lieder', role: 'group', 'aria-label': 'Lied' }, ...lieder),
          h('b', {}, 'Wie viele seid ihr?'), h('div', { class: 'groesse', role: 'group', 'aria-label': 'Teamgröße' }, ...knoepfe), rollen, h('small', {}, 'Euer Teamname'), feld,
          h('button', { type: 'button', class: 'btn klein hell', onclick: () => { name = wuerfel(); feld.textContent = teamName(name); feld.classList.remove('pop'); void feld.offsetWidth; feld.classList.add('pop'); ton('tick'); } }, '🎲 Neuer Name')),
        h('button', { type: 'button', class: 'btn gross rot', onclick: () => { if (!song) return toast('Wählt zuerst euer Lied.', 'rot'); S.n = name; S.g = g; S.song = song; S.id = S.id || neueId(); sichern(); kopf(); ton('jingle'); gehe('#/haus'); } }, S.n ? 'Weiterspielen' : 'Mission starten')),
      h('div', { class: 'heldbild' }, r,
        h('aside', { class: 'mitspielen' }, h('img', { src: 'img/qr.svg', alt: 'QR-Code zum Spiel', width: 170, height: 170 }),
          h('p', {}, h('b', {}, 'Mitspielen'), h('br'), 'hopfllg.github.io/', h('br'), 'mission-noel')))));
}

// ---------------------------------------------------------------- Atelier: Fenster gehen an
function vHaus() {
  const p = summe(), [, rn, ri] = rang(p), nx = RAENGE.find((r) => r[0] > p), g = geschafft(), off = finaleOffen();
  const fensterL = SPIELE.map((s) => {
    const b = S.best[s.id], zu = s.id === 'resume' && !resumeOffen();
    return h('a', { href: `#/spiel/${s.id}`, class: 'fenst' + (b ? ' an' : '') + (zu ? ' zu' : '') }, h('span', { class: 'fi', 'aria-hidden': 'true' }, zu ? '🔒' : s.i), h('b', { lang: 'fr' }, s.t), h('small', {}, s.k),
      h('span', { class: 'fs', html: b ? `${sterne(b.stars)} ${zahl(b.pts)}` : zu ? 'Erst 💡 und ⚖️' : 'Noch dunkel' }));
  });
  const fin = 'Finale: Der Stern', tuer = off
    ? h('a', { href: '#/finale', class: 'tuer offen' }, h('span', { html: stern(!!S.best.finale, 78) }), h('span', {}, h('b', {}, S.best.finale ? 'Der Stern leuchtet! Noch einmal?' : fin), h('small', {}, 'Die Tür ist offen.')))
    : h('div', { class: 'tuer' }, h('span', { class: 'fi', 'aria-hidden': 'true' }, '🔒'), h('span', {}, h('b', {}, fin), h('small', {}, `Bringt ${NOETIG} Fenster zum Leuchten (${Math.min(g, NOETIG)} von ${NOETIG}), euer résumé muss dabei sein.`)));
  zeige('haus',
    h('section', { class: 'stand' }, h('div', {}, h('small', { lang: 'fr' }, `${lied().emoji} ${teamName(S.n)}`), h('b', { lang: 'fr' }, `${ri} ${rn}`)), h('p', {}, nx ? `Noch ${zahl(nx[0] - p)} Punkte bis „${nx[1]}“` : 'Höher geht es nicht.')),
    h('section', { class: 'gebaeude' }, h('div', { class: 'mond', 'aria-hidden': 'true' }), versteck('mond', 'v1'), h('div', { class: 'schornstein' }, versteck('schornstein', 'v2')),
      h('div', { class: 'dach' }, h('h1', { lang: 'fr' }, 'Atelier du Père Noël')), h('div', { class: 'wand' }, h('div', { class: 'fensterreihe' }, ...fensterL), tuer)),
    h('a', { id: 'klhinweis', class: 'btn rot', href: '#/klasse', hidden: !klLaeuft() }, '⚔️ Klassenspiel läuft: Mitmachen!'), markt(),
    h('section', { class: 'fuss' }, textKnopf(), h('br'), h('p', {}, `Goldene Noten: ${S.hid.length} von 5. Manche sind in diesem Haus versteckt, andere tauchen erst beim Spielen auf.`), h('p', { class: 'beamer' + (beamer ? ' ok' : '') }, beamer ? BEAMER_AN : BEAMER_AUS),
      h('div', { class: 'zwei' }, S.best.finale ? h('a', { class: 'btn klein hell', href: '#/urkunde' }, 'Urkunde ansehen') : null, (S.rs.t || '').trim() ? kopierKnopf() : null, h('a', { class: 'btn klein hell', href: '#/start' }, 'Zum Baum'), h('button', { type: 'button', class: 'btn klein hell', onclick: neustart }, 'Neu anfangen'))));
}
function neustart() {
  const d = fenster(h('h2', {}, 'Alles löschen?'), h('p', {}, 'Punkte, Sterne und euer résumé auf diesem Gerät sind dann weg. Kopiert den Text vorher, wenn ihr ihn noch braucht.'),
    h('div', { class: 'zwei' }, h('button', { type: 'button', class: 'btn klein hell', onclick: () => d.close() }, 'Behalten'),
      h('button', { type: 'button', class: 'btn klein rot', onclick: () => { d.close(); const id = S.id; S = leer(S.ton); S.id = id; sichern(); gehe('#/start'); } }, 'Löschen')));
}

// ---------------------------------------------------------------- Spiel und Ergebnis
function vSpiel(id) {
  const s = SPIELE.find((x) => x.id === id);
  if (!s) return gehe('#/haus');
  if (id === 'resume') { if (resumeOffen()) return vResume(); toast('Bringt zuerst „Comment faire ?“ und „Essentiel ou détail ?“ zum Leuchten.'); return gehe('#/haus'); }
  const b = S.best[id];
  zeige('spiel', h('section', { class: 'karte intro' }, h('div', { class: 'gi', 'aria-hidden': 'true' }, s.i), h('h1', { lang: 'fr' }, s.t), h('p', { html: s.wie }), s.vor ? s.vor() : null, h('p', { class: 'regel' }, 'iPad in die Mitte. Erst einigen, dann tippen. Oben steht, wer dran ist.'),
    b ? h('p', { class: 'rekord', html: `Euer Rekord: ${zahl(b.pts)} Punkte ${sterne(b.stars)}` }) : null,
    h('div', { class: 'zwei' }, h('a', { class: 'btn hell', href: '#/haus' }, 'Zurück'), h('button', { type: 'button', class: 'btn gruen', onclick: () => los(s) }, 'C’est parti !'))));
}
function los(s) {
  const L = neuesLeben(), box = h('section', { class: 'karte brett b-' + s.id }, h('div', { class: 'dran', 'aria-live': 'polite' }));
  S.start = (S.start || 0) + 1; sichern();
  zeige('spiel', box);
  s.fn(box, L, (e) => { if (L.an) ergebnis(s, e); });
}
function werten(id, e) {
  const alt = S.best[id], neu = !alt || e.pts > alt.pts;
  S.best[id] = { pts: neu ? e.pts : alt.pts, stars: Math.max(e.stars, alt?.stars || 0) };
  sichern(); kopf();
  return neu && !!alt;
}
function ergebnis(s, e) {
  neuesLeben();
  const vorR = rang()[1], vorF = finaleOffen(), vorT = resumeOffen(), rekord = werten(s.id, e), neuR = rang(), text = s.id === 'resume';
  ton('jingle'); if (e.stars === 3) konfetti();
  const bonbon = h('button', { type: 'button', class: 'bonbon', onclick: () => {
    ton('knall'); konfetti(40); const n = S.witz++, [w1, w2] = WITZE[n % WITZE.length]; sichern();
    const w = h('blockquote', { class: 'witz' }, h('p', { lang: 'fr' }, w1), h('small', {}, w2)); if (n >= 2) { const v = versteck('witz', 'im'); if (v) w.append(v); } bonbon.replaceWith(w);
  } }, h('span', { 'aria-hidden': 'true' }, '🍬'), 'Knallbonbon ziehen');
  zeige('spiel', h('section', { class: 'karte ergebnis' }, h('div', { class: 'grosssterne', html: sterne(e.stars) }), h('h1', {}, `${zahl(e.pts)} Punkte`),
    rekord ? h('p', { class: 'rekord' }, 'Neuer Rekord!') : null, h('p', {}, e.info),
    neuR[1] !== vorR ? h('p', { class: 'aufstieg' }, `${neuR[2]} Befördert: ${neuR[1]}`) : null,
    !vorT && resumeOffen() ? h('p', { class: 'aufstieg' }, '📜 Das Fenster „Votre résumé“ ist offen!') : null,
    !vorF && finaleOffen() ? h('p', { class: 'aufstieg' }, '🚪 Die Tür zum Finale ist offen!') : null,
    e.merke.length ? h('div', { class: 'merken' }, h('b', {}, text ? 'Das könnt ihr noch verbessern:' : 'Zum Merken:'), h('ul', {}, ...e.merke.slice(0, 4).map((m) => h('li', { html: m })))) : null,
    h('div', {}, bonbon),
    h('div', { class: 'zwei' }, h('button', { type: 'button', class: 'btn hell', onclick: () => (text ? vResume() : los(s)) }, text ? 'Text verbessern' : 'Nochmal spielen'), text ? kopierKnopf() : null, h('a', { class: 'btn gruen', href: '#/haus' }, 'Zum Atelier'))));
}

// ---------------------------------------------------------------- Finale: Résumés den richtigen Liedern zuordnen
function vFinale() {
  if (!finaleOffen()) return gehe('#/haus');
  const L = neuesLeben(), A = mix(SONGS.filter((s) => s.id !== S.song)), ziele = A.slice(0, 3); let i = -1, fehl = 0;
  const bild = h('div', { class: 'nasebild', html: baumBild(3, false, 150) }), auf = h('p', { class: 'auftrag' }), feld = h('div', {});
  S.start = (S.start || 0) + 1;
  zeige('spiel', h('section', { class: 'karte brett finale' }, h('div', { class: 'dran', 'aria-live': 'polite' }), h('h1', {}, 'Welche Seite gehört zu welchem Lied?'), auf, bild, feld));
  function neu() {
    if (++i >= ziele.length) return fertig();
    const z = ziele[i], aus = h('div', { class: 'antwort', 'aria-live': 'polite' }), O = mix([z, ...mix(A.filter((x) => x !== z)).slice(0, 2)]); dran(i);
    bild.innerHTML = baumBild(3 + i, false, 150);
    auf.textContent = `Seite ${i + 1} von 3 hat ihren Titel verloren. Lest das résumé und findet das Lied. So merkt ihr, ob ein résumé auch hilft, wenn man den Liedtext nicht kennt.`;
    const kn = O.map((s) => h('button', { type: 'button', class: 'btn hell', lang: 'fr', onclick(e) {
      const b = e.currentTarget;
      if (s !== z) { fehl++; b.disabled = true; b.classList.add('falschw'); ton('bad'); return aus.replaceChildren(h('div', { class: 'falsch' }, 'Dieses Lied handelt von etwas anderem. Lest noch einmal genau.')); }
      ton('ok'); b.classList.add('richtig'); kn.forEach((x) => { x.disabled = true; }); bild.innerHTML = baumBild(4 + i, false, 150);
      const w = h('button', { type: 'button', class: 'btn klein', onclick: neu }, i < 2 ? 'Nächste Seite' : 'Stern anzünden'); aus.replaceChildren(h('div', { class: 'gut' }, 'Bravo ! Die Seite ist wieder komplett.'), w); w.focus({ preventScroll: true });
    } }, `${s.emoji} ${s.title}`));
    feld.replaceChildren(h('p', { class: 'seite', lang: 'fr' }, RESUME[z.id].model.replace(/«[^»]*»/, '« … »')), h('div', { class: 'wahl' }, ...kn), aus);
  }
  function fertig() {
    werten('finale', { pts: Math.max(400, 1000 - fehl * 150), stars: fehl === 0 ? 3 : fehl <= 2 ? 2 : 1 }); ton('lied'); konfetti(160);
    zeige('abflug', h('div', { class: 'szene' }, h('div', { class: 'grossmond' }), h('div', { class: 'flieger', html: `<span>${schlitten(150)}</span><span>${stern(true, 120)}</span>` })), h('h1', {}, 'Der Stern leuchtet!'),
      h('p', { class: 'gross' }, 'Das Liederbuch ist wieder komplett. Der Chor weiß jetzt, wovon er singt, und der Schlitten findet seinen Weg.'),
      h('a', { class: 'btn gross rot', href: '#/urkunde' }, 'Zur Urkunde'));
  }
  L.nach(neu, 0);
}

// ---------------------------------------------------------------- Urkunde
function vUrkunde() {
  if (!S.best.finale) return gehe('#/haus');
  const [, rn, ri] = rang(), st = Object.values(S.best).reduce((a, b) => a + b.stars, 0), zeile = (a, b) => h('div', {}, h('dt', {}, a), h('dd', {}, b));
  zeige('urk', h('section', { class: 'urkunde' }, h('div', { html: baumBild(6, true, 130) }), h('small', { lang: 'fr' }, 'Atelier du Père Noël'), h('h1', { lang: 'fr' }, teamName(S.n)), h('p', {}, 'hat die Seite zu ', h('b', { lang: 'fr' }, `„${lied().title}“`), ' gerettet und trägt ab sofort den Titel:'), h('p', { class: 'titel', lang: 'fr' }, `${ri} ${rn}`),
    h('dl', {}, zeile('Punkte', zahl(summe())), zeile('Sterne', `${st} von 21`), zeile('Noten', `${S.hid.length} von 5`)), h('p', { class: 'gruss', lang: 'fr' }, 'Joyeux Noël, chère 10a !')),
  h('div', { class: 'kopie' }, h('p', {}, 'Nicht vergessen: Kopiert euer résumé und gebt es in Moodle für Mme Hopf ab.'), kopierKnopf('')),
  h('div', { class: 'zwei' }, h('a', { class: 'btn hell', href: '#/haus' }, 'Punkte verbessern'), h('button', { type: 'button', class: 'btn rot', onclick: () => { konfetti(); ton('lied'); } }, 'Noch mal feiern')));
}

const BEAMER_AN = 'Mit dem Beamer verbunden', BEAMER_AUS = 'Ohne Beamer-Verbindung, das Spiel läuft trotzdem';

// ---------------------------------------------------------------- Navigation
function route() {
  neuesLeben(); $$('dialog').forEach((d) => d.close()); kopf();
  const [, a, b] = location.hash.split('/');
  if (!S.n || !S.g || !S.id || !SONGS.some((s) => s.id === S.song)) return vStart();
  stimmeLaden();
  ({ haus: vHaus, finale: vFinale, urkunde: vUrkunde, spiel: () => vSpiel(b), extra: () => vExtra(b), klasse: () => vKlasse() }[a] || vStart)();
}
$('#ton').addEventListener('click', () => { S.ton = !S.ton; sichern(); kopf(); ton('ok'); });
addEventListener('hashchange', route);
route();
LIVE = liveKanal({
  msg(m) { if (m.t === 'hallo') melden(Math.random() * 1500); else if (m.t === 'spiel') klasseMsg(m); },
  status(ok) { beamer = ok; const e = $('.beamer'); if (e) { e.classList.toggle('ok', ok); e.textContent = ok ? BEAMER_AN : BEAMER_AUS; } if (ok) melden(); },
});
setInterval(() => { if (!document.hidden) melden(Math.random() * 3000); }, 25000);
