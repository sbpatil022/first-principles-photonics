import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Preserve Final 2 as outlined geometry. Never substitute live text.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const spec = JSON.parse(fs.readFileSync(path.join(root, 'design/final2.json'), 'utf8'));
const fmt = (n) => Number(n.toFixed(6));
const polygon = (points) => `M${points.map((p) => p.join(' ')).join('L')}Z`;
function rounded(points, radius) {
  const corners = points.map((p, i) => {
    const prev = points[(i + points.length - 1) % points.length];
    const next = points[(i + 1) % points.length];
    const before = Math.hypot(prev[0] - p[0], prev[1] - p[1]);
    const after = Math.hypot(next[0] - p[0], next[1] - p[1]);
    const r = Math.min(radius, before / 3, after / 3);
    return {
      p,
      a: p.map((v, j) => fmt(v + ((prev[j] - v) * r) / before)),
      b: p.map((v, j) => fmt(v + ((next[j] - v) * r) / after)),
    };
  });
  return `M${corners[0].a.join(' ')}${corners.map(({ p, a, b }, i) => `${i ? `L${a.join(' ')}` : ''}Q${p.join(' ')} ${b.join(' ')}`).join('')}Z`;
}
const word = spec.wordmark,
  symbol = spec.symbol,
  caption = spec.descriptor;
const gradient = (id, stops) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="164" x2="173" y2="0"><stop stop-color="${stops[0]}"/><stop offset="1" stop-color="${stops[1]}"/></linearGradient>`;
const defs = `<defs>${gradient('final2-phase', spec.palettes.light.gradient)}${gradient('final2-ember', spec.palettes.dark.gradient)}</defs>`;
const art = `<g transform="translate(${symbol.x} ${word.y}) scale(${symbol.width / 201} ${word.height / 164})"><g class="logo-symbol">${symbol.tracks.map((p) => `<path d="${polygon(p)}"/>`).join('')}</g><path class="logo-signal" d="M179 0H201V25H179Z"/></g>
<g class="logo-lettering" transform="translate(${word.x} ${word.y})" fill-rule="evenodd">${word.glyphs.map((g) => `<path transform="translate(${g.x} 0)" d="${rounded(g.outer, word.cornerRadius)}${g.counter ? rounded(g.counter, word.cornerRadius / 2) : ''}"/>`).join('')}</g>
<path class="logo-name" d="${caption.path}" transform="matrix(${fmt(word.width / caption.sourceBounds.width)} 0 0 ${fmt(caption.height / caption.sourceBounds.height)} ${fmt(word.x - (caption.sourceBounds.x * word.width) / caption.sourceBounds.width)} ${fmt(caption.top - (caption.sourceBounds.y * caption.height) / caption.sourceBounds.height)})"/>`;
function svg(mode) {
  const palette = spec.palettes[mode === 'dark' ? 'dark' : 'light'];
  const colors = `.brand-logo{--logo-ink:${palette.ink};--logo-signal:${palette.dot};--logo-tracks:url(#final2-${mode === 'dark' ? 'ember' : 'phase'});display:block;width:100%;height:auto}.logo-symbol{fill:var(--logo-tracks)}.logo-signal{fill:var(--logo-signal)}.logo-lettering,.logo-name{fill:var(--logo-ink)}`;
  const dark = `.brand-logo{--logo-ink:${spec.palettes.dark.ink};--logo-signal:${spec.palettes.dark.dot};--logo-tracks:url(#final2-ember)}`;
  const adaptive =
    mode === 'adaptive'
      ? `[data-theme="dark"] ${dark}@media(prefers-color-scheme:dark){:root:not([data-theme="light"]) ${dark}}`
      : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" class="brand-logo" data-brand-version="Final 2" viewBox="45 19 489 140" width="489" height="140" ${mode === 'adaptive' ? 'aria-hidden="true" focusable="false"' : 'role="img" aria-label="First Principles Photonics — Final 2"'}><style>${colors}${adaptive}</style>${defs}${art}</svg>\n`;
}
const exports = path.join(root, 'public/brand/final2');
fs.mkdirSync(exports, { recursive: true });
fs.writeFileSync(path.join(root, 'src/assets/brand/final2.svg'), svg('adaptive'));
for (const mode of ['light', 'dark'])
  fs.writeFileSync(path.join(exports, `fpp-final2-${mode}.svg`), svg(mode));
console.log('Final 2: adaptive master and two transparent outlined SVG exports generated.');
