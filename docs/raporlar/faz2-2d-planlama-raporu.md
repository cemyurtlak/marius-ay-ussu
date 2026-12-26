# Faz 2 · 2D planlama raporu


**Sonuç:** Üs iki katlı bir ızgaraya kurulur: **yüzey** (20×20) ve **çukur tabanı** (−90 m, 10×10). Asansör iki katı bağlar. Yaşam modülleri kaya tavanının altında, reaktör ve iniş alanı yüzeyde ve uzakta.

![2D yerleşim planı](../img/2d-plan.png)

*Plan, denge testindeki makul oyuncunun 10. gün sonundaki üssü (24/24 yapı, başarı %79).*

## Yerleşim ilkeleri
1. **Çekirdek çukurda:** yaşam desteği, uyku, mutfak, hijyen, sera, revir, sığınak, bilim, merkez yapı ve su geri kazanım asansörün çevresinde tek bir basınçlı küme.
2. **Temiz / kirli ayrımı:** mutfak ve uyku hijyen-egzersizin yanına konmaz (−%10); mutfak + uyku, mutfak + bilim, sera + su geri kazanım yan yana (+%10). NASA NextSTEP habitat ilkesi.
3. **Uyku ve sığınak mor karelerde:** güneş patlamasında korunaklı.
4. **Güç yüzeyde:** reaktör asansör girişinden 3 kare uzakta; röle ve menzil genişletici gücü taşır. Asansör girişi güç menzilindeyse çukur tabanı da beslenir.
5. **İniş alanı en uzakta:** tozu 3 kare içindeki yapıları aşındırır.

## Karar kartları (özet)
| Karar | Seçilen |
| --- | --- |
| Seviye | Zorunlu 24 yapı |
| Süre | 10 gün (zor) |
| Mürettebat | 4 kişi |
| Izgara | Yüzey + çukur tabanı (projemizin farkı) |
| Olaylar | Ay gecesi, güneş patlaması, mikrometeor, ekipman arızası |
| Zaman | Tur tabanlı, "Günü bitir" |
| İnşaat | Aynı anda 2 (günde 48 ekip-saat) |

Tüm 22 kart: [Faz 2 karar kartları](../faz2-karar-kartlari.html).

## Başarı yüzdesi nasıl hesaplanır?
Planlama aşamasında yarışmanın örnek formülü seçildi; toplam 100 puan.

| Parça | Puan | Nasıl hesaplanır |
| --- | --- | --- |
| Yaşam | 30 | Her gün oksijen, su ve gıda üretiminin ihtiyacı karşılama oranı; oynanan günlerin ortalaması |
| Yapı | 30 | Çalışan zorunlu yapı sayısı ÷ 24 |
| Mürettebat | 15 | Uyku yeri sayısı ÷ 4 kişi (en çok 1) |
| Enerji | 15 | Elektrik kesintisi olmayan günlerin oranı |
| Az ikmal | 10 | Her ikmal 5 puan düşürür |

Oksijen, su ya da gıda tükenirse oyun biter ve toplam puan yarıya iner. Makul oyuncunun dökümü: yaşam 13,6 + yapı 30 + mürettebat 15 + enerji 15 + ikmal 5 = **%78,6**. Formül `js/game/engine.js` içindeki `score()` işlevinde; ağırlıklar `js/game/data.js` içinde.

## Planlama sırasında değişen kararlar
| İlk karar (11 Aralık) | Son karar (18 Aralık) | Neden |
| --- | --- | --- |
| 6 kişi, 1 yıl | 4 kişi, 10 gün | Yarışmanın oyun önerilerine uyum |
| İniş pisti 640 m uzakta | Yaklaşık 1 km uzakta, arazi 2,4 km | Roket egzozunun kaldırdığı toz üsse ulaşmasın |
| Gece için 6,5 MWh batarya | Fisyon reaktörü + küçük batarya | 6,5 MWh simülasyonda gece yarısı bitti; 12 MWh Li-iyon yaklaşık 86 t; fisyon kesintisiz ve yaklaşık 10 t |


Faz lideri ve sorumlusu: Buğlem Ada Kahramaner · 2D planlamadan sorumlu