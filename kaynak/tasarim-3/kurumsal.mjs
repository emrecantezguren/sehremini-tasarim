import { sirketler, istirakler, projeler, hakkimizda as H, baskanMesaji, yonetim, kilometreTaslari, haberler, tarih } from '../ortak.mjs';
import { sayfa, giris, buyuyen, kare, buyut, serit, yerelKurumsal, logo, metin, bag, bas, ikon } from './iskelet.mjs';
import { haberKart } from './ana.mjs';

const ortak = (b, ad) => ({ yerel: yerelKurumsal(b), iz: [[b.t('Kurumsal', 'About'), b.u('kurumsal')], [ad]] });

// Genel bakış: altı eşit kare; fotoğraf, siyah ve gri sırayla
function kurumsal(b) {
  const { t, u } = b, ad = i => { const a = { 'hakkimizda': 0, 'misyon-vizyon': 1, 'baskanin-mesaji': 2, 'yonetim-kurulu': 3, 'kilometre-taslari': 4, 'haberler': 5 }; return ['hakkimizda', 'misyon-vizyon', 'baskanin-mesaji', 'yonetim-kurulu', 'kilometre-taslari', 'haberler'].find(k => a[k] === i); };
  const baslik = { 'hakkimizda': t('Hakkımızda', 'Who we are'), 'misyon-vizyon': t('Misyon, vizyon, hedefler', 'Mission, vision, goals'), 'baskanin-mesaji': t('Başkanın mesajı', 'Chairman’s message'), 'yonetim-kurulu': t('Yönetim kurulu', 'Board of directors'), 'kilometre-taslari': t('Kilometre taşları', 'Milestones'), 'haberler': t('Haberler', 'News') };
  const ic = [
    ['fo', kare(b, 'pazarcik-devlet-hastanesi-1', { v: 33, m: 94, oncelik: true }) + `<strong>${t('2011’de tek şirket, bugün altı', 'One company in 2011, six today')}</strong>`],
    ['ko', `<strong>${t(H.vizyon)}</strong>`],
    ['gri', `<strong>${t(baskanMesaji[0]).split('. ')[0]}.</strong><em>Burhan Ersoy</em>`],
    ['gri', `<strong class="bn-l">${yonetim.map(k => `<span>${k.ad}</span>`).join('')}</strong>`],
    ['ko', `<strong class="bn-r">2011<i></i>2025</strong><em>${t('Dokuz adım', 'Nine steps')}</em>`],
    ['fo', kare(b, haberler[0].g[0], { v: 33, m: 94 }) + `<strong>${t(haberler[0].ad)}</strong>`],
  ];
  const govde = `${giris(t('Grubu tanıyın', 'About the group'), t(H.giris))}<ul class="bn">${ic.map(([s, x], i) => `<li class="bn-${s} ${s === 'ko' ? 'ko' : ''}"><a href="${u('kurumsal/' + ad(i))}"><h2>${baslik[ad(i)]}</h2>${x}</a></li>`).join('')}</ul>`;
  return sayfa(b, { baslik: t('Kurumsal', 'About'), tanim: t(H.giris), govde, kapakGorsel: 'emirdag-devlet-hastanesi-2', iz: [[t('Kurumsal', 'About')]] });
}

