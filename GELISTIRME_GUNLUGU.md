# Geliştirme günlüğü

En yeni aşama en üstte.

## Aşama 15 · 26 Aralık 2026 · Kural testleri ve süreç belgeleri
**İstek (proje koordinatörü Cem Yurtlak):** Değerlendirmede görülen ve kapatılabilecek eksikler kapatılsın.

**Yapılanlar:** Oyun motorunun çekirdek kurallarını tek tek sınayan 20 otomatik test yazıldı (`tools/kural-testi.mjs`); 20'si de geçiyor. Faz raporlarına süreç bilgisi eklendi: Faz 0'a kurulan araçlar ve kurulumda karşılaşılanlar, Faz 2'ye başarı yüzdesinin hesabı ve planlama sırasında değişen kararlar, Faz 3'e üretim süreci ve yinelemeler, Faz 6'ya kural testleri ve bilinen sınırlar, Faz 7'ye 15 dakikalık sunum akışı. Faz 6 raporundaki yinelenen iki satır silindi; eski sunum saati ve 10 dakikalık akış kaldırıldı. YL sunumuna iki ek sayfa (kaynak yönetimi: takvim, kişi, araç; riskler, sorunlar ve çözümleri), faz sunumuna iki ek sayfa (faz faz: ne yapıldı, sorun ve çözümü, yineleme) eklendi; sunumda gösterilen slaytlar değişmedi.

**Değişen dosyalar:** tools/kural-testi.mjs (yeni), docs/raporlar/icerik.json ve üretilen rapor sayfaları, sunum/yl-sunumu.pdf, sunum/faz-sunumu.pdf, devir-notu.md, DEVAM_NOTLARI.md, README.md, GELISTIRME_GUNLUGU.md

**Test:** `node tools/kural-testi.mjs` → 20 test geçti; `node tools/denge-testi.mjs` → %78,6, 24/24.

## Aşama 14 · 25 Aralık 2026 · Yapay zekâ kullanımı (A1 kriterleri)
**İstek:** Jüriye önerilen A1 "Üretken Yapay Zekâ Kullanımı ve Entegrasyon Yetkinliği" kategorisinde en yüksek puanı alacak şekilde güncelleme.

**Yapılanlar:** Sunuma 7. slayt olarak "Yapay zekâ üretti, kararı ekip verdi" eklendi (Proje sunumu bölümü, konuşmacı Kaan): Claude Code ve Tripo'nun iş bölümü, kural dosyası, doğrulama, ekip geri bildirimi, örnek Tripo istemi. Süre etiketleri 20 slayta göre yeniden dağıtıldı (teşekkür 14:00). Konuşma metni ve PPTX notları güncellendi. 7 kritere kanıt gösteren "Yapay Zekâ Kullanımı ve Doğrulama" belgesi hazırlandı. Karar günlüğüne her kararın sorumlu fazı ve "yapay zekâyla çalışma kuralı" bölümü eklendi. Sunum sayfasına iki bağlantı eklendi.

**Değişen dosyalar:** sunum/sunum-15dk.pdf/.pptx, sunum/proje-sunumu.pdf, sunum/Konusma-Metni.pdf, sunum/index.html, docs/yapay-zeka-kullanimi.html/.pdf, docs/karar-gunlugu.md/.html, GELISTIRME_GUNLUGU.md

**Test:** PDF 20 sayfa, PPTX 20 slayt (3 gömülü video, her slaytta konuşmacı notu); yeni slayt görsel olarak kontrol edildi.

## Aşama 13 · 25 Aralık 2026 · Konuşma metni ve ekip dağıtımı
**İstek:** Kimin hangi slaytta ne söyleyeceği tam cümlelerle yazılsın; geçişler düzgün olsun; son dosyalar ekibe ve bilgisayardaki sunum klasörüne konsun.

**Yapılanlar:** 19 slaytın her biri için konuşmacı ve söyleyeceği cümleler yazıldı (Konusma-Metni.pdf); her konuşma bir sonraki konuşmacıya devirle bitiyor, tekrar eden sayılar çıkarıldı. PPTX'in konuşmacı notları bu metinle güncellendi. Sunum, konuşma metni ve tanıtım videosu Kaan, Sudenur ve Lina'ya gönderildi. Masaüstündeki "Earthbase Sunum" klasörüne 15 dakikalık sunum, konuşma metni, yeni rehber ve 6 bölüm dosyası eklendi; BAGLANTILAR.txt güncellendi.

