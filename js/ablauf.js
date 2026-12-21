// Ablauf der Doppelstunde an der Tafel: zählt die Phasen herunter und kündigt die nächste mit Glocke und Karte an.
// Zeiten ändern: nur die Minuten (m) anpassen.
'use strict';
const PHASEN = [
  { m: 8, i: '📱', t: 'Formez les équipes !', d: 'Teams nach Liedern bilden, QR-Code scannen, Mission starten.' },
  { m: 7, i: '🔤', t: 'Les mots de Noël', d: 'Fenster 1 und 2: „Mots en images“ und „Salade de lettres“.' },
  { m: 4, i: '🕵️', t: 'Vrai ou faux ?', d: 'Fenster 3: die Geschichte eures Lieds.' },
  { m: 5, i: '💡', t: 'Comment faire ?', d: 'Fenster 4: So schreibt man ein résumé.' },
  { m: 6, i: '⚖️', t: 'Essentiel ou détail ?', d: 'Fenster 5: Was gehört ins résumé, was nicht?' },
  { m: 7, i: '⚔️', t: 'Le Yéti Grognon', d: 'Klassenspiel! Alle schauen zur Tafel.', art: 'boss' },
  { m: 21, i: '📜', t: 'Votre résumé', d: 'Fenster 6: Plan machen, dann 50 bis 80 Wörter schreiben.' },
  { m: 7, i: '🌟', t: 'Le finale', d: 'Résumé fertig? Zündet den Stern an! Danach: Marché de Noël.' },
  { m: 7, i: '📋', t: 'Copiez votre résumé !', d: '„Résumé kopieren“ antippen, in Moodle einfügen, Vornamen ergänzen.' },
  { m: 11, i: '🗺️', t: 'La chasse au trésor', d: 'Klassenspiel! Alle schauen zur Tafel.', art: 'schatz' },
  { m: 7, i: '🏆', t: 'La remise des prix', d: 'Siegerehrung. Danach raten wir: Welches Lied steckt im résumé?' },
];
const ABL_KEY = 'mnoel-ablauf-' + RAUM, MIN = 60000;
let A = null, ablWartet = false, ablWeg = null; // A = { i, ende } läuft oder { i, rest } pausiert
try { const s = JSON.parse(localStorage.getItem(ABL_KEY)); if (s && s.tag === heute && PHASEN[s.i] && (s.ende > 0 || s.rest > 0)) A = s; } catch { /* neu */ }
const ablMerken = () => { try { if (A) localStorage.setItem(ABL_KEY, JSON.stringify({ ...A, tag: heute })); else localStorage.removeItem(ABL_KEY); } catch { /* egal */ } };
const ablRest = () => (A.ende ? A.ende - Date.now() : A.rest);
const ablUhr = (ms) => new Date(ms).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
const spieltGerade = () => !Ku.hidden;