function hakkimizda(b) {
  const { t, u, kok } = b, [ilk, ...kalan] = H.metin;
  const sira = [...sirketler.map(s => [s, u('sirketler/' + s.slug), +s.kurulus.slice(-4) + (+s.kurulus.slice(3, 5)) / 100]), ...istirakler.map(s => [s, u('sirketler') + '#' + s.slug, +s.yil])].sort((a, c) => a[2] - c[2]);
  const govde = `${giris(t('Tek şirketten altı şirkete', 'From one company to six'))}
${buyuyen(b, 'emirdag-devlet-hastanesi-2', '50% 55%', t('Emirdağ Devlet Hastanesi, mimari proje görseli', 'Emirdağ State Hospital, design image'))}
<section class="mt"><p>${t(ilk)}</p></section><section class="hk ok">${metin(b, kalan)}</section>
<section class="ban">${bas(t('Kuruluş sırasıyla', 'In order of founding'))}${serit(b, sira.map(([s, h, y]) => `<li class="ks-k"><a href="${h}"><strong>${Math.floor(y)}</strong><span>${logo(b, s)}</span><small>${Array.isArray(s.ad) ? t(s.ad) : s.ad}</small></a></li>`).join(''), { sinif: 'rf-k', geri: t('Önceki şirketler', 'Earlier companies'), ileri: t('Sonraki şirketler', 'Later companies') })}</section>
<section class="bl bl-s"><div class="iki"><a class="kap kr kat" href="${kok}ortak/dosya/sehremini-grup-katalog.pdf" tabindex="-1" aria-hidden="true">${b.resim('katalog-1', { sizes: '(max-width:800px) 120vw, 60vw' })}</a><div><h2>${t('Kurumsal katalog', 'Corporate catalogue')}</h2><p>${t('Grubu, şirketleri ve projeleri tek dosyada bulabilirsiniz.', 'The group, its companies and projects in a single file.')}</p><a class="dz" href="${kok}ortak/dosya/sehremini-grup-katalog.pdf">${t('Kataloğu açın (PDF, 8,5 MB)', 'Open the catalogue (PDF, 8.5 MB)')}</a></div></div></section>`;
  return sayfa(b, { baslik: t('Hakkımızda', 'Who we are'), tanim: t(H.giris), govde, kapakGorsel: 'emirdag-devlet-hastanesi-2', ...ortak(b, t('Hakkımızda', 'Who we are')) });
}

// Üç tam ekran: kaydırdıkça biri ötekinin üstüne gelir
function misyon(b) {
  const { t, resim } = b, ad = t('Misyon, vizyon, hedefler', 'Mission, vision, goals');
  const p = [[t('Vizyon', 'Vision'), H.vizyon, 'silifke-kalesi-4', '50% 50%'], [t('Misyon', 'Mission'), H.misyon, 'samsun-canik-donusum-7', '50% 60%'], [t('Hedefler', 'Goals'), H.hedefler, 'rtuk-istanbul-6', '50% 60%']];
  const govde = `<h1 class="gizli">${ad}</h1><div class="mv ko">${p.map(([a, m, g, o], i) => `<section>${resim(g, { odak: o, oncelik: !i, sizes: '(max-aspect-ratio:1/1) 200vw, 100vw' })}<div><h2>${a}</h2><p>${t(m)}</p></div></section>`).join('')}</div>`;
  return sayfa(b, { baslik: ad, tanim: t(H.misyon), govde, tema: 'koyu', kapakGorsel: 'silifke-kalesi-1', ...ortak(b, ad) });
}

function mesaj(b) {
  const { t, u } = b, [ilk, ...kalan] = baskanMesaji, ad = t('Başkanın mesajı', 'Chairman’s message');
  const govde = `<article class="ms"><div class="ms-g">${kare(b, 'samsun-canik-donusum-6', { v: 42, m: 92, oncelik: true, alt: t('Samsun Canik kentsel dönüşüm projesi', 'Samsun Canik urban renewal project') })}</div><div><h1>${ad}</h1><p class="ms-i">${t(ilk)}</p>${metin(b, kalan)}<footer><strong>Burhan Ersoy</strong><span>${t('Yönetim Kurulu Başkanı', 'Chairman of the Board')}</span>${bag(u('kurumsal/yonetim-kurulu#burhan-ersoy'), t('Özgeçmişi', 'Biography'))}</footer></div></article>`;
  return sayfa(b, { baslik: ad, tanim: t(ilk), govde, tema: 'koyu', kapakGorsel: 'samsun-canik-donusum-1', ...ortak(b, ad) });
}

function kurul(b) {
  const { t } = b, ad = t('Yönetim kurulu', 'Board of directors');
  const govde = `${giris(ad, '', `<ul class="yk-l">${yonetim.map(k => `<li><a href="#${k.slug}"><strong>${k.ad}</strong><span>${t(k.gorev)}</span></a></li>`).join('')}</ul>`)}
${yonetim.map((k, i) => `<article class="yk ${['gri', '', 'ko'][i]}" id="${k.slug}"><header><h2>${k.ad}</h2><p>${t(k.gorev)}</p></header><div>${metin(b, k.metin)}</div></article>`).join('\n')}`;
  return sayfa(b, { baslik: ad, tanim: yonetim.map(k => k.ad + ', ' + t(k.gorev)).join(' · '), govde, ...ortak(b, ad) });
}

