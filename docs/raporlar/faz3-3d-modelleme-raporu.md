# Faz 3 · 3D modelleme raporu


**Sonuç:** Zorunlu 24 yapı, güneş tarlası ve 4 astronot için **29 üç boyutlu model** hazır. Modeller NASA yüzey donanımları örnek alınarak Three.js ile kodla üretildi; oyunda ve model inceleme sayfasında kullanılıyor.

![Modeller](../img/modeller.jpg)

## Tasarım ilkeleri
- **Ortak dil:** gövde NASA tarzı beyaz-gri panelli metal; yapının kategorisi renkli şeritte (yaşam yeşil, güç sarı, lojistik mavi…).
- **Ayırt edilebilirlik:** basınçlı modüller aynı silindir gövdeyi paylaşır ama her birinin kendi eki vardır: yaşam desteğinde oksijen tüpleri ve arıtma üniteleri, revirde kırmızı haç, bilim istasyonunda çanak anten, mutfakta baca, hijyende su tankı, su geri kazanımda filtre kolonları.
- **Gerçek donanıma benzerlik:** reaktör NASA Fission Surface Power çizimlerindeki gibi gömülü çekirdek ve açılı radyatör kanatlarıyla; sera şişme kubbe ve bitki sıralarıyla; iniş alanı altıgen ped, ışıklar, toz seti ve ikmal aracıyla; soğutma dikey radyatör panelleriyle.
- **Oyuna uyum:** her model bir kareye sığar, tabanı zemine oturur, gölge alır. Koridor kolları yalnızca komşu basınçlı yapıya doğru uzar. İnşaat sırasında yarı saydam mavi, çalışmıyorsa gri görünür.

## Model listesi
| Kategori | Modeller |
| --- | --- |
| Güç | Reaktör, Batarya, Elektrik rölesi, Menzil genişletici, Güneş tarlası |
| Yaşam alanı | Yaşam desteği, Uyku alanı, Mutfak, Hijyen ve egzersiz, Sera, Revir, Koridor, Hava kilidi |
| Lojistik | İniş alanı, Rover garajı, Araç park, Yol, Kargo deposu, Sıvı deposu |
| Sanayi | Su geri kazanım, Su rafinerisi, Merkez yapı, Soğutma |
| Koruma ve bilim | Radyasyon sığınağı, Bilim istasyonu |
| Mürettebat | 4 astronot (şerit renkleriyle ayrılır) |

Kod: `js/oyun/modeller.js` · Yakından incelemek için: [Model inceleme sayfası](../../inceleme.html).

## Tripo AI hazırlığı
Her yapı için Tripo metinden-3D istemleri de yazıldı (`tools/tripo-promptlar.json`). `varliklar/` klasörüne GLB model konursa oyun onu kendiliğinden kullanır.


Faz lideri ve sorumlusu: Lina Ercan · yardımcı: Öykü Bedirhanoğlu · 3D modellemeden sorumlu