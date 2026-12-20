// ============================================================
// YAPI MODELLERİ (kodla üretilen 3D modeller)
// Her yapı 1×1 karelik birim ölçüde kurulur, sonra kare boyutuna ölçeklenir.
// Kategori rengi şerit ve kapaklarda; gövde NASA tarzı beyaz-gri metal.
// ============================================================
import { THREE } from '../three-loader.js';
import { BY_ID, CATS } from '../game/data.js';

const TAU = Math.PI * 2;
const cache = {};

// ---------- Dokular (tuvalde çizilir, bir kez)
function canvasTex(w, h, draw, repeat = [1, 1]) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const TEX = {
  get panel() { return cache.panel ||= canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#e9e7e1'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.03})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    g.strokeStyle = 'rgba(60,60,60,0.35)'; g.lineWidth = 2;
    for (let x = 0; x <= w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y <= h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = 'rgba(70,70,70,0.45)';
    for (let x = 6; x < w; x += 64) for (let y = 6; y < h; y += 128) { g.fillRect(x, y, 3, 3); g.fillRect(x + 52, y, 3, 3); }
  }, [3, 1]); },
  get solar() { return cache.solar ||= canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = '#0d1d3d'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 16) for (let y = 0; y < h; y += 16) {
      const gr = g.createLinearGradient(x, y, x + 16, y + 16); gr.addColorStop(0, '#1f3f7a'); gr.addColorStop(1, '#122650');
      g.fillStyle = gr; g.fillRect(x + 1, y + 1, 14, 14);
    }
    g.strokeStyle = '#9aa6b8'; g.lineWidth = 2; g.strokeRect(1, 1, w - 2, h - 2);
  }); },
  get regolith() { return cache.rego ||= canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#8b877f'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1600; i++) { const v = 100 + Math.random() * 70 | 0; g.fillStyle = `rgb(${v},${v - 3},${v - 8})`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2); }
  }, [2, 2]); },
  get pad() { return cache.pad ||= canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#6d6b66'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1500; i++) { const v = 90 + Math.random() * 40 | 0; g.fillStyle = `rgb(${v},${v},${v - 4})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    g.strokeStyle = '#f2c94c'; g.lineWidth = 10; g.beginPath(); g.arc(w / 2, h / 2, 88, 0, TAU); g.stroke();
    g.fillStyle = '#f2f2f2'; g.font = 'bold 120px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('H', w / 2, h / 2 + 6);
    g.strokeStyle = 'rgba(255,255,255,0.6)'; g.lineWidth = 4; g.setLineDash([14, 10]); g.strokeRect(10, 10, w - 20, h - 20);
  }); },
};

// ---------- Malzemeler
const MAT = {};
function mat(key, opts) { return MAT[key] ||= new THREE.MeshStandardMaterial(opts); }
const M = {
  get hull() { return mat('hull', { color: 0xffffff, map: TEX.panel, roughness: 0.55, metalness: 0.15 }); },
  get white() { return mat('white', { color: 0xe8e6e0, roughness: 0.5, metalness: 0.15 }); },
  get grey() { return mat('grey', { color: 0x8c9096, roughness: 0.45, metalness: 0.6 }); },
  get dark() { return mat('dark', { color: 0x3a3e45, roughness: 0.6, metalness: 0.5 }); },
  get steel() { return mat('steel', { color: 0xb8bcc2, roughness: 0.3, metalness: 0.85 }); },
  get gold() { return mat('gold', { color: 0xd9a441, roughness: 0.35, metalness: 0.9 }); },
  get glass() { return mat('glass', { color: 0x1d3550, roughness: 0.1, metalness: 0.3, emissive: 0x29547e, emissiveIntensity: 0.6 }); },
  get warm() { return mat('warm', { color: 0x332a1a, emissive: 0xffc977, emissiveIntensity: 1.1 }); },
  get solar() { return mat('solar', { map: TEX.solar, roughness: 0.25, metalness: 0.6 }); },
  get rego() { return mat('rego', { map: TEX.regolith, color: 0xb8b4ac, roughness: 0.98 }); },
  get pad() { return mat('pad', { map: TEX.pad, roughness: 0.95 }); },
  get red() { return mat('red', { color: 0xd23b3b, roughness: 0.5 }); },
  get green() { return mat('green', { color: 0x58b04a, roughness: 0.8, emissive: 0x1b4513, emissiveIntensity: 0.5 }); },
  get led() { return mat('led', { color: 0x4cff8a, emissive: 0x4cff8a, emissiveIntensity: 1.5 }); },
  get amber() { return mat('amber', { color: 0xffb347, emissive: 0xff9a1f, emissiveIntensity: 1.4 }); },
  get dome() { return mat('dome', { color: 0xcfeee0, transparent: true, opacity: 0.38, roughness: 0.05, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide }); },
  cat(id) { const k = BY_ID[id]?.kat || 'yasam'; return mat('cat-' + k, { color: CATS[k].renk, roughness: 0.45, metalness: 0.2 }); },
};

