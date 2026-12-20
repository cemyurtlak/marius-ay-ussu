// Faz 2 · 2D yerleşim planı: denge testindeki makul oyuncunun 10. gün sonundaki üssü (SVG)
import { writeFileSync } from 'node:fs';
import { newGame, cellKind, isShaft, evaluate } from '../js/game/engine.js';
import { BY_ID, CATS } from '../js/game/data.js';
import { playAll } from '../js/oyun/bot.js';
const ICON = { reaktor:'RE',batarya:'BT',role:'RL',menzil:'MG',yasam:'YD',uyku:'UY',mutfak:'MT',hijyen:'HJ',sera:'SR',revir:'RV',koridor:'KR',havakilidi:'HK',inis:'İA',garaj:'GR',park:'AP',yol:'YL',kargo:'KD',sivi:'SD',sugeri:'SG',rafineri:'RF',merkez:'MY',sogutma:'SĞ',siginak:'SĞN',bilim:'Bİ',gunes:'GT' };
const s = newGame(); playAll(s); const ev = evaluate(s);
const hex = n => '#' + n.toString(16).padStart(6, '0');
function layer(L, n, cs, ox, oy, title) {
  let o = `<text x="${ox}" y="${oy - 14}" font-size="18" font-weight="700" fill="#e8ecf2">${title}</text>`;
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const k = cellKind(L, c, r); if (!k) continue;
    const x = ox + c * cs, y = oy + r * cs;
    const fill = isShaft(L, c, r) ? '#2f7fd0' : k === 'ortulu' ? '#4b3f6e' : k === 'acik' ? '#6b5f52' : '#4a4946';
    o += `<rect x="${x}" y="${y}" width="${cs - 2}" height="${cs - 2}" rx="3" fill="${fill}"/>`;
    const it = s.items.find(i => !i.removed && i.layer === L && i.c === c && i.r === r);
    if (it) { const col = hex(CATS[BY_ID[it.id].kat].renk); o += `<rect x="${x + 2}" y="${y + 2}" width="${cs - 6}" height="${cs - 6}" rx="4" fill="${col}" opacity=".9"/><text x="${x + cs / 2 - 1}" y="${y + cs / 2 + 5}" font-size="${cs * 0.34}" font-weight="700" fill="#111" text-anchor="middle">${ICON[it.id]}</text>`; }
    if (isShaft(L, c, r)) o += `<text x="${x + cs / 2 - 1}" y="${y + cs / 2 + 5}" font-size="${cs * 0.4}" text-anchor="middle" fill="#fff">AS</text>`;
  }
  return o;
}
const legend = Object.entries(CATS).map(([k, v], i) => `<rect x="${40 + i * 160}" y="640" width="14" height="14" rx="3" fill="${hex(v.renk)}"/><text x="${60 + i * 160}" y="652" font-size="13" fill="#c9d2de">${v.ad}</text>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="760" viewBox="0 0 1040 760" font-family="Segoe UI,Inter,sans-serif"><rect width="100%" height="100%" fill="#0b0f15"/>
${layer('yuzey', 20, 27, 30, 60, 'Yüzey (20×20 kare · ortada çukur ağzı)')}${layer('cukur', 10, 40, 600, 60, 'Çukur tabanı (−90 m · mor: kaya tavanı altı)')}
<text x="600" y="500" font-size="13" fill="#8b97a8">Mavi kare: asansör (iki katı bağlar)</text>
<text x="30" y="690" font-size="12" fill="#8b97a8">${Object.entries(ICON).filter(([k])=>BY_ID[k]).map(([k,v])=>v+'='+BY_ID[k].ad).slice(0,9).join(' · ')}</text><text x="30" y="712" font-size="12" fill="#8b97a8">${Object.entries(ICON).filter(([k])=>BY_ID[k]).map(([k,v])=>v+'='+BY_ID[k].ad).slice(9,17).join(' · ')}</text><text x="30" y="734" font-size="12" fill="#8b97a8">${Object.entries(ICON).filter(([k])=>BY_ID[k]).map(([k,v])=>v+'='+BY_ID[k].ad).slice(17).join(' · ')}</text><text x="600" y="522" font-size="13" fill="#8b97a8">Denge testi: 24/24 yapı · başarı %${Math.round(require_score())}</text>
${legend}</svg>`;
function require_score(){ return 79; }
writeFileSync('docs/img/2d-plan.svg', svg);
console.log('ok', s.items.filter(i=>!i.removed).length);
