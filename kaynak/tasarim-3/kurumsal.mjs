import { sirketler, istirakler, projeler, hakkimizda as H, baskanMesaji, yonetim, kilometreTaslari, haberler, tarih } from '../ortak.mjs';
import { sayfa, iz, sahne, siluet, oran, kurumsalSayfalar, logo, metin, bag, ikon } from './iskelet.mjs';

const K = b => [b.t('Kurumsal', 'About'), b.u('kurumsal')];

// Genel bakış: altı sayfa, zemine basan altı farklı boyda yapı
function kurumsal(b) {
  const { t, u, resim } = b, boy = [.78, .56, .9, .66, 1, .5];
  const govde = `<section class="ku gok-sabah"><div class="ku-y"><h1>${t('Kurumsal', 'About the group')}</h1><p>${t(H.giris)}</p></div>
<ul>${kurumsalSayfalar.map(([s, a, g, n], i) => `<li style="--b:${boy[i]}"><a href="${u('kurumsal/' + s)}"><span class="ku-g">${resim(g, { sizes: '(min-width:900px) 17vw, 50vw', oncelik: i < 4 })}</span><span class="ku-n"><strong>${t(a)}</strong><small>${t(n)}</small></span></a></li>`).join('')}</ul></section>`;
  return sayfa(b, { baslik: t('Kurumsal', 'About'), tanim: t(H.giris), govde, kapakGorsel: 'emirdag-devlet-hastanesi-2' });
}

// Hakkımızda: bina sahnesi, uzun metin ve şirketlerin kuruluş sırası
function hakkimizda(b) {
  const { t, u, resim, kok } = b, [ilk, ...kalan] = H.metin;
  const sira = [...sirketler.map(s => [s, u('sirketler/' + s.slug), +s.kurulus.slice(-4) + (+s.kurulus.slice(3, 5)) / 100]), ...istirakler.map(s => [s, u('sirketler') + '#' + s.slug, +s.yil])].sort((a, c) => a[2] - c[2]);
  const govde = `${sahne(b, { g: 'emirdag-devlet-hastanesi-2', gok: 'sabah', cek: .04, mw: 2.1, mx: .38, alt: t('Emirdağ Devlet Hastanesi, mimari proje görseli', 'Emirdağ State Hospital, design image'), ic: `${iz(b, K(b), [t('Hakkımızda', 'Who we are')])}<h1>${t('Hakkımızda', 'Who we are')}</h1>` })}
<section class="hk"><p class="hk-i">${t(ilk)}</p><div>${metin(b, kalan)}<a class="hk-k" href="${kok}ortak/dosya/sehremini-grup-katalog.pdf">${resim('katalog-1', { sizes: '180px', alt: t('Kurumsal katalog kapağı', 'Catalogue cover') })}<span><strong>${t('Kurumsal katalog', 'Corporate catalogue')}</strong>PDF, 8,5 MB</span></a></div></section>
<section class="hk-s"><h2>${t('Kuruluş sırasıyla şirketlerimiz', 'Our companies in order of founding')}</h2><ol>${sira.map(([s, h, y]) => `<li><a href="${h}"><span>${logo(b, s)}</span><strong>${Math.floor(y)}</strong></a></li>`).join('')}</ol></section>`;
  return sayfa(b, { baslik: t('Hakkımızda', 'Who we are'), tanim: t(H.giris), govde, kapakGorsel: 'emirdag-devlet-hastanesi-2' });
}

