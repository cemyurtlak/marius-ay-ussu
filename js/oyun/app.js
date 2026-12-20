// ============================================================
// OYUN: menü, göstergeler, öğretici, gün sonu özeti, bitiş raporu.
// Kurallar ve sayılar: js/game/data.js · hesaplar: js/game/engine.js
// ============================================================
import { GAME, NEED, STRUCTURES, BY_ID, REQUIRED, CATS, EVENTS, EKIP, GOREV, ARAC, KESIF } from '../game/data.js';
import { ensureCrew, actionsFor, doAction, moveTo, route, fmtH } from '../game/ekip.js';
import { newGame, evaluate, canPlace, place, remove, rotate, endDay, previewDelta, score, stockCap, nextHint, upcomingEvents, buildPlan, SHAFT, cellKind, crewHours } from '../game/engine.js';
import { Board, ICON, worldToCell, cellToWorld, CELL } from './board.js';
import { movesForDay, crewTasks } from './bot.js';

const $ = id => document.getElementById(id);
const fmt = (v, d = 1) => (Math.round(v * 10 ** d) / 10 ** d).toLocaleString('tr-TR', { minimumFractionDigits: d, maximumFractionDigits: d });
const sgn = (v, d = 1) => (v > 0 ? '+' : v < 0 ? '−' : '±') + fmt(Math.abs(v), d);
const badge = t => `<span class="b ${t === 'NASA' ? 'nasa' : 'oyun'}">${t}</span>`;
const RES = { o2: 'Oksijen', su: 'Su', gida: 'Gıda' };
const SAVE = 'marius-oyun-v2';
const cheb = (a, b) => Math.max(Math.abs(a.c - b.c), Math.abs(a.r - b.r));

class App {
  constructor() {
    this.board = new Board($('board'));
    this.sel = null; this.rot = 0; this.hover = null; this.selItem = null; this.ast = 0; this.busy = new Set(); this.keys = new Set(); this.lastCard = 0;
    this.load();
    this.bind();
    this.refresh();
    this.board.loadModels().then(ids => { $('model-count').textContent = '25 yapı · 3D model'; this.refresh(); });
    if (!localStorage.getItem('marius-intro-v2')) $('intro').hidden = false;
  }

  load() {
    this.s = newGame();
    try {
      const sv = JSON.parse(localStorage.getItem(SAVE) || 'null');
      if (sv) { const r = this.s.rand; Object.assign(this.s, sv); this.s.rand = r; }
    } catch (e) { /* kayıt yok */ }
    ensureCrew(this.s);
  }
  save() { try { const { rand, ...rest } = this.s; localStorage.setItem(SAVE, JSON.stringify(rest)); } catch (e) { /* */ } }

