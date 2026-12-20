# Faz 4 · Oyun kuralları ve adaptasyon raporu


**Sonuç:** Oyuncu yalnızca yapı yerleştirmiyor; 4 astronotu yönetiyor: inşaata, onarıma, hasada ve bilim ölçümüne gönderiyor. Yarışmanın çekirdek kuralları NASA verisiyle oyuna uyarlandı. Makul bir oyuncu 10 günü **24/24 yapı ve %79 başarıyla** bitiriyor; özensiz oyuncu suyu ya da oksijeni bitirip erken kaybediyor. Yarışmanın beklentisi: çoğu oyun %40–50, iyi oyun %80.

## Kurallar
| Kural | Oyunda | Etiket |
| --- | --- | --- |
| Bağlan ya da çalışma | Basınçlı modül koridor, hava kilidi ya da asansöre değmezse gri ve çalışmaz | NASA ilkesi |
| Günlük denge | O₂ 0,84 · su 2,5 · gıda 1,8 kg/kişi/gün | NASA |
| Güç menzili | Kaynak ve röleden 3 kare, menzil genişletici 6 kare | Oyun |
| Komşuluk | Her çift ±%10, toplam en çok ±%20 | Oyun (NASA NextSTEP ilkesi) |
| Mesafe | Reaktör yaşam alanından ≥3 kare; iniş alanı 3 kare içini %10 aşındırır | NASA'dan ölçekli |
| Çukur | Mor kareler korunaklı; çukurdaki basınçlı modüller %20 az ısıtma | NASA Diviner'a dayalı |
| Gece | 6. gün başlar; güneş tarlası 0 kW | NASA (14,8 gün) |
| Moral | Uyku yeri yetiyorsa +3, yoksa −5; hijyen +2/−3; reaktör yakınsa −5 | Oyun |
| İkmal | İniş alanı varsa 5. gün; her ikmal "az ikmal" puanından −5 | Oyun |
| Ekip (görev sistemi C) | 4 astronot, her biri günde 12 iş saati; yürüme kare başı 15 dk, asansör 30 dk. Boşta kalan saatler gün sonunda inşaata gider | Oyun (kit seçeneği C) |
| Ekip görevleri | İnşa et · Onar (2 sa) · Hasat (2 sa, +3 kg gıda) · Filtre bakımı (2 sa, +1,5 kg O₂) · Bilim ölçümü (3 sa, +4 bilim) · Rover keşfi (4 sa, +6 bilim); her görev yapı başına günde 1 kez | Oyun |
| Serbest kontrol | Seçili astronot WASD ile yürür; E ile yakındaki yapıda iş yapar, asansöre biner, araca biner | Oyun |
| Araçlar | Rover (garaj kurulunca): 3 kat hızlı, saatin %30'unu harcar, yapıların arasından geçemez. Ay sıçrayıcısı (iniş alanı kurulunca): uçar, çukurun ağzından 90 m aşağı iner; kaya tavanının altına giremez; her kalkış 0,5 kg su (elektrolizle yakıt) | Oyun |
| Ay tozu | Güneş panelleri günde %8 tozlanır (iniş alanına yakınsa %16), üretim o kadar düşer; Panel temizliği (1,5 sa) sıfırlar | Oyun (Apollo 12 / Surveyor 3 tozu, NASA) |
| Keşif noktaları | Yüzeyde 6 nokta: yürüyerek ya da rover ile gidilir, örnek alınır (1 sa, +3 bilim) | Oyun |
| Arıza / meteor | Çarpılan yapı 2 gün çalışmaz; bir astronot onarırsa hemen çalışır | Oyun |
| Güneş patlaması | Sığınakta ya da mor karede olmayan her astronot moral −8 (revir varsa −4) | Oyun (NASA radyasyon ilkesi) |
| Başarı | Yaşam 30 · Yapı 30 · Mürettebat 15 · Enerji 15 · Az ikmal 10 | Yarışma örneği |

Bütün sayılar `js/game/data.js` içinde, kaynağıyla birlikte.

## Denge testi
`node tools/denge-testi.mjs` makul oyuncuyu 10 gün oynatır (öncelik: koridor → yaşam desteği → uyku → reaktör; 2. gün su geri kazanım, mutfak, röle, batarya; 3. gün sığınak, soğutma, sera…).

| Oyuncu | Sonuç | Başarı | Yapı |
| --- | --- | --- | --- |
| Makul (ekibi görevlere gönderiyor) | 10 gün tamamlandı | %79 | 24/24 |
| Ekibi hiç yönetmeyen | 10. günde gıda bitti | %42 | 24/24 |
| Özensiz (koridorsuz, reaktör girişte) | 6. günde su bitti | %13 | — |

## Adaptasyon notları
- Marius ekvatorda: buz az olduğu için su rafinerisinin verimi düşük tutuldu (4 kg/gün).
- Güneş patlaması 7. gün: sığınak yoksa ama uyku alanlarının hepsi kaya tavanı altındaysa mürettebat yine korunur; projemizin "çukur" farkı kurala dönüştü.
- Kargo deposu yedek parça sağlar: arıza aynı gün onarılır.


Faz lideri ve sorumlusu: Kaan Oktay · Oyun kuralları ve adaptasyondan sorumlu