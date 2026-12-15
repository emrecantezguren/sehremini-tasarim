import { sirketler, istirakler, projeler, hakkimizda as H, baskanMesaji, yonetim, kilometreTaslari, haberler, tarih } from '../ortak.mjs';
import { sayfa, iz, plan, kurumsalSayfalar, logo, metin } from './iskelet.mjs';
import { yolla } from './parsel.mjs';

const K = b => [b.t('Kurumsal', 'About'), b.u('kurumsal')];

// Genel bakış: yan yana altı dar parsel, üzerine gelinen genişler
function kurumsal(b) {
  const { t, u, resim } = b;
  const govde = `<section class="kb"><h1>${t('Kurumsal', 'About the group')}</h1><p>${t(H.giris)}</p></section>
<ul class="dilim">${kurumsalSayfalar.map(([s, a, g, n], i) => `<li><a href="${u('kurumsal/' + s)}">${resim(g, { sizes: '(min-width:900px) 34vw, 100vw', oncelik: i < 4 })}<span><strong>${t(a)}</strong><small>${t(n)}</small></span></a></li>`).join('')}</ul>`;
  return sayfa(b, { baslik: t('Kurumsal', 'About'), tanim: t(H.giris), govde, kapakGorsel: 'emirdag-devlet-hastanesi-2' });
}

// Hakkımızda: uzun metin, ardından grup şirketlerinin logolarıyla kurulu bir ada
function hakkimizda(b) {
  const { t, u, resim, kok } = b, [ilk, ...kalan] = H.metin, g = yolla(1400, 720), d = yolla(390, 900);
  const oge = [...sirketler.map(s => [s.kisa, s, u('sirketler/' + s.slug), s.kurulus.slice(-4)]), ...istirakler.map((s, i) => ['i' + i, s, u('sirketler') + '#' + s.slug, t('İştirak', 'Affiliate')])];
  const govde = `${iz(b, K(b), [t('Hakkımızda', 'Who we are')])}
<section class="hm"><h1>${t('Hakkımızda', 'Who we are')}</h1><p class="hm-i">${t(ilk)}</p>
  <figure>${resim('emirdag-devlet-hastanesi-2', { oncelik: true, sizes: '(min-width:1100px) 50vw, 100vw', alt: t('Emirdağ Devlet Hastanesi, mimari proje görseli', 'Emirdağ State Hospital, design image') })}</figure>
  ${metin(b, kalan)}
  <a class="hm-k" href="${kok}ortak/dosya/sehremini-grup-katalog.pdf">${resim('katalog-1', { sizes: '220px', alt: t('Kurumsal katalog kapağı', 'Catalogue cover') })}<span><strong>${t('Kurumsal katalog', 'Corporate catalogue')}</strong>PDF, 8,5 MB</span></a></section>
<section class="hg"><h2>${t('Altı şirket, iki iştirak', 'Six companies, two affiliates')}</h2>
${plan(b, { sinif: 'plan-l', genis: [1400, 720, g.y(385, 335, g.x(470, 430, 'proje', g.x(930, 960, 'yapi', 'enerji')), g.x(330, 370, 'acs', g.x(640, 610, 'enr', g.x(900, 930, 'global', g.x(1180, 1160, 'i0', 'i1')))))],
    dar: [390, 900, d.y(235, 215, d.x(205, 190, 'proje', 'yapi'), d.y(440, 460, d.x(185, 205, 'enerji', 'acs'), d.y(690, 670, d.x(205, 190, 'enr', 'global'), d.x(190, 200, 'i0', 'i1'))))],
    parsel: Object.fromEntries(oge.map(([k, s, h, n]) => [k, { h, sinif: 'p-acik p-logo', ic: `${logo(b, s)}<small>${n}</small>`, yw: 220, yh: 130, bosluk: 34, mw: 120, mh: 90 }])) })}</section>`;
  return sayfa(b, { baslik: t('Hakkımızda', 'Who we are'), tanim: t(H.giris), govde, kapakGorsel: 'emirdag-devlet-hastanesi-2' });
}

// Üç pafta yan yana, farklı boylarda
function misyon(b) {
  const { t, resim } = b;
  const P = [[['Misyon', 'Mission'], H.misyon, 'silifke-kalesi-3'], [['Vizyon', 'Vision'], H.vizyon, 'marmara-osb-6'], [['Hedefler', 'Goals'], H.hedefler, 'luleburgaz-adsm-1']];
  const govde = `<h1 class="gizli">${t('Misyon, vizyon ve hedefler', 'Mission, vision and goals')}</h1>
<div class="mv">${P.map(([a, m, g], i) => `<section><figure>${resim(g, { oncelik: true, sizes: '(min-width:1100px) 28vw, 100vw' })}</figure><div><h2>${t(a)}</h2><p>${t(m)}</p></div></section>`).join('')}</div>`;
  return sayfa(b, { baslik: t('Misyon, vizyon, hedefler', 'Mission, vision, goals'), tanim: t(H.misyon), govde, kapakGorsel: 'silifke-kalesi-3' });
}

// Mektup: görselin üstüne konmuş, altında anteti olan bir kâğıt
function mesaj(b) {
  const { t, u, resim } = b;
  const govde = `<section class="mk"><figure>${resim('ic-mimari-1', { sizes: '84vw', oncelik: true })}</figure>
  <article><h1>${t('Başkanın mesajı', 'Chairman’s message')}</h1>${metin(b, baskanMesaji)}
    <footer><div><strong>Burhan Ersoy</strong>${t('Yönetim Kurulu Başkanı', 'Chairman of the Board')}</div><a href="${u('kurumsal/yonetim-kurulu#burhan-ersoy')}">${t('Özgeçmişi', 'Biography')}</a><a href="${u('kurumsal/kilometre-taslari')}">${t('Kilometre taşları', 'Milestones')}</a></footer></article></section>`;
  return sayfa(b, { baslik: t('Başkanın mesajı', 'Chairman’s message'), tanim: t(baskanMesaji[0]), govde, kapakGorsel: 'ic-mimari-1' });
}