// ---------- Yardımcı şekiller
function mesh(geo, m, x = 0, y = 0, z = 0, parent) {
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true;
  if (parent) parent.add(o); return o;
}
const box = (p, w, h, d, m, x, y, z) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z, p);
const cyl = (p, r1, r2, h, m, x, y, z, seg = 24) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m, x, y + h / 2, z, p);
function hcyl(p, r, len, m, x, y, z, axis = 'x', seg = 32) {
  const o = mesh(new THREE.CylinderGeometry(r, r, len, seg), m, x, y, z, p);
  if (axis === 'x') o.rotation.z = Math.PI / 2; else o.rotation.x = Math.PI / 2; return o;
}
const sph = (p, r, m, x, y, z) => mesh(new THREE.SphereGeometry(r, 24, 16), m, x, y, z, p);
function ring(p, r, t, m, x, y, z, axis = 'x') {
  const o = mesh(new THREE.TorusGeometry(r, t, 8, 40), m, x, y, z, p);
  if (axis === 'x') o.rotation.y = Math.PI / 2; else if (axis === 'y') o.rotation.x = Math.PI / 2; return o;
}
// Yerde oturan regolit tabanı (kare kenarına yakın)
const base = (p, s = 0.92, h = 0.03) => box(p, s, h, s, M.rego, 0, 0, 0);

// Basınçlı yaşam modülü: yatay silindir, kapaklar, kategori şeridi, bacaklar, pencere
function hab(p, id, len = 0.78, r = 0.2, y = 0.27) {
  hcyl(p, r, len, M.hull, 0, y, 0);
  for (const s of [-1, 1]) {
    const cap = mesh(new THREE.SphereGeometry(r, 32, 16, 0, TAU, 0, Math.PI / 2), M.white, s * len / 2, y, 0, p);
    cap.rotation.z = -s * Math.PI / 2; cap.scale.y = 0.45;
    ring(p, r * 1.02, 0.012, M.grey, s * len / 2, y, 0);
  }
  for (const x of [-0.18, 0.18]) ring(p, r * 1.03, 0.018, M.cat(id), x * len / 0.78, y, 0);
  for (const x of [-len / 3, len / 3]) {
    box(p, 0.05, y - r * 0.6, 0.3, M.grey, x, 0.02, 0);
    box(p, 0.12, 0.02, 0.36, M.dark, x, 0.02, 0);
  }
  return y;
}
function windows(p, n, len, y, z, m = M.warm) {
  for (let i = 0; i < n; i++) {
    const x = -len / 2 + (i + 0.5) * len / n;
    const w = mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 16), m, x, y, z, p); w.rotation.x = Math.PI / 2;
  }
}
function antenna(p, x, y, z, h = 0.3) {
  cyl(p, 0.008, 0.012, h, M.steel, x, y, z, 8);
  sph(p, 0.018, M.amber, x, y + h, z);
}
function dish(p, r, x, y, z, tilt = 0.7) {
  const g = new THREE.Group(); g.position.set(x, y, z); p.add(g);
  cyl(g, 0.012, 0.02, 0.12, M.grey, 0, 0, 0, 8);
  const d = mesh(new THREE.SphereGeometry(r, 24, 8, 0, TAU, 0, 0.9), M.white, 0, 0.12 + r, 0, g);
  d.rotation.x = Math.PI + tilt; d.material = mat('dishside', { color: 0xf0f0f0, roughness: 0.4, side: THREE.DoubleSide });
  cyl(g, 0.006, 0.006, r * 0.9, M.steel, 0, 0.12 + r * 0.4, -r * 0.2, 6).rotation.x = -tilt;
  return g;
}

