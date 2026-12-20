# Geliştirme günlüğü

En yeni aşama en üstte.

## Aşama 2 · 20 Aralık 2026 · Oyunu baştan yapma ve fazları tamamlama
**İstek (danışman öğretmen Cem Yurtlak):** Oyun anlaşılmıyor, oynanamıyor; eksikleri tamamla, videolar ve sesler dahil bütün fazları bitir, kendi GitHub hesabıma yükle.

**Yapılanlar**
- Oyun ekranı baştan yapıldı (`index.html`, `css/oyun.css`, `js/oyun/app.js`, `js/oyun/board.js`): yukarıdan bakan iki katlı ızgara, "Sıradaki" ipucu, 8 adımlık görev listesi, önerilen kareler, etki önizlemesi, gün sonu özeti, bitiş raporu, telefon düzeni.
- Eski sayfa `sergi.html` oldu (takımın üs tasarımı, kesit, gece enerjisi).
- 29 adet 3D model kodla üretildi (`js/oyun/modeller.js`), oyun ve `inceleme.html` bunları kullanıyor.
- Denge testi (`tools/denge-testi.mjs`, `js/oyun/bot.js`): makul oyuncu 24/24 yapı, %79.
- 2D yerleşim planı (`tools/plan-svg.mjs` → `docs/img/2d-plan.png`).
- Faz raporları ve 7 faz bitirme raporu (`docs/raporlar/`).
- Seslendirme (ElevenLabs, Ayça sesi) ve videolar: gameplay 1 dk, demo reel 30 sn, 10 bireysel video; 7 slaytlık pitch (pdf + pptx); başvuru paketi sayfası `sunum/index.html`.

**Değişen dosyalar:** index.html, sergi.html, css/oyun.css, css/style.css, js/oyun/*, js/main.js, js/scene.js, js/game/engine.js, js/inceleme.js, inceleme.html, tools/*, docs/*, sunum/*, README.md

**Test:** Headless Chrome ile masaüstü (1280×720, 1440×900) ve telefon (390×844); 10 gün oynatıldı, sayfa hatası yok.

## Aşama 1 · 18 Aralık 2026 · İlk sürüm (öğrenci takımı)
Sergi modu (çukur, kesit, gece enerjisi karşılaştırması), oyun motoru (`js/game/`), veri belgesi, karar günlüğü, Faz 2 karar kartları. Depo: github.com/sudenursertkaya7-rgb/marius-ay-ussu.
