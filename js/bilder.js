// Figuren als SVG
'use strict';
const schlitten = (w = 130) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 90" width="${w}" height="${Math.round(w * 0.6)}" aria-hidden="true"><path d="M14 78 H122 Q142 78 140 62" fill="none" stroke="#ffc857" stroke-width="6" stroke-linecap="round"/><path d="M40 64 V78 M100 64 V78" stroke="#ffc857" stroke-width="5"/><path d="M8 18 Q4 64 34 66 H112 Q136 64 134 34 Q118 44 100 40 H34 Q24 36 22 18Z" fill="#d7263d" stroke="#8e1526" stroke-width="3"/><path d="M8 18 q8 -8 15 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M36 40 Q28 6 62 8 Q94 4 92 40Z" fill="#8a5a2b"/><path d="M50 12 Q62 20 78 11" stroke="#ffc857" stroke-width="4" fill="none"/></svg>`;
const STERN_P = 'M0 -26 L7.6 -8.6 L26 -7 L12 5.4 L16.2 24 L0 14 L-16.2 24 L-12 5.4 L-26 -7 L-7.6 -8.6 Z';
const stern = (an, w = 40) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-32 -32 64 64" width="${w}" class="figur" role="img" aria-label="Der Stern ${an ? 'leuchtet' : 'ist aus'}">${an ? '<circle r="31" fill="#ffc857" opacity=".35"/>' : ''}<path d="${STERN_P}" fill="${an ? '#ffc857' : '#6f7f99'}" stroke="${an ? '#b87d0c' : '#3d4a61'}" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
// Weihnachtsbaum: n von 6 Lichtern an, Stern an oder aus
const KUGELN = [[96, 104], [146, 112], [78, 152], [128, 160], [168, 164], [110, 206]];
function baumBild(n = 0, an = false, w = 230) {
  const farbe = ['#ff5a5f', '#ffc857', '#6cc3f5', '#ff9f1c', '#c792ea', '#7ee0b5'];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 270" width="${w}" class="figur" role="img" aria-label="Weihnachtsbaum mit ${n} von 6 Lichtern, der Stern ${an ? 'leuchtet' : 'ist aus'}">
  <rect x="106" y="226" width="28" height="34" rx="4" fill="#7a5230"/><path d="M84 258 H156 L150 268 H90Z" fill="#d7263d"/>
  <g fill="#1f7a5c" stroke="#125240" stroke-width="4" stroke-linejoin="round"><path d="M120 130 L206 228 Q120 246 34 228Z"/><path d="M120 84 L188 172 Q120 190 52 172Z"/><path d="M120 44 L170 122 Q120 138 70 122Z"/></g>
  <g fill="none" stroke="#fff" stroke-width="4" opacity=".75" stroke-linecap="round"><path d="M80 118 Q124 126 162 104"/><path d="M62 170 Q122 180 180 152"/><path d="M48 226 Q120 236 196 206"/></g>
  ${KUGELN.map(([x, y], i) => `${i < n ? `<circle class="gluehen" style="transform-origin:${x}px ${y}px" cx="${x}" cy="${y}" r="16" fill="${farbe[i]}" opacity=".4"/>` : ''}<circle cx="${x}" cy="${y}" r="9.5" fill="${i < n ? farbe[i] : '#24485a'}" stroke="${i < n ? '#fff' : '#163240'}" stroke-width="2.5"/>`).join('')}
  <g transform="translate(120 34)">${an ? '<circle class="gluehen" style="transform-origin:0 0" r="33" fill="#ffc857" opacity=".4"/>' : ''}<path d="${STERN_P}" fill="${an ? '#ffc857' : '#6f7f99'}" stroke="${an ? '#b87d0c' : '#3d4a61'}" stroke-width="3" stroke-linejoin="round"/></g></svg>`;
}
