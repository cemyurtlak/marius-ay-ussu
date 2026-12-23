# Mimari Kararlar ve Proje Yönetimi · Marius Hills Ay Üssü

**Takım 11 · Yükseliş Koleji Lise Takımı.** Bu not, değerlendirmenin B (mimari tasarım) ve C (uzay misyonu tasarımı) bölümlerine göre projedeki kararları tek sayfada toplar. Yazılan her karar oyunda çalışır; sayılar `js/game/data.js` dosyasındadır.

## B · Mimari tasarım

| Kriter | Projedeki karar | Oyunda nasıl görünür |
| --- | --- | --- |
| B1 Konsept ve çevresel uyum | Marius Hills çukuru (~65 m çap, ~90 m derin, ~25 m kaya tavanı). Yaşam alanı çukurun tabanında, kaya tavanının altında; enerji ve lojistik yüzeyde. | İki katlı ızgara: yüzey + çukur tabanı. Mor kareler kaya tavanı altı: radyasyon ve sıcaklık koruması, çukurda ısıtma gücü %20 az. |
| B2 Mekânsal kurgu ve yaşanabilirlik | Basınçlı yapılar koridor ağıyla bağlanır; dışarıya yalnız hava kilidiyle çıkılır. Uyku "temiz", hijyen "kirli" bölge; mutfak–uyku yakın, hijyen–uyku uzak. | Koridora bağlanmayan modül çalışmaz. Komşuluk etkisi ±%10. Her astronotun yürüme süresi gerçek (kare başına 15 dk): yerleşim kararı iş gücünü belirler. |
| B2 Psikolojik ve acil durum | Uyku alanı 2 kişilik özel oda; hijyen ve egzersiz moral verir; revir. Güneş patlamasında radyasyon sığınağı ve kaya tavanı altı güvenli alan. | Patlama 2 gün önceden haber verilir; sığınakta ya da mor karede olmayan astronot moral kaybeder. |
| B3 Malzeme ve yapım | Kaya tavanı doğal kalkan (25 m bazalt). Yüzeydeki reaktör yaşam alanından en az 3 kare uzakta; çevresine regolit set önerildi (kalınlığı henüz hesaplanmadı). Mikrometeor ve toz yüzeyde etkili. | Meteor yüzeydeki bir yapıyı 1 gün durdurur, astronot onarır. Ay tozu panelleri kirletir, "panel temizliği" görevi. |
| B4 Sürdürülebilirlik ve kaynak | Güneş tarlası (gündüz) + 40 kWe fisyon reaktörü (gece gündüz) + batarya. Su %98 geri kazanım; sera gıda ve O₂ üretir. ISRU: su rafinerisi regolitten su çıkarır (Marius'ta buz az, verim düşük). | Ay gecesinde güneş 0 kW olur; reaktör ve batarya olmadan üs söner. Oksijen, su, gıda her gün mürettebata göre azalır. |
| B5 Modülerlik ve gelişim | 24 yapı modülü, aynı gövde ve bağlantı mantığı. Yapılar etap etap açılır (1.–4. gün). | Yapılar gün gün inşa edilir; iki katlı üs sonradan büyüyebilir; arızalı modül onarılır. |
| B6 Sürecin aktarımı | Problem → veri → karar → simülasyon zinciri. | Veri belgesi, karar günlüğü ve 8 faz raporu; her sayı oyunda "NASA" ya da "Oyun" etiketli. |

## C · Uzay misyonu tasarımı

| Kriter | Projede |
| --- | --- |
| C1 Proje yönetimi ve yaşam döngüsü | Proje 8 fazla yürütüldü (Faz 0 kurulum → Faz 7 yayın). Her faz için lider ve teslim raporu var. Faz içinde kısa turlarla çalışıldı: dene → test et → düzelt (Faz 6'da 13 test bulgusu kapatıldı). Karar günlüğü her kararı nedeniyle kaydeder. |
| C2 Konsept olgunluk seviyesi (CML) | Konsept, oyuncunun ölçebildiği bir simülasyon düzeyinde: kaynak dengesi denge testiyle sınandı (ekibi yöneten oyuncu 24/24 yapı, %79; yönetmeyen oyuncu 10. gün gıdasız). Kalanlar mühendislik doğrulaması gerektirir (bkz. sınırlar). |
| C3 MVP | Tarayıcıda açılan, bilgisayarda ve telefonda oynanan çalışan sürüm: 4 astronot, 24 yapı, 4 olay, rover ve Ay sıçrayıcısı, 10 günlük görev. |

**Bilinen sınırlar:** Marius çukurunun iç sıcaklığı doğrudan ölçülmedi (Sükûnet çukuru verisi kullanıldı) · tünelin varlığı doğrulanmadı · yapı kabuğu ve regolit kalkan kalınlıkları hesaplanmadı · oyun değerleri NASA değeri değildir, oyunda öyle etiketlidir.