  // ---------- Önerilen kareler: oyuncunun nereye koyacağını görmesi için
  validCells(id) {
    const L = this.board.layer, set = new Set(), sug = new Set();
    const st = BY_ID[id];
    const n = L === 'yuzey' ? 20 : 10;
    const items = this.s.items.filter(i => !i.removed && i.layer === L);
    const pres = items.filter(i => BY_ID[i.id].basincli);
    const shaft = SHAFT[L];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      if (!canPlace(this.s, id, L, c, r).ok) continue;
      const k = `${c},${r}`; set.add(k);
      const p = { c, r };
      const touch = (arr) => arr.some(i => Math.abs(i.c - c) + Math.abs(i.r - r) === 1);
      let good = false;
      if (st.basincli) good = touch(pres) || (Math.abs(shaft.c - c) + Math.abs(shaft.r - r) === 1);
      else if (id === 'reaktor') good = cheb(p, shaft) >= GAME.reactorMinDist && cheb(p, shaft) <= GAME.reactorMinDist + 1;
      else if (id === 'inis') good = cheb(p, shaft) >= 6;
      else if (['role', 'menzil', 'batarya', 'gunes', 'sogutma'].includes(id)) good = cheb(p, shaft) <= 4;
      else if (id === 'yol' || id === 'park' || id === 'garaj') good = touch(items);
      else good = true;
      if (id === 'uyku' && L === 'cukur') good = good && cellKind(L, c, r) === 'ortulu';
      if (good) sug.add(k);
    }
    return { set, sug };
  }

  refresh() {
    this.ev = evaluate(this.s);
    this.board.sync(this.s, this.ev);
    this.ensureVehicles();
    this.board.syncCrew(this.s.crew, this.sel ? null : this.ast);
    this.board.syncVehicles(this.s); this.board.syncBeacons(this.s);
    this.renderCrew(); this.renderPrompt();
    this.renderPalette();
    this.renderHud();
    this.renderSteps();
    this.repaint();
    this.renderItem();
    this.save();
  }

  repaint() {
    if (this.sel) {
      const { set, sug } = this.validCells(this.sel);
      this.board.paint(set, sug, this.hover);
      if (!set.size) this.toast(BY_ID[this.sel].katman === 'yuzey' && this.board.layer !== 'yuzey' ? 'Bu yapı yalnızca yüzeye kurulur.' : canPlace(this.s, this.sel, this.board.layer, 0, 0).why || 'Burada uygun kare yok.');
    } else this.board.paint(null, null, null);
  }

  // ---------- Sol menü
  renderPalette() {
    const s = this.s, cnt = id => s.items.filter(i => i.id === id && !i.removed).length;
    const builtIds = new Set(this.ev.working.map(i => i.id));
    const groups = {};
    for (const st of STRUCTURES) (groups[st.kat] ||= []).push(st);
    let h = '';
    for (const [k, list] of Object.entries(groups)) {
      h += `<h4><i style="background:#${CATS[k].renk.toString(16).padStart(6, '0')}"></i>${CATS[k].ad}</h4>`;
      for (const st of list) {
        const locked = st.acilis > s.day, n = cnt(st.id), full = n >= st.limit;
        const done = builtIds.has(st.id);
        h += `<button class="pi ${this.sel === st.id ? 'on' : ''} ${locked ? 'lock' : ''}" data-id="${st.id}" ${locked || full ? 'disabled' : ''} title="${st.ne}">
          <span class="ic">${ICON[st.id] || '■'}</span>
          <span class="nm">${st.ad} ${badge(st.tag)}<small>${locked ? `🔒 ${st.acilis}. gün açılır` : `${st.saat} sa · ${st.katman === 'yuzey' ? 'yüzey' : 'her iki kat'}${st.limit < 99 ? ` · ${n}/${st.limit}` : ''}`}</small></span>
          ${st.ek ? '' : `<span class="ck ${done ? 'ok' : n ? 'yap' : ''}">${done ? '✓' : n ? '…' : ''}</span>`}
        </button>`;
      }
    }
    $('palette').innerHTML = h;
  }

  // ---------- Sağ panel: Yaşam · Enerji · Görev
  renderHud() {
    const s = this.s, ev = this.ev, sc = score(s, ev), cap = stockCap(s, ev);
    $('day').textContent = `Mürettebat: ${GAME.crew} · Gün ${s.day}/${GAME.days}`;
    $('pct').textContent = `%${Math.round(sc.total)}`;
    $('pct-bar').style.width = `${Math.min(100, sc.total)}%`;
    $('req').textContent = `${sc.yapi}/24`;
    $('bilim').textContent = fmt(s.bilim, 0);
    $('parts').innerHTML = Object.entries({ yasam: 'Yaşam desteği', yapi: 'Yapı tamamlama', murettebat: 'Mürettebat kapasitesi', enerji: 'Enerji dengesi', ikmal: 'Az ikmal' })
      .map(([k, a]) => `<li>${a}<b>${fmt(sc.parts[k], 0)}/${GAME.weights[k]}</b></li>`).join('');
    const need = { o2: NEED.o2.value * GAME.crew, su: NEED.su.value * GAME.crew, gida: NEED.gida.value * GAME.crew };
    let h = '';
    for (const k of ['o2', 'su', 'gida']) {
      const v = s.stock[k], rate = ev.rates[k], days = rate < 0 ? v / -rate : Infinity;
      const frac = v / cap[k], low = frac < 0.2 || days < 2;
      h += `<div class="res ${low ? 'low' : ''}" data-br="${k}">
        <div class="rl"><span>${RES[k]}</span><b>${fmt(v)} kg</b><em class="${rate < 0 ? 'neg' : 'pos'}">${sgn(rate)}/gün</em></div>
        <div class="bar"><i style="width:${Math.min(100, frac * 100)}%"></i></div>
        <small>İhtiyaç ${fmt(need[k])} kg/gün ${badge('NASA')} · ${days === Infinity ? 'artıyor' : `${fmt(days, 0)} gün yeter`}</small>
        <ul class="br" hidden>${ev.br[k].map(b => `<li>${b.ad}<b class="${b.v < 0 ? 'neg' : 'pos'}">${sgn(b.v)}</b></li>`).join('')}</ul></div>`;
    }
    h += `<div class="res ${s.morale < 30 ? 'low' : ''}"><div class="rl"><span>Moral ${badge('Oyun')}</span><b>${Math.round(s.morale)}/100</b><em class="${ev.dMorale < 0 ? 'neg' : 'pos'}">${sgn(ev.dMorale, 0)}/gün</em></div>
      <div class="bar"><i style="width:${s.morale}%"></i></div><small>${ev.capacity >= GAME.crew ? 'Uyku yeri yeterli' : `Uyku yeri ${ev.capacity}/${GAME.crew} kişi`} · ${ev.working.some(i => i.id === 'hijyen') ? 'hijyen var' : 'hijyen yok'}${ev.reactorNear ? ' · reaktör çok yakın!' : ''}</small></div>`;
    $('life').innerHTML = h;
    const net = ev.prod - ev.load;
    $('energy').innerHTML = `<div class="res ${ev.blackout ? 'low' : ''}" data-br="guc"><div class="rl"><span>Güç</span><b>${fmt(ev.prod)} / ${fmt(ev.load)} kW</b><em class="${net < 0 ? 'neg' : 'pos'}">${sgn(net)}</em></div>
      <div class="bar"><i style="width:${ev.cap ? Math.min(100, s.battery / ev.cap * 100) : 0}%"></i></div>
      <small>${ev.cap ? `Batarya ${fmt(s.battery / 1000)} / ${fmt(ev.cap / 1000)} MWh` : 'Batarya yok'} · ${ev.isNight ? '☾ Ay gecesi: güneş 0 kW' : `☀ Gündüz · gece ${GAME.sunsetDay}. günde`}${ev.overheat ? ' · <b class="neg">soğutma yetersiz</b>' : ''}</small>
      <ul class="br" hidden>${ev.br.guc.map(b => `<li>${b.ad}<b class="${b.v < 0 ? 'neg' : 'pos'}">${sgn(b.v)} kW</b></li>`).join('') || '<li>Henüz güç yapısı yok</li>'}</ul></div>`;
    document.querySelectorAll('[data-br]').forEach(r => r.onclick = () => { const ul = r.querySelector('.br'); ul.hidden = !ul.hidden; });
    // Olay şeridi
    const up = upcomingEvents(s);
    $('events').innerHTML = up.map(e => `<span class="${e.kalan === 0 ? 'now' : ''}">${e.kalan === 0 ? 'Bugün' : `${e.kalan} gün sonra`}: <b>${e.ad}</b></span>`).join('') || '';
    $('events').hidden = !up.length;
    // İnşaat kuyruğu
    const bp = buildPlan(s);
    const q = s.items.filter(i => !i.removed && (!i.built || i.sokum));
    $('queue').innerHTML = q.length ? q.map(it => { const p = bp.plan.find(x => x.it === it); return `<li>${ICON[it.id] || ''} ${BY_ID[it.id].ad}${it.sokum ? ' (sökülüyor)' : ''}<b>${it.kalan} sa${p ? (p.bitecek ? ' · bugün biter' : '') : ' · sırada'}</b></li>`; }).join('') : '<li class="muted">Boş: soldan bir yapı seç</li>';
    $('queue-h').textContent = `İnşaat · boştaki ${fmtH(crewHours(s))} ekip-saati gün sonunda kuyruğa gider`;
    // Çalışmayan yapılar
    const bad = ev.active.filter(i => ev.status[i.uid] && !ev.status[i.uid].ok);
    $('problems').innerHTML = bad.map(i => `<li data-uid="${i.uid}">⚠ <b>${BY_ID[i.id].ad}</b> ${ev.status[i.uid].why}</li>`).join('');
    $('problems').hidden = !bad.length;
    $('problems').querySelectorAll('li').forEach(li => li.onclick = () => { const it = s.items.find(i => i.uid == li.dataset.uid); this.goLayer(it.layer); this.selItem = it.uid; this.renderItem(); });
  }

  // ---------- Öğretici: sıradaki adım + kısa yol haritası
  renderSteps() {
    const s = this.s, ev = this.ev, any = id => s.items.some(i => i.id === id && !i.removed);
    const steps = [
      ['Çukur tabanında asansörün yanına <b>Koridor</b>', any('koridor') || any('havakilidi'), 'cukur'],
      ['<b>1–4</b> ile astronot seç, <b>WASD</b> ile inşaat alanına yürü, <b>E</b>: İnşa et', (s.ekipIs || 0) > 0, null],
      ['Koridora bitişik <b>Yaşam desteği</b> (oksijen)', any('yasam'), 'cukur'],
      ['<b>2 Uyku alanı</b> (mor kareler korunaklı)', s.items.filter(i => i.id === 'uyku' && !i.removed).length >= 2, 'cukur'],
      ['Yüzeye <b>Reaktör</b> (asansörden ≥3 kare)', any('reaktor'), 'yuzey'],
      ['<b>Günü bitir</b>: boştaki ekip-saati inşaata gider', s.day > 1, null],
      ['Her gün: <b>Filtre bakımı</b>, <b>Hasat</b>, <b>Onarım</b> (astronotla)', (s.ekipIs || 0) >= 4, null],
      ['2. gün: <b>Su geri kazanım</b>, <b>Röle</b>, <b>Batarya</b>', any('sugeri') && any('role') && any('batarya'), null],
      ['7. gün güneş patlaması: ekibi <b>mor karelere / sığınağa</b> götür', s.day > 7, null],
      [`Zorunlu 24 yapının hepsi (${score(s, ev).yapi}/24)`, score(s, ev).yapi >= 24, null],
    ];
    const cur = steps.findIndex(x => !x[1]);
    const insaat = s.items.find(i => !i.removed && !i.built);
    const crewHint = !s.ekipIs && insaat ? `<b>1–4</b> ile astronot seç, <b>WASD</b> ile <b>${BY_ID[insaat.id].ad}</b> inşaat alanına yürü, <b>E</b> ile inşa et. (Fareyle de alana tıklayabilirsin.)` : '';
    $('hint').innerHTML = s.over ? '' : `<b>Sıradaki:</b> ${crewHint || nextHint(s, ev)}`;
    $('steps').innerHTML = steps.map(([t, d], i) => `<li class="${d ? 'done' : i === cur ? 'cur' : ''}">${d ? '✓' : i + 1}. ${t}</li>`).join('');
  }

  // ---------- Tıklanan kurulu yapının kartı
  renderItem() {
    const card = $('item');
    const it = this.s.items.find(i => i.uid === this.selItem && !i.removed);
    if (!it) { card.hidden = true; return; }
    const st = BY_ID[it.id], ev = this.ev, stt = ev.status[it.uid], ef = ev.eff[it.uid];
    card.hidden = false;
    card.innerHTML = `<button class="x" id="item-x">×</button><h3>${ICON[it.id] || ''} ${st.ad} ${badge(st.tag)}</h3><p>${st.ne}</p>
      <p>${!it.built ? `🏗 İnşaatta: ${it.kalan} saat kaldı` : it.sokum ? '🔧 Sökülüyor' : stt?.ok ? `✓ Çalışıyor · verim %${Math.round((ef?.e || 1) * 100)}` : `⚠ ${stt?.why || 'Çalışmıyor'}`}</p>
      ${ef?.adj?.length ? `<p class="muted">Komşuluk: ${ef.adj.join(', ')}</p>` : ''}${st.src ? `<p class="muted">Kaynak: ${st.src}</p>` : ''}
      <div class="row"><button id="item-rot">Döndür (R)</button><button id="item-del" class="warn">${it.built ? 'Sök (¼ süre)' : 'İptal et'}</button></div>`;
    $('item-x').onclick = () => { this.selItem = null; this.renderItem(); };
    $('item-rot').onclick = () => { rotate(this.s, it.uid); this.refresh(); };
    $('item-del').onclick = () => { remove(this.s, it.uid); this.selItem = null; this.toast(`${st.ad} ${it.built ? 'sökülecek' : 'iptal edildi'}.`); this.refresh(); };
  }

  // ---------- Ekip kartları (alt şerit)
  renderCrew() {
    const s = this.s;
    $('crew').innerHTML = s.crew.map((a, i) => {
      const it = s.items.find(x => !x.removed && x.layer === a.layer && x.c === a.c && x.r === a.r);
      const yer = (a.arac ? (a.arac === 'rover' ? '🚙 Rover · ' : '🛸 Sıçrayıcı · ') : '') + (a.layer === 'yuzey' ? 'Yüzey' : 'Çukur') + (it && !a.arac ? ` · ${BY_ID[it.id].ad}` : '') + (a.layer === 'cukur' && cellKind('cukur', a.c, a.r) === 'ortulu' ? ' 🛡' : '');
      return `<button class="ast ${this.ast === i && !this.sel ? 'on' : ''} ${a.saat < 0.25 ? 'yorgun' : ''}" data-ast="${i}" title="Seç: tıkla · Ad ver: çift tıkla">
        <i style="background:${EKIP.renk[i]}">${i + 1}</i><span><b>${a.ad}</b><small>${yer}</small>
        <em class="hb"><u style="width:${a.saat / EKIP.saat * 100}%"></u></em><small>${fmtH(a.saat)} / ${EKIP.saat} saat</small></span></button>`;
    }).join('') + `<span class="crew-help">${this.sel ? 'Yapı yerleştiriyorsun · Esc: bırak' : `<b>${s.crew[this.ast].ad}</b>: <b>WASD</b> ile yürü · <b>E</b> etkileşim · ya da yapıya / kareye tıkla`}</span>`;
  }

  selectAst(i) {
    if (this.board.drive) this.board.stopDrive();
    this.ast = i; if (this.sel) this.select(this.sel);
    const a = this.s.crew[i];
    if (a.layer !== this.board.layer) this.goLayer(a.layer);
    this.board.syncCrew(this.s.crew, i); this.renderCrew(); this.renderPrompt();
    const w = cellToWorld(a.layer, a.c, a.r); this.board.pan.set(w.x, w.z); this.board.updateCam();
  }

  // Seçili astronotla bir kareye tıklandı
  crewClick(cell, e) {
    const s = this.s, i = this.ast, a = s.crew[i];
    if (this.board.drive) this.board.stopDrive();
    if (a.arac) { this.toast('Araçtayken WASD ile sür; inmek için E.'); return; }
    if (this.busy.has(i)) { this.toast(`${a.ad} yürüyor, biraz bekle.`); return; }
    const it = this.board.itemAtCell(s, cell.c, cell.r);
    if (it) {
      const acts = actionsFor(s, a, it, this.ev);
      this.menu(e, it, acts);
      return;
    }
    this.walkTo(cell.layer, cell.c, cell.r);
  }
  walkTo(layer, c, r) {
    if (this.board.drive) this.board.stopDrive();
    const i = this.ast, a = this.s.crew[i];
    const rt = route(a, { layer, c, r });
    const res = moveTo(this.s, i, layer, c, r);
    if (!res.ok) { this.toast(res.why, 'bad'); return; }
    this.animate(i, res.path, `🚶 ${a.ad} yürüdü (${fmtH(res.saat)} saat).`);
  }
  run(key, uid) {
    if (this.board.drive) this.board.stopDrive();
    const i = this.ast, a = this.s.crew[i], r = doAction(this.s, i, key, uid);
    $('actmenu').hidden = true;
    if (!r.ok) { this.toast(r.why, 'bad'); return; }
    this.s.ekipIs = (this.s.ekipIs || 0) + 1;
    this.animate(i, r.path, r.msg, true);
  }
  animate(i, path, msg, good) {
    this.busy.add(i);
    this.renderCrew();
    this.board.walk(i, path, () => {
      this.busy.delete(i); this.toast(msg, good ? 'good' : ''); this.refresh();
      if (crewHours(this.s) <= 2 && !this.s.over) { $('end-day').classList.add('pulse'); this.toast(`Kalan ${fmtH(crewHours(this.s))} ekip-saati: isteğe bağlı iş yap ya da günü bitir.`); }
    });
    if (!path || path.length < 2) { /* yerinde iş */ }
  }
  menu(e, it, acts) {
    const m = $('actmenu'), a = this.s.crew[this.ast], st = BY_ID[it.id];
    const walk = route(a, it);
    m.innerHTML = `<h4>${ICON[it.id] || ''} ${st.ad}<small>${a.ad} · ${fmtH(a.saat)} saat · yürüme ${walk ? fmtH(walk.saat) : '—'} sa</small></h4>` +
      (acts.length ? acts.map(x => `<button data-k="${x.key}" ${x.ok ? '' : 'disabled'}><span>${x.ic} <b>${x.ad}</b> · ${fmtH(x.saat)} sa</span><small>${x.ok ? x.ne : x.why}</small></button>`).join('') : '<p class="muted">Bu yapıda yapılacak iş yok.</p>') +
      `<button data-k="_yuru"><span>🚶 <b>Yanına yürü</b></span><small>Yalnızca yürür (${walk ? fmtH(walk.saat) : '—'} sa)</small></button><button data-k="_bilgi"><span>ℹ <b>Yapı bilgisi</b></span><small>Döndür / sök</small></button>`;
    m.hidden = false;
    const W = innerWidth, H = innerHeight;
    m.style.left = `${Math.min(e.clientX + 10, W - 300)}px`; m.style.top = `${Math.min(e.clientY + 10, H - m.offsetHeight - 10)}px`;
    m.querySelectorAll('button').forEach(b => b.onclick = () => {
      const k = b.dataset.k;
      if (k === '_yuru') { m.hidden = true; this.walkTo(it.layer, it.c, it.r); }
      else if (k === '_bilgi') { m.hidden = true; this.selItem = it.uid; this.renderItem(); }
      else this.run(k, it.uid);
    });
  }

  // ---------- Araçlar: garaj kurulunca rover, iniş alanı kurulunca sıçrayıcı gelir
  ensureVehicles() {
    const s = this.s; s.araclar ||= {}; s.kesif ||= {};
    const built = id => s.items.find(i => i.id === id && i.built && !i.removed);
    if (!s.araclar.rover && built('garaj')) { const g = built('garaj'); s.araclar.rover = { layer: g.layer, c: g.c, r: g.r }; this.toast('🚙 Rover garaja geldi: bir astronotla yanına git, <b>E</b> ile bin.', 'good'); }
    if (!s.araclar.sicra && built('inis')) { const g = built('inis'); s.araclar.sicra = { layer: g.layer, c: g.c, r: g.r }; this.toast('🛸 Ay sıçrayıcısı iniş alanında: <b>E</b> ile bin, çukura uçarak inebilirsin.', 'good'); }
  }

  // ---------- Serbest sürüş (WASD)
  walkableFor(layer, c, r, arac) {
    const kind = cellKind(layer, c, r), shaft = SHAFT[layer].c === c && SHAFT[layer].r === r;
    const n = layer === 'yuzey' ? 20 : 10;
    if (c < 0 || r < 0 || c >= n || r >= n) return false;
    if (arac === 'sicra') return layer === 'yuzey' ? true : kind === 'acik';
    if (!kind && !shaft) return false;
    if (arac === 'rover') { const it = this.board.itemAtCell(this.s, c, r) || this.s.items.find(i => !i.removed && i.layer === layer && i.c === c && i.r === r); if (it && !['yol', 'park', 'inis', 'garaj'].includes(it.id)) return false; if (shaft) return false; }
    return true;
  }
  startDrive() {
    const i = this.ast, a = this.s.crew[i];
    if (this.busy.has(i)) return;
    if (a.layer !== this.board.layer) this.goLayer(a.layer);
    const arac = a.arac || 'yaya';
    const obj = arac === 'yaya' ? this.board.crewObj[i] : this.board.veh[arac];
    const pos = obj ? obj.position.clone() : cellToWorld(a.layer, a.c, a.r);
    this.warned = false;
    this.board.startDrive(i, arac, a.layer, pos, {
      can: (layer, p, ar) => { const { c, r } = worldToCell(layer, p.x, p.z); return this.walkableFor(layer, c, r, ar); },
      spend: (dist) => {
        const cost = dist * EKIP.adimSaat * ARAC[arac].saatCarpan;
        if (a.saat < cost) { if (!this.warned) { this.warned = true; this.toast(`${a.ad} için bugün saat kalmadı. Başka astronot seç (1–4) ya da günü bitir.`, 'bad'); } return false; }
        a.saat -= cost; return true;
      },
      moved: (layer, p) => {
        const { c, r } = worldToCell(layer, p.x, p.z);
        if (c !== a.c || r !== a.r || layer !== a.layer) {
          Object.assign(a, { layer, c, r });
          if (a.arac) Object.assign(this.s.araclar[a.arac], { layer, c, r, yaw: this.board.drive?.yaw || 0 });
          this.renderPrompt();
        }
        const now = performance.now(); if (now - this.lastCard > 250) { this.lastCard = now; this.renderCrew(); this.save(); }
      },
    });
  }

  // Yakındaki etkileşimler (E)
  targets() {
    const s = this.s, a = s.crew[this.ast], out = [];
    const near = (o, d = 1) => o && o.layer === a.layer && Math.max(Math.abs(o.c - a.c), Math.abs(o.r - a.r)) <= d;
    const kes = a.layer === 'yuzey' ? KESIF.find(k => !s.kesif[k.id] && Math.max(Math.abs(k.c - a.c), Math.abs(k.r - a.r)) <= 1) : null;
    if (a.arac === 'sicra') {
      if (a.layer === 'yuzey' && !cellKind('yuzey', a.c, a.r) && Math.hypot(cellToWorld('yuzey', a.c, a.r).x, cellToWorld('yuzey', a.c, a.r).z) < 12) out.push({ ad: '⬇ Çukura in (65 m genişliğindeki boşluktan)', fn: () => this.hop('cukur') });
      if (a.layer === 'cukur') out.push({ ad: '⬆ Yüzeye çık', fn: () => this.hop('yuzey') });
      if (this.walkableFor(a.layer, a.c, a.r, 'yaya')) out.push({ ad: '🛬 İn ve araçtan çık', fn: () => this.exitVehicle() });
      else out.push({ ad: 'Buraya inilemez: yürünebilir bir karenin üstüne uç', fn: null });
      return out;
    }
    if (a.arac === 'rover') {
      if (kes) out.push({ ad: `🧪 Örnek topla: ${kes.ad} (1 sa, +3 bilim)`, fn: () => this.sample(kes) });
      out.push({ ad: '🚪 Rover\'dan in', fn: () => this.exitVehicle() });
      return out;
    }
    const here = s.items.filter(i => !i.removed && i.layer === a.layer && i.c === a.c && i.r === a.r);
    for (const it of here) for (const x of actionsFor(s, a, it, this.ev).filter(x => x.ok)) out.push({ ad: `${x.ic} ${x.ad}: ${BY_ID[it.id].ad} (${fmtH(x.saat)} sa)`, fn: () => this.run(x.key, it.uid) });
    if (near(SHAFT[a.layer] && { layer: a.layer, ...SHAFT[a.layer] })) out.push({ ad: `⇅ Asansörle ${a.layer === 'cukur' ? 'yüzeye çık' : 'çukura in'} (${fmtH(EKIP.asansorSaat)} sa)`, fn: () => this.elevator() });
    if (near(s.araclar.rover)) out.push({ ad: '🚙 Rover\'a bin', fn: () => this.enterVehicle('rover') });
    if (near(s.araclar.sicra)) out.push({ ad: `🛸 Sıçrayıcıya bin (kalkış ${ARAC.sicra.suKalkis} kg su)`, fn: () => this.enterVehicle('sicra') });
    if (kes) out.push({ ad: `🧪 Örnek topla: ${kes.ad} (1 sa, +3 bilim)`, fn: () => this.sample(kes) });
    const its = s.items.filter(i => !i.removed && i.layer === a.layer && !(i.c === a.c && i.r === a.r) && Math.max(Math.abs(i.c - a.c), Math.abs(i.r - a.r)) <= 1)
      .sort((x, y) => (Math.abs(x.c - a.c) + Math.abs(x.r - a.r)) - (Math.abs(y.c - a.c) + Math.abs(y.r - a.r)));
    for (const it of its.slice(0, 3)) {
      const acts = actionsFor(s, a, it, this.ev).filter(x => x.ok);
      for (const x of acts) out.push({ ad: `${x.ic} ${x.ad}: ${BY_ID[it.id].ad} (${fmtH(x.saat)} sa)`, fn: () => this.run(x.key, it.uid) });
    }
    return out;
  }
  renderPrompt() {
    const p = $('prompt'); if (!p) return;
    if (this.sel || this.s.over) { p.hidden = true; return; }
    const t = this.targets().filter(x => x.fn);
    p.hidden = !t.length;
    p.innerHTML = t.slice(0, 4).map((x, k) => `<div><kbd>${k === 0 ? 'E' : k + 4}</kbd> ${x.ad}</div>`).join('');
    this._targets = t;
  }
  interact(k = 0) {
    if (this.busy.has(this.ast)) return;
    this.renderPrompt();
    const t = (this._targets || []);
    if (!t[k]) { this.toast('Yakında etkileşim yok: bir yapının, asansörün, aracın ya da keşif noktasının yanına git.'); return; }
    t[k].fn();
  }
  syncDriveAfter() { this.board.stopDrive(); this.refresh(); if (this.keys.size) this.startDrive(); }
  elevator() {
    const a = this.s.crew[this.ast];
    if (a.saat < EKIP.asansorSaat) return this.toast('Asansör için saat yetmiyor.', 'bad');
    a.saat -= EKIP.asansorSaat;
    const to = a.layer === 'cukur' ? 'yuzey' : 'cukur';
    Object.assign(a, { layer: to, c: SHAFT[to].c, r: SHAFT[to].r });
    this.board.stopDrive();
    this.goLayer(to);
    this.toast(`⇅ ${a.ad} asansörle ${to === 'yuzey' ? 'yüzeye çıktı (90 m)' : 'çukur tabanına indi'}.`, 'good');
    this.refresh();
  }
  enterVehicle(k) {
    const s = this.s, a = s.crew[this.ast];
    if (s.crew.some(x => x.arac === k)) return this.toast('Araçta başka bir astronot var.', 'bad');
    if (k === 'sicra') { if (s.stock.su < 5) return this.toast('Su çok az: sıçrayıcının yakıtı (elektroliz) için en az 5 kg su gerekir.', 'bad'); s.stock.su -= ARAC.sicra.suKalkis; }
    a.arac = k; Object.assign(a, { layer: s.araclar[k].layer, c: s.araclar[k].c, r: s.araclar[k].r });
    this.board.stopDrive(); this.refresh();
    this.toast(k === 'rover' ? '🚙 Rover\'dasın: WASD ile sür. Yürümekten 3 kat hızlı, saati daha az harcar. E: in.' : '🛸 Sıçrayıcı havada: WASD ile uç. Çukurun ağzının üstünde E: çukura in. Kaya tavanının altına uçamaz.', 'good');
    this.startDrive();
  }
  exitVehicle() {
    const s = this.s, a = s.crew[this.ast], k = a.arac; if (!k) return;
    Object.assign(s.araclar[k], { layer: a.layer, c: a.c, r: a.r, yaw: this.board.drive?.yaw || 0 });
    a.arac = null;
    this.board.stopDrive();
    const g = this.board.crewObj[this.ast];
    if (g) { g.parent?.remove(g); this.board.groups[a.layer].add(g); g.userData.layer = a.layer; g.position.copy(cellToWorld(a.layer, a.c, a.r)); }
    this.toast(`${a.ad} araçtan indi.`); this.refresh();
  }
  hop(to) {
    const s = this.s, a = s.crew[this.ast];
    let cell;
    if (to === 'cukur') { cell = { c: 5, r: 5 }; for (let r = 0; r < 10; r++) for (let c = 0; c < 10; c++) if (cellKind('cukur', c, r) === 'acik' && Math.hypot(c - 4.5, r - 4.5) < Math.hypot(cell.c - 4.5, cell.r - 4.5)) cell = { c, r }; }
    else { cell = { c: 6, r: 10 }; let best = 1e9; for (let r = 0; r < 20; r++) for (let c = 0; c < 20; c++) if (cellKind('yuzey', c, r)) { const w = cellToWorld('yuzey', c, r), d = Math.hypot(w.x, w.z); if (d < best) { best = d; cell = { c, r }; } } }
    if (a.saat < 1) return this.toast('İniş/kalkış için en az 1 saat gerekir.', 'bad');
    a.saat -= 1; s.stock.su -= ARAC.sicra.suKalkis;
    Object.assign(a, { layer: to, ...cell }); Object.assign(s.araclar.sicra, { layer: to, ...cell });
    this.board.stopDrive(); this.goLayer(to); this.refresh();
    this.toast(to === 'cukur' ? '🛸 Sıçrayıcı 90 m alçaldı: çukurun açık kısmındasın.' : '🛸 Sıçrayıcı çukurdan yükseldi: yüzeydesin.', 'good');
    this.startDrive();
  }
  sample(k) {
    const s = this.s, a = s.crew[this.ast];
    if (a.saat < 1) return this.toast('Örnek için 1 saat gerekir.', 'bad');
    a.saat -= 1; s.bilim += 3; s.kesif[k.id] = true; s.ekipIs = (s.ekipIs || 0) + 1;
    this.toast(`🧪 ${a.ad}: ${k.ad} örneği alındı · +3 bilim puanı.`, 'good'); this.refresh();
  }

  toast(msg, kind = '') {
    const t = document.createElement('div'); t.className = `toast ${kind}`; t.innerHTML = msg;
    $('toasts').appendChild(t); setTimeout(() => t.remove(), window.TOAST_MS || 3800);
  }

  goLayer(l) {
    if (this.board.drive && this.board.drive.layer !== l) this.board.stopDrive();
    this.board.setLayer(l);
    document.querySelectorAll('[data-layer]').forEach(b => b.classList.toggle('on', b.dataset.layer === l));
    this.board.clearGhost(); this.repaint();
  }

  select(id) {
    this.sel = this.sel === id ? null : id; this.selItem = null; this.renderItem();
    if (this.sel && this.board.drive) this.board.stopDrive();
    if (this.sel && BY_ID[this.sel].katman === 'yuzey' && this.board.layer !== 'yuzey') { this.goLayer('yuzey'); this.toast(`${BY_ID[this.sel].ad} yalnızca yüzeye kurulur: yüzeye geçildi.`); }
    if (!this.sel) { this.board.clearGhost(); $('preview').hidden = true; }
    else this.toast(`<b>${BY_ID[this.sel].ad}</b>: yeşil karelere tıkla. Parlak yeşil = önerilen yer. Sağ tık / Esc: vazgeç.`);
    document.body.classList.remove('sheet-palette');
    this.board.syncCrew(this.s.crew, this.sel ? null : this.ast);
    this.renderPalette(); this.repaint(); this.renderCrew();
  }

  onMove(e) {
    const cell = this.board.pick(e.clientX, e.clientY);
    if (!this.sel && cell && this.ast != null) {
      const a = this.s.crew[this.ast], rt = route(a, cell), it = this.board.itemAtCell(this.s, cell.c, cell.r);
      const pv = $('preview'); pv.hidden = false; pv.style.left = `${e.clientX + 18}px`; pv.style.top = `${e.clientY + 14}px`;
      const acts = it ? actionsFor(this.s, a, it, this.ev).filter(x => x.ok) : [];
      pv.innerHTML = `<b>${a.ad}</b> → ${it ? BY_ID[it.id].ad : 'boş kare'}<br><small>Yürüme ${rt ? fmtH(rt.saat) : '—'} saat · kalan ${fmtH(a.saat)} saat</small>${acts.length ? `<br>${acts.map(x => `${x.ic} ${x.ad} (${fmtH(x.saat)} sa)`).join('<br>')}` : ''}`;
      return;
    }
    if (!this.sel || !cell) { this.board.clearGhost(); $('preview').hidden = true; if (this.hover) { this.hover = null; this.repaint(); } return; }
    if (this.hover && this.hover.c === cell.c && this.hover.r === cell.r) return;
    const v = canPlace(this.s, this.sel, cell.layer, cell.c, cell.r);
    this.hover = { c: cell.c, r: cell.r, ok: v.ok };
    this.board.showGhost(this.sel, cell.layer, cell.c, cell.r, this.rot, v.ok);
    this.repaint();
    const pv = $('preview'); pv.hidden = false;
    pv.style.left = `${e.clientX + 18}px`; pv.style.top = `${e.clientY + 14}px`;
    if (!v.ok) { pv.innerHTML = `<b class="neg">Kurulamaz:</b> ${v.why}`; return; }
    const p = previewDelta(this.s, this.sel, cell.layer, cell.c, cell.r);
    const row = (a, v, u = '', d = 1) => Math.abs(v) > 0.05 ? `<li>${a}<b class="${v < 0 ? 'neg' : 'pos'}">${sgn(v, d)}${u}</b></li>` : '';
    pv.innerHTML = `<b>${BY_ID[this.sel].ad}</b> · ${BY_ID[this.sel].saat} saat${p.ok ? '' : `<div class="neg">⚠ Kurulunca çalışmaz: ${p.why}</div>`}
      <ul>${row('Oksijen', p.d.o2, ' kg/gün')}${row('Su', p.d.su, ' kg/gün')}${row('Gıda', p.d.gida, ' kg/gün')}${row('Güç', p.d.kw, ' kW')}${row('Moral', p.d.moral, '/gün', 0)}${row('Başarı', p.d.puan, ' puan', 1)}</ul>
      ${p.adj.length ? `<small>Komşuluk: ${p.adj.join(', ')}</small>` : ''}`;
  }

  onClick(e) {
    $('actmenu').hidden = true;
    if (!this.sel) { const ci = this.board.pickCrew(e.clientX, e.clientY); if (ci != null) { this.selectAst(ci); this.toast(`${this.s.crew[ci].ad} seçildi: bir yapıya ya da kareye tıkla.`); return; } }
    const cell = this.board.pick(e.clientX, e.clientY);
    if (!cell) return;
    if (this.sel) {
      const r = place(this.s, this.sel, cell.layer, cell.c, cell.r, this.rot);
      if (!r.ok) { this.toast(`Kurulamaz: ${r.why}`, 'bad'); return; }
      const st = BY_ID[this.sel];
      const p = previewDelta(this.s, this.sel, cell.layer, cell.c, cell.r);
      this.toast(`🏗 ${st.ad} inşaat alanı açıldı (${st.saat} saat). Bir astronot seç ve alana tıkla: <b>İnşa et</b>.${p.ok ? '' : ` <span class="neg">Dikkat: ${p.why}</span>`}`, p.ok ? 'good' : 'bad');
      const left = st.limit - this.s.items.filter(i => i.id === this.sel && !i.removed).length;
      if (left <= 0 || !['koridor', 'yol'].includes(this.sel)) { this.sel = null; this.board.clearGhost(); $('preview').hidden = true; }
      this.hover = null; this.refresh();
      return;
    }
    if (this.ast != null) { this.crewClick(cell, e); return; }
    const it = this.board.itemAtCell(this.s, cell.c, cell.r);
    this.selItem = it ? it.uid : null; this.renderItem();
    if (cell.shaft) this.toast('⇅ Asansör: yüzey ile çukur tabanını bağlar. Basınçlı modüller yanına kurulabilir; yüzeydeki asansör girişi güç menzilindeyse çukur da beslenir.');
  }

  nextDay() {
    if (this.s.over) return this.report();
    $('end-day').classList.remove('pulse');
    const before = { ...this.s.stock, morale: this.s.morale, day: this.s.day };
    const msgs = endDay(this.s);
    this.refresh();
    if (this.s.over) return this.report();
    const s = this.s, ev = this.ev;
    const opened = STRUCTURES.filter(st => st.acilis === s.day).map(st => st.ad);
    const rows = ['o2', 'su', 'gida'].map(k => `<li>${RES[k]}<b>${fmt(before[k])} → ${fmt(s.stock[k])} kg</b></li>`).join('') + `<li>Moral<b>${Math.round(before.morale)} → ${Math.round(s.morale)}</b></li>`;
    $('daysum').innerHTML = `<h2>${before.day}. gün bitti</h2>
      <ul class="msgs">${msgs.map(m => `<li>${m}</li>`).join('') || '<li class="muted">Sakin bir gün.</li>'}</ul>
      <ul class="kv">${rows}</ul>
      ${opened.length ? `<p>🔓 Bugün açılan yapılar: <b>${opened.join(', ')}</b></p>` : ''}
      ${upcomingEvents(s).map(e => `<p class="warnline">⏳ ${e.kalan === 0 ? 'Bugün' : `${e.kalan} gün sonra`}: <b>${e.ad}</b> — ${e.ne}${e.id === 'patlama' && e.kalan === 0 ? ' <b>Günü bitirmeden önce astronotları mor karelere ya da sığınağa götür!</b>' : ''}</p>`).join('')}
      <p>👩‍🚀 Ekip dinlendi: her astronotun ${EKIP.saat} saati var.</p>
      <p class="muted">Sıradaki: ${nextHint(s, ev)}</p><button class="primary" id="daysum-ok">${s.day}. güne başla</button>`;
    $('daysum-wrap').hidden = false;
    $('daysum-ok').onclick = () => { $('daysum-wrap').hidden = true; };
  }

  report() {
    const s = this.s, ev = this.ev, sc = score(s, ev);
    const built = new Set(ev.working.map(i => i.id));
    const missing = REQUIRED.filter(id => !built.has(id));
    const per = GAME.weights.yapi / 24;
    $('report').innerHTML = `<h2>${s.won ? 'Görev tamamlandı' : 'Görev başarısız'}</h2><p>${s.reason}</p>
      <div class="big">%${Math.round(sc.total)}</div><p class="muted">Hedef %80 · çoğu oyun %40–50 civarında biter</p>
      <ul class="kv">${Object.entries({ yasam: 'Yaşam desteği', yapi: 'Yapı tamamlama', murettebat: 'Mürettebat kapasitesi', enerji: 'Enerji dengesi', ikmal: 'Az ikmal' }).map(([k, a]) => `<li>${a}<b>${fmt(sc.parts[k], 1)}/${GAME.weights[k]}</b></li>`).join('')}</ul>
      <p><b>Zorunlu 24'ten ${sc.yapi} yapı tamamlandı.</b>${missing.length ? ` Eksikler (her biri −${fmt(per, 2)} puan): ${missing.map(id => BY_ID[id].ad).join(', ')}.` : ' Hepsi kuruldu.'}</p>
      <p>Bilim puanı: ${fmt(s.bilim, 0)} · Ekip görevi: ${s.ekipIs || 0} · İkmal: ${s.ikmalUsed} kez</p>
      <button class="primary" id="again">Tekrar dene</button>`;
    $('report-wrap').hidden = false;
    $('again').onclick = () => { localStorage.removeItem(SAVE); $('report-wrap').hidden = true; this.board.items.forEach(r => this.board.groups[r.layer].remove(r.obj)); this.board.items.clear(); this.load(); this.s = newGame(); this.refresh(); };
  }

  bind() {
    $('palette').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b && !b.disabled) this.select(b.dataset.id); });
    document.querySelectorAll('[data-layer]').forEach(b => b.onclick = () => this.goLayer(b.dataset.layer));
    const cv = $('board');
    cv.addEventListener('pointermove', e => this.onMove(e));
    cv.addEventListener('click', e => this.onClick(e));
    cv.addEventListener('contextmenu', e => { e.preventDefault(); if (this.sel) this.select(this.sel); });
    cv.addEventListener('wheel', e => { e.preventDefault(); this.board.zoom = Math.min(2.6, Math.max(0.7, this.board.zoom * (e.deltaY < 0 ? 1.1 : 0.9))); this.board.updateCam(); }, { passive: false });
    let drag = null;
    cv.addEventListener('pointerdown', e => { if (e.button === 1 || e.button === 2 || e.shiftKey) drag = { x: e.clientX, y: e.clientY, px: this.board.pan.x, py: this.board.pan.y }; });
    addEventListener('pointerup', () => drag = null);
    addEventListener('pointermove', e => { if (!drag) return; const k = 0.12 / this.board.zoom; this.board.pan.set(drag.px - (e.clientX - drag.x) * k, drag.py - (e.clientY - drag.y) * k); this.board.updateCam(); });
    addEventListener('keydown', e => {
      if (e.target.closest && e.target.closest('input,textarea,select')) return;
      if (e.key === 'Escape') { if (this.sel) this.select(this.sel); this.selItem = null; this.renderItem(); $('actmenu').hidden = true; }
      if (e.key === 'Tab') { e.preventDefault(); this.selectAst((this.ast + 1) % 4); }
      if (e.key.toLowerCase() === 'r') { if (this.sel) { this.rot = (this.rot + 1) % 4; this.hover = null; } else if (this.selItem) { rotate(this.s, this.selItem); this.refresh(); } }
      if (['1', '2', '3', '4'].includes(e.key)) this.selectAst(+e.key - 1);
      if (['5', '6', '7'].includes(e.key)) this.interact(+e.key - 4);
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        e.preventDefault(); this.keys.add(k);
        if (!this.sel && !this.board.drive) { $('actmenu').hidden = true; this.startDrive(); }
      }
      if (k === 'shift') this.keys.add('shift');
      if ((k === 'e' || k === ' ') && !this.sel) { e.preventDefault(); this.interact(0); }
    });
    addEventListener('keyup', e => { this.keys.delete(e.key.toLowerCase()); });
    addEventListener('blur', () => this.keys.clear());
    this.board.keys = this.keys;
    // Dokunmatik yön tuşları (telefon/tablet)
    document.querySelectorAll('#dpad [data-k]').forEach(b => {
      const k = b.dataset.k;
      b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture?.(e.pointerId); this.keys.add(k); if (!this.sel && !this.board.drive) { $('actmenu').hidden = true; this.startDrive(); } });
      const up = () => this.keys.delete(k);
      b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
    });
    document.querySelector('#dpad [data-e]')?.addEventListener('click', e => { e.preventDefault(); if (!this.sel) this.interact(0); });
    $('end-day').onclick = () => this.nextDay();
    $('crew').addEventListener('click', e => { const b = e.target.closest('[data-ast]'); if (b) this.selectAst(+b.dataset.ast); });
    $('crew').addEventListener('dblclick', e => { const b = e.target.closest('[data-ast]'); if (!b) return; const a = this.s.crew[+b.dataset.ast]; const n = prompt('Astronotun adı:', a.ad); if (n && n.trim()) { a.ad = n.trim().slice(0, 18); this.refresh(); } });
    $('help').onclick = () => { $('intro').hidden = false; };
    $('intro-go').onclick = () => { $('intro').hidden = true; localStorage.setItem('marius-intro-v2', '1'); };
    $('restart').onclick = () => { if (confirm('Oyun baştan başlasın mı?')) { localStorage.removeItem(SAVE); this.board.items.forEach(r => this.board.groups[r.layer].remove(r.obj)); this.board.items.clear(); this.s = newGame(); this.sel = null; this.ast = 0; this.refresh(); } };
    $('parts-t').onclick = () => { $('parts').hidden = !$('parts').hidden; };
    document.querySelectorAll('[data-sheet]').forEach(b => b.onclick = () => { const k = `sheet-${b.dataset.sheet}`, on = !document.body.classList.contains(k); document.body.classList.remove('sheet-palette', 'sheet-panel'); document.body.classList.toggle(k, on); });
    // Dokunmatik: ilk dokunuş önizler, ikinci dokunuş kurar
    cv.addEventListener('touchend', e => { const t = e.changedTouches[0]; const cell = this.board.pick(t.clientX, t.clientY); if (!cell || !this.sel) return; e.preventDefault(); if (this.hover && this.hover.c === cell.c && this.hover.r === cell.r) this.onClick({ clientX: t.clientX, clientY: t.clientY }); else this.onMove({ clientX: t.clientX, clientY: t.clientY }); }, { passive: false });
  }
}

window.app = new App();
// Tanıtım kaydı ve test için: makul oyuncunun bugünkü hamlelerini yapar (?demo)
window.app.demoMoves = function () { const m = movesForDay(this.s); const t = crewTasks(this.s); this.refresh(); return [m, t]; };
