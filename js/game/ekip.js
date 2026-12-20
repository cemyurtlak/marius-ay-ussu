// ============================================================
// GÖREV SİSTEMİ C: astronotlar yapılara yürür, işler günlük saatten düşer.
// Yürüme: kare başına 15 dk, asansör 30 dk. Kullanılmayan saatler gün sonunda
// kuyruktaki inşaata gider (engine.buildPlan). DOM'dan bağımsız.
// ============================================================
import { EKIP, GOREV, BY_ID, GRID } from './data.js';
import { SHAFT, cellKind, isShaft, evaluate, startCrew } from './engine.js';

export function ensureCrew(s) { if (!s.crew) s.crew = startCrew(); if (!s.gorevBugun) s.gorevBugun = {}; return s.crew; }

const walkable = (l, c, r) => !!cellKind(l, c, r) || isShaft(l, c, r);
function bfs(layer, a, b) {
  const g = GRID[layer], k = (c, r) => r * g.cols + c, prev = new Map([[k(a.c, a.r), null]]), q = [[a.c, a.r]];
  while (q.length) {
    const [c, r] = q.shift();
    if (c === b.c && r === b.r) break;
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nc = c + dc, nr = r + dr;
      if (!walkable(layer, nc, nr) || prev.has(k(nc, nr))) continue;
      prev.set(k(nc, nr), [c, r]); q.push([nc, nr]);
    }
  }
  if (!prev.has(k(b.c, b.r))) return null;
  const path = []; let cur = [b.c, b.r];
  while (cur) { path.unshift({ layer, c: cur[0], r: cur[1] }); cur = prev.get(k(cur[0], cur[1])); }
  return path;
}
// Yol: [{layer,c,r}, ...] ve süre (saat)
export function route(a, to) {
  if (a.layer === to.layer) {
    const p = bfs(a.layer, a, to); if (!p) return null;
    return { path: p, saat: (p.length - 1) * EKIP.adimSaat };
  }
  const p1 = bfs(a.layer, a, SHAFT[a.layer]), p2 = bfs(to.layer, SHAFT[to.layer], to);
  if (!p1 || !p2) return null;
  return { path: [...p1, ...p2], saat: (p1.length - 1 + p2.length - 1) * EKIP.adimSaat + EKIP.asansorSaat, asansor: p1.length };
}

// Bir astronotun bir yapıda yapabileceği işler
export function actionsFor(s, a, it, ev = evaluate(s)) {
  const out = [];
  const r = route(a, it); if (!r) return out;
  const walk = r.saat, left = a.saat - walk;
  const add = (key, saat, extra = {}) => {
    const g = GOREV[key];
    let why = '';
    if (left <= 0) why = 'Yürümeye bile saat yetmiyor';
    else if (saat > left + 1e-9) why = `${saat} saat gerekir, ${fmtH(left)} kaldı`;
    out.push({ key, ad: g.ad, ic: g.ic, ne: extra.ne || g.ne, saat, walk, ok: !why, why, uid: it.uid });
  };
  const broken = it.built && !it.removed && it.disabledUntil >= s.day;
  if (!it.built || it.sokum) add('insa', Math.min(it.kalan, Math.max(0, left)), { ne: `${it.kalan} saatlik işin ${fmtH(Math.min(it.kalan, Math.max(0, left)))} saatini yapar` });
  else if (broken) add('onar', GOREV.onar.saat);
  else if (ev.status[it.uid]?.ok) {
    for (const [key, g] of Object.entries(GOREV)) {
      if (g.yapi !== it.id) continue;
      if (key === 'temizle' && !((s.toz || {})[it.uid] > 0.01)) { out.push({ key, ad: g.ad, ic: g.ic, ne: 'Paneller temiz', saat: g.saat, walk, ok: false, why: 'Paneller temiz', uid: it.uid }); continue; }
      if (s.gorevBugun[`${it.uid}:${key}`]) { out.push({ key, ad: g.ad, ic: g.ic, ne: 'Bugün yapıldı, yarın tekrar', saat: g.saat, walk, ok: false, why: 'Bugün yapıldı', uid: it.uid }); continue; }
      add(key, g.saat);
    }
  }
  return out;
}
export const fmtH = h => (Math.round(h * 100) / 100).toLocaleString('tr-TR', { maximumFractionDigits: 2 });

// Astronotu yürüt (iş yok). Dönüş: { ok, why, path }
export function moveTo(s, id, layer, c, r) {
  const a = s.crew[id]; if (!walkable(layer, c, r)) return { ok: false, why: 'Oraya yürünemez' };
  const rt = route(a, { layer, c, r }); if (!rt) return { ok: false, why: 'Yol yok' };
  if (rt.saat > a.saat + 1e-9) return { ok: false, why: `Yürüyüş ${fmtH(rt.saat)} saat, ${a.ad} için ${fmtH(a.saat)} saat kaldı` };
  a.saat -= rt.saat; Object.assign(a, { layer, c, r });
  return { ok: true, path: rt.path, saat: rt.saat };
}

// İşi yap: yürü + uygula. Dönüş: { ok, why, path, msg }
export function doAction(s, id, key, uid) {
  const a = s.crew[id], it = s.items.find(i => i.uid === uid && !i.removed);
  if (!it) return { ok: false, why: 'Yapı yok' };
  const ac = actionsFor(s, a, it).find(x => x.key === key);
  if (!ac) return { ok: false, why: 'Bu iş burada yapılamaz' };
  if (!ac.ok) return { ok: false, why: ac.why };
  const mv = moveTo(s, id, it.layer, it.c, it.r); if (!mv.ok) return mv;
  const st = BY_ID[it.id], g = GOREV[key];
  let msg = '';
  if (key === 'insa') {
    const h = Math.min(it.kalan, a.saat); it.kalan -= h; a.saat -= h;
    if (it.kalan <= 0) { if (it.sokum) it.removed = true; else it.built = true; msg = `🏗 ${a.ad}: ${st.ad} ${it.sokum ? 'söküldü' : 'tamamlandı'}!`; }
    else msg = `🏗 ${a.ad} ${st.ad} inşaatında ${fmtH(h)} saat çalıştı · ${fmtH(it.kalan)} saat kaldı.`;
  } else {
    a.saat -= g.saat;
    if (key === 'onar') { it.disabledUntil = 0; msg = `🔧 ${a.ad} ${st.ad} yapısını onardı: yeniden çalışıyor.`; }
    else if (key === 'temizle') { s.gorevBugun[`${uid}:${key}`] = true; (s.toz ||= {})[uid] = 0; msg = `🧽 ${a.ad} güneş panellerinin tozunu sildi: tam güç.`; }
    else {
      s.gorevBugun[`${uid}:${key}`] = true;
      for (const [k, v] of Object.entries(g.kazanc || {})) s.stock[k] += v;
      if (g.bilim) s.bilim += g.bilim;
      msg = `${g.ic} ${a.ad}: ${g.ad} · ${g.ne.split('(')[0].trim()}`;
    }
  }
  return { ok: true, path: mv.path, msg };
}
