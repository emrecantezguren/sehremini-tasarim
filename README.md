# Şehremini Grup · web sitesi tasarımları

Şehremini Grup için hazırlanan üç web sitesi tasarımı. Üçü de aynı içeriği kullanır, birbirine seçim sayfasından bağlanır.

| Tasarım | Klasör | Durum |
|---|---|---|
| 1 · Cephe | `tasarim-1/` | hazırlanıyor |
| 2 | `tasarim-2/` | sırada |
| 3 | `tasarim-3/` | sırada |

## Yapı

- `ortak/veri/` iki dilli (TR/EN) içerik: şirketler, projeler, haberler, kurumsal metinler
- `ortak/gorsel/` optimize edilmiş görseller (`ad-1.webp` büyük, `ad-1-k.webp` küçük)
- `ortak/logo/` grup ve şirket logoları
- `kaynak/tasarim-N/` her tasarımın şablonları, stil ve betikleri
- `tasarim-N/` üretilen site (elle düzenlenmez)

## Üretme

```bash
node kaynak/uret.mjs
```

Bağımlılık yoktur, Node 20+ yeterlidir. Yerelde bakmak için:

```bash
python3 -m http.server 4173
```

## Kaynaklar

İçerik; toplantı bilgi notundan (30.11.2026), mevcut siteden (sehreminigrup.com.tr) ve kurumsal katalogdan alındı.
