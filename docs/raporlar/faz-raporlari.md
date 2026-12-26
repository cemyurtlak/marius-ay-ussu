# Faz raporları (Faz 0–7)

Her fazın yarışma yol haritasındaki **"Bitti sayılır"** maddeleri, durumu, kanıtı ve sorumlusu. Durum: <span class="ok">✔ tamam</span> · <span class="wait">◐ kısmen</span>. Kaynak: [EarthBase yol haritası](https://earthbasespace.github.io/hackathon/yol-haritasi.html). Bu sayfanın tablo (Claude Sheets) sürümü de var.

<a id="faz0"></a>
## Faz 0 · Kurulum — sorumlu: Sultan Demir (Takım Lideri)

| Bitti sayılır maddesi | Durum | Kanıt |
| --- | --- | --- |
| Boş sahne tarayıcıda açılıyor | <span class="ok">✔</span> | [Oyun](https://cemyurtlak.github.io/marius-ay-ussu/) |
| Tripo bağlantısı çalışıyor, kredi bakiyesi görülüyor | <span class="ok">✔</span> | Tripo Studio hesabı açık, bakiye ekranda görülüyor |
| Kit dosyaları klasörde | <span class="ok">✔</span> | `CLAUDE.md`, 5 kit dosyası proje klasöründe |
| `CLAUDE.md` proje klasöründe | <span class="ok">✔</span> | [CLAUDE.md](https://github.com/cemyurtlak/marius-ay-ussu/blob/main/CLAUDE.md) |
| `karar-gunlugu.md` ve `devir-notu.md` oluştu | <span class="ok">✔</span> | [Karar günlüğü](../karar-gunlugu.html) |

**Kurulan araçlar:** Claude Code (kod, test, rapor) · Three.js 0.170 (`vendor/` klasöründe, derleme adımı yok) · Tripo Studio (metinden 3D) · ElevenLabs (seslendirme) · GitHub Pages (yayın) · Node.js (denge ve kural testleri).

**Kurulumda karşılaşılanlar ve çözümleri**

| Durum | Çözüm |
| --- | --- |
| Oyun dosyaya çift tıklanarak açılınca tarayıcı JavaScript modüllerini yüklemiyor | Yerel sunucuyla açılıyor: `python -m http.server 8000`; komut `CLAUDE.md` ve devir notuna yazıldı |
| Three.js internetten yüklenirse jüri günü bağlantı kesilince oyun açılmaz | Kütüphane `vendor/` klasörüne kondu; oyun internetsiz çalışıyor |
| Tripo modelleri zamanında hazır olmazsa oyun modelsiz kalır | Karar (18 Aralık): modeller kodla da kurulur; `varliklar/` klasörüne GLB konursa aynı ölçekle yerine geçer |
| Yapay zekâ kaynaksız sayı yazabilir | Kural dosyası (`CLAUDE.md`): her sayı kaynağıyla `js/game/data.js`'e girer, "NASA" ya da "Oyun" rozeti alır |
| Depo ilk olarak bir öğrencinin hesabındaydı; yayın adresi tek yerde olmalıydı | Depo proje koordinatörünün hesabına taşındı, GitHub Pages açıldı (20 Aralık) |

<a id="faz1"></a>
## Faz 1 · Anlama ve araştırma — sorumlu: Zeynep İğli (Takım Lideri)

| Bitti sayılır maddesi | Durum | Kanıt |
| --- | --- | --- |
| 1 sayfalık araştırma özeti | <span class="ok">✔</span> | [Araştırma raporu](faz1-arastirma-raporu.html) · [Veri belgesi](../veri-belgesi.html) |
| En az 3 kaynak | <span class="ok">✔</span> | 15 kaynak: LROC, Diviner, LOLA, GRAIL, SELENE, BVAD, FSP, ECLSS… |
| Bölge seçildi | <span class="ok">✔</span> | Ay · Marius Hills çukuru (14,09° K, 303,23° D) |
| Kararlar günlükte | <span class="ok">✔</span> | [Karar günlüğü](../karar-gunlugu.html) |
| Gezegen, bölge, arazi ölçütü ve kaynak listesi günlükte | <span class="ok">✔</span> | Konum kararı: 4 aday karşılaştırıldı |

<a id="faz2"></a>
## Faz 2 · Planlama — sorumlu: Buğlem Ada Kahramaner

| Bitti sayılır maddesi | Durum | Kanıt |
| --- | --- | --- |
| Kural tablosu ve ekran taslağı | <span class="ok">✔</span> | [22 karar kartı](../faz2-karar-kartlari.html) · [2D plan raporu](faz2-2d-planlama-raporu.html) |
| Takım onayladı | <span class="ok">✔</span> | Danışman öğretmen Cem Yurtlak onayı, 20 Aralık |
| Kararlar günlükte | <span class="ok">✔</span> | 18 Aralık kaydı |
| Çelişkiler ve açık sorular | <span class="ok">✔</span> | Kartların sonunda listeli |

<a id="faz3"></a>
## Faz 3 · Varlıklar — sorumlu: Lina Ercan · yardımcı: Öykü Bedirhanoğlu

| Bitti sayılır maddesi | Durum | Kanıt |
| --- | --- | --- |
| Zorunlu 24 yapı model olarak var | <span class="ok">✔</span> | 24 yapı + güneş tarlası + 4 astronot = 29 model · [3D modelleme raporu](faz3-3d-modelleme-raporu.html) |
| Modüller 3D olarak sahnede | <span class="ok">✔</span> | [Oyun](https://cemyurtlak.github.io/marius-ay-ussu/) · [Model inceleme](https://cemyurtlak.github.io/marius-ay-ussu/inceleme.html) |
| Modellerin kaydı | <span class="ok">✔</span> | Model listesi raporda, kod `js/oyun/modeller.js` |
| Bilinen kusurlar kayıtlı | <span class="ok">✔</span> | [Test ve cila raporu](faz6-test-cila-raporu.html) |
| Gereksiz yeniden üretim yok | <span class="ok">✔</span> | Her yapı tek modül, ortak gövde ve malzemeler |

<a id="faz4"></a>
## Faz 4 · Çekirdek — sorumlu: Kaan Oktay

| Bitti sayılır maddesi | Durum | Kanıt |
| --- | --- | --- |
| Yerleşim değişince sayılar değişiyor | <span class="ok">✔</span> | Kurmadan önce önizleme (+/−) |
| Bağlantısız modül gri ve çalışmıyor | <span class="ok">✔</span> | Kırmızı "!" ve neden yazısı |
| Seçilen sürede kazanma / kaybetme | <span class="ok">✔</span> | 10 gün; O₂/su/gıda biterse kayıp |
| Olaylar ön uyarıyla geliyor | <span class="ok">✔</span> | Ay gecesi (5 gün önce), güneş patlaması (2 gün), mikrometeor, arıza |
| Zorunlu 24 yapı sürede sığıyor | <span class="ok">✔</span> | Denge testi: 24/24, %79 · [Oyun kuralları raporu](faz4-oyun-kurallari-raporu.html) |
| Koridorlar kapılara bağlanıyor, komşuluk ve mesafe etkili | <span class="ok">✔</span> | Komşuluk ±%10 (en çok ±%20), reaktör ≥3 kare |

<a id="faz5"></a>
## Faz 5 · Arayüz — sorumlu: Defne Kaya

| Bitti sayılır maddesi | Durum | Kanıt |
| --- | --- | --- |
| Açıklama olmadan yeni biri durumu okuyabiliyor | <span class="ok">✔</span> | 3 grup: Görev · Yaşam · Enerji, %20 altı kırmızı yanıp söner |
| İlk kez açan sıradaki yapıyı, süresini, vazgeçmeyi görüyor | <span class="ok">✔</span> | "Sıradaki" ipucu, görev adımları, önerilen kareler, sağ tık/Esc · [Arayüz raporu](faz5-arayuz-raporu.html) |

<a id="faz6"></a>
## Faz 6 · Test ve cila — sorumlu: Doruk Yılmaz

| Bitti sayılır maddesi | Durum | Kanıt |
| --- | --- | --- |
| Test notları yazıldı | <span class="ok">✔</span> | [Test ve cila raporu](faz6-test-cila-raporu.html) |
| Belirlenen hatalar giderildi | <span class="ok">✔</span> | Oyun ekranı baştan yapıldı, astronot kontrolü eklendi; 13 sorun kapandı · 20 otomatik kural testi geçiyor (`node tools/kural-testi.mjs`) |

<a id="faz7"></a>
## Faz 7 · Yayın ve sunum — sorumlu: Azra İpek Fil · yardımcı: Beren Bölükbaş

| Bitti sayılır maddesi | Durum | Kanıt |
| --- | --- | --- |
| Herkesin açabileceği bağlantı | <span class="ok">✔</span> | [https://cemyurtlak.github.io/marius-ay-ussu/](https://cemyurtlak.github.io/marius-ay-ussu/) |
| Yedek demo ve ekran kaydı | <span class="ok">✔</span> | İnternetsiz çalışır (Three.js `vendor/`) · [Takım sunumu ve videolar](../../sunum/index.html) |
| Veri sayfası ve sunum | <span class="ok">✔</span> | [Veri belgesi](../veri-belgesi.html) · 15 dakikalık sunum (20 slayt) · Pitch (7 slayt) · [Sunum raporu](faz7-sunum-raporu.html) |


Proje direktörü: Kimya Peyrovisaray, Duygu Savur · Proje yöneticisi: Sudenur Sertkaya · Güncelleme: 26 Aralık 2026