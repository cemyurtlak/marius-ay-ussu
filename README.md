# Marius Hills Ay Üssü — 3D strateji oyunu

EarthBase Milli Ay Üssü App Tasarımı Hackathonu (Aralık 2026) · **Takım 11 · Yükseliş Koleji Lise Takımı**

Tarayıcıda açılan, NASA verisine dayalı 3D Ay üssü kurma oyunu. Üs, Ay'da keşfedilen ilk çukur olan **Marius Hills çukurunun** (14,09° K, 303,23° D) içinde, 25 m kaya tavanının altında. Görev: **4 kişilik mürettebatı 10 gün hayatta tutmak ve zorunlu 24 yapıyı kurmak.**

- **Oyun:** https://cemyurtlak.github.io/marius-ay-ussu/
- **Başvuru paketi (videolar, pitch, raporlar):** [sunum/index.html](sunum/index.html)
- **Faz raporları:** [docs/raporlar/faz-raporlari.html](docs/raporlar/faz-raporlari.html)
- **Model inceleme:** [inceleme.html](inceleme.html) · **Sergi (ilk üs tasarımı):** [sergi.html](sergi.html)

## Nasıl oynanır?

1. **Yapı yerleştir:** soldan bir yapı seç, yeşil kareye tıkla; inşaat alanı açılır. Parlak yeşil kareler önerilen yer.
2. **Astronotu sen yönet:** 1–4 ile astronot seç, **WASD** / ok tuşlarıyla yürü (Shift: koş), **E** ile etkileşime gir: **İnşa et, Onar, Hasat, Filtre bakımı, Bilim ölçümü, Panel temizliği, Rover keşfi**. Asansörün yanında E: kat değiştir. Garaj kurulunca **rover**, iniş alanı kurulunca **Ay sıçrayıcısı** gelir; yanına git, E ile bin. Sıçrayıcıyla çukurun ağzından aşağı inebilirsin. Yüzeydeki mavi işaretler **keşif noktası**: örnek topla. Fareyle de yapıya / kareye tıklayabilirsin. Her astronotun günde 12 saati var; yürümek de saat harcar. Çift tıklayarak astronota ad verebilirsin. Telefonda ekrandaki yön tuşları ve **E** düğmesi kullanılır.
3. **İki kat:** Yüzey (1) ve Çukur tabanı (2). Mor kareler kaya tavanının altı: radyasyondan korunaklı.
4. **Günü bitir:** boşta kalan saatler inşaata gider, kaynaklar hesaplanır, olaylar gelir. 7. gündeki güneş patlamasından önce ekibi mor karelere ya da sığınağa götür.
5. 10 günün sonunda zorunlu 24 yapı ve hayatta kalan ekip: hedef %80.

## Neler var?

- Gerçek ölçülerle çukur: 65 m çap, 90 m derinlik, 25 m kaya tavan, çıkıntı altı boşluk ve (doğrulanmamış) tünel
- 4 katlı üs: yüzey, şaft, çukur tabanı, tünel; her modüle tıklayınca bilgi kartı
- Gerçek güneş hareketi: 14° enlemde ~14,8 gün gündüz, ~14,8 gün gece
- Dünya gökyüzünde gerçek yönünde (~32° yükseklik, doğu-güneydoğu)
- Kontrol paneli: enerji, depo, oksijen, sıcaklık, uyarılar
- **Gece enerjisi seçenekleri:** Li-iyon, rejeneratif yakıt hücresi (RFC), fisyon reaktörü; güneş tarlası kaydırıcısı ve 1 yıllık karşılaştırma tablosu (kesinti saati, en düşük depo, kütle)
- Kesit görünümü: kaya dilimi, lav katmanları, derinlik ölçüleri ve kat etiketleri
- Modül etiketleri, tıklayınca vurgu ve bilgi kartı
- Güneşi izleyen paneller, seraya ışık yansıtan heliostat, çalışan asansör, tur atan gezici
- Dünya'nın evresi ve geceleri "Dünya ışığı"
- Yer çekimi gösterimi: 1,62 m/s² ile zıplayan astronot
- İnternetsiz çalışır (Three.js `vendor/` içinde)
- **Kalite seçici:** Normal / Yüksek / Ultra (2× çözünürlük); parıltı (bloom), kenar yumuşatma, 4K gölgeler
- **29 adet 3D model** (`js/oyun/modeller.js`): 24 yapı, güneş tarlası ve 4 astronot; `varliklar/<kimlik>.glb` konursa onun yerine geçer

## Bilgisayarda çalıştırma

Tarayıcılar güvenlik nedeniyle modül dosyalarını çift tıklayarak (`file://`) açmaz; küçük bir yerel sunucu gerekir.

