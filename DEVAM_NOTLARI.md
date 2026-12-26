# Devam notları

## Çalışma kuralları
- `CLAUDE.md` kuralları geçerli. Sayılar `js/game/data.js` içinde, her biri NASA ya da Oyun etiketli.
- Oyun motoru (`js/game/engine.js`) DOM'a dokunmaz; değişiklikten sonra `node tools/denge-testi.mjs` çalıştır, %70–85 aralığında kalmalı; ardından `node tools/kural-testi.mjs` (20 testin hepsi geçmeli).
- Her değişiklikten sonra `GELISTIRME_GUNLUGU.md`'ye aşama ekle.

## Teknik kararlar
- **İki sayfa:** oyun `index.html` (jüri bunu açar), takımın ilk tasarımı `sergi.html`. Neden: ilk sürümde ızgara çukur sahnesine sıkışmıştı, oynanmıyordu.
- **Yukarıdan bakan ızgara:** yüzey 20×20, çukur tabanı 10×10; asansör iki katı bağlar.
- **Modeller kodla:** `js/oyun/modeller.js`, birim karede kurulur, kare boyutuna ölçeklenir. `varliklar/manifest.json` + GLB konursa onlar kullanılır.
- **Raporlar:** `docs/raporlar/icerik.json` → `python3 docs/raporlar/uret.py` → HTML.
- **Kayıt:** localStorage `marius-oyun-v2`.

## Kod haritası
| Dosya | Görev |
| --- | --- |
| js/game/data.js | Yapılar, ihtiyaçlar, olaylar, başarı formülü |
| js/game/engine.js | newGame, place, endDay, score, nextHint… |
| js/oyun/app.js | Arayüz, olaylar, kayıt |
| js/oyun/board.js | Three.js ızgara, kamera, seçim |
| js/oyun/modeller.js | 29 adet 3D model |
| js/oyun/bot.js | Makul oyuncu (denge testi ve demo) |

## Bilinen sorunlar
- Bireysel videolardaki görev dağılımı danışman öğretmenin önerisidir; takım onaylamalı.
- Mobilde 3D ızgara küçük; yakınlaştırma iki parmakla yapılmıyor (çift dokunuş var).

## Sonraki adımlar
- Takım dışından en az 3 oyuncuyla deneme; sonuçlar Faz 6 raporuna.
- Gerçek yükseklik haritası (`tools/dem_to_png.py`).
- VR görünümü, çok oyunculu mod (fikir).