**Değişen dosyalar:** sunum/Konusma-Metni.pdf, sunum/sunum-15dk.pptx, GELISTIRME_GUNLUGU.md

**Test:** GitHub'daki dosyaların SHA'sı yerel dosyalarla aynı; Pages bağlantıları 200 dönüyor.

## Aşama 12 · 25 Aralık 2026 · 12 bölümlük 15 dakikalık takım sunumu
**İstek:** Yeni teslim kuralına göre tek PPT, 15 dakika, 12 bölüm; eksik 6 bölüm ayrı dosya olarak yüklensin. DR sunumu Proje Koordinatörü Cem Yurtlak adına.

**Yapılanlar:** 19 slaytlık 15 dakikalık takım sunumu (1 Showreel, 2 Proje sunumu, 3 DR, 4 YL, 5 Faz, 6 Veri, 7 Kaynak ve kurallar, 8 Konsept, 9 Pitch deck, 10 Gameplay, 11 Kazanım, 12 Katkı) PDF ve PPTX olarak hazırlandı; PPTX'te demo reel, YL ve gameplay videoları gömülü, her slaytta süre ve konuşmacı notu var. Proje, DR, YL, Faz sunumu, Kazanım ve Katkı bölümleri ayrı PDF olarak eklendi ve teslim sayfasındaki ilgili alanlara bağlandı.

**Değişen dosyalar:** sunum/sunum-15dk.pdf/.pptx, sunum/proje-sunumu.pdf, sunum/dr-sunumu.pdf, sunum/yl-sunumu.pdf, sunum/faz-sunumu.pdf, sunum/kazanim.pdf, sunum/katki.pdf, GELISTIRME_GUNLUGU.md

**Test:** Bağlantılar canlı sitede kontrol edildi.

## Aşama 11 · 24 Aralık 2026 · Teslim paketinin tamamlanması (9/9)
**İstek:** Takım 11'in teslim eksikleri tamamlansın (G puanı otomatik); profil eksikleri giderilsin; koordinatör bilgisi güncellensin.

**Yapılanlar:** Oyun kuralları infografiği (2 sayfa: akış, kaynak dengesi, NASA/Oyun etiketli kurallar, ekip görevleri, 10 günlük takvim, başarı formülü, denge testi) ve uzay misyonu konsept tasarımı (2 sayfa: misyon yol haritası + CML 1–4, takımın seviyesi CML 3 tamam / CML 4 kısmen) hazırlandı. 15 slaytlık 10 dakikalık kolokyum sunumu (showreel, problem, çözüm, veri, mimari, DR/YL, faz 0–7 sorumluları, gameplay, sonuç, kazanımlar, takıma katkı) PDF ve PPTX olarak eklendi. Pitch'in ekip slaytında koordinatör "Cem Yurtlak" olarak güncellendi. Gün sonu AI raporu Google Doc olarak açıldı (kişi adı yok, roller var). Teslim sayfasındaki 9 alanın hepsi dolduruldu: SUNUM artık 10 dk sunumu, PITCH DECK 7 slaytlık pitch'i gösteriyor. Profil: proje adı, araçlar, 7 ekran görüntüsü (açıklamalı) ve iki yetişkin üye görseli (takım logosu) eklendi; profil 8/8.

**Değişen dosyalar:** docs/oyun-kurallari-infografik.html/.pdf, docs/misyon-konsepti.html/.pdf, sunum/sunum-10dk.pdf/.pptx, sunum/pitch.pdf/.pptx, GELISTIRME_GUNLUGU.md

**Test:** Bütün bağlantılar canlı sitede 200 dönüyor; GitHub'daki dosyaların SHA'sı yerel dosyalarla aynı; sıralama sayfasında Takım 11 F 5,0/5 ve G 5,0/5 (9/9).

## Aşama 10 · 23 Aralık 2026 · Logo, kolokyum programı, B ve C kriterleri
**İstek:** Sitedeki programı, güncellenen kriterleri ve logo alanını kontrol et.