function ping() {
  if (!S.ton) return;
  ton('leise'); // legt den Tonausgang an
  try { const t = ac.currentTime + .02; [[1047, 0], [1319, .22], [1568, .44]].forEach(([f, x]) => { note(f, t + x, 1.1, 'sine', .22); note(f * 2, t + x, .6, 'sine', .06); }); } catch { /* ohne Ton weiter */ }
}
function karteWeg() { clearTimeout(ablWeg); $('#jetzt').hidden = true; $('#jetzt').replaceChildren(); }
function karte() {
  ablWartet = false; const p = A && PHASEN[A.i], J = $('#jetzt'); karteWeg();
  J.append(h('p', { class: 'jicon', 'aria-hidden': 'true' }, p ? p.i : '🎄'), h('p', { class: 'jmaint', lang: 'fr' }, p ? 'Maintenant :' : 'C’est fini !'), h('h2', { lang: 'fr' }, p ? p.t : 'Joyeux Noël !'),
    p ? h('p', { class: 'jtext' }, p.d) : h('p', { class: 'jtext' }, 'Schöne Ferien!'),
    h('div', { class: 'zwei' }, p?.art ? h('button', { type: 'button', class: 'btn gross rot', onclick: () => { karteWeg(); start(p.art); } }, 'Spiel starten') : null, h('button', { type: 'button', class: 'btn gross hell', onclick: karteWeg }, p?.art ? 'Später' : 'OK')));
  J.hidden = false; if (!p?.art) ablWeg = setTimeout(karteWeg, 25000);
}
function ansagen() {
  ping(); if (!A) konfetti(200);
  const p = A && PHASEN[A.i];
  if (spieltGerade()) { ablWartet = true; toast(p ? `${p.i} Zeit für: <b lang="fr">${p.t}</b>` : '🎄 Die Zeit ist um', 'gold'); } else karte();
}
function phaseSetzen(i, ansage = true) {
  A = PHASEN[i] ? { i, ende: Date.now() + PHASEN[i].m * MIN } : null; ablWartet = false; karteWeg(); ablMerken(); ablMalen(); if (ansage) ansagen();
}
function ablTakt() {
  if (A?.ende && Date.now() >= A.ende) {
    // Nach Standby oder Neuladen können mehrere Phasen vorbei sein: nur die aktuelle ansagen
    while (A && Date.now() >= A.ende) A = PHASEN[A.i + 1] ? { i: A.i + 1, ende: A.ende + PHASEN[A.i + 1].m * MIN } : null;
    ablMerken(); ansagen();
  }
  ablMalen();
}
function ablMalen() {
  $('#ablauf').hidden = !A; $('#ablaufstart').hidden = !!A; if (!A) return;
  const p = PHASEN[A.i], n = PHASEN[A.i + 1], ms = Math.max(0, ablRest()), s = Math.ceil(ms / 1000);
  $('#abjetzt').textContent = `${p.i} ${p.t}`; $('#abdann').textContent = n ? `Ensuite : ${n.t}` : 'Dernière étape';
  $('#abzeit').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  $('#abende').textContent = `Ende ${ablUhr(Date.now() + ms + PHASEN.slice(A.i + 1).reduce((a, x) => a + x.m * MIN, 0))}`;
  $('#abpause').textContent = A.ende ? '⏸ Pause' : '▶ Weiter'; $('#ablauf').classList.toggle('pause', !A.ende); $('#ablauf').classList.toggle('knapp', !!A.ende && s <= 60);
}
function planZeigen() {
  let t = Date.now() + ablRest();
  const d = fenster(h('h2', {}, 'Ablauf der Stunde'), h('p', {}, 'Antippen springt zu dieser Phase.'),
    h('ol', { class: 'plan' }, ...PHASEN.map((p, i) => {
      const wann = i < A.i ? 'vorbei' : i === A.i ? 'jetzt' : `ab ${ablUhr(t)}`; if (i > A.i) t += p.m * MIN;
      return h('li', {}, h('button', { type: 'button', class: i === A.i ? 'an' : i < A.i ? 'alt' : '', onclick: () => { d.close(); phaseSetzen(i); } }, h('span', { lang: 'fr' }, `${p.i} ${p.t}`), h('small', {}, `${p.m} Min. · ${wann}`)));
    })),
    h('div', { class: 'zwei' }, h('button', { type: 'button', class: 'btn klein rot', onclick: () => { d.close(); A = null; ablWartet = false; karteWeg(); ablMerken(); ablMalen(); } }, 'Timer beenden'), h('button', { type: 'button', class: 'btn klein hell', onclick: () => d.close() }, 'Schließen')));
}
// Von den Klassenspielen gerufen: Wird ein Spiel früher gestartet als geplant, rückt der Ablauf mit
function ablaufSpiel(art) { karteWeg(); const i = PHASEN.findIndex((p) => p.art === art); if (A && A.i < i) phaseSetzen(i, false); }
function ablaufSpielEnde() { if (ablWartet) karte(); }

// Beim Start nur die Glocke: Eine Karte würde den QR-Code verdecken
$('#ablaufstart').onclick = () => { phaseSetzen(0, false); ping(); };
$('#abpause').onclick = () => { A = A.ende ? { i: A.i, rest: Math.max(1000, ablRest()) } : { i: A.i, ende: Date.now() + A.rest }; ablMerken(); ablMalen(); };
$('#abplus').onclick = () => { if (A.ende) A.ende += MIN; else A.rest += MIN; ablMerken(); ablMalen(); };
$('#abweiter').onclick = () => phaseSetzen(A.i + 1);
$('#abplan').onclick = planZeigen;
setInterval(ablTakt, 500); ablTakt();