// ---------- Yapılar
const B = {
  yasam(p) {
    const y = hab(p, 'yasam', 0.8);
    windows(p, 3, 0.5, y + 0.02, 0.2, M.glass);
    box(p, 0.18, 0.08, 0.16, M.white, -0.18, y + 0.17, 0); box(p, 0.18, 0.08, 0.16, M.white, 0.12, y + 0.17, 0);
    for (const x of [-0.2, -0.16, 0.1, 0.14]) box(p, 0.015, 0.05, 0.12, M.dark, x, y + 0.25, 0);
    for (const z of [-0.26, 0.26]) { cyl(p, 0.045, 0.045, 0.22, mat('o2', { color: 0x5b8fd6, metalness: 0.4, roughness: 0.4 }), 0.3, 0.02, z); sph(p, 0.045, M.white, 0.3, 0.24, z); }
    hcyl(p, 0.012, 0.3, M.steel, 0.3, 0.2, 0, 'z', 8);
  },
  uyku(p) {
    const y = hab(p, 'uyku', 0.78, 0.2);
    windows(p, 4, 0.56, y, 0.2); windows(p, 4, 0.56, y, -0.2);
    box(p, 0.5, 0.025, 0.08, M.grey, 0, y + 0.19, 0);
  },
  mutfak(p) {
    const y = hab(p, 'mutfak', 0.74);
    windows(p, 2, 0.4, y, 0.2);
    box(p, 0.2, 0.18, 0.2, M.white, 0.3, 0.02, 0.26);
    box(p, 0.02, 0.1, 0.12, M.cat('mutfak'), 0.4, 0.06, 0.26);
    cyl(p, 0.035, 0.035, 0.16, M.steel, -0.15, y + 0.17, 0, 12); cyl(p, 0.05, 0.035, 0.03, M.dark, -0.15, y + 0.33, 0, 12);
  },
  hijyen(p) {
    const y = hab(p, 'hijyen', 0.74);
    windows(p, 2, 0.36, y, 0.2, M.glass);
    hcyl(p, 0.07, 0.3, mat('wtank', { color: 0x6aa9c9, metalness: 0.4, roughness: 0.35 }), 0, y + 0.25, 0);
    for (const x of [-0.12, 0.12]) box(p, 0.03, 0.06, 0.03, M.grey, x, y + 0.17, 0);
    cyl(p, 0.02, 0.02, 0.12, M.steel, 0.25, y + 0.17, 0, 8);
  },
  revir(p) {
    const y = hab(p, 'revir', 0.7);
    const crossM = M.red;
    for (const s of [1, -1]) { box(p, 0.16, 0.05, 0.015, crossM, 0, y - 0.025, s * 0.205); box(p, 0.05, 0.16, 0.015, crossM, 0, y - 0.08, s * 0.205); }
    box(p, 0.18, 0.012, 0.06, crossM, 0, y + 0.2, 0); box(p, 0.06, 0.012, 0.18, crossM, 0, y + 0.2, 0);
    windows(p, 2, 0.5, y + 0.06, 0.2, M.glass);
  },
  sugeri(p) {
    const y = hab(p, 'sugeri', 0.72);
    for (const [x, z] of [[-0.12, 0.27], [0.08, 0.27], [0.28, 0.27]]) { cyl(p, 0.05, 0.05, 0.3, mat('filter', { color: 0x9fd3e6, roughness: 0.3, metalness: 0.3 }), x, 0.02, z); cyl(p, 0.055, 0.055, 0.03, M.grey, x, 0.3, z); }
    hcyl(p, 0.012, 0.42, M.steel, 0.08, 0.36, 0.27);
    cyl(p, 0.012, 0.012, 0.15, M.steel, 0.08, 0.2, 0.17, 8);
  },
  bilim(p) {
    const y = hab(p, 'bilim', 0.78);
    windows(p, 3, 0.5, y, 0.2, M.glass);
    dish(p, 0.12, -0.18, y + 0.17, 0);
    antenna(p, 0.22, y + 0.17, 0, 0.32);
    box(p, 0.12, 0.08, 0.1, M.gold, 0.32, 0.02, -0.3); box(p, 0.08, 0.14, 0.08, M.white, 0.18, 0.02, -0.32);
    cyl(p, 0.01, 0.01, 0.1, M.dark, 0.18, 0.16, -0.32, 6);
  },
  merkez(p) {
    cyl(p, 0.3, 0.32, 0.26, M.hull, 0, 0.03, 0, 8);
    ring(p, 0.31, 0.015, M.cat('merkez'), 0, 0.2, 0, 'y');
    const d = mesh(new THREE.SphereGeometry(0.22, 32, 12, 0, TAU, 0, Math.PI / 2), mat('mdome', { color: 0xbfe0ff, roughness: 0.05, transparent: true, opacity: 0.7, emissive: 0x2a5478, emissiveIntensity: 0.5 }), 0, 0.29, 0, p);
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2, x = Math.cos(a) * 0.34, z = Math.sin(a) * 0.34;
      const port = hcyl(p, 0.08, 0.1, M.white, x, 0.15, z, i % 2 ? 'z' : 'x'); ring(p, 0.085, 0.012, M.grey, Math.cos(a) * 0.39, 0.15, Math.sin(a) * 0.39, i % 2 ? 'z' : 'x');
    }
    antenna(p, 0.12, 0.42, 0.12, 0.25); antenna(p, -0.12, 0.42, -0.1, 0.18);
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + 0.4; box(p, 0.05, 0.03, 0.015, M.warm, Math.cos(a) * 0.3, 0.2, Math.sin(a) * 0.3).rotation.y = -a + Math.PI / 2; }
  },
  siginak(p) {
    // Regolit torbalarıyla örtülü kemer bunker
    const arch = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.72, 32, 1, false, 0, Math.PI), M.rego, 0, 0.02, 0, p);
    arch.rotation.z = Math.PI / 2; arch.rotation.y = Math.PI / 2; arch.rotation.order = 'YZX';
    for (let row = 0; row < 4; row++) for (let i = 0; i < 6; i++) {
      const a = 0.25 + row * 0.75, x = -0.3 + i * 0.12;
      const b = mesh(new THREE.SphereGeometry(0.075, 10, 6), M.rego, x, 0.02 + Math.sin(a) * 0.3, Math.cos(a) * 0.3, p);
      b.scale.set(0.8, 0.55, 1);
    }
    box(p, 0.08, 0.26, 0.28, M.dark, 0.38, 0.02, 0);
    box(p, 0.02, 0.2, 0.18, M.cat('siginak'), 0.42, 0.04, 0);
    box(p, 0.06, 0.02, 0.06, M.amber, 0.42, 0.27, 0);
  },
  sera(p) {
    cyl(p, 0.42, 0.42, 0.04, M.white, 0, 0.02, 0, 48);
    for (let r = -2; r <= 2; r++) {
      box(p, 0.6 - Math.abs(r) * 0.12, 0.05, 0.08, mat('soil', { color: 0x5a4632, roughness: 1 }), 0, 0.06, r * 0.13);
      for (let i = -3; i <= 3; i++) if (Math.abs(i * 0.08) < 0.28 - Math.abs(r) * 0.06) sph(p, 0.035, M.green, i * 0.08, 0.13, r * 0.13);
    }
    const d = mesh(new THREE.SphereGeometry(0.4, 48, 20, 0, TAU, 0, Math.PI / 2), M.dome, 0, 0.06, 0, p); d.castShadow = false;
    for (let i = 0; i < 6; i++) { const rib = mesh(new THREE.TorusGeometry(0.4, 0.008, 6, 48, Math.PI), M.white, 0, 0.06, 0, p); rib.rotation.y = i * Math.PI / 6; }
    ring(p, 0.27, 0.007, M.white, 0, 0.06 + 0.3, 0, 'y');
    box(p, 0.14, 0.18, 0.08, M.white, 0, 0.02, 0.42); box(p, 0.1, 0.03, 0.02, M.cat('sera'), 0, 0.16, 0.465);
  },
  koridor(p) {
    const r = 0.1, y = 0.17;
    cyl(p, r * 1.25, r * 1.25, r * 2.2, M.hull, 0, y - r * 1.1, 0, 24);
    ring(p, r * 1.27, 0.012, M.cat('koridor'), 0, y + r * 0.6, 0, 'y');
    const arms = [];
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = new THREE.Group(); p.add(a);
      hcyl(a, r, 0.5, M.hull, dx * 0.25, y, dz * 0.25, dx ? 'x' : 'z');
      for (const k of [0.18, 0.34, 0.48]) ring(a, r * 1.04, 0.01, M.grey, dx * k, y, dz * k, dx ? 'x' : 'z');
      box(a, 0.04, y - r, 0.12, M.grey, dx * 0.34, 0, dz * 0.34).rotation.y = dx ? 0 : Math.PI / 2;
      a.visible = false; arms.push(a);
    }
    p.userData.arms = arms;
  },
  havakilidi(p) {
    B.koridor(p);
    cyl(p, 0.17, 0.17, 0.3, M.hull, 0, 0.02, 0, 28);
    mesh(new THREE.SphereGeometry(0.17, 24, 8, 0, TAU, 0, Math.PI / 2), M.white, 0, 0.32, 0, p);
    box(p, 0.12, 0.22, 0.04, M.dark, 0, 0.04, 0.16); box(p, 0.08, 0.02, 0.02, M.amber, 0, 0.27, 0.18);
    ring(p, 0.172, 0.014, M.cat('havakilidi'), 0, 0.28, 0, 'y');
  },
  reaktor(p) {
    // NASA Fission Surface Power tarzı: gömülü çekirdek, koni gövde, açılı radyatör kanatları
    cyl(p, 0.36, 0.4, 0.06, M.rego, 0, 0.0, 0, 32);
    cyl(p, 0.12, 0.14, 0.18, M.dark, 0, 0.06, 0, 24);
    cyl(p, 0.07, 0.12, 0.34, M.white, 0, 0.24, 0, 24);
    cyl(p, 0.035, 0.07, 0.12, M.grey, 0, 0.58, 0, 16);
    ring(p, 0.1, 0.012, M.cat('reaktor'), 0, 0.33, 0, 'y');
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4, g = new THREE.Group(); g.rotation.y = -a; p.add(g);
      const fin = box(g, 0.3, 0.005, 0.12, M.white, 0.24, 0.0, 0); fin.position.y = 0.42; fin.rotation.z = -0.55;
      fin.geometry = new THREE.BoxGeometry(0.3, 0.012, 0.13);
      hcyl(g, 0.008, 0.28, M.steel, 0.22, 0.38, 0.07);
    }
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6; box(p, 0.05, 0.05, 0.05, mat('hazard', { color: 0xf2c94c, roughness: 0.6 }), Math.cos(a) * 0.38, 0.0, Math.sin(a) * 0.38); }
  },
  batarya(p) {
    base(p, 0.9);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const x = -0.27 + i * 0.27, z = -0.15 + j * 0.3;
      box(p, 0.22, 0.26, 0.2, M.white, x, 0.03, z);
      box(p, 0.22, 0.03, 0.2, M.cat('batarya'), x, 0.29, z);
      for (let k = 0; k < 3; k++) box(p, 0.03, 0.02, 0.01, k < 2 ? M.led : M.amber, x - 0.05 + k * 0.05, 0.2, z + (j ? 0.1 : -0.1));
    }
    hcyl(p, 0.015, 0.8, M.dark, 0, 0.06, 0);
  },
  role(p) {
    base(p, 0.5);
    const h = 0.5;
    for (const [x, z] of [[-0.07, -0.07], [0.07, -0.07], [-0.07, 0.07], [0.07, 0.07]]) { const l = cyl(p, 0.012, 0.012, h, M.steel, x * 0.6, 0.03, z * 0.6, 6); }
    for (const yy of [0.15, 0.3, 0.45]) box(p, 0.12, 0.012, 0.12, M.grey, 0, 0.03 + yy, 0);
    box(p, 0.4, 0.03, 0.04, M.grey, 0, 0.54, 0);
    for (const x of [-0.18, 0, 0.18]) { cyl(p, 0.022, 0.03, 0.06, mat('ins', { color: 0x8fb8a0, roughness: 0.3 }), x, 0.57, 0, 10); }
    box(p, 0.12, 0.1, 0.08, M.cat('role'), 0, 0.03, 0.18);
    box(p, 0.03, 0.02, 0.01, M.led, 0, 0.1, 0.225);
  },
  menzil(p) {
    base(p, 0.6);
    const h = 0.85;
    for (const a of [0, TAU / 3, 2 * TAU / 3]) { const l = cyl(p, 0.012, 0.012, h, M.steel, Math.cos(a) * 0.12, 0.03, Math.sin(a) * 0.12, 6); l.rotation.x = Math.sin(a) * 0.1; l.rotation.z = -Math.cos(a) * 0.1; }
    for (const yy of [0.2, 0.4, 0.6]) ring(p, 0.12 - yy * 0.1, 0.008, M.grey, 0, yy, 0, 'y');
    dish(p, 0.14, 0, 0.84, 0, 1.1);
    ring(p, 0.18, 0.012, M.cat('menzil'), 0, 0.82, 0, 'y');
    sph(p, 0.03, M.amber, 0, 1.12, 0);
  },
  inis(p) {
    const pad = mesh(new THREE.CylinderGeometry(0.47, 0.49, 0.04, 6), M.pad, 0, 0.02, 0, p);
    pad.material = [M.grey, M.pad, M.grey];
    pad.geometry.clearGroups(); pad.geometry.addGroup(0, Infinity, 1);
    for (let i = 0; i < 6; i++) { const a = i * TAU / 6; sph(p, 0.025, M.amber, Math.cos(a) * 0.45, 0.05, Math.sin(a) * 0.45); }
    for (let i = 0; i < 12; i++) { const a = i * TAU / 12; const b = mesh(new THREE.SphereGeometry(0.06, 8, 6), M.rego, Math.cos(a) * 0.5, 0.0, Math.sin(a) * 0.5, p); b.scale.set(1, 0.6, 1); }
    // Küçük ikmal iniş aracı
    const lander = new THREE.Group(); lander.position.set(0.05, 0.04, -0.05); p.add(lander);
    for (const a of [0.8, 2.4, 3.9, 5.5]) { const l = cyl(lander, 0.008, 0.008, 0.16, M.steel, Math.cos(a) * 0.1, 0.0, Math.sin(a) * 0.1, 6); l.rotation.x = Math.sin(a) * 0.4; l.rotation.z = -Math.cos(a) * 0.4; cyl(lander, 0.025, 0.025, 0.01, M.grey, Math.cos(a) * 0.14, 0, Math.sin(a) * 0.14, 10); }
    cyl(lander, 0.1, 0.12, 0.12, M.gold, 0, 0.12, 0, 8);
    cyl(lander, 0.04, 0.1, 0.12, M.white, 0, 0.24, 0, 16);
    cyl(lander, 0.04, 0.03, 0.04, M.dark, 0, 0.08, 0, 12);
  },
  garaj(p) {
    base(p, 0.94);
    const arch = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.78, 32, 1, true, 0, Math.PI), mat('hangar', { color: 0xd8d6d0, map: TEX.panel, roughness: 0.5, metalness: 0.2, side: THREE.DoubleSide }), 0, 0.03, 0, p);
    arch.rotation.z = Math.PI / 2; arch.rotation.y = Math.PI / 2; arch.rotation.order = 'YZX';
    for (let i = 0; i < 5; i++) { const rib = mesh(new THREE.TorusGeometry(0.285, 0.012, 6, 32, Math.PI), M.grey, -0.36 + i * 0.18, 0.03, 0, p); rib.rotation.y = Math.PI / 2; }
    const back = mesh(new THREE.CircleGeometry(0.28, 32, 0, Math.PI), M.white, -0.39, 0.03, 0, p); back.rotation.y = -Math.PI / 2;
    // İçeride rover
    rover(p, 0.05, 0.03, 0);
    box(p, 0.03, 0.03, 0.5, M.cat('garaj'), 0.39, 0.03, 0);
  },
  park(p) {
    box(p, 0.94, 0.02, 0.94, mat('asphalt', { color: 0x55575c, roughness: 0.95 }), 0, 0, 0);
    for (const x of [-0.3, 0, 0.3]) box(p, 0.015, 0.005, 0.6, mat('line', { color: 0xeeeeee, roughness: 0.8 }), x, 0.02, 0.05);
    box(p, 0.08, 0.16, 0.06, M.cat('park'), -0.4, 0.02, -0.38); box(p, 0.04, 0.03, 0.01, M.led, -0.4, 0.14, -0.345);
    rover(p, 0.15, 0.02, 0.05, 0.85);
  },
  yol(p) {
    box(p, 0.98, 0.02, 0.5, mat('road', { color: 0x66665f, roughness: 0.95, map: TEX.regolith }), 0, 0, 0);
    for (const x of [-0.35, 0, 0.35]) box(p, 0.12, 0.004, 0.02, mat('line', { color: 0xeeeeee }), x, 0.02, 0);
    for (const s of [-1, 1]) for (const x of [-0.4, 0.4]) { cyl(p, 0.01, 0.01, 0.08, M.steel, x, 0.02, s * 0.28, 6); sph(p, 0.012, M.amber, x, 0.1, s * 0.28); }
  },
  kargo(p) {
    base(p, 0.94);
    const cols = [0x5b8fd6, 0xd9a441, 0x6fb07a, 0xd26b4a];
    const spots = [[-0.2, 0, -0.17], [0.15, 0, -0.17], [-0.2, 0, 0.17], [0.15, 0, 0.17], [-0.03, 1, -0.17]];
    spots.forEach(([x, lvl, z], i) => {
      const m = mat('cont' + i % 4, { color: cols[i % 4], roughness: 0.55, metalness: 0.3 });
      const c = box(p, 0.32, 0.2, 0.3, m, x, 0.03 + lvl * 0.2, z);
      for (let k = -2; k <= 2; k++) box(p, 0.012, 0.18, 0.31, M.dark, x + k * 0.06, 0.04 + lvl * 0.2, z);
    });
    // Vinç
    cyl(p, 0.025, 0.03, 0.6, M.gold, 0.38, 0.03, 0.36, 8);
    box(p, 0.5, 0.03, 0.04, M.gold, 0.18, 0.6, 0.36);
    cyl(p, 0.004, 0.004, 0.2, M.dark, -0.04, 0.4, 0.36, 4);
  },
  sivi(p) {
    base(p, 0.9);
    const tm = mat('tank', { color: 0xf1f0ec, roughness: 0.35, metalness: 0.35 });
    for (const [x, z, r] of [[-0.2, -0.16, 0.15], [0.18, -0.16, 0.15], [0, 0.2, 0.16]]) {
      for (const a of [0.5, 2.6, 4.7]) { const l = cyl(p, 0.008, 0.008, 0.16, M.grey, x + Math.cos(a) * r * 0.7, 0.03, z + Math.sin(a) * r * 0.7, 6); }
      sph(p, r, tm, x, 0.18 + r, z);
      ring(p, r * 1.01, 0.01, M.cat('sivi'), x, 0.18 + r, z, 'y');
    }
    hcyl(p, 0.012, 0.4, M.steel, 0, 0.12, -0.16); hcyl(p, 0.012, 0.36, M.steel, 0.09, 0.12, 0.02, 'z');
  },
  rafineri(p) {
    base(p, 0.94);
    // Regolit hunisi + işleme ünitesi + konveyör + su tankı
    cyl(p, 0.16, 0.06, 0.18, M.grey, -0.27, 0.22, -0.2, 4).rotation.y = Math.PI / 4;
    for (const [x, z] of [[-0.35, -0.28], [-0.19, -0.28], [-0.35, -0.12], [-0.19, -0.12]]) cyl(p, 0.01, 0.01, 0.22, M.steel, x, 0.03, z, 6);
    mesh(new THREE.ConeGeometry(0.11, 0.08, 4), M.rego, -0.27, 0.42, -0.2, p).rotation.y = Math.PI / 4;
    const belt = box(p, 0.5, 0.03, 0.08, M.dark, 0, 0.2, -0.05); belt.rotation.z = -0.35; belt.position.set(-0.05, 0.25, -0.12);
    box(p, 0.34, 0.3, 0.32, M.hull, 0.2, 0.03, 0.02);
    box(p, 0.34, 0.04, 0.32, M.cat('rafineri'), 0.2, 0.33, 0.02);
    cyl(p, 0.03, 0.03, 0.16, M.steel, 0.28, 0.37, -0.05, 10);
    box(p, 0.1, 0.02, 0.01, M.amber, 0.2, 0.25, 0.185);
    hcyl(p, 0.07, 0.22, mat('wtank', { color: 0x6aa9c9, metalness: 0.4, roughness: 0.35 }), -0.15, 0.1, 0.3);
    hcyl(p, 0.012, 0.22, M.steel, 0.04, 0.12, 0.3);
  },
  sogutma(p) {
    base(p, 0.9);
    for (const x of [-0.3, 0.3]) { cyl(p, 0.015, 0.015, 0.5, M.steel, x, 0.03, -0.25, 6); cyl(p, 0.015, 0.015, 0.5, M.steel, x, 0.03, 0.25, 6); }
    const rm = mat('rad', { color: 0xf6f6f6, roughness: 0.25, metalness: 0.1, side: THREE.DoubleSide });
    for (let i = -3; i <= 3; i++) {
      box(p, 0.012, 0.42, 0.52, rm, i * 0.09, 0.1, 0);
      cyl(p, 0.008, 0.008, 0.42, M.steel, i * 0.09, 0.1, 0.27, 6);
    }
    hcyl(p, 0.018, 0.66, M.cat('sogutma'), 0, 0.53, 0.27); hcyl(p, 0.018, 0.66, M.cat('sogutma'), 0, 0.09, 0.27);
  },
  gunes(p) {
    const trackers = [];
    for (const z of [-0.22, 0.22]) {
      cyl(p, 0.015, 0.02, 0.24, M.steel, -0.25, 0, z, 8); cyl(p, 0.015, 0.02, 0.24, M.steel, 0.25, 0, z, 8);
      const t = new THREE.Group(); t.position.set(0, 0.25, z); p.add(t);
      const pan = box(t, 0.86, 0.015, 0.38, M.solar, 0, -0.0075, 0);
      pan.material = [M.grey, M.grey, M.solar, M.grey, M.grey, M.grey];
      hcyl(t, 0.012, 0.86, M.steel, 0, -0.015, 0);
      trackers.push(t);
    }
    box(p, 0.12, 0.08, 0.08, M.cat('gunes'), 0.4, 0, 0.42);
    p.userData.trackers = trackers;
  },
};

// Astronot (mürettebat): beyaz giysi, altın vizör, sırt çantası; n: şerit rengi
const CREW = [0xd23b3b, 0x5b8fd6, 0x58b04a, 0xd9a441];
export function astronaut(n = 1, cell = 1) {
  const g = new THREE.Group(), p = new THREE.Group(); g.add(p);
  const suit = mat('suit', { color: 0xf4f3ef, roughness: 0.75 }), band = mat('crew' + n, { color: CREW[(n - 1) % 4], roughness: 0.5 });
  for (const s of [-1, 1]) {
    cyl(p, 0.05, 0.045, 0.32, suit, s * 0.065, 0.05, 0, 16); box(p, 0.11, 0.06, 0.16, M.dark, s * 0.065, 0, 0.02);
    ring(p, 0.05, 0.01, band, s * 0.065, 0.3, 0, 'y');
    const arm = cyl(p, 0.04, 0.036, 0.3, suit, s * 0.16, 0.38, 0, 14); arm.rotation.z = s * 0.15;
    sph(p, 0.04, mat('glove', { color: 0xcfcac0, roughness: 0.8 }), s * 0.185, 0.38, 0);
  }
  cyl(p, 0.13, 0.12, 0.32, suit, 0, 0.36, 0, 20);
  box(p, 0.12, 0.08, 0.02, band, 0, 0.5, 0.12); box(p, 0.06, 0.04, 0.01, M.led, -0.02, 0.44, 0.125);
  box(p, 0.24, 0.34, 0.12, M.white, 0, 0.36, -0.17);
  sph(p, 0.12, suit, 0, 0.8, 0);
  const visor = mesh(new THREE.SphereGeometry(0.105, 24, 16, -1.2, 2.4, 0.9, 1.1), mat('visor', { color: 0xc9902c, roughness: 0.08, metalness: 1 }), 0, 0.8, 0.025, p);
  visor.rotation.y = Math.PI / 2 - Math.PI / 2;
  ring(p, 0.11, 0.015, M.grey, 0, 0.7, 0, 'y');
  antenna(p, 0.08, 0.62, -0.2, 0.12);
  p.scale.setScalar(cell);
  return g;
}