**Yapılanlar:** Sitede açılan logo alanına takım logosu yüklendi. Kolokyum programı: Takım 11 sunumu 26 Aralık 15.10–15.20, jüri soru-cevap 15.20–15.35. Değerlendirme A (8 kriter, 40) + B (mimari, 6 kriter, 30) + C (uzay misyonu: PMI, CML, MVP; 15) = 85 puan. B ve C için projede karşılığı olan kararları tek sayfada toplayan "Mimari Kararlar ve Proje Yönetimi" notu hazırlandı (PDF), sunum sayfasına bağlandı.

**Değişen dosyalar:** docs/mimari-ve-proje-notu.md/.html/.pdf, docs/raporlar/uret.py, sunum/index.html, GELISTIRME_GUNLUGU.md

**Test:** PDF tek sayfa; bağlantılar sitede açılıyor.

## Aşama 9 · 20 Aralık 2026 · Teslim
**İstek:** Yarışma sitesindeki teslim alanları doldurulsun.

**Yapılanlar:** Veri belgesi yeni oyuna göre yeniden yazıldı (4 astronot, görev sistemi C, Ay tozu, araçlar; ölçülmüş veri ile oyun kararı ayrı tablolarda) ve tek sayfalık PDF'i çıkarıldı. Sunum sayfasına veri belgesi PDF'i ve GitHub deposu bağlantısı eklendi. Teslim sayfasındaki beş alan dolduruldu.

**Değişen dosyalar:** docs/veri-belgesi.md, docs/veri-belgesi.html, docs/veri-belgesi.pdf, sunum/index.html, GELISTIRME_GUNLUGU.md

**Test:** PDF tek sayfa; bütün teslim bağlantıları canlı sitede açılıyor.

## Aşama 8 · 20 Aralık 2026 · Proje direktörleri videosu
**İstek:** DR videosunda Kimya Peyrovisaray ve Duygu Savur'un ikisinin de görevi anlatılsın; cümleler görev tanımı biçiminde olsun.

**Yapılanlar:** DR kartı iki isimle yeniden yapıldı ("Proje Direktörleri"). Seslendirme Derya sesiyle yenilendi: direktörlük görevi (bilimsel yön, veri güvenilirliği, NASA kaynağı ile oyun kararının ayrımı, jüri sunumunun bilimsel içeriği) görev tanımı olarak anlatılıyor. Sunum sayfasındaki başlık da güncellendi.

**Değişen dosyalar:** sunum/bireysel/dr.mp4, sunum/index.html, GELISTIRME_GUNLUGU.md

**Test:** Video 20 sn, ses kesilmeden bitiyor.

## Aşama 7 · 20 Aralık 2026 · Telefon kontrolleri, demo reel, pitch, test raporu
**İstek:** Gerekli olan her şey yapılsın.

**Yapılanlar:** Telefon ve tablette ekrana yön tuşları ve E düğmesi eklendi. 30 sn demo reel yeni oyun sahneleriyle (WASD, sıçrayıcı, rover, bitiş ekranı) yenilendi; seslendirme aynı kaldı. Pitch slayt 5 "Astronotu sen yönet" olarak yeniden yazıldı, slayt 6 ekip yönetiminin dengeye etkisini gösteriyor (ekipsiz %42). Faz 6 test raporuna 12–13. bulgular, Faz 7 raporuna yeni canlı demo akışı eklendi.

