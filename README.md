# Şehremini Grup · web sitesi tasarımları

Şehremini Grup için hazırlanan üç web sitesi tasarımı. Üçü de aynı içeriği kullanır, birbirine hem seçim sayfasından hem de altbilgideki tasarım bağlantılarından geçilir.

| Tasarım | Klasör | Durum |
|---|---|---|
| 1 · Cephe | `tasarim-1/` | sunuma hazır, 91 sayfa × 2 dil |
| 2 · Pafta | `tasarim-2/` | sunuma hazır, 91 sayfa × 2 dil |
| 3 · Ufuk | `tasarim-3/` | sunuma hazır, 91 sayfa × 2 dil |

## Yapı

- `ortak/veri/` iki dilli (TR/EN) içerik: şirketler, projeler, haberler, kurumsal metinler
- `ortak/gorsel/` optimize edilmiş görseller (`ad-1.webp` büyük, `ad-1-k.webp` küçük)
- `ortak/veri/konum.mjs`, `turkiye.json`, `kure.json`, `kure-ufuk.json` harita verisi (sınırlar: Natural Earth, kamu malı)
- `ortak/siluet/` gökyüzü ayrılmış bina görselleri (3. tasarım), ölçüleri `ortak/veri/siluet.json` içinde
- `ortak/logo/` grup ve şirket logoları
- `kaynak/ortak-betik.js` 2. tasarımdan itibaren ortak davranışlar: seçim kutusu, karşılaştırma, görsel büyütme, form, arama
- `kaynak/tasarim-N/` her tasarımın şablonları, stil ve betikleri
- `tasarim-N/` üretilen site (elle düzenlenmez)

## Üretme

```bash
node kaynak/uret.mjs      # hepsi
node kaynak/uret.mjs 2    # yalnızca 2. tasarım
```

Bağımlılık yoktur, Node 20+ yeterlidir. Yerelde bakmak için:

```bash
python3 -m http.server 4173
```

## Kaynaklar

İçerik; toplantı bilgi notundan (30.11.2026), mevcut siteden (sehreminigrup.com.tr) ve kurumsal katalogdan alındı.

## Onay bekleyen içerik

- **Başkanın mesajı:** Metin gelmedi. Katalogdaki, üç yönetim kurulu üyesinin imzasını taşıyan yazıdan derlendi ve Burhan Ersoy adıyla yayımlandı. Kendisinin onayı gerekir.
- **Politikalar, Sanat, İş Sağlığı ve Güvenliği:** Metinler taslaktır (`taslak: true`).
- **Yapı sayfasındaki restorasyon, Global sayfasındaki ithalat/ihracat açıklamaları:** kısa taslak metinler.
- **Balıkesir ofisi:** Adres gelmedi, Marmara OSB yazıldı. İstanbul ve Balıkesir'de genel cep numarası kullanıldı.
- **Devam eden projeler:** Marmara OSB, Gelin Damat, Burdur GES ve ACS Marmara tesisi "devam ediyor" varsayıldı.
- **Burdur GES gücü:** Haberde 50 MWm, katalogda 116 MWe geçiyor. İki sayfada kaynaktaki hali duruyor.
- **Düzeltilen site verileri:** Akyurt GES 42,18 ha yerine 4,22 ha; Tokat Hali 5.432,35 m² yerine 96.480 m²; Seddülbahir'in işvereni Kıyı Emniyeti.
- **Haritadaki proje yerleri:** İlçe düzeyinde, elle girildi; parsel konumu değildir. Türkiye görünümünde her ile bir iğne, her proje bir boncuktur; Marmara görünümünde projeler kendi ilçesine iner. Gelin Damat'ın yeri kaynaklarda yok, bu yüzden haritada görünmez.
- **Görseller:** Katalogdaki rüzgâr, güneş, baraj, vakıf ve kariyer fotoğraflarının bir bölümü stok görünüyor; lisansı sorulmalı. Yönetim kurulu portreleri gelmedi.
- **Logo:** Vektör dosya gelmedi. `sehremini-grup.svg`, katalogdaki logonun üzerine ölçülerek yeniden çizildi; özgün vektör gelince değiştirilmeli.
- **İngilizce metinler:** Çeviridir, şirket onayı gerekir.

## Formlar

İletişim ve kariyer formları sunucu gerektirmez; bilgileri e-posta uygulamasında hazır ileti olarak açar. Canlı sitede sunucu tarafı eklenmelidir.