**Seçenek A: VS Code + Live Server (en kolay)**
1. [VS Code](https://code.visualstudio.com/) kurun.
2. Eklentiler'den **Live Server**'ı (Ritwick Dey) kurun.
3. Bu klasörü VS Code'da açın, `index.html`'e sağ tıklayın → **Open with Live Server**.

**Seçenek B: Python**
1. [Python](https://www.python.org/downloads/) kurun (Windows'ta kurulumda "Add to PATH" kutusunu işaretleyin).
2. Bu klasörde bir terminal açıp şunu yazın: `python -m http.server 8000`
3. Tarayıcıda `http://localhost:8000` adresini açın.

## Three.js

Three.js 0.170.0 ve kullanılan eklentileri (parıltı efekti, GLB yükleyici) `vendor/` içinde: simülasyon internetsiz çalışır (yedek demo şartı). Sayfa yerel sunucuyla açılmalıdır (yukarıdaki A ya da B).

## GitHub Pages'e yükleme (teslim maddesi 1)

1. [github.com](https://github.com) hesabı açın, **New repository** → ad: `marius-ay-ussu` → **Public**.
2. **Add file → Upload files** ile bu klasördeki her şeyi yükleyin (klasör yapısı korunmalı).
3. **Settings → Pages → Branch: main / (root) → Save**.
4. 1–2 dakika sonra adres hazır: `https://<kullanici-adi>.github.io/marius-ay-ussu/`

Ekipte biri Git kullanıyorsa [GitHub Desktop](https://desktop.github.com/) ile herkes aynı depoda çalışabilir.

## Klasörler

| Yol | İçerik |
| --- | --- |
| `index.html`, `css/oyun.css`, `js/oyun/` | **Oyun** (app.js arayüz, board.js 3D ızgara, modeller.js 3D modeller, bot.js denge testi oyuncusu) |
| `sergi.html`, `css/style.css` | Sergi: takımın ilk üs tasarımı (kesit, gece enerjisi) |
| `sunum/` | Başvuru paketi: gameplay, demo reel, bireysel videolar, pitch |
| `docs/raporlar/` | Faz raporları ve faz bitirme raporları (`uret.py` ile HTML'e çevrilir) |
| `tools/denge-testi.mjs` | `node tools/denge-testi.mjs`: makul oyuncu 10 günü oynar |
| `tools/kural-testi.mjs` | `node tools/kural-testi.mjs`: çekirdek kuralları sınayan 20 otomatik test |
| `GELISTIRME_GUNLUGU.md`, `DEVAM_NOTLARI.md` | Aşama kayıtları ve devam notları |
| `js/game/data.js` | **Oyun kuralları ve sayıları** (24 yapı, ihtiyaçlar, olaylar, başarı formülü) |
| `js/game/engine.js` | Oyun motoru (DOM'dan bağımsız, Node'da test edilir) |
| `js/config.js` | Sergi modunun sayıları ve kaynakları |
| `js/sim.js` | Güneş, enerji, oksijen, uyarı hesapları |
| `js/scene.js` | 3D arazi, çukur, kesit, modüller, gökyüzü |
| `js/controls.js`, `js/dashboard.js`, `js/main.js` | Kamera, panel, ana döngü |
| `data/` | NASA'dan indirilen veriler (yükseklik haritası talimatı) |
| `tools/dem_to_png.py` | GeoTIFF yükseklik haritasını 16 bit PNG'ye çevirir |
| `tools/tripo-uret.mjs`, `tools/tripo-promptlar.json` | Tripo ile modül modellerini üretir |
| `varliklar/` | (isteğe bağlı) GLB modeller |
| `vendor/` | Three.js (internetsiz çalışma için) |
| `docs/` | Teslim belgeleri: veri belgesi, karar günlüğü, sunum taslağı, yol haritası durumu |

## Tripo ile 3D modeller

Modüllerin gerçek 3D modellerini Tripo AI ile üretmek için (bilgisayarınızda, Node.js 20+):

```
npx -y tripo-cli login --region ov      # bir kez; tarayıcıda kodu onaylayın
node tools/tripo-uret.mjs liste           # hangi modül hazır
node tools/tripo-uret.mjs plan            # tahmini kredi (kredi harcamaz)
node tools/tripo-uret.mjs uret            # onay ister, modülleri sırayla üretir
node tools/tripo-uret.mjs uret sera       # yalnızca bir yapı
```

Promptlar `tools/tripo-promptlar.json` içinde: yarışmanın 24 yapısı, 4 astronot ve ek güneş tarlası (29 model). Üretilen modeller `varliklar/` klasörüne yazılır; sayfa yenilenince oyunda o yapının basit şeklinin yerine geçer. Var olan model yeniden üretilmez (önce dosyayı silin). Kayıt: `varliklar/uretim-kaydi.md`.

## Kontroller

Sol tık sürükle: döndür · Tekerlek: yakınlaş · Sağ tık (ya da Shift) sürükle: kaydır · Boşluk: astronotu zıplat · Modüle tıkla: bilgi kartı ve vurgu · Üst çubuk: hazır görünümler (Reaktör görünümü fisyon seçiliyken çıkar)

## Haklar

Proje takımımıza aittir. Kaynak veriler: NASA LRO (LROC, Diviner, LOLA), NASA GRAIL, JAXA SELENE.