**Değişen dosyalar:** index.html, css/oyun.css, js/oyun/app.js, sunum/demo-reel.mp4, sunum/pitch.pdf, sunum/pitch.pptx, docs/raporlar/*, README.md, GELISTIRME_GUNLUGU.md

**Test:** 390 px telefon görünümünde yön tuşuyla astronot yürüdü, sayfa hatası yok; demo reel 30 sn.

## Aşama 6 · 20 Aralık 2026 · Yeni oynanış videosu
**İstek:** Oyun değişti; video ve sesler gerekiyorsa yenilensin.

**Yapılanlar:** 1 dakikalık oynanış videosu yeni oyundan kare kare kaydedildi: WASD ile yürüyüp inşa etme, gün sonu, asansör ve panel temizliği, Ay sıçrayıcısıyla çukura iniş, güneş patlamasında ekibi korumak, rover ile örnek toplama, 24/24 bitiş (%78). Seslendirme Derya sesiyle yeniden yapıldı. E istemi aynı karedeki yapının işini önce gösteriyor.

**Değişen dosyalar:** sunum/gameplay.mp4, js/oyun/app.js, GELISTIRME_GUNLUGU.md

**Test:** Video 60 sn, ses ve görüntü eşit; kayıt sırasında sayfa hatası yok.

## Aşama 5 · 20 Aralık 2026 · WASD ile serbest kontrol, rover, sıçrayıcı
**İstek:** Astronot WASD ile kontrol edilsin; Ay yüzeyinde dolaşılsın, rover sürülsün, asansöre binilsin, güneş paneli temizlensin, uçan bir araç olsun.

**Yapılanlar:** 1–4 ile astronot seçilir, WASD/ok tuşlarıyla yürür (Shift: koş), kamera takip eder, E ile etkileşir (ekranda istem çıkar). Asansörün yanında E: kat değiştirir. Garaj kurulunca rover gelir (hızlı, az saat harcar). İniş alanı kurulunca Ay sıçrayıcısı gelir: uçar, çukurun ağzından aşağı iner. Güneş panelleri her gün tozlanır, "Panel temizliği" ile temizlenir. Yüzeye 6 keşif noktası eklendi (örnek topla, +3 bilim).

**Değişen dosyalar:** js/game/data.js, js/game/engine.js, js/game/ekip.js, js/oyun/app.js, js/oyun/board.js, js/oyun/modeller.js, css/oyun.css, index.html, README.md, docs/*

**Test:** Tarayıcıda WASD yürüyüş, asansör, sıçrayıcıyla çukura iniş denendi; hata yok. Denge testi %78,6.

## Aşama 4 · 20 Aralık 2026 · Astronotları yönetme (görev sistemi C)
**İstek:** Oyun simülasyon gibi; oyuncunun hareket ettirdiği, tıkladığı bir şey yok.

**Yapılanlar:** Kitteki görev sistemi C eklendi. Sahnede 4 astronot var. Alttaki kartlardan ya da sahnede astronota tıklanarak seçilir (Q W E A, Tab). Seçili astronotla yapıya tıklanınca iş menüsü açılır: İnşa et, Onar, Hasat, Filtre bakımı, Bilim ölçümü, Rover keşfi. Boş kareye tıklanınca astronot yürür; asansörle kat değiştirir. Her astronotun günde 12 iş saati var; yürüme de saat harcar. Meteor ve arıza artık 2 gün sürüyor, onarım hemen düzeltiyor. Güneş patlamasında açıkta kalan her astronot moral kaybettiriyor.

**Değişen dosyalar:** js/game/ekip.js (yeni), js/game/data.js, js/game/engine.js, js/oyun/app.js, js/oyun/board.js, js/oyun/bot.js, css/oyun.css, index.html, tools/denge-testi.mjs, docs/karar-gunlugu.md, docs/raporlar/*

**Test:** `node tools/denge-testi.mjs` → %78,6, 24/24; `--gorevsiz` → 10. gün gıda biter (%42). Tarayıcıda masaüstü ve telefonda 10 gün oynatıldı, hata yok.

## Aşama 3 · 20 Aralık 2026 · Seslendirmenin yenilenmesi
**İstek:** Sesler yapmacık; Türk bir seslendirmeci kullanılsın.

**Yapılanlar:** Tüm videolar ElevenLabs'teki Türk seslendirmeci "Derya" sesiyle ve daha doğal konuşan v3 modeliyle yeniden okundu. Ses artık hızlandırılmıyor (önceki sürümde 30/60 saniyeye sığdırmak için %10–40 hızlandırılmıştı). Metinler kısaltıldı; her cümle kendi sahnesinin başına yerleştirildi, gameplay ve demo reel'e hafif bir arka plan sesi eklendi. Bireysel videolar 13–18 saniye.

**Değişen dosyalar:** sunum/gameplay.mp4, sunum/demo-reel.mp4, sunum/bireysel/*.mp4, sunum/index.html

**Test:** Video ve ses süreleri eşit (gameplay 60 sn, demo reel 30 sn); ses seviyesi −16 LUFS.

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
