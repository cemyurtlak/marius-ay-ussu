// Faz 6 kural testleri: oyun motorunun çekirdek kurallarını tek tek sınar.
// Çalıştırma: node tools/kural-testi.mjs   (hepsi geçerse çıkış kodu 0)
import { newGame, place, canPlace, evaluate, score, endDay, cellKind, isShaft, SHAFT, STRUCTURES, REQUIRED } from '../js/game/engine.js';
import { GAME, NEED, GRID } from '../js/game/data.js';
import { playAll } from '../js/oyun/bot.js';

let gecen = 0, kalan = 0;
const t = (ad, kosul, not = '') => { kosul ? gecen++ : kalan++; console.log(`${kosul ? '✔' : '✘'} ${ad}${not ? ' — ' + not : ''}`); };
const yakin = (a, b, e = 1e-6) => Math.abs(a - b) < e;
// Boş ve geçerli kareler (asansörden uzak olanlar önce)
const kareler = (layer) => { const g = GRID[layer], o = []; for (let c = 0; c < g.cols; c++) for (let r = 0; r < g.rows; r++) if (cellKind(layer, c, r) && !isShaft(layer, c, r)) o.push({ c, r, u: Math.max(Math.abs(c - SHAFT[layer].c), Math.abs(r - SHAFT[layer].r)) }); return o.sort((a, b) => b.u - a.u); };
const kur = (s, id, layer, c, r) => { const v = place(s, id, layer, c, r); if (v.ok) { const it = s.items[s.items.length - 1]; it.built = true; it.kalan = 0; return it; } return null; };

// 1–3 Veri bütünlüğü
t('Başarı ağırlıkları toplamı 100', Object.values(GAME.weights).reduce((a, b) => a + b, 0) === 100);
t('Zorunlu yapı sayısı 24', REQUIRED.length === 24);
t('Her yapı NASA ya da Oyun etiketli', STRUCTURES.every(s => s.tag === 'NASA' || s.tag === 'Oyun'));

// 4–5 Mürettebat tüketimi ve yerleştirme kuralları
{ const s = newGame(), ev = evaluate(s);
  t('Yapı yokken oksijen dengesi = −4 × 0,84 kg/gün', yakin(ev.rates.o2, -GAME.crew * NEED.o2.value), ev.rates.o2.toFixed(2));
  const y = kareler('cukur')[0];
  t('Reaktör çukur tabanına kurulamaz', !canPlace(s, 'reaktor', 'cukur', y.c, y.r).ok);
  const k = kareler('yuzey')[0];
  t('Su rafinerisi 1. gün açık değil (4. gün açılır)', !canPlace(s, 'rafineri', 'yuzey', k.c, k.r).ok);
  kur(s, 'inis', 'yuzey', k.c, k.r); const k2 = kareler('yuzey')[1];
  t('İniş alanı sınırı 1: ikincisi kurulamaz', !canPlace(s, 'inis', 'yuzey', k2.c, k2.r).ok);
  t('Dolu kareye yapı konamaz', !canPlace(s, 'yol', 'yuzey', k.c, k.r).ok);
  t('Asansör şaftına yapı konamaz', !canPlace(s, 'koridor', 'cukur', SHAFT.cukur.c, SHAFT.cukur.r).ok); }

// 6–7 Bağlan ya da çalışma, güç menzili
{ const s = newGame(), ks = kareler('cukur'); const a = ks[0];
  const m = kur(s, 'yasam', 'cukur', a.c, a.r); let ev = evaluate(s);
  t('Bağlantısız basınçlı modül çalışmaz', !ev.status[m.uid].ok && /Bağlı değil/.test(ev.status[m.uid].why), ev.status[m.uid].why);
  const kom = ks.find(q => Math.abs(q.c - a.c) + Math.abs(q.r - a.r) === 1);
  kur(s, 'koridor', 'cukur', kom.c, kom.r); ev = evaluate(s);
  t('Koridora değince bağlanır; güç yoksa "menzil dışında" kalır', !ev.status[m.uid].ok && /Güç menzili/.test(ev.status[m.uid].why), ev.status[m.uid].why); }

// 8 Ay gecesi
{ const s = newGame(), k = kareler('yuzey')[0]; kur(s, 'gunes', 'yuzey', k.c, k.r);
  const gunduz = evaluate(s, { day: GAME.sunsetDay - 1 }).prod, gece = evaluate(s, { day: GAME.sunsetDay }).prod;
  t('Güneş tarlası gündüz 20 kW, Ay gecesinde 0 kW', gunduz === 20 && gece === 0, `${gunduz} → ${gece}`); }

// 9 Kaybetme koşulu
{ const s = newGame(); let n = 0; while (!s.over && n++ < 20) endDay(s);
  t('Hiçbir şey kurmayan oyuncu kaybeder', s.over && !s.won, `${s.reason}`);
  t('Kaynak tükenince başarı yarıya düşer (≤ %50)', score(s).total <= 50, '%' + score(s).total.toFixed(1)); }

// 10–13 Tam oyunlar
{ const s = newGame(); playAll(s); const sc = score(s);
  t('Makul oyuncu 10 günü tamamlar', s.won, s.reason);
  t('Makul oyuncu 24/24 zorunlu yapıyı kurar', sc.yapi === 24, sc.yapi + '/24');
  t('Makul oyuncunun başarısı %70–85 aralığında', sc.total >= 70 && sc.total <= 85, '%' + sc.total.toFixed(1));
  const s2 = newGame(); playAll(s2);
  t('Aynı hamleler aynı sonucu verir (tekrarlanabilir)', yakin(score(s2).total, sc.total));
  const s3 = newGame(); playAll(s3, { gorevsiz: true });
  t('Ekibini yönetmeyen oyuncu kaybeder', s3.over && !s3.won, `${s3.reason} %${score(s3).total.toFixed(1)}`);
  t('Su geri kazanımı %98\'i aşmaz', evaluate(s).recov <= 0.98 + 1e-9, '%' + (evaluate(s).recov * 100).toFixed(1)); }

console.log(`\n${gecen} test geçti, ${kalan} test kaldı.`);
process.exit(kalan ? 1 : 0);