function kurul(b) {
  const { t } = b;
  const govde = `<section class="yk">${iz(b, K(b), [t('Yönetim kurulu', 'Board of directors')])}<h1>${t('Yönetim kurulu', 'Board of directors')}</h1>
<div>${yonetim.map(k => `<article id="${k.slug}"><header><h2>${k.ad}</h2><p>${t(k.gorev)}</p></header>${metin(b, k.metin)}</article>`).join('\n')}</div></section>`;
  return sayfa(b, { baslik: t('Yönetim kurulu', 'Board of directors'), tanim: yonetim.map(k => k.ad + ', ' + t(k.gorev)).join(' · '), govde });
}

// Kilometre taşları: kaydırdıkça kırmızıyla çizilen bir yol, iki yanında parseller
function taslar(b) {
  const { t, u, resim, dil } = b;
  const govde = `<section class="kt-b"><h1>${t('Kilometre taşları', 'Milestones')}</h1><p>${t('İlk şirketimizden bugüne, sırasıyla.', 'From our first company to today, in order.')}</p></section>
<ol class="kt" data-yol>${kilometreTaslari.map((k, i) => `<li><figure>${resim(k.g, { sizes: '(min-width:900px) 46vw, 100vw', oncelik: !i })}</figure><div><time datetime="${k.t.split('.').reverse().join('-')}"><b>${k.t.slice(-4)}</b>${tarih(k.t, dil).replace(/ ?\d{4}$/, '')}</time><h2>${t(k.ad)}</h2><p>${t(k.m)}</p>${k.link ? `<a class="bag" href="${u('sirketler/' + k.link)}">${t('Şirketi tanıyın', 'Meet the company')}</a>` : ''}</div></li>`).join('\n')}</ol>`;
  return sayfa(b, { baslik: t('Kilometre taşları', 'Milestones'), tanim: t('2011’den bugüne Şehremini Grup şirketlerinin kuruluş tarihleri.', 'Founding dates of the Şehremini Grup companies since 2011.'), govde });
}

function haberDizini(b) {
  const { t, u, resim, dil } = b;
  const govde = `<section class="hb">${iz(b, K(b), [t('Haberler', 'News')])}<h1>${t('Haberler', 'News')}</h1>
<ul>${haberler.map((h, i) => `<li><a href="${u('kurumsal/haberler/' + h.slug)}"><span class="hb-g">${resim(h.g[0], { sizes: i ? '(min-width:1100px) 28vw, 100vw' : '(min-width:1100px) 55vw, 100vw', oncelik: i < 2 })}</span><time datetime="${h.t}">${tarih(h.t, dil)}</time><h2>${t(h.ad)}</h2>${i ? '' : `<p>${t(h.metin[0])}</p>`}</a></li>`).join('')}</ul></section>`;
  return sayfa(b, { baslik: t('Haberler', 'News'), tanim: t('Şehremini Grup’tan haberler.', 'News from Şehremini Grup.'), govde });
}

function haber(b, h) {
  const { t, u, resim, dil } = b, n = haberler.length, i = haberler.indexOf(h);
  const p = h.proje && projeler.find(x => x.slug === h.proje), s = h.sirket && sirketler.find(x => x.slug === h.sirket);
  const govde = `<article class="hd"><header><div>${iz(b, K(b), [t('Haberler', 'News'), u('kurumsal/haberler')])}<time datetime="${h.t}">${tarih(h.t, dil)}</time><h1>${t(h.ad)}</h1>
    ${p || s ? `<p>${p ? `<a class="bag" href="${u('projeler/' + p.slug)}">${t('Proje sayfası', 'Project page')}</a>` : ''}${s ? `<a class="bag" href="${u('sirketler/' + s.slug)}">${t(s.ad)}</a>` : ''}</p>` : ''}</div></header>
  <div class="hd-i"><figure>${resim(h.g[0], { sizes: '(min-width:1100px) 50vw, 100vw', oncelik: true })}</figure>${metin(b, h.metin)}${h.g.slice(1).map(g => `<figure>${resim(g, { sizes: '(min-width:1100px) 50vw, 100vw' })}</figure>`).join('')}</div></article>
<nav class="hn" aria-label="${t('Diğer haberler', 'Other news')}"><h2>${t('Diğer haberler', 'Other news')}</h2><ul>${[1, 2, 3].map(j => haberler[(i + j) % n]).map(x => `<li><a href="${u('kurumsal/haberler/' + x.slug)}"><time datetime="${x.t}">${tarih(x.t, dil)}</time><strong>${t(x.ad)}</strong></a></li>`).join('')}</ul></nav>`;
  return sayfa(b, { baslik: t(h.ad), tanim: t(h.metin[0]).slice(0, 155), govde, kapakGorsel: h.g[0] });
}

export const rotalar = () => [['kurumsal', kurumsal], ['kurumsal/hakkimizda', hakkimizda], ['kurumsal/misyon-vizyon', misyon], ['kurumsal/baskanin-mesaji', mesaj], ['kurumsal/yonetim-kurulu', kurul], ['kurumsal/kilometre-taslari', taslar], ['kurumsal/haberler', haberDizini], ...haberler.map(h => ['kurumsal/haberler/' + h.slug, haber, h])];