// Yıl solda sabit durur, kaydırdıkça değişir
function taslar(b) {
  const { t, u, dil } = b, ad = t('Kilometre taşları', 'Milestones');
  const govde = `<section class="kt" data-yillar><div class="kt-y"><h1>${ad}</h1><p aria-hidden="true">${kilometreTaslari[0].t.slice(-4)}</p></div><ol>${kilometreTaslari.map((k, i) => `<li data-yil="${k.t.slice(-4)}">${kare(b, k.g, { v: 44, m: 92, oncelik: !i })}<time datetime="${k.t.split('.').reverse().join('-')}">${tarih(k.t, dil)}</time><h2>${t(k.ad)}</h2><p>${t(k.m)}</p>${k.link ? bag(u('sirketler/' + k.link), t('Şirketi tanıyın', 'Meet the company')) : ''}</li>`).join('\n')}</ol></section>`;
  return sayfa(b, { baslik: ad, tanim: t('2011’den bugüne Şehremini Grup şirketlerinin kuruluş tarihleri.', 'Founding dates of the Şehremini Grup companies since 2011.'), govde, ...ortak(b, ad) });
}

function haberDizini(b) {
  const { t, u, dil } = b, [h, ...kalan] = haberler;
  const govde = `<h1 class="hb-h">${t('Haberler', 'News')}</h1><a class="hb-i" href="${u('kurumsal/haberler/' + h.slug)}">${kare(b, h.g[0], { v: 48, m: 92, oncelik: true })}<div><time datetime="${h.t}">${tarih(h.t, dil)}</time><h2>${t(h.ad)}</h2><p>${t(h.metin[0])}</p><span class="bag">${t('Haberi okuyun', 'Read the story')}${ikon.sag}</span></div></a><ul class="hb hb-7">${kalan.map(x => haberKart(b, x)).join('')}</ul>`;
  return sayfa(b, { baslik: t('Haberler', 'News'), tanim: t('Şehremini Grup’tan haberler.', 'News from Şehremini Grup.'), govde, ...ortak(b, t('Haberler', 'News')) });
}

function haber(b, h) {
  const { t, u, dil } = b, n = haberler.length, i = haberler.indexOf(h), ad = t(h.ad);
  const p = h.proje && projeler.find(x => x.slug === h.proje), s = h.sirket && sirketler.find(x => x.slug === h.sirket);
  const govde = `<article class="hd" data-galeri><header><time datetime="${h.t}">${tarih(h.t, dil)}</time><h1>${ad}</h1></header>${buyut(b, h.g[0], 1, ad, { v: 50, m: 92, oncelik: true, sinif: 'hd-k' })}<div class="ok hd-m">${metin(b, h.metin)}${p || s ? `<p class="hd-b">${p ? bag(u('projeler/' + p.slug), t('Proje sayfası', 'Project page')) : ''}${s ? bag(u('sirketler/' + s.slug), t(s.ad)) : ''}</p>` : ''}</div>${h.g.length > 1 ? `<div class="hd-g">${h.g.slice(1).map((g, j) => buyut(b, g, j + 2, ad, { v: 30, m: 92 })).join('')}</div>` : ''}</article>
<section class="ban">${bas(t('Diğer haberler', 'Other news'), bag(u('kurumsal/haberler'), t('Tüm haberler', 'All news')))}<ul class="hb">${[1, 2, 3].map(j => haberKart(b, haberler[(i + j) % n])).join('')}</ul></section>`;
  return sayfa(b, { baslik: ad, tanim: t(h.metin[0]).slice(0, 155), govde, kapakGorsel: h.g[0], yerel: yerelKurumsal(b), iz: [[t('Kurumsal', 'About'), u('kurumsal')], [t('Haberler', 'News'), u('kurumsal/haberler')], [ad]] });
}

export const rotalar = () => [['kurumsal', kurumsal], ['kurumsal/hakkimizda', hakkimizda], ['kurumsal/misyon-vizyon', misyon], ['kurumsal/baskanin-mesaji', mesaj], ['kurumsal/yonetim-kurulu', kurul], ['kurumsal/kilometre-taslari', taslar], ['kurumsal/haberler', haberDizini], ...haberler.map(h => ['kurumsal/haberler/' + h.slug, haber, h])];
