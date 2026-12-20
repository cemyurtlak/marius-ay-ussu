// ============================================================
// OYUN TAHTASI (3D): iki düz ızgara (yüzey ve çukur tabanı),
// yapı modelleri (varliklar/ içinde GLB varsa onlar, yoksa js/oyun/modeller.js),
// seçim/önizleme, durum işaretleri. Kurallar engine.js'te.
// ============================================================
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GRID, BY_ID, CATS } from '../game/data.js';
import { cellKind, isShaft } from '../game/engine.js';
import { buildModel, astronaut, roverModel, hopperModel, beaconModel } from './modeller.js';
import { EKIP, ARAC, KESIF } from '../game/data.js';

// Ekranda iki katman aynı boyda görünsün diye ortak kare boyu
const CELL = 4;
const LAYERS = {
  yuzey: { cols: GRID.yuzey.cols, rows: GRID.yuzey.rows },
  cukur: { cols: GRID.cukur.cols, rows: GRID.cukur.rows },
};
const KIND_COLOR = { yuzey: 0x5b5a57, acik: 0x6b5f52, ortulu: 0x4b3f6e };

// Kategori simgeleri (sade blokların üstünde ve menüde)
export const ICON = {
  reaktor: '☢', batarya: '🔋', role: '⚡', menzil: '📡', yasam: '🫧', uyku: '🛏', mutfak: '🍲', hijyen: '🚿',
  sera: '🌱', revir: '✚', koridor: '▭', havakilidi: '🚪', inis: '🚀', garaj: '🚙', park: 'P', yol: '═',
  kargo: '📦', sivi: '💧', sugeri: '♻', rafineri: '⛏', merkez: '★', sogutma: '❄', siginak: '🛡', bilim: '🔬', gunes: '☀',
};

export function worldToCell(layer, x, z) {
  const L = LAYERS[layer];
  return { c: Math.floor(x / CELL + L.cols / 2), r: Math.floor(z / CELL + L.rows / 2) };
}
export { CELL };
export function cellToWorld(layer, c, r) {
  const L = LAYERS[layer];
  return new THREE.Vector3((c - L.cols / 2 + 0.5) * CELL, 0, (r - L.rows / 2 + 0.5) * CELL);
}

