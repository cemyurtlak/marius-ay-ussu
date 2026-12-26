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

## Üretim süreci ve yinelemeler
| Adım | Ne yapıldı | Sonuç |
| --- | --- | --- |
| 1 · İlk sürüm (18 Aralık) | Modüller sergi sahnesinde basit geometrik şekillerle gösterildi | Karar (18 Aralık): basit şekillerin yerine ayrıntılı modeller geçecek |
| 2 · İstemler | Her yapı için Tripo metinden-3D istemi yazıldı (29 istem, `tools/tripo-promptlar.json`). Ortak kalıp: tek yapı, izometrik bakış, mat beyaz-gri metal, işlevini gösteren 3–4 ayrıntı, kare taban; insan, yazı, logo yok | İstemler modelin tarifini belirledi |
| 3 · Kodla modelleme (20 Aralık) | Aynı tarifler Three.js ile parametrik modellere çevrildi; her model bir birim kareye sığar | 24 yapı + güneş tarlası + 4 astronot = 29 model |
| 4 · Ayırt edilebilirlik | Basınçlı modüller aynı silindir gövdeyi paylaşıyordu; her birine kendi eki kondu (oksijen tüpü, kırmızı haç, çanak anten, baca, su tankı) | Yukarıdan bakışta her yapı tanınıyor |
| 5 · Oyun durumları | İnşaat sırasında yarı saydam mavi, çalışmıyorsa gri görünüm; koridor kolları yalnızca komşu basınçlı yapıya uzar | Model, oyun kuralını da gösteriyor |
| 6 · Araçlar (20 Aralık) | Rover, Ay sıçrayıcısı ve keşif noktaları eklendi | Astronot kontrolüyle birlikte oyuna girdi |

**Neden kodla?** Kodla kurulan model birim karede kurulup kare boyutuna ölçeklendiği için ızgaraya tam oturuyor ve ek model dosyası indirmeden açılıyor. Model üretimi için ücret ödenmedi; aynı 29 yapı kredi harcamadan elde edildi. Oyun `varliklar/manifest.json` dosyasını okur; oraya GLB model konursa kodla kurulan modelin yerine aynı ölçekle geçer.

## Tripo AI hazırlığı
Her yapı için Tripo metinden-3D istemleri de yazıldı (`tools/tripo-promptlar.json`). `varliklar/` klasörüne GLB model konursa oyun onu kendiliğinden kullanır.


Faz lideri ve sorumlusu: Lina Ercan · yardımcı: Öykü Bedirhanoğlu · 3D modellemeden sorumlu