// Vizyon gökte, hedefler ufukta, misyon zeminde
function misyon(b) {
  const { t } = b;
  const govde = `<section class="mv gok-aksam" style="--o:${oran('silifke-kalesi-1')}"><div class="mv-b">${iz(b, K(b), [t('Misyon, vizyon, hedefler', 'Mission, vision, goals')])}<h1 class="gizli">${t('Misyon, vizyon ve hedefler', 'Mission, vision and goals')}</h1></div>
<article class="mv-v"><h2>${t('Vizyon', 'Vision')}</h2><p>${t(H.vizyon)}</p></article><article class="mv-h"><h2>${t('Hedefler', 'Goals')}</h2><p>${t(H.hedefler)}</p></article>${siluet(b, 'silifke-kalesi-1', { oncelik: true, sizes: '(min-width:900px) 100vw, 200vw', alt: t('Silifke Kalesi Kazı Evi, mimari proje görseli', 'Silifke Castle Excavation House, design image') })}</section>
<article class="mv-m yer"><h2>${t('Misyon', 'Mission')}</h2><p>${t(H.misyon)}</p></article>`;
  return sayfa(b, { baslik: t('Misyon, vizyon, hedefler', 'Mission, vision, goals'), tanim: t(H.misyon), govde, kapakGorsel: 'silifke-kalesi-1' });
}

// Mektup: şehrin üzerindeki gökyüzüne yazılmış
function mesaj(b) {
  const { t, u } = b, [ilk, ...kalan] = baskanMesaji;
  const govde = `<section class="mk gok-ogle"><div class="mk-y">${iz(b, K(b), [t('Başkanın mesajı', 'Chairman’s message')])}<h1>${t('Başkanın mesajı', 'Chairman’s message')}</h1><div class="mk-m"><p>${t(ilk)}</p>${kalan.map(x => `<p>${t(x)}</p>`).join('')}
  <footer><strong>Burhan Ersoy</strong><span>${t('Yönetim Kurulu Başkanı', 'Chairman of the Board')}</span>${bag(u('kurumsal/yonetim-kurulu#burhan-ersoy'), t('Özgeçmişi', 'Biography'))}</footer></div></div>${siluet(b, 'samsun-canik-donusum-1', { sizes: '(min-width:900px) 100vw, 200vw', alt: t('Samsun Canik Kentsel Dönüşüm Projesi', 'Samsun Canik urban renewal project') })}</section>`;
  return sayfa(b, { baslik: t('Başkanın mesajı', 'Chairman’s message'), tanim: t(ilk), govde, kapakGorsel: 'samsun-canik-donusum-1' });
}

// Özgeçmişler: uzunlukları farklı üç yapı, aynı zemine basar
function kurul(b) {
  const { t } = b;
  const govde = `<section class="yk gok-sabah"><header>${iz(b, K(b), [t('Yönetim kurulu', 'Board of directors')])}<h1>${t('Yönetim kurulu', 'Board of directors')}</h1></header>
<div>${yonetim.map(k => `<article id="${k.slug}"><header><h2>${k.ad}</h2><p>${t(k.gorev)}</p></header>${metin(b, k.metin)}</article>`).join('\n')}</div></section>`;
  return sayfa(b, { baslik: t('Yönetim kurulu', 'Board of directors'), tanim: yonetim.map(k => k.ad + ', ' + t(k.gorev)).join(' · '), govde });
}

// Kilometre taşları: yan yana kaydırılan, yıllar geçtikçe yükselen yapılar
function taslar(b) {
  const { t, u, resim, dil } = b, n = kilometreTaslari.length;
  const govde = `<section class="kt gok-sabah" data-serit><header><h1>${t('Kilometre taşları', 'Milestones')}</h1><div class="cd-d"><button type="button" data-geri aria-label="${t('Önceki yıllar', 'Earlier years')}">${ikon.sol}</button><button type="button" data-ileri aria-label="${t('Sonraki yıllar', 'Later years')}">${ikon.sag}</button></div></header>
<ul>${kilometreTaslari.map((k, i) => `<li style="--b:${(.42 + .58 * i / (n - 1)).toFixed(3)}"><figure>${resim(k.g, { sizes: '(min-width:900px) 30vw, 80vw', oncelik: i < 3 })}</figure><div><time datetime="${k.t.split('.').reverse().join('-')}"><b>${k.t.slice(-4)}</b>${tarih(k.t, dil).replace(/ ?\d{4}$/, '')}</time><h2>${t(k.ad)}</h2><p>${t(k.m)}</p>${k.link ? bag(u('sirketler/' + k.link), t('Şirketi tanıyın', 'Meet the company')) : ''}</div></li>`).join('\n')}</ul></section>`;
  return sayfa(b, { baslik: t('Kilometre taşları', 'Milestones'), tanim: t('2011’den bugüne Şehremini Grup şirketlerinin kuruluş tarihleri.', 'Founding dates of the Şehremini Grup companies since 2011.'), govde });
}