function iconTexture(txt, bg) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  g.fillStyle = bg; g.beginPath(); g.arc(64, 64, 56, 0, Math.PI * 2); g.fill();
  g.lineWidth = 6; g.strokeStyle = 'rgba(255,255,255,.85)'; g.stroke();
  g.font = '64px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.fillText(txt, 64, 70);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class Board {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.setPixelRatio(Math.min(2, devicePixelRatio));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x07090d);
    this.camera = new THREE.PerspectiveCamera(38, 1, 1, 2000);
    this.scene.add(new THREE.HemisphereLight(0xdde6ff, 0x2a241d, 1.1));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(-40, 80, 30); sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -50, right: 50, top: 50, bottom: -50, near: 1, far: 300 });
    this.scene.add(sun); this.sun = sun;
    this.stars();

    this.layer = 'cukur';
    this.groups = {};
    this.cells = {};          // layer → Mesh[]
    for (const l of Object.keys(LAYERS)) this.buildLayer(l);
    this.items = new Map();   // uid → { obj, key }
    this.models = {};         // id → gltf scene
    this.iconTex = {};
    this.ghost = null;
    this.ray = new THREE.Raycaster();
    this.zoom = 1; this.pan = new THREE.Vector2();
    this.setLayer('cukur');
    const ro = new ResizeObserver(() => this.resize()); ro.observe(canvas.parentElement);
    this.resize();
    this.crewObj = []; this.anims = new Map(); this.selCrew = null;
    this.clock = new THREE.Clock();
    const loop = () => { this.tick(this.clock.getDelta()); this.renderer.render(this.scene, this.camera); this.raf = requestAnimationFrame(loop); };
    loop();
  }

  stars() {
    const g = new THREE.BufferGeometry(), p = [];
    for (let i = 0; i < 1500; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(900); if (v.y > -100) p.push(v.x, Math.abs(v.y), v.z); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    this.scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, sizeAttenuation: false })));
  }

  buildLayer(layer) {
    const L = LAYERS[layer], grp = new THREE.Group();
    const W = L.cols * CELL, H = L.rows * CELL;
    // Zemin: regolit rengi, kenarı geniş
    const ground = new THREE.Mesh(new THREE.CircleGeometry(Math.max(W, H) * 0.9, 64), new THREE.MeshStandardMaterial({ color: layer === 'yuzey' ? 0x3d3b38 : 0x2b2521, roughness: 1 }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -0.05; ground.receiveShadow = true; grp.add(ground);
    const cells = [];
    const geo = new THREE.BoxGeometry(CELL * 0.94, 0.12, CELL * 0.94);
    for (let r = 0; r < L.rows; r++) for (let c = 0; c < L.cols; c++) {
      const kind = cellKind(layer, c, r);
      if (!kind) continue;
      const shaft = isShaft(layer, c, r);
      const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: shaft ? 0x2f7fd0 : KIND_COLOR[kind], roughness: 0.95 }));
      m.position.copy(cellToWorld(layer, c, r)); m.receiveShadow = true;
      m.userData = { layer, c, r, kind, shaft, base: m.material.color.getHex() };
      grp.add(m); cells.push(m);
      if (shaft) {   // asansör: iki katmanı bağlar
        const t = new THREE.Mesh(new THREE.CylinderGeometry(CELL * 0.32, CELL * 0.32, 6, 16, 1, true), new THREE.MeshStandardMaterial({ color: 0x5aa9ff, transparent: true, opacity: 0.45, side: THREE.DoubleSide }));
        t.position.copy(m.position).setY(3); grp.add(t);
        const s = this.label('⇅ Asansör', '#2f7fd0'); s.position.copy(m.position).setY(7.5); grp.add(s);
      }
    }
    if (layer === 'yuzey') {   // çukur ağzı: karanlık delik
      const hole = new THREE.Mesh(new THREE.CircleGeometry(9.2, 48), new THREE.MeshBasicMaterial({ color: 0x000000 }));
      hole.rotation.x = -Math.PI / 2; hole.position.y = 0.02; grp.add(hole);
      const s = this.label('Marius çukuru (65 m)', '#000000aa'); s.position.set(0, 4, 0); grp.add(s);
    } else {                   // kaya tavanı kenarı (mor bölge) bilgisi
      const s = this.label('Mor: kaya tavanı altı', '#4b3f6ecc'); s.position.set(0, 3, -L.rows * CELL / 2 - 3); grp.add(s);
    }
    this.cells[layer] = cells; this.groups[layer] = grp;
    grp.visible = false; this.scene.add(grp);
  }

  label(text, bg) {
    const cv = document.createElement('canvas'), g = cv.getContext('2d');
    g.font = '600 34px Inter,Segoe UI,sans-serif';
    const w = Math.ceil(g.measureText(text).width) + 36; cv.width = w; cv.height = 56;
    g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, w, 56, 14); g.fill();
    g.font = '600 34px Inter,Segoe UI,sans-serif'; g.fillStyle = '#fff'; g.textBaseline = 'middle'; g.fillText(text, 18, 30);
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, depthTest: false, transparent: true }));
    sp.scale.set(w / 56 * 1.1, 1.1, 1); sp.renderOrder = 10; return sp;
  }

  setLayer(layer) {
    this.layer = layer;
    for (const [l, g] of Object.entries(this.groups)) g.visible = l === layer;
    if (layer === 'yuzey') { const p = cellToWorld('yuzey', 9, 10); this.zoom = 1.6; this.pan.set(p.x, p.z); } else { this.zoom = 1.05; this.pan.set(0, 0); }
    this.updateCam();
  }

  updateCam() {
    const L = LAYERS[this.layer], span = Math.max(L.cols, L.rows) * CELL;
    const d = span * 1.55 / this.zoom;
    this.camera.position.set(this.pan.x, d * 0.95, this.pan.y + d * 0.62);
    this.camera.lookAt(this.pan.x, 0, this.pan.y);
  }

  resize() {
    const p = this.canvas.parentElement, w = p.clientWidth, h = p.clientHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }

  pick(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect();
    const v = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(v, this.camera);
    const hit = this.ray.intersectObjects(this.cells[this.layer], false)[0];
    return hit ? hit.object.userData : null;
  }

  // Seçili yapı için uygun kareleri boya; önerilen kareler daha parlak
  paint(valid, suggest, hover) {
    for (const m of this.cells[this.layer]) {
      const { c, r, base } = m.userData, k = `${c},${r}`;
      let col = base;
      if (valid) col = valid.has(k) ? (suggest?.has(k) ? 0x3fbf6a : 0x2e6b45) : 0x3a2a2a;
      if (hover && hover.c === c && hover.r === r) col = hover.ok ? 0x6fe39a : 0xd9534f;
      m.material.color.setHex(col);
      m.material.emissive?.setHex(valid && suggest?.has(k) ? 0x0d3a1c : 0x000000);
    }
  }

  async loadModels() {
    try {
      const r = await fetch('varliklar/manifest.json', { cache: 'no-cache' });
      if (!r.ok) return [];
      const ids = (await r.json()).modeller || [];
      const loader = new GLTFLoader();
      await Promise.all(ids.map(async id => {
        try { this.models[id] = (await loader.loadAsync(`varliklar/${id}.glb`)).scene; } catch (e) { console.warn('model', id, e); }
      }));
      return Object.keys(this.models);
    } catch (e) { return []; }
  }

  makeObj(id) {
    const st = BY_ID[id], g = new THREE.Group();
    const model = this.models[id];
    const flat = ['yol', 'koridor', 'park', 'inis'].includes(id);
    if (model) {
      const m = model.clone(true);
      const box = new THREE.Box3().setFromObject(m), size = box.getSize(new THREE.Vector3());
      const s = (CELL * 0.86) / Math.max(size.x, size.z);
      m.scale.setScalar(s);
      const b2 = new THREE.Box3().setFromObject(m), ctr = b2.getCenter(new THREE.Vector3());
      m.position.set(-ctr.x, -b2.min.y + 0.06, -ctr.z);
      m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      g.add(m);
    } else {
      const shp = buildModel(id, CELL);
      shp.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      g.add(shp); g.userData.arms = shp.userData.arms; g.userData.trackers = shp.userData.trackers;
    }
    if (!flat) {
      const tex = this.iconTex[id] ||= iconTexture(ICON[id] || '■', '#' + CATS[st.kat].renk.toString(16).padStart(6, '0'));
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false }));
      sp.scale.set(1.5, 1.5, 1); sp.position.y = 4.6; sp.renderOrder = 5; g.add(sp); g.userData.icon = sp;
    }
    // Durum işareti (çalışmıyorsa kırmızı ünlem)
    const warn = this.label('!', '#d9534f'); warn.scale.set(1.2, 1.2, 1); warn.position.set(1.4, 5.6, 0); warn.visible = false; g.add(warn); g.userData.warn = warn;
    return g;
  }

  // Durumu sahneye yansıt
  sync(s, ev) {
    const alive = new Set();
    for (const it of s.items) {
      if (it.removed) continue;
      alive.add(it.uid);
      let rec = this.items.get(it.uid);
      const modelKey = this.models[it.id] ? 'm' : 'b';
      if (!rec || rec.key !== modelKey) {
        if (rec) this.groups[rec.layer].remove(rec.obj);
        const obj = this.makeObj(it.id);
        obj.position.copy(cellToWorld(it.layer, it.c, it.r));
        this.groups[it.layer].add(obj);
        rec = { obj, key: modelKey, layer: it.layer }; this.items.set(it.uid, rec);
      }
      rec.obj.rotation.y = rec.obj.userData.arms ? 0 : it.rot * Math.PI / 2;
      if (rec.obj.userData.arms) [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dc, dr], k) => {
        const n = s.items.some(o => !o.removed && o.layer === it.layer && o.c === it.c + dc && o.r === it.r + dr && BY_ID[o.id].basincli) || isShaft(it.layer, it.c + dc, it.r + dr);
        rec.obj.userData.arms[k].visible = n;
      });
      const building = !it.built || it.sokum;
      const st = ev.status[it.uid];
      rec.obj.traverse(o => {
        if (o.isMesh && o.material) {
          if (!o.userData.mat0) o.userData.mat0 = o.material;
          if (building) { o.material = o.userData.ghostMat ||= new THREE.MeshStandardMaterial({ color: 0x9fc6ff, transparent: true, opacity: 0.35 }); }
          else if (st && !st.ok) { o.material = o.userData.greyMat ||= new THREE.MeshStandardMaterial({ color: 0x55585e, roughness: 1 }); }
          else o.material = o.userData.mat0;
        }
      });
      rec.obj.userData.warn.visible = !building && !!st && !st.ok;
      if (rec.obj.userData.icon) rec.obj.userData.icon.material.opacity = building ? 0.5 : 1;
    }
    for (const [uid, rec] of this.items) if (!alive.has(uid)) { this.groups[rec.layer].remove(rec.obj); this.items.delete(uid); }
  }

  showGhost(id, layer, c, r, rot, ok) {
    this.clearGhost();
    if (!id || layer !== this.layer) return;
    const g = this.makeObj(id);
    g.traverse(o => { if (o.isMesh) o.material = new THREE.MeshStandardMaterial({ color: ok ? 0x6fe39a : 0xd9534f, transparent: true, opacity: 0.55 }); });
    g.userData.warn.visible = false;
    g.position.copy(cellToWorld(layer, c, r)); g.rotation.y = rot * Math.PI / 2;
    this.groups[layer].add(g); this.ghost = g;
  }
  clearGhost() { if (this.ghost) { this.ghost.parent?.remove(this.ghost); this.ghost = null; } }

  // ---------- Astronotlar
  crewPos(a, i) {   // aynı karede üst üste binmesinler
    const o = [[-0.9, -0.9], [0.9, -0.9], [-0.9, 0.9], [0.9, 0.9]][i % 4];
    return cellToWorld(a.layer, a.c, a.r).add(new THREE.Vector3(o[0], 0.1, o[1]));
  }
  makeCrew(i) {
    const g = new THREE.Group();
    const body = astronaut(i + 1, 2.9); g.add(body); g.userData.body = body;
    body.traverse(o => { if (o.isMesh) { o.castShadow = true; o.userData.crew = i; } });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.75, 1.0, 32), new THREE.MeshBasicMaterial({ color: EKIP.renk[i], transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.08; ring.userData.crew = i; g.add(ring); g.userData.ring = ring;
    const tag = this.label(String(i + 1), EKIP.renk[i]); tag.scale.set(0.9, 0.9, 1); tag.position.y = 3.8; g.add(tag); g.userData.tag = tag;
    const hit = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.2, 3.6, 8), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = 1.5; hit.userData.crew = i; g.add(hit); g.userData.hit = hit;
    return g;
  }
  syncCrew(crew, sel) {
    this.selCrew = sel;
    crew.forEach((a, i) => {
      let g = this.crewObj[i];
      if (!g) { g = this.crewObj[i] = this.makeCrew(i); g.userData.layer = a.layer; this.groups[a.layer].add(g); g.position.copy(this.crewPos(a, i)); }
      g.visible = !a.arac;
      if (this.anims.has(i) || (this.drive && this.drive.i === i)) return;
      if (g.userData.layer !== a.layer) { this.groups[g.userData.layer].remove(g); this.groups[a.layer].add(g); g.userData.layer = a.layer; }
      g.position.copy(this.crewPos(a, i));
    });
  }
  pickCrew(clientX, clientY) {
    const r = this.canvas.getBoundingClientRect();
    const v = new THREE.Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(v, this.camera);
    const objs = this.crewObj.filter(g => g && g.userData.layer === this.layer).map(g => g.userData.hit);
    const hit = this.ray.intersectObjects(objs, false)[0];
    return hit ? hit.object.userData.crew : null;
  }
  // Yol boyunca yürüt; kat değişirse asansörden geçer
  walk(i, path, done) {
    const g = this.crewObj[i]; if (!g || !path || path.length < 2) { done?.(); return; }
    this.anims.set(i, { path, k: 0, t: 0, done });
  }
  tick(dt) {
    dt = Math.min(dt, 0.05);
    this.driveTick(dt);
    const T = 0.16;   // kare başına saniye
    for (const [i, an] of this.anims) {
      const g = this.crewObj[i];
      an.t += dt;
      while (an.t >= T && an.k < an.path.length - 1) { an.t -= T; an.k++; }
      const a = an.path[an.k], b = an.path[Math.min(an.k + 1, an.path.length - 1)];
      if (g.userData.layer !== a.layer) { this.groups[g.userData.layer].remove(g); this.groups[a.layer].add(g); g.userData.layer = a.layer; }
      const pa = this.crewPos(a, i), pb = b.layer === a.layer ? this.crewPos(b, i) : pa;
      g.position.lerpVectors(pa, pb, Math.min(1, an.t / T));
      if (pb.distanceTo(pa) > 0.01) g.rotation.y = Math.atan2(pb.x - pa.x, pb.z - pa.z);
      g.userData.body.position.y = Math.abs(Math.sin(an.t / T * Math.PI)) * 0.25;
      if (an.k >= an.path.length - 1) { g.userData.body.position.y = 0; this.anims.delete(i); an.done?.(); }
    }
    const tt = performance.now() / 1000;
    this.crewObj.forEach((g, i) => {
      if (!g) return;
      const on = this.selCrew === i;
      g.userData.ring.scale.setScalar(on ? 1.25 + Math.sin(tt * 5) * 0.08 : 1);
      g.userData.ring.material.opacity = on ? 1 : 0.6;
      const drv = this.drive && this.drive.i === i;
      if (drv) { /* sürüşte bob driveTick'te */ }
      else if (on && !this.anims.has(i)) g.userData.body.position.y = 0.12 + Math.sin(tt * 4) * 0.1;
      else if (!this.anims.has(i)) g.userData.body.position.y = 0;
    });
  }

  // ---------- Araçlar ve keşif noktaları
  syncVehicles(s) {
    const ar = s.araclar || {};
    this.veh ||= {};
    for (const k of ['rover', 'sicra']) {
      const v = ar[k];
      let o = this.veh[k];
      if (!v) { if (o) { o.parent?.remove(o); delete this.veh[k]; } continue; }
      if (!o) { o = this.veh[k] = k === 'rover' ? roverModel(CELL * 1.6) : hopperModel(CELL * 1.5); o.traverse(m => { if (m.isMesh) m.castShadow = true; }); o.userData.layer = null; }
      if (this.drive && this.drive.arac === k) continue;
      if (o.userData.layer !== v.layer) { o.parent?.remove(o); this.groups[v.layer].add(o); o.userData.layer = v.layer; }
      o.position.copy(cellToWorld(v.layer, v.c, v.r)).add(new THREE.Vector3(1.1, 0.05, 1.1));
      o.rotation.y = v.yaw || 0;
      if (o.userData.flame) o.userData.flame.visible = false;
    }
  }
  syncBeacons(s) {
    if (!this.beacons) {
      this.beacons = {};
      for (const k of KESIF) {
        const b = beaconModel(CELL * 1.5); b.position.copy(cellToWorld('yuzey', k.c, k.r));
        const lb = this.label(k.ad, '#0e6b8acc'); lb.scale.multiplyScalar(0.8); lb.position.y = 3.6; b.add(lb);
        this.groups.yuzey.add(b); this.beacons[k.id] = b;
      }
    }
    for (const k of KESIF) { const b = this.beacons[k.id], done = (s.kesif || {})[k.id]; b.userData.top.visible = !done; b.userData.halo.visible = !done; b.children.at(-1).visible = !done; }
  }

  // ---------- Serbest sürüş (WASD): app tarafından başlatılır
  startDrive(i, arac, layer, pos, hooks) {
    const obj = arac === 'yaya' ? this.crewObj[i] : this.veh[arac];
    if (!obj) return;
    if (obj.userData.layer !== layer) { obj.parent?.remove(obj); this.groups[layer].add(obj); obj.userData.layer = layer; }
    obj.position.copy(pos);
    this.drive = { i, arac, layer, obj, yaw: obj.rotation.y || 0, t: 0, alt: arac === 'sicra' ? 5 : 0, hooks };
    if (this.layer !== layer) this.setLayer(layer);
    this.followZoom = arac === 'yaya' ? 2.4 : arac === 'rover' ? 1.9 : 1.6;
  }
  stopDrive() { if (this.drive?.obj?.userData.flame) this.drive.obj.userData.flame.visible = false; this.drive = null; }
  driveTick(dt) {
    const d = this.drive; if (!d) return;
    const k = this.keys || new Set();
    let dx = 0, dz = 0;
    if (k.has('w') || k.has('arrowup')) dz -= 1;
    if (k.has('s') || k.has('arrowdown')) dz += 1;
    if (k.has('a') || k.has('arrowleft')) dx -= 1;
    if (k.has('d') || k.has('arrowright')) dx += 1;
    const moving = dx || dz;
    const o = d.obj;
    if (moving) {
      const len = Math.hypot(dx, dz); dx /= len; dz /= len;
      const sp = ARAC[d.arac].hiz * CELL * (k.has('shift') && d.arac === 'yaya' ? 1.5 : 1);
      const np = o.position.clone().add(new THREE.Vector3(dx * sp * dt, 0, dz * sp * dt));
      const tryMove = (p) => d.hooks.can(d.layer, p, d.arac);
      let ok = tryMove(np);
      if (!ok) { // duvar boyunca kay
        const nx = o.position.clone(); nx.x = np.x; const nz = o.position.clone(); nz.z = np.z;
        if (tryMove(nx)) { np.copy(nx); ok = true; } else if (tryMove(nz)) { np.copy(nz); ok = true; }
      }
      if (ok) {
        const dist = np.distanceTo(o.position) / CELL;
        if (d.hooks.spend(dist)) {
          o.position.x = np.x; o.position.z = np.z;
          const want = Math.atan2(dx, dz);
          let diff = want - d.yaw; diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          d.yaw += diff * Math.min(1, dt * 10); o.rotation.y = d.yaw;
          d.hooks.moved(d.layer, o.position);
        }
      }
      d.t += dt;
    }
    // görünüm: yürüme sallanması / sıçrayıcı yüksekliği
    if (d.arac === 'yaya') o.userData.body.position.y = moving ? Math.abs(Math.sin(d.t * 9)) * 0.3 : 0;
    if (d.arac === 'sicra') { o.position.y += ((d.alt) - o.position.y) * Math.min(1, dt * 3) + Math.sin(performance.now() / 300) * 0.01; if (o.userData.flame) o.userData.flame.visible = true; }
    else o.position.y = 0.05;
    // kamera takip
    this.pan.x += (o.position.x - this.pan.x) * Math.min(1, dt * 5);
    this.pan.y += (o.position.z - this.pan.y) * Math.min(1, dt * 5);
    this.zoom += ((this.followZoom || 2.2) - this.zoom) * Math.min(1, dt * 3);
    this.updateCam();
  }

  itemAtCell(s, c, r) { return s.items.find(i => !i.removed && i.layer === this.layer && i.c === c && i.r === r); }
}
