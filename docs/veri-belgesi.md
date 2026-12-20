# Kullanılan Veriler ve Nedenleri · Marius Hills Ay Üssü

**Takım 11 · Yükseliş Koleji Lise Takımı.** Oyundaki her sayı ya ölçülmüş bir NASA / JAXA verisine ya da açıkça "Oyun" diye etiketlenmiş bir takım kararına dayanır. Kodda da her değerin yanında etiketi yazar: `js/game/data.js`, `js/config.js`.

## Ölçülmüş veriler (NASA / JAXA)

| Veri | Değer | Oyunda neye dönüştü | Kaynak |
| --- | --- | --- | --- |
| Çukur konumu | 14,09° K, 303,23° D | Konum seçimi; güneşin ve Dünya'nın yönü | NASA LRO · LROC Pits Atlas |
| Çukur çapı | ~65 m | Çukur tabanı ızgarası, sıçrayıcının indiği açıklık | NASA LRO NAC (PIA14004) |
| Derinlik, kaya tavanı | ~90 m, ~25 m | İki katlı üs; asansör 90 m; mor kareler = kaya tavanı altı | JAXA SELENE (Kaguya) |
| Çukur içi sıcaklık | ~17 °C, sabit | Çukurdaki basınçlı modüller %20 az ısıtma gücü ister | NASA LRO Diviner (Sükûnet çukuru; Marius için varsayım) |
| Yüzey sıcaklığı | +127 / −173 °C | Yüzeydeki yapıların ısı yükü, soğutma yapısı | NASA LRO Diviner |
| Yer çekimi | 1,62 m/s² | Astronot ve sıçrayıcı hareketi | NASA GRAIL (GRGM1200A) |
| Ay gecesi | 14,8 Dünya günü | 6. günden sonra güneş tarlası 0 kW | Ay'ın sinodik ayı (29,53 gün) |
| Oksijen ihtiyacı | 0,84 kg/kişi/gün | O₂ stoku her gün 4 × 0,84 azalır | NASA BVAD Rev2 (NASA/TP-2015-218570) |
| Su ihtiyacı | 2,5 kg/kişi/gün | Su stoku | Ewert & Jugg 2019 (NASA) |
| Gıda ihtiyacı | 1,8 kg/kişi/gün | Gıda stoku | NASA ASCEND 2023 |
| Su geri kazanımı | %98 | Su geri kazanım yapısı | NASA ISS ECLSS 2023 |
| Fisyon reaktörü | 40 kWe | Reaktör: gece gündüz sabit güç; yaşam alanından ≥ 3 kare uzak | NASA Fission Surface Power |
| Li-iyon batarya | ~140 Wh/kg | Bir batarya modülü 3 MWh | JPL, Space Power Workshop |
| Ay tozu | Panellerde birikir, iniş yakınında artar | Güneş paneli her gün tozlanır; "Panel temizliği" görevi | Apollo 12 / Surveyor 3 gözlemleri |

## Oyun kararları (takım varsayımı, "Oyun" etiketli)

| Karar | Değer | Neden |
| --- | --- | --- |
| Mürettebat, süre | 4 astronot, 10 gün | Yarışma kiti: 1–4 kişi; zor seviye |
| Görev sistemi | Astronot başına günde 12 saat; bir kare yürümek 15 dk, asansör 30 dk | Kitteki görev sistemi C: yerleşim kararı yürüme süresini etkiler |
| Güneş tarlası | 20 kW gündüz, gece 0 | Gece sorununu görünür kılmak |
| Ay tozu | Günde %8 (iniş alanına yakınsa %16), en çok %60 | Temizlik görevine anlam vermek |
| Araçlar | Rover yürüyüş saatinin %30'u; sıçrayıcı %20, her kalkış 0,5 kg su | Hız ile kaynak arasında seçim |
| Olaylar | Ay gecesi (6. gün), meteor (4.), güneş patlaması (7.), arıza (8.); ön uyarılı | Kitteki dört olay |
| Komşuluk etkisi | Her çift ±%10, toplam en çok ±%20 | Yarışma tablosu |
| Başarı puanı | Yaşam %30 · yapı %30 · mürettebat %15 · enerji %15 · ikmal %10 | Yarışma örnek formülü |

**Neden bu veriler?** Konumu (radyasyon ve sıcaklık koruması), üssün iki katlı mimarisini (çukur ölçüleri) ve enerji tasarımını (14,8 günlük gece) doğrudan belirledikleri için. Denge testi (`tools/denge-testi.mjs`): ekibi yöneten oyuncu 24/24 yapı, %79; ekibi yönetmeyen oyuncu 10. gün gıdasız kalır.

**Bilinen sınırlar:** Marius çukurunun iç sıcaklığı doğrudan ölçülmedi (Sükûnet çukuru verisi kullanıldı) · tünelin varlığı doğrulanmadı · arazi yaklaşık · oyun değerleri NASA değeri değildir, oyunda öyle etiketlidir.