// Haber dizini: satır satır, tarih solda, görsel sağda
function haberDizini(b) {
  const { t, u, resim, dil } = b;
  const govde = `<section class="hb">${iz(b, K(b), [t('Haberler', 'News')])}<h1>${t('Haberler', 'News')}</h1>
<ul>${haberler.map((h, i) => `<li><a href="${u('kurumsal/haberler/' + h.slug)}"><time datetime="${h.t}">${tarih(h.t, dil)}</time><div><h2>${t(h.ad)}</h2><p>${t(h.metin[0])}</p></div><span class="hb-g">${resim(h.g[0], { sizes: '(min-width:900px) 30vw, 100vw', oncelik: i < 2 })}</span></a></li>`).join('')}</ul></section>`;
  return sayfa(b, { baslik: t('Haberler', 'News'), tanim: t('Şehremini Grup’tan haberler.', 'News from Şehremini Grup.'), govde });
}

function haber(b, h) {
  const { t, u, resim, dil } = b, n = haberler.length, i = haberler.indexOf(h);
  const p = h.proje && projeler.find(x => x.slug === h.proje), s = h.sirket && sirketler.find(x => x.slug === h.sirket);
  const govde = `<article class="hd"><header class="gok-sabah">${iz(b, K(b), [t('Haberler', 'News'), u('kurumsal/haberler')])}<h1>${t(h.ad)}</h1><time datetime="${h.t}">${tarih(h.t, dil)}</time></header>
  <figure class="hd-k">${resim(h.g[0], { sizes: '(min-width:900px) 76vw, 100vw', oncelik: true })}</figure>
  <div class="hd-m">${metin(b, h.metin)}${p || s ? `<p class="hd-b">${p ? bag(u('projeler/' + p.slug), t('Proje sayfası', 'Project page')) : ''}${s ? bag(u('sirketler/' + s.slug), t(s.ad)) : ''}</p>` : ''}</div>${h.g.length > 1 ? `<div class="hd-g">${h.g.slice(1).map(g => `<figure>${resim(g, { sizes: '(min-width:900px) 50vw, 100vw' })}</figure>`).join('')}</div>` : ''}</article>
<nav class="sr" aria-label="${t('Diğer haberler', 'Other news')}"><h2>${t('Diğer haberler', 'Other news')}</h2><ul>${[1, 2, 3].map(j => haberler[(i + j) % n]).map(x => `<li><a href="${u('kurumsal/haberler/' + x.slug)}"><span>${tarih(x.t, dil)}</span><strong>${t(x.ad)}</strong></a></li>`).join('')}</ul></nav>`;
  return sayfa(b, { baslik: t(h.ad), tanim: t(h.metin[0]).slice(0, 155), govde, kapakGorsel: h.g[0] });
}

export const rotalar = () => [['kurumsal', kurumsal], ['kurumsal/hakkimizda', hakkimizda], ['kurumsal/misyon-vizyon', misyon], ['kurumsal/baskanin-mesaji', mesaj], ['kurumsal/yonetim-kurulu', kurul], ['kurumsal/kilometre-taslari', taslar], ['kurumsal/haberler', haberDizini], ...haberler.map(h => ['kurumsal/haberler/' + h.slug, haber, h])];
