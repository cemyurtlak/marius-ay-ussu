// ============================================================
// OYUN VERİSİ (Faz 2 kararları) — tüm kurallar ve sayılar burada.
// "NASA" = resmî NASA kaynağı olan değer · "Oyun" = takımın oyun kuralı.
// Kaynak listesi: docs/veri-belgesi.md · kararlar: docs/karar-gunlugu.md
// ============================================================

// Görev sistemi C (kit seçeneği): astronotlar yapılara yürür, işler günlük saatten düşer (Oyun değerleri)
export const EKIP = {
  saat: 12,              // astronot başına günlük iş saati (4 × 12 = 48 ekip-saat)
  adimSaat: 0.25,        // bir kare yürüme: 15 dakika
  asansorSaat: 0.5,      // asansörle kat değiştirme
  adlar: ['Astronot 1', 'Astronot 2', 'Astronot 3', 'Astronot 4'],
  renk: ['#d23b3b', '#5b8fd6', '#58b04a', '#d9a441'],
};
export const GOREV = {
  insa:  { ad: 'İnşa et', ic: '🏗', ne: 'Kalan saatini bu inşaata verir' },
  onar:  { ad: 'Onar', ic: '🔧', saat: 2, ne: 'Arızalı ya da meteor çarpmış yapıyı hemen çalıştırır' },
  hasat: { ad: 'Hasat', ic: '🌾', yapi: 'sera', saat: 2, kazanc: { gida: 3 }, ne: '+3 kg gıda (her sera günde 1 kez)' },
  bakim: { ad: 'Filtre bakımı', ic: '🫧', yapi: 'yasam', saat: 2, kazanc: { o2: 1.5 }, ne: '+1,5 kg oksijen (günde 1 kez)' },
  olcum: { ad: 'Bilim ölçümü', ic: '🔬', yapi: 'bilim', saat: 3, bilim: 4, ne: '+4 bilim puanı (günde 1 kez)' },
  kesif: { ad: 'Rover ile keşif', ic: '🚙', yapi: 'garaj', saat: 4, bilim: 6, ne: '+6 bilim puanı, yüzey haritası (günde 1 kez)' },
  temizle: { ad: 'Panel temizliği', ic: '🧽', yapi: 'gunes', saat: 1.5, ne: 'Ay tozunu siler: panel tam güçle üretir' },
};
// Ay tozu: güneş panelleri her gün tozlanır, iniş alanına yakınsa daha çok (Apollo 12 / Surveyor 3) — Oyun değerleri
export const TOZ = { gunluk: 0.08, inisYakin: 0.08, en: 0.6 };
// Yüzeyde keşif noktaları: rover ya da yürüyerek gidip örnek alınır (her biri 1 kez)
export const KESIF = [
  { id: 'k1', ad: 'Bazalt akıntısı', c: 1, r: 1 }, { id: 'k2', ad: 'Kubbe tepesi', c: 18, r: 2 },
  { id: 'k3', ad: 'Krater kenarı', c: 18, r: 17 }, { id: 'k4', ad: 'Regolit katmanı', c: 2, r: 18 },
  { id: 'k5', ad: 'Lav kanalı izi', c: 10, r: 0 }, { id: 'k6', ad: 'Manyetik anomali', c: 19, r: 10 },
];
export const ARAC = {
  yaya:   { hiz: 4.2, saatCarpan: 1,    ad: 'Yürüyüş' },     // kare/sn ekranda; saat: kare başı 15 dk
  rover:  { hiz: 11,  saatCarpan: 0.3,  ad: 'Rover' },
  sicra:  { hiz: 16,  saatCarpan: 0.2,  ad: 'Ay sıçrayıcısı', suKalkis: 0.5 },  // kalkış başına 0,5 kg su (yakıt için elektroliz)
};

