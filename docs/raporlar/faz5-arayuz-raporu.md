# Faz 5 · Arayüz oluşumu raporu


**Sonuç:** Oyun tek ekranda okunur: solda yapılar ve görev adımları, ortada yukarıdan bakan yerleşim alanı, sağda üç gösterge grubu (Görev · Yaşam · Enerji). İlk kez açan biri "Sıradaki" ipucuyla ne yapacağını görür.

![Oyun ekranı](../img/oyun-ekran.jpg)

## Ekran düzeni
| Bölge | Ne var |
| --- | --- |
| Üst çubuk | Kat seçimi (Yüzey / Çukur tabanı), "Mürettebat: 4 · Gün X/10", **Günü bitir** |
| Sol | Sıradaki ipucu, 8 adımlık görev listesi, kategorilere ayrılmış 25 yapı (NASA/Oyun rozeti, süre, adet, açılma günü, ✓) |
| Orta | 3D yerleşim alanı; seçilen yapı için uygun kareler yeşil, önerilen kareler parlak yeşil |
| Alt şerit | 4 astronot kartı: ad, bulunduğu yer, kalan iş saati. Tıkla seç (Q W E A), çift tıkla ad ver. Seçili astronotla yapıya tıklayınca iş menüsü açılır; boş kareye tıklayınca yürür |
| Kontroller | 1–4 astronot seç · WASD / ok tuşları yürü (Shift koş) · E etkileşim (ekranda E istemi) · 5–7 diğer seçenekler · kamera astronotu takip eder |
| Sağ | Başarı %, zorunlu yapılar, bilim puanı · oksijen, su, gıda, moral (bar + sayı + günlük ±) · güç ve batarya · inşaat kuyruğu |

## Yarışma ekran kurallarına uyum
- En fazla 3 gösterge grubu; her göstergede bar + sayı + ± akış.
- %20'nin altındaki kaynak kırmızı yanıp söner; çalışmayan yapının üstünde kırmızı "!".
- Yerleştirmeden önce önizleme: oksijen, su, gıda, güç, moral ve başarıya etkisi (yeşil +, kırmızı −).
- "Günü bitir" her zaman ekranda; olaylar geri sayımlı şeritte.
- Her sayının yanında NASA ya da Oyun rozeti.
- Gün sonu özeti ve bitiş raporu (24'ten kaçı kuruldu, eksikler ve kaybettirdiği puan, "Tekrar dene").
- Telefonda alt sekmeler (Yapılar / Durum).

## v1 → v2 değişikliği
İlk sürümde ızgara çukurun 3D sahnesi içine sıkışmıştı ve ne yapılacağı anlaşılmıyordu. Test notlarına göre (Faz 6) oyun ekranı baştan yapıldı; takımın üs tasarımı, kesit ve gece enerjisi karşılaştırması **Sergi** sayfasında korunuyor.


Faz lideri ve sorumlusu: Defne Kaya · Arayüz oluşumundan sorumlu