// Faz 4/6 denge testi: makul oyuncu (js/oyun/bot.js) 10 günü oynar.
// Çalıştırma: node tools/denge-testi.mjs
import { newGame, score, evaluate } from '../js/game/engine.js';
import { playAll } from '../js/oyun/bot.js';
const gorevsiz = process.argv.includes('--gorevsiz');
const s = newGame();
const log = playAll(s, { gorevsiz });
log.forEach((d, i) => console.log(`Gün ${i + 1}: ${d.m.map(m => m.id + '@' + m.layer[0] + m.c + ',' + m.r).join(' ')}\n   ekip: ${(d.t || []).join(' | ')}\n   ${d.msgs.join(' | ')}`));
const ev = evaluate(s), sc = score(s, ev);
console.log(`\nSonuç: ${s.reason} başarı %${sc.total.toFixed(1)} · yapı ${sc.yapi}/24 · stok`, Object.fromEntries(Object.entries(s.stock).map(([k, v]) => [k, +v.toFixed(1)])), 'moral', s.morale, 'parçalar', Object.fromEntries(Object.entries(sc.parts).map(([k, v]) => [k, +v.toFixed(1)])));
console.log('çalışmayan:', ev.active.filter(i => !ev.status[i.uid].ok).map(i => i.id + ':' + ev.status[i.uid].why));
