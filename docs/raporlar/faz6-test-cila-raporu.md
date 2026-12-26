# Faz 6 · Claude Prompter – test ve cila raporu


**Sonuç:** Oyun iki test eden kişi (Cem Yurtlak ve Claude), otomatik tarayıcı testleri, 20 otomatik kural testi ve denge testiyle denendi. En büyük sorun "ne yapacağımı anlamıyorum" idi; oyun ekranı baştan yapılarak çözüldü. Son sürümde tarayıcı hatası yok, 10 günlük oyun baştan sona oynanıyor.

## Test eden kişiler
| Kişi | Rol | Yöntem |
| --- | --- | --- |
| Cem Yurtlak | Danışman öğretmen (takım dışı) | İlk sürümü masaüstünde oynadı |
| Claude (Anthropic) | Yapay zekâ test asistanı | Otomatik tarayıcı testi (Chrome, 1440×900 ve 390×844), 10 günlük oyunu oynatma, ekran görüntüsü inceleme |

## Bulunan sorunlar ve çözümler
| # | Sorun (v1) | Çözüm (v2) | Durum |
| --- | --- | --- | --- |
| 1 | Izgara çukurun 3D sahnesinde sıkışık, kareler zor seçiliyor | Yukarıdan bakan düz yerleşim alanı, iki kat sekmesi | ✔ |
| 2 | Ne yapılacağı anlaşılmıyor | "Sıradaki" ipucu + 8 adımlık görev listesi | ✔ |
| 3 | Nereye koyacağım belli değil | Uygun kareler yeşil, önerilenler parlak yeşil | ✔ |
| 4 | Yüzeye özel yapı seçince çukurda kalınıyor | Seçimde doğru kata otomatik geçiş | ✔ |
| 5 | Gün bitince ne olduğu görünmüyor | Gün sonu özeti: olaylar, kaynak değişimi, açılan yapılar | ✔ |
| 6 | Neden çalışmadığı belirsiz | Kırmızı "!" + sağda tıklanabilir sorun listesi | ✔ |
| 7 | Kurulan yapıyı söküp döndürmek zor | Yapı kartı: Döndür (R), Sök / İptal | ✔ |
| 8 | Görüş adı eski ("Üs (içeri)") ipucunda kalmış | Metin düzeltildi | ✔ |
| 9 | Sergi ile oyun aynı sayfada karışıyor | Oyun `index.html`, sergi `sergi.html` | ✔ |
| 10 | Telefonda panel taşıyor | Alt sekmeli düzen, 390 px'te denendi | ✔ |
| 11 | Denge doğrulanmamış | `tools/denge-testi.mjs`: makul oyuncu %79, 24/24 | ✔ |
| 12 | "Simülasyon gibi, oyun değil": oyuncunun kontrol ettiği bir şey yok | Görev sistemi C: 4 astronot, WASD ile serbest yürüme, E ile etkileşim, rover, Ay sıçrayıcısı, asansör, panel temizliği | ✔ |
| 13 | Telefonda klavye yok | Ekranda yön tuşları ve E düğmesi | ✔ |

## Otomatik test sonuçları
- Masaüstü ve telefon görünümünde sayfa hatasız açılıyor; konsolda betik hatası yok.
- 10 gün boyunca her gün yerleştirme + "Günü bitir" oynatıldı: bitiş raporu "Görev tamamlandı, %79".
- Kayıt (localStorage) yeniden yüklemede korunuyor; "Tekrar dene" oyunu sıfırlıyor.

## Otomatik kural testleri (26 Aralık)
`node tools/kural-testi.mjs` oyun motorunun çekirdek kurallarını tek tek sınar: **20 testin 20'si geçiyor.**

| Grup | Sınanan kural | Sonuç |
| --- | --- | --- |
| Veri | Başarı ağırlıkları toplamı 100 · zorunlu yapı 24 · her yapı NASA ya da Oyun etiketli | ✔ 3/3 |
| Tüketim | Yapı yokken oksijen dengesi −4 × 0,84 = −3,36 kg/gün | ✔ |
| Yerleştirme | Reaktör çukura kurulamaz · su rafinerisi 4. günden önce açılmaz · iniş alanı en çok 1 · dolu kareye ve asansör şaftına yapı konamaz | ✔ 5/5 |
| Bağlantı ve güç | Bağlantısız basınçlı modül çalışmaz · koridora bağlanan modül güç menzili dışındaysa çalışmaz | ✔ 2/2 |
| Ay gecesi | Güneş tarlası gündüz 20 kW, 6. günden sonra 0 kW | ✔ |
| Kaybetme | Hiçbir şey kurmayan oyuncu 6. gün susuz kalır; başarı yarıya iner (%12,5) | ✔ 2/2 |
| Tam oyun | Makul oyuncu 10 günü tamamlar, 24/24 yapı, %78,6 (hedef aralık %70–85) · aynı hamleler aynı sonucu verir · ekibini yönetmeyen oyuncu 10. gün gıdasız kalır (%42) · su geri kazanımı %98'i aşmaz | ✔ 6/6 |

## Bilinen sınırlar
- Oyunu şimdiye kadar danışman öğretmen ve otomatik testler denedi; takım dışından bir oyuncuyla deneme yapılmadı.
- Telefonda 3D ızgara küçük kalıyor; iki parmakla yakınlaştırma yok (çift dokunuş var).

## Kullanılan Claude promptları (örnek)
1. "Yol haritası sayfasındaki fazların 'bitti sayılır' maddelerini projemizin durumuyla tek tek karşılaştır, eksikleri listele."
2. "Oyun şu an oynanamıyor; kurallar motorunu (engine.js) koruyarak ekranı yeni oyuncunun anlayacağı şekilde baştan yap."
3. "Makul bir oyuncunun 10 günü oynayan bir denge testi yaz; 24 yapı sığıyor mu, başarı kaç çıkıyor?"
4. "Oyun motorunun çekirdek kurallarını (bağlantı, güç menzili, Ay gecesi, kaybetme koşulu) tek tek sınayan testler yaz ve çalıştır."


Faz lideri ve sorumlusu: Doruk Yılmaz · Claude Prompter – test ve kalite kontrolden sorumlu