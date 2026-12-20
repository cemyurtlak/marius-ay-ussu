# Faz 4 · Oyun kuralları ve adaptasyon raporu


**Sonuç:** Yarışmanın çekirdek kuralları NASA verisiyle oyuna uyarlandı. Makul bir oyuncu 10 günü **24/24 yapı ve %79 başarıyla** bitiriyor; özensiz oyuncu suyu ya da oksijeni bitirip erken kaybediyor. Yarışmanın beklentisi: çoğu oyun %40–50, iyi oyun %80.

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
| Başarı | Yaşam 30 · Yapı 30 · Mürettebat 15 · Enerji 15 · Az ikmal 10 | Yarışma örneği |

Bütün sayılar `js/game/data.js` içinde, kaynağıyla birlikte.

## Denge testi
`node tools/denge-testi.mjs` makul oyuncuyu 10 gün oynatır (öncelik: koridor → yaşam desteği → uyku → reaktör; 2. gün su geri kazanım, mutfak, röle, batarya; 3. gün sığınak, soğutma, sera…).

| Oyuncu | Sonuç | Başarı | Yapı |
| --- | --- | --- | --- |
| Makul | 10 gün tamamlandı | %79 | 24/24 |
| Özensiz (koridorsuz, reaktör girişte) | 6. günde su bitti | %13 | — |

## Adaptasyon notları
- Marius ekvatorda: buz az olduğu için su rafinerisinin verimi düşük tutuldu (4 kg/gün).
- Güneş patlaması 7. gün: sığınak yoksa ama uyku alanlarının hepsi kaya tavanı altındaysa mürettebat yine korunur; projemizin "çukur" farkı kurala dönüştü.
- Kargo deposu yedek parça sağlar: arıza aynı gün onarılır.


Faz lideri ve sorumlusu: Kaan Oktay · Oyun kuralları ve adaptasyondan sorumlu