export const GAME = {
  days: 10,                 // Faz 2 kararı: 10 gün (zor)
  crew: 4,                  // Faz 2 kararı: 4 kişi (yarışma 1–4)
  buildSlots: 2,            // aynı anda en çok 2 inşaat (yarışma önerisi)
  sunsetDay: 6,             // Ay gecesi 6. gün başlar (14,8 günlük gece, oyunun sonuna kadar sürer)
  start: { o2: 30, su: 60, gida: 65 },   // Oyun: başlangıç stoku (kg); gıda ikmalsiz ~8 gün
  ikmal: { day: 5, o2: 10, su: 40, gida: 30 },   // Oyun: iniş alanı varsa 5. gün ikmal
  batteryKWh: 3000,         // Oyun: bir batarya modülü (≈ 21 t Li-iyon, 140 Wh/kg)
  powerRange: 3,            // Oyun: güç kaynağı / röle menzili (kare)
  reactorMinDist: 3,        // yarışma önerisi: reaktör yaşam alanından en az 3 kare
  padMinDist: 3,            // Oyun: iniş alanı tozu 3 kareye kadar aşındırır
  adjMax: 0.20,             // yarışma: komşuluk etkisi en çok %20
  weights: { yasam: 30, yapi: 30, murettebat: 15, enerji: 15, ikmal: 10 },  // yarışma örnek formülü
};

// Mürettebat tüketimi (kişi başı, günlük)
export const NEED = {
  o2: { value: 0.84, tag: 'NASA', src: 'NASA BVAD (NASA/TP-2015-218570 Rev2)' },
  su: { value: 2.5, tag: 'NASA', src: 'NASA: 2,0 kg içme + ~0,5 kg yemek suyu (Ewert & Jugg 2019)' },
  gida: { value: 1.8, tag: 'NASA', src: 'NASA ASCEND 2023: %30 nemli paket gıda 1,80 kg' },
};

// Izgaralar: yüzey ve çukur tabanı (projemizin farkı)
export const GRID = {
  yuzey: { cols: 20, rows: 20, cell: 14, y: 0 },
  cukur: { cols: 10, rows: 10, cell: 9, y: -90 },
};

// Kategoriler ve renkleri (sahnede ve menüde)
export const CATS = {
  guc:     { ad: 'Güç',              renk: 0xd9a441 },
  yasam:   { ad: 'Yaşam alanı',      renk: 0xeae6dd },
  lojistik:{ ad: 'Lojistik',         renk: 0x6fa8dc },
  sanayi:  { ad: 'Sanayi',           renk: 0xb08a5a },
  koruma:  { ad: 'Koruma ve bilim',  renk: 0x9b7fd1 },
  ek:      { ad: 'Ek (24\'e sayılmaz)', renk: 0x4a6fa5 },
};

// ---- 24 zorunlu yapı (yarışma listesi) + ek güneş tarlası
// katman: 'yuzey' | 'cukur' | 'her' · basincli: koridor ağına bağlanmalı
// guc: kW (+ üretim, − tüketim) · uretim/tuketim: kg/gün · saat: yapım süresi
export const STRUCTURES = [
  // Güç
  { id: 'reaktor', ad: 'Reaktör', kat: 'guc', tag: 'NASA', acilis: 1, saat: 48, limit: 2, katman: 'yuzey', guc: 40, src: 'NASA Fission Surface Power: 40 kWe', ne: 'Sürekli elektrik; yaşam alanından uzak' },
  { id: 'batarya', ad: 'Batarya', kat: 'guc', tag: 'NASA', acilis: 2, saat: 8, limit: 4, katman: 'her', depoKWh: 3000, ne: 'Enerjiyi depolar, gece verir' },
  { id: 'role', ad: 'Elektrik rölesi', kat: 'guc', tag: 'NASA', acilis: 2, saat: 4, limit: 99, katman: 'yuzey', menzil: 3, ne: 'Elektriği uzağa taşır' },
  { id: 'menzil', ad: 'Menzil genişletici', kat: 'guc', tag: 'Oyun', acilis: 4, saat: 6, limit: 4, katman: 'yuzey', menzil: 6, ne: 'Güç menzilini uzatır' },
  // Yaşam alanı
  { id: 'yasam', ad: 'Yaşam desteği', kat: 'yasam', tag: 'NASA', acilis: 1, saat: 24, limit: 3, katman: 'her', basincli: true, guc: -6, uretim: { o2: 4.0 }, ne: 'Oksijen üretir, CO₂ temizler' },
  { id: 'uyku', ad: 'Uyku alanı', kat: 'yasam', tag: 'NASA', acilis: 1, saat: 12, limit: 4, katman: 'her', basincli: true, temiz: true, kapasite: 2, guc: -2, ne: 'Özel uyku yeri (2 kişi)' },
  { id: 'mutfak', ad: 'Mutfak ve gıda deposu', kat: 'yasam', tag: 'NASA', acilis: 2, saat: 12, limit: 2, katman: 'her', basincli: true, temiz: true, guc: -3, ne: 'Yemek hazırlar; israfı %15 azaltır' },
  { id: 'hijyen', ad: 'Hijyen ve egzersiz', kat: 'yasam', tag: 'NASA', acilis: 2, saat: 12, limit: 2, katman: 'her', basincli: true, kirli: true, guc: -3, ne: 'Sağlık ve kondisyon; moral' },
  { id: 'sera', ad: 'Sera', kat: 'yasam', tag: 'Oyun', acilis: 3, saat: 24, limit: 3, katman: 'her', basincli: true, guc: -8, uretim: { gida: 2.5, o2: 0.3 }, tuketim: { su: 0.5 }, ne: 'Yiyecek üretir (2,5 kg/gün)' },
  { id: 'revir', ad: 'Revir', kat: 'yasam', tag: 'NASA', acilis: 3, saat: 12, limit: 1, katman: 'her', basincli: true, guc: -2, ne: 'Sağlık; güneş patlaması zararını yarıya indirir' },
  { id: 'koridor', ad: 'Koridor', kat: 'yasam', tag: 'NASA', acilis: 1, saat: 2, limit: 999, katman: 'her', basincli: true, baglanti: true, ne: 'Basınçlı yapıları bağlar' },
  { id: 'havakilidi', ad: 'Hava kilidi', kat: 'yasam', tag: 'NASA', acilis: 1, saat: 6, limit: 6, katman: 'her', basincli: true, baglanti: true, guc: -1, ne: 'İç ile dış arası güvenli geçiş' },
  // Lojistik
  { id: 'inis', ad: 'İniş alanı', kat: 'lojistik', tag: 'NASA', acilis: 1, saat: 24, limit: 1, katman: 'yuzey', ne: 'Mekik iner, 5. gün ikmal gelir' },
  { id: 'garaj', ad: 'Rover garajı', kat: 'lojistik', tag: 'Oyun', acilis: 3, saat: 12, limit: 2, katman: 'yuzey', guc: -2, bilim: 3, ne: 'Araçları korur; keşif bilimi' },
  { id: 'park', ad: 'Araç park', kat: 'lojistik', tag: 'Oyun', acilis: 3, saat: 2, limit: 4, katman: 'yuzey', ne: 'Açık park ve şarj' },
  { id: 'yol', ad: 'Yol', kat: 'lojistik', tag: 'Oyun', acilis: 1, saat: 2, limit: 999, katman: 'yuzey', ne: 'Yapıları dışarıdan bağlar' },
  { id: 'kargo', ad: 'Kargo deposu', kat: 'lojistik', tag: 'Oyun', acilis: 2, saat: 8, limit: 3, katman: 'her', ne: 'Yedek parça: arızayı aynı gün giderir' },
  { id: 'sivi', ad: 'Sıvı deposu', kat: 'lojistik', tag: 'Oyun', acilis: 3, saat: 8, limit: 3, katman: 'her', ne: 'Su kaybını önler (%5/gün buharlaşma yok)' },
  // Sanayi
  { id: 'sugeri', ad: 'Su geri kazanım', kat: 'sanayi', tag: 'NASA', acilis: 2, saat: 24, limit: 2, katman: 'her', basincli: true, guc: -4, geriKazanim: 0.98, src: 'NASA ISS ECLSS 2023: %98 su geri kazanımı', ne: 'Kullanılan suyun %98\'ini geri kazanır' },
  { id: 'rafineri', ad: 'Su rafinerisi', kat: 'sanayi', tag: 'NASA', acilis: 4, saat: 48, limit: 2, katman: 'yuzey', guc: -10, uretim: { su: 4 }, ne: 'Regolitten su (Marius ekvatorda: az buz → düşük verim)' },
  { id: 'merkez', ad: 'Merkez yapı', kat: 'sanayi', tag: 'Oyun', acilis: 2, saat: 24, limit: 1, katman: 'her', basincli: true, guc: -3, ne: 'Ana düğüm ve kontrol merkezi' },
  { id: 'sogutma', ad: 'Soğutma', kat: 'sanayi', tag: 'NASA', acilis: 3, saat: 12, limit: 3, katman: 'yuzey', sogutmaKW: 40, ne: 'Fazla ısıyı atar (her biri 40 kW yükü soğutur)' },
  // Koruma ve bilim
  { id: 'siginak', ad: 'Radyasyon sığınağı', kat: 'koruma', tag: 'NASA', acilis: 3, saat: 24, limit: 2, katman: 'her', basincli: true, guc: -1, ne: 'Güneş patlamasında mürettebatı korur' },
  { id: 'bilim', ad: 'Bilim istasyonu', kat: 'koruma', tag: 'NASA', acilis: 3, saat: 24, limit: 2, katman: 'her', basincli: true, temiz: true, guc: -3, bilim: 10, ne: 'Ölçüm yapar, bilim puanı üretir' },
  // Ek (24'e sayılmaz): projemizin güneş tarlası
  { id: 'gunes', ad: 'Güneş tarlası', kat: 'ek', tag: 'Oyun', acilis: 1, saat: 12, limit: 4, katman: 'yuzey', gunesKW: 20, ek: true, ne: 'Gündüz 20 kW; Ay gecesinde 0' },
];
export const BY_ID = Object.fromEntries(STRUCTURES.map(s => [s.id, s]));
export const REQUIRED = STRUCTURES.filter(s => !s.ek).map(s => s.id);   // 24