function rover(p, x, y, z, s = 0.75) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); p.add(g);
  box(g, 0.36, 0.04, 0.2, M.grey, 0, 0.06, 0);
  box(g, 0.14, 0.08, 0.16, M.white, 0.06, 0.1, 0);
  box(g, 0.08, 0.04, 0.17, M.glass, 0.11, 0.14, 0);
  for (const xx of [-0.13, 0, 0.13]) for (const zz of [-0.12, 0.12]) hcyl(g, 0.045, 0.035, M.dark, xx, 0.045, zz, 'z', 16);
  antenna(g, -0.12, 0.1, 0.05, 0.12);
  return g;
}

// Dışa açık: birim modeli kare boyutuna ölçekleyip döndürür
export function buildModel(id, cell = 1) {
  const g = new THREE.Group(), inner = new THREE.Group();
  g.add(inner);
  (B[id] || B.yasam)(inner, id);
  inner.scale.setScalar(cell);
  g.userData.arms = inner.userData.arms;
  g.userData.trackers = inner.userData.trackers;
  return g;
}
export const MODEL_IDS = Object.keys(B);

// Sürülebilir araçlar
export function roverModel(cell = 1) {
  const g = new THREE.Group(), p = new THREE.Group(); g.add(p);
  rover(p, 0, 0, 0, 1.2);
  const lamp = mesh(new THREE.BoxGeometry(0.04, 0.03, 0.16), M.amber, 0.26, 0.12, 0, p);
  p.scale.setScalar(cell); return g;
}
export function hopperModel(cell = 1) {
  const g = new THREE.Group(), p = new THREE.Group(); g.add(p);
  for (const a of [0.8, 2.4, 3.9, 5.5]) {
    const l = cyl(p, 0.012, 0.012, 0.22, M.steel, Math.cos(a) * 0.14, 0.0, Math.sin(a) * 0.14, 6); l.rotation.x = Math.sin(a) * 0.45; l.rotation.z = -Math.cos(a) * 0.45;
    cyl(p, 0.035, 0.035, 0.012, M.grey, Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2, 10);
  }
  cyl(p, 0.17, 0.2, 0.14, M.gold, 0, 0.16, 0, 8);
  cyl(p, 0.1, 0.17, 0.16, M.white, 0, 0.3, 0, 16);
  mesh(new THREE.SphereGeometry(0.1, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('hopdome', { color: 0x9fd0ff, roughness: 0.05, transparent: true, opacity: 0.75, emissive: 0x2a5478, emissiveIntensity: 0.5 }), 0, 0.46, 0, p);
  const flame = mesh(new THREE.ConeGeometry(0.07, 0.25, 12), mat('flame', { color: 0xffb347, emissive: 0xff7a1a, emissiveIntensity: 2, transparent: true, opacity: 0.85 }), 0, 0.03, 0, p);
  flame.rotation.x = Math.PI; flame.visible = false;
  for (const a of [0, Math.PI / 2, Math.PI, 1.5 * Math.PI]) sph(p, 0.02, M.amber, Math.cos(a) * 0.19, 0.24, Math.sin(a) * 0.19);
  g.userData.flame = flame;
  p.scale.setScalar(cell); return g;
}
export function beaconModel(cell = 1) {
  const g = new THREE.Group(), p = new THREE.Group(); g.add(p);
  cyl(p, 0.008, 0.012, 0.45, M.steel, 0, 0, 0, 6);
  const top = sph(p, 0.04, mat('beacon', { color: 0x7fe7ff, emissive: 0x3fd0ff, emissiveIntensity: 2 }), 0, 0.47, 0);
  const halo = mesh(new THREE.TorusGeometry(0.14, 0.01, 6, 32), mat('beaconring', { color: 0x7fe7ff, emissive: 0x3fd0ff, emissiveIntensity: 1.5, transparent: true, opacity: 0.8 }), 0, 0.02, 0, p);
  halo.rotation.x = Math.PI / 2;
  for (let i = 0; i < 5; i++) { const r = mesh(new THREE.DodecahedronGeometry(0.03 + Math.random() * 0.03), M.rego, Math.cos(i) * 0.09, 0.02, Math.sin(i * 1.7) * 0.09, p); }
  g.userData.top = top; g.userData.halo = halo;
  p.scale.setScalar(cell); return g;
}
