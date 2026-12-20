// ============================================================
// Denge testi oyuncusu (Faz 4/6): makul bir oyuncunun hamlelerini
// kurallarla seçer. Node'da tools/denge-testi.mjs ile, tarayıcıda
// tanıtım kaydı için kullanılır. Oyun kurallarını değiştirmez.
// ============================================================
import { GAME, BY_ID } from '../game/data.js';
import { canPlace, place, endDay, evaluate, SHAFT, cellKind } from '../game/engine.js';

const N = { yuzey: 20, cukur: 10 };
const cheb = (a, b) => Math.max(Math.abs(a.c - b.c), Math.abs(a.r - b.r));
const man = (a, b) => Math.abs(a.c - b.c) + Math.abs(a.r - b.r);

// Gün gün öncelik sırası (açılma gününe göre)
export const PLAN = [
  ['koridor', 'yasam', 'uyku', 'uyku', 'reaktor', 'havakilidi', 'inis', 'yol'],
  ['sugeri', 'mutfak', 'role', 'batarya', 'hijyen', 'merkez', 'kargo'],
  ['siginak', 'sogutma', 'sera', 'revir', 'bilim', 'sivi', 'garaj', 'park', 'gunes'],
  ['rafineri', 'menzil', 'reaktor', 'batarya'],
];

function candidates(s, id) {
  const st = BY_ID[id], out = [];
  const layers = st.basincli ? ['cukur', 'yuzey'] : ['yuzey'];
  for (const L of layers) {
    const items = s.items.filter(i => !i.removed && i.layer === L);
    const pres = items.filter(i => BY_ID[i.id].basincli);
    const sh = SHAFT[L];
    const habit = items.filter(i => ['uyku', 'yasam', 'mutfak'].includes(i.id));
    for (let r = 0; r < N[L]; r++) for (let c = 0; c < N[L]; c++) {
      if (!canPlace(s, id, L, c, r).ok) continue;
      const p = { c, r }; let sc = 0;
      const kind = cellKind(L, c, r);
      if (st.basincli) {
        const touch = pres.some(i => man(i, p) === 1) || man(sh, p) === 1;
        if (!touch) continue;
        sc += 10 - man(sh, p) * 0.3;
        if (['uyku', 'siginak', 'revir'].includes(id) && kind === 'ortulu') sc += 6;
        if (id === 'sera' && kind === 'acik') sc += 6;
        const nb = items.filter(i => man(i, p) === 1).map(i => i.id);
        if ((id === 'hijyen' && nb.some(x => ['mutfak', 'uyku'].includes(x))) || (['mutfak', 'uyku'].includes(id) && nb.includes('hijyen'))) sc -= 8;
        if (id === 'mutfak' && nb.some(x => ['uyku', 'bilim', 'sera'].includes(x))) sc += 3;
        if (id === 'sera' && nb.some(x => ['sugeri', 'mutfak'].includes(x))) sc += 3;
        if (L === 'yuzey') sc -= 20;
      } else if (id === 'reaktor') {
        const d = cheb(p, sh); if (d < GAME.reactorMinDist || habit.some(h => cheb(h, p) < GAME.reactorMinDist)) continue;
        sc = 10 - Math.abs(d - 3) * 2 - (c > sh.c ? 5 : 0);
      } else if (id === 'inis') {
        const d = Math.min(...items.map(i => cheb(i, p)), cheb(sh, p)); if (d < 5) continue; sc = 10 - Math.abs(d - 6);
      } else {
        const d = cheb(p, sh);
        sc = 10 - d - (items.some(i => i.id === 'inis' && cheb(i, p) <= GAME.padMinDist) ? 6 : 0) - (c > sh.c ? 2 : 0);
        if (['role', 'menzil'].includes(id)) sc = 10 - Math.abs(d - 2);
      }
      out.push({ L, c, r, sc });
    }
  }
  return out.sort((a, b) => b.sc - a.sc);
}

// Bugün yapılacak hamleler: [{id, layer, c, r}]
export function movesForDay(s) {
  const moves = [];
  for (let d = 0; d < Math.min(PLAN.length, s.day); d++) for (const id of PLAN[d]) {
    const want = PLAN.slice(0, d + 1).flat().filter(x => x === id).length;
    const have = s.items.filter(i => i.id === id && !i.removed).length + moves.filter(m => m.id === id).length;
    if (have >= want || BY_ID[id].acilis > s.day) continue;
    const c = candidates(s, id)[0];
    if (!c) continue;
    place(s, id, c.L, c.c, c.r);
    moves.push({ id, layer: c.L, c: c.c, r: c.r });
  }
  return moves;
}

// Ekip görevleri: arızaları onar, günlük görevleri yap; kalan saat inşaata gider
export function crewTasks(s) {
  const done = [];
  ensureCrew(s);
  const ev = evaluate(s);
  const jobs = [];
  for (const it of s.items.filter(i => !i.removed && i.built)) {
    if (it.disabledUntil >= s.day) jobs.push([it, 'onar']);
    for (const [k, g] of Object.entries(GOREV)) if (g.yapi === it.id && ev.status[it.uid]?.ok) jobs.push([it, k]);
  }
  for (const [it, k] of jobs) {
    const best = s.crew.map(a => ({ a, ac: actionsFor(s, a, it, ev).find(x => x.key === k) })).filter(x => x.ac && x.ac.ok).sort((x, y) => x.ac.walk - y.ac.walk)[0];
    if (!best) continue;
    const r = doAction(s, best.a.id, k, it.uid);
    if (r.ok) { done.push(r.msg); s.ekipIs = (s.ekipIs || 0) + 1; }
  }
  // Güneş patlaması günü: herkes mor karelere / sığınağa
  if (EVENTS.some(e => e.id === 'patlama' && e.gun === s.day)) for (const a of s.crew) {
    if (a.layer === 'cukur' && cellKind('cukur', a.c, a.r) === 'ortulu') continue;
    const spots = [];
    for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) if (cellKind('cukur', c, r) === 'ortulu') { const rt = route(a, { layer: 'cukur', c, r }); if (rt) spots.push({ c, r, h: rt.saat }); }
    spots.sort((x, y) => x.h - y.h);
    if (spots[0] && moveTo(s, a.id, 'cukur', spots[0].c, spots[0].r).ok) done.push(`🛡 ${a.ad} kaya tavanının altına geçti.`);
  }
  return done;
}

export function playAll(s, opts = {}) {
  const log = [];
  while (!s.over) { const m = movesForDay(s); const t = opts.gorevsiz ? [] : crewTasks(s); const msgs = endDay(s); log.push({ m, t, msgs }); }
  return log;
}
export { evaluate };
import { ensureCrew, actionsFor, doAction, route, moveTo } from '../game/ekip.js';
import { GOREV, EVENTS } from '../game/data.js';