// Komşuluk (yarışma tablosu): her çift ±%10, toplam en çok ±%20
export const ADJ = [
  ['mutfak', 'uyku', +0.10], ['mutfak', 'bilim', +0.10], ['sera', 'sugeri', +0.10], ['sera', 'mutfak', +0.10],
  ['mutfak', 'hijyen', -0.10], ['uyku', 'hijyen', -0.10], ['reaktor', 'uyku', -0.10],
];

// Olaylar (Faz 2: dördü de seçildi). gun: olay günü · uyari: kaç gün önce haber verilir
export const EVENTS = [
  { id: 'gece', ad: 'Ay gecesi', gun: GAME.sunsetDay, uyari: 5, ne: 'Güneş batar: güneş tarlası 0 kW. Gece 14,8 gün sürer.' },
  { id: 'patlama', ad: 'Güneş patlaması', gun: 7, uyari: 2, ne: 'Sığınakta ya da mor karelerde (kaya tavanı altı) olmayan her astronot radyasyon alır: moral −8.' },
  { id: 'meteor', ad: 'Mikrometeor yağmuru', gun: 4, uyari: 1, ne: 'Yüzeydeki rastgele bir yapı o gün çalışmaz.' },
  { id: 'ariza', ad: 'Ekipman arızası', gun: 8, uyari: 1, ne: 'Rastgele bir modül 1 gün çalışmaz (kargo deposu varsa aynı gün onarılır).' },
];
