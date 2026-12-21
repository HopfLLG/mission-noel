// Résumé-Werkstatt: Plan, Text, Live-Prüfung. Der Text bleibt auf dem Gerät und wird nie übertragen.
'use strict';
const RS_MIN = 50, RS_MAX = 80, RS_ABGABE = 40;
const rsNorm = (s) => String(s || '').toLowerCase().replace(/[’`´‘]/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe');
const rsWorte = (s) => rsNorm(s).replace(/[^a-z0-9]+/g, ' ').trim();
const rsAnzahl = (s) => String(s || '').split(/\s+/).filter((w) => /[A-Za-zÀ-ÿœŒ0-9]/.test(w)).length;
const RS_CON = ["d'abord", 'ensuite', 'puis', 'apres', 'enfin', 'finalement', 'a la fin', 'de plus', 'dans le refrain', 'dans la [a-z0-9]+ strophe'];
const RS_MEINUNG = /\b(je (pense|trouve|crois)|(nous|on) (pensons|pense|trouvons|trouve|croyons|croit) que|a (mon|notre) avis|selon (moi|nous)|j'(aime|adore)|(nous|on) (adorons|aimons|adore|aime)|super|genial|geniale|nulle?|c'est (bien|dommage|beau)|(ma|notre) chanson preferee)\b/;
// bewusst ohne Lookbehind: ältere iPads (vor iPadOS 16.4) können das nicht
const RS_L = 'a-zàâçéèêëîïôûùüÿœ';
const RS_PC = new RegExp(`(?:^|[^${RS_L}])((?:ont|a|ai|as|avons|avez)\\s+(?:(?:pas|déjà|aussi|bien|tous|beaucoup)\\s+)?(?:[${RS_L}]{2,}(?:é|ée|és|ées)|été|eu|fait|dit|mis|pris|promis|écrit|vu|pu|voulu|reçu|entendu|perdu|attendu|ouvert)|(?:est|sont)\\s+(?:allé|venu|parti|arrivé|resté|devenu|descendu)e?s?)(?![${RS_L}])`);
const RS_KEINIMPF = ['fait', 'parfait', 'lait', 'trait', 'portrait', 'attrait', 'souhait', 'satisfait', 'sait', 'plait'];
function rsPruefen(txt, sg = lied()) {
  const R = RESUME[sg.id], t = rsNorm(txt), lw = String(txt || '').toLowerCase().replace(/’/g, "'");
  const tw = rsWorte(sg.title), titelRe = new RegExp('[«“”„"]?\\s*' + tw.split(' ').join("[\\s,']+") + '\\s*[»“”"]?', 'g');
  const ohneTitel = t.replace(titelRe, ' § ').replace(/\s+/g, ' ').trim();
  const sagit = /(chanson|chant|texte|§)\s?,?\s?s'agit/.test(ohneTitel);
  const intro = !sagit && /^(dans (cette|la|notre) chanson[^.]{0,60}il s'agit d|(la|cette|notre|le|ce) (chanson|chant|texte)[^.]{0,60}(parle d|raconte|presente|decrit|est un)|§ (parle d|raconte|presente|decrit|est un))/.test(ohneTitel);
  const con = RS_CON.filter((c) => new RegExp(`(^|[^a-z])${c}([^a-z]|$)`).test(t)).length;
  const op = ohneTitel.match(RS_MEINUNG), zitat = /[«»“”„"]/.test(ohneTitel);
  const teile = (s) => rsWorte(s).split(tw).join(' § ').split(/\s+/).filter(Boolean), mein = teile(txt);
  const gleich = (quellen, k) => { // k Wörter am Stück übernommen?
    const G = new Set(); for (const q of quellen) { const a = teile(q); for (let i = 0; i + k <= a.length; i++) G.add(a.slice(i, i + k).join(' ')); }
    for (let i = 0; i + k <= mein.length; i++) { const g = mein.slice(i, i + k).join(' '); if (!g.includes('§') && G.has(g)) return g; } return '';
  };
  const ausLied = gleich(sg.parts.filter((p) => p.lines).map((p) => p.lines.join(' ')), 6), ausKern = gleich(R.kd.map((x) => x[0]), 8);
  let alt = (lw.match(RS_PC) || [])[1] || '';
  if (!alt) alt = (lw.match(new RegExp(`[${RS_L}]+`, 'g')) || []).find((w) => /.{2}(ait|aient)$/.test(w) && !RS_KEINIMPF.includes(w)) || '';
  const n = rsAnzahl(txt);
  const punkte = [
    [intro && ohneTitel.includes('§'), sagit ? '„La chanson s’agit de“ gibt es nicht. Schreibt: „Dans cette chanson, il s’agit de …“' : 'Einleitung mit Titel und Thema'],
    [con >= 3, `mindestens drei Verknüpfungen (${con})`],
    [n >= RS_MIN && n <= RS_MAX, `Länge: ${RS_MIN} bis ${RS_MAX} Wörter`],
    [!op, op ? `keine eigene Meinung: Prüft „${op[0]}“` : 'keine eigene Meinung'],
    [!zitat && !ausLied && !ausKern, zitat ? 'keine Zitate: Nur der Titel steht in « … »' : ausLied ? `eigene Worte: So steht es im Liedtext: „${ausLied} …“` : ausKern ? `eigene Worte: So steht es im Fenster davor: „${ausKern} …“` : 'eigene Worte, keine Zitate'],
    [!alt, alt ? `présent verwenden: Prüft „${alt}“` : 'Verben im présent'],
  ];
  const inhalt = R.cover.map(([l, re]) => [re.test(t), l]), alles = [...punkte, ...inhalt], ok = n ? alles.filter((x) => x[0]).length : 0;
  return { n, punkte, inhalt, ok, von: alles.length, gut: n > 0 && ok === alles.length };
}

// Plan zu einem Rohtext verbinden
function rsAusPlan(pl) {
  const R = RESUME[S.song];
  const KLEIN = /^((Le|La|Les|Un|Une|Des|Du|De|Il|Ils|Elle|Elles|On|Dans|En|Au|Aux|À|Avec|Pour|Quand|Grâce|Ce|Cet|Cette|Tout|Toute|Tous|Beaucoup|Son|Sa|Ses)\s|[LD]['’])/;
  const putz = (s) => { s = String(s || '').trim().replace(/[.\s]+$/, '').replace(/^(d['’]abord|ensuite|puis|enfin)\s*,?\s*/i, ''); return KLEIN.test(s) ? s[0].toLowerCase() + s.slice(1) : s; };
  let th = putz(String(pl.i || '').trim().replace(/^(la chanson|cette chanson|elle)\s.{0,60}?parle\s+(?=d)/i, ''));
  if (/^le /.test(th)) th = 'du ' + th.slice(3); else if (/^les /.test(th)) th = 'des ' + th.slice(4);
  else if (!/^(des|de|du) /.test(th) && !/^d['’]/.test(th)) th = /^[aeiouyàâéèêîôûœ]/i.test(th) ? 'd’' + th : 'de ' + (th || '…');
  const con = R.plan.length > 3 ? ['D’abord', 'Ensuite', 'Puis', 'Enfin'] : ['D’abord', 'Ensuite', 'Enfin'];
  return [`La chanson « ${lied().title} » parle ${th}.`, ...R.plan.map((_, i) => `${con[i]}, ${putz(pl[i]) ? putz(pl[i]) + '.' : '…'}`)].join(' ');
}

// Kopieren für die Abgabe in Moodle
async function rsKopieren() {
  const t = (S.rs.t || '').trim(); if (!t) return toast('Euer résumé ist noch leer.');
  const txt = `Résumé : ${lied().title}\n${teamName(S.n)}\nVornamen: \n\n${t}\n`;
  let ok = false;
  try { await navigator.clipboard.writeText(txt); ok = true; } catch {
    const a = h('textarea', { style: 'position:fixed;left:0;top:0;opacity:0' }); a.value = txt; document.body.append(a); a.select(); a.setSelectionRange(0, txt.length);
    try { ok = document.execCommand('copy'); } catch { /* unten gemeldet */ } a.remove();
  }
  toast(ok ? '📋 Kopiert! Fügt es in Moodle ein und ergänzt eure Vornamen.' : 'Kopieren geht hier nicht. Markiert den Text und kopiert ihn von Hand.', ok ? 'gold' : 'rot');
}
const kopierKnopf = (kl = 'hell') => h('button', { type: 'button', class: `btn klein ${kl}`, onclick: rsKopieren }, '📋 Résumé kopieren');

function vResume() {
  const s = SPIELE.find((x) => x.id === 'resume'), R = RESUME[S.song], rs = S.rs; rs.plan = rs.plan || {};
  S.start = (S.start || 0) + 1;
  const farbe = (k) => { const [n, f] = dranWer(k); return h('i', { style: `--w:${f}` }, ` · Lutin ${n} schreibt`); };
  const feld = (k, nr, frage, ph) => { const e = h('input', { type: 'text', lang: 'fr', autocomplete: 'off', placeholder: ph, oninput(ev) { rs.plan[k] = ev.target.value; sichern(); } }); e.value = rs.plan[k] || ''; return h('label', { class: 'planfeld' }, h('span', {}, frage, farbe(nr)), e); };
  const ta = h('textarea', { id: 'rsText', lang: 'fr', spellcheck: 'true', 'aria-label': 'Euer résumé', placeholder: 'La chanson « … » parle de …', oninput: () => neu() }); ta.value = rs.t || '';
  const pr = h('aside', { class: 'pruefung' }); let benutzt = false; ta.addEventListener('focus', () => { benutzt = true; });
  const zeile = (leer) => ([ok, t]) => h('li', { class: !leer && ok ? 'y' : '' }, h('b', { 'aria-hidden': 'true' }, leer ? '·' : ok ? '✓' : '!'), h('span', {}, t));
  function neu() {
    rs.t = ta.value; sichern(); const A = rsPruefen(rs.t), leer = !rs.t.trim();
    pr.replaceChildren(...[h('h3', {}, `Live-Prüfung · ${A.n} ${A.n === 1 ? 'Wort' : 'Wörter'}`), h('ul', {}, ...A.punkte.map(zeile(leer))), h('h3', {}, 'Inhalt'), h('ul', {}, ...A.inhalt.map(zeile(leer))),
      A.gut ? h('div', { class: 'gut' }, 'Alle Punkte erfüllt! Lest noch einmal Korrektur.') : null, h('small', {}, 'Die Prüfung sucht nur nach Stichwörtern und typischen Fehlern. Grammatik und Rechtschreibung kontrolliert ihr selbst.')].filter(Boolean));
  }
  function einfuegen(f) {
    const x = f.replace('« … »', `« ${lied().title} »`).replace(/\s*…$/, ' '), a = benutzt ? ta.selectionStart : ta.value.length, b = benutzt ? ta.selectionEnd : a, vor = ta.value.slice(0, a);
    const kopfT = vor + (vor && !/\s$/.test(vor) ? ' ' : '') + x; ta.value = kopfT + ta.value.slice(b).replace(/^ /, ''); ta.focus(); ta.setSelectionRange(kopfT.length, kopfT.length); neu();
  }
  const loesung = h('div', {});
  const zeigLoesung = () => { if (!S.best.resume) return; loesung.replaceChildren(rs.m ? h('div', { class: 'loesung' }, h('b', {}, 'Eine mögliche Lösung. Vergleicht: Was habt ihr anders gelöst?'), h('p', { lang: 'fr' }, R.model))
    : h('button', { type: 'button', class: 'btn klein hell', onclick: () => { rs.m = 1; sichern(); zeigLoesung(); } }, 'Mögliche Lösung zeigen (danach zählen keine neuen Punkte)')); };
  function abgeben() {
    const A = rsPruefen(rs.t);
    if (A.n < RS_ABGABE) return toast(`Noch zu kurz: ${A.n} von mindestens ${RS_ABGABE} Wörtern.`, 'rot');
    if (rs.m && S.best.resume) { ton('ok'); return toast('Gespeichert. Nach der möglichen Lösung gibt es keine neuen Punkte mehr.'); }
    ergebnis(s, { pts: Math.round(A.ok / A.von * 1000), stars: A.gut ? 3 : A.ok / A.von >= .7 ? 2 : 1, info: `${A.ok} von ${A.von} Punkten der Live-Prüfung erfüllt. Das sind Spielpunkte, keine Note.`, merke: [...A.punkte, ...A.inhalt].filter((x) => !x[0]).map((x) => esc(x[1])) });
  }
  zeige('spiel', h('section', { class: 'karte werkstatt' }, h('h1', {}, `${s.i} ${s.t}`), h('p', {}, `Schreibt die Seite über „${lied().title}“ neu. Alles wird auf diesem iPad gespeichert, bleibt also am selben Gerät.`), textKnopf(),
    h('div', { class: 'schritt' }, h('h2', {}, '1. Votre plan'), h('p', {}, 'Schreibt zu jeder Frage einen kurzen französischen Satz in eigenen Worten.'), feld('i', 0, 'Thema: Wovon handelt das Lied?', 'La chanson parle de …'), ...R.plan.map((f, i) => feld(i, i + 1, f, 'kurzer Satz …')),
      h('button', { type: 'button', class: 'btn klein gruen', onclick: () => { if (!Object.values(rs.plan).some((x) => (x || '').trim())) return toast('Füllt zuerst euren Plan aus.'); ta.value = (ta.value.trim() ? ta.value.trimEnd() + '\n\n' : '') + rsAusPlan(rs.plan); neu(); ta.scrollIntoView({ block: 'center' }); toast('Übernommen. Macht den Text jetzt flüssig.'); } }, 'Plan in den Text übernehmen')),
    h('div', { class: 'schritt' }, h('h2', {}, '2. Votre texte'), h('p', {}, `Schreibt gemeinsam ${RS_MIN} bis ${RS_MAX} Wörter. Eine Person tippt, die anderen formulieren und kontrollieren.`), h('div', { class: 'schreiben' }, ta, pr),
      h('h3', {}, 'Wortspeicher: ＋ fügt in den Text ein'), h('div', { class: 'woerter' }, ...RS_WORDS.map(([g, ws]) => h('div', {}, h('h3', {}, g), ...ws.map(([f, d]) => h('p', {}, h('button', { type: 'button', 'aria-label': `${f} einfügen`, onclick: () => einfuegen(f) }, '＋'), h('span', {}, h('b', { lang: 'fr' }, f), h('small', {}, d)))))))),
    h('div', { class: 'schritt' }, h('h2', {}, '3. Ins Liederbuch damit!'), h('p', {}, 'Ihr könnt später weiter verbessern. Für Mme Hopf kopiert ihr den fertigen Text und fügt ihn in Moodle ein.'),
      h('div', { class: 'zwei' }, h('a', { class: 'btn hell', href: '#/haus' }, 'Zurück'), h('button', { type: 'button', class: 'btn gruen', onclick: abgeben }, 'Ins Liederbuch eintragen'), kopierKnopf()), h('br'), loesung)));
  neu(); zeigLoesung();
}
