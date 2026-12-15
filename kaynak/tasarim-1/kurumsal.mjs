import { sirketler, istirakler, projeler, hakkimizda as H, baskanMesaji, yonetim, kilometreTaslari, haberler, tarih, kacis } from '../ortak.mjs';
import { sayfa, iz, kurumsalSayfalar, ikon } from './iskelet.mjs';

const K = b => [b.t('Kurumsal', 'About'), b.u('kurumsal')];

// Genel bakış: tam ekran görsel üstünde büyük dizin
function kurumsal(b) {
  const { t, u, resim } = b;
  const govde = `<section class="dizin" data-alanlar>
  <div class="alanlar-g" aria-hidden="true">${kurumsalSayfalar.map(([, , g], i) => `<div${i ? '' : ' class="on"'}>${resim(g, { oncelik: !i })}</div>`).join('')}</div>
  <div class="dizin-ic"><h1>${t('Kurumsal', 'About the group')}</h1>
  <ul>${kurumsalSayfalar.map(([s, a], i) => `<li><a href="${u('kurumsal/' + s)}" data-i="${i}"${i ? '' : ' class="on"'}>${t(a)}</a></li>`).join('')}</ul></div>
</section>`;
  return sayfa(b, { baslik: t('Kurumsal', 'About'), tanim: t(H.giris), govde, acik: true, sinif: 's-dizin', kapakGorsel: 'huyuk-devlet-hastanesi-2' });
}

function hakkimizda(b) {
  const { t, u, resim, kok } = b;
  const [ilk, ...kalan] = H.metin;
  const govde = `${iz(b, K(b), [t('Hakkımızda', 'Who we are')])}
<section class="hk-b"><h1>${t('Hakkımızda', 'Who we are')}</h1><p>${t(ilk)}</p></section>
<figure class="tam">${resim('huyuk-devlet-hastanesi-2', { oncelik: true, alt: t('Hüyük Devlet Hastanesi, mimari proje görseli', 'Hüyük State Hospital, design image') })}</figure>
<section class="hk-m">
  <div class="metin">${kalan.map(m => `<p>${t(m)}</p>`).join('')}</div>
  <aside class="katalog"><a href="${kok}ortak/dosya/sehremini-grup-katalog.pdf">${resim('katalog-1', { sizes: '320px', alt: t('Kurumsal katalog kapağı', 'Catalogue cover') })}<strong>${t('Kurumsal katalog', 'Corporate catalogue')}</strong><span>PDF, 8,5 MB</span></a></aside>
</section>
<section class="levhalar"><h2>${t('Grup şirketleri ve iştirakler', 'Group companies and affiliates')}</h2>
  <ul>${[...sirketler.map(s => [t(s.ad), s.logo, u('sirketler/' + s.slug)]), ...istirakler.map(s => [s.ad, s.logo, u('sirketler') + '#' + s.slug])].map(([ad, l, h]) => `<li><a href="${h}"><img src="${kok}ortak/logo/${l}" alt="${kacis(ad)}" loading="lazy"></a></li>`).join('')}</ul>
</section>`;
  return sayfa(b, { baslik: t('Hakkımızda', 'Who we are'), tanim: t(H.giris), govde, kapakGorsel: 'huyuk-devlet-hastanesi-2' });
}

// Üç tam ekran panel, kaydırdıkça üst üste biner
function misyon(b) {
  const { t, resim } = b;
  const P = [[['Misyon', 'Mission'], H.misyon, 'silifke-kalesi-1'], [['Vizyon', 'Vision'], H.vizyon, 'aybu-yasam-merkezi-2'], [['Hedefler', 'Goals'], H.hedefler, 'marmara-osb-1']];
  const govde = `<h1 class="gizli">${t('Misyon, vizyon ve hedefler', 'Mission, vision and goals')}</h1>
<div class="yigin">${P.map(([a, m, g], i) => `<section>${resim(g, { oncelik: !i })}<div><h2>${t(a)}</h2><p>${t(m)}</p></div></section>`).join('')}</div>`;
  return sayfa(b, { baslik: t('Misyon, vizyon, hedefler', 'Mission, vision, goals'), tanim: t(H.misyon), govde, acik: true, kapakGorsel: 'silifke-kalesi-1' });
}

function mesaj(b) {
  const { t, u, resim } = b;
  const govde = `<section class="mektup">
  <figure>${resim('rtuk-istanbul-1', { sizes: '(min-width:900px) 42vw, 100vw', oncelik: true, alt: t('RTÜK İstanbul Hizmet Binası, gece görünümü', 'RTÜK Istanbul building at night') })}</figure>
  <div class="mektup-y">${iz(b, K(b), [t('Başkanın mesajı', 'Chairman’s message')])}
    <h1>${t('Başkanın mesajı', 'Chairman’s message')}</h1>
    <div class="metin">${baskanMesaji.map(m => `<p>${t(m)}</p>`).join('')}</div>
    <p class="imza"><strong>Burhan Ersoy</strong>${t('Yönetim Kurulu Başkanı', 'Chairman of the Board')}<a class="bag" href="${u('kurumsal/yonetim-kurulu#burhan-ersoy')}">${t('Özgeçmişi', 'Biography')}</a></p>
  </div></section>`;
  return sayfa(b, { baslik: t('Başkanın mesajı', 'Chairman’s message'), tanim: t(baskanMesaji[0]), govde, kapakGorsel: 'rtuk-istanbul-1' });
}

function kurul(b) {
  const { t } = b;
  const govde = `${iz(b, K(b), [t('Yönetim kurulu', 'Board of directors')])}
<section class="kurul"><h1>${t('Yönetim kurulu', 'Board of directors')}</h1>
${yonetim.map(k => `<article id="${k.slug}"><header><h2>${k.ad}</h2><p>${t(k.gorev)}</p></header><div class="metin">${k.metin.map(m => `<p>${t(m)}</p>`).join('')}</div></article>`).join('\n')}
</section>`;
  return sayfa(b, { baslik: t('Yönetim kurulu', 'Board of directors'), tanim: yonetim.map(k => k.ad + ', ' + t(k.gorev)).join(' · '), govde });
}

// Cetvel gerçek ölçekli: işaretler tarihe göre yerleşir
function taslar(b) {
  const { t, u, resim, dil } = b;
  const gun = s => { const [g, a, y] = s.split('.').map(Number); return y + (a - 1) / 12 + g / 365; };
  const x = v => ((v - 2011) / 15.5 * 100).toFixed(2);
  // Bir ay arayla kurulan iki şirketin işareti üst üste binmesin
  const yerler = []; kilometreTaslari.forEach((k, i) => yerler.push(Math.max(+x(gun(k.t)), i ? yerler[i - 1] + 1.15 : 0)));
  const govde = `<section class="taslar" data-taslar>
  <h1>${t('Kilometre taşları', 'Milestones')}</h1>
  <div class="tas-s">${kilometreTaslari.map((k, i) => `<article id="t-${k.t.slice(-4)}-${i}"${i ? '' : ' class="on"'}><div class="tas-g">${resim(k.g, { oncelik: !i })}</div><div class="tas-y"><time datetime="${k.t.split('.').reverse().join('-')}">${tarih(k.t, dil)}</time><h2>${t(k.ad)}</h2><p>${t(k.m)}</p>${k.link ? `<a class="bag" href="${u('sirketler/' + k.link)}">${t('Şirketi tanıyın', 'Meet the company')}</a>` : ''}</div></article>`).join('\n  ')}</div>
  <div class="cetvel"><div class="cetvel-y">${Array.from({ length: 16 }, (_, i) => `<span style="left:${x(2011 + i)}%">${2011 + i}</span>`).join('')}</div>
    <div class="cetvel-i">${kilometreTaslari.map((k, i) => `<button type="button" style="left:${yerler[i].toFixed(2)}%" aria-label="${kacis(k.t + ' ' + t(k.ad))}"${i ? '' : ' aria-current="true"'}></button>`).join('')}</div></div>
  <div class="tas-k"><button type="button" class="ikon-d" data-geri aria-label="${t('Önceki', 'Previous')}">${ikon.sol}</button><button type="button" class="ikon-d" data-ileri aria-label="${t('Sonraki', 'Next')}">${ikon.sag}</button></div>
</section>`;
  return sayfa(b, { baslik: t('Kilometre taşları', 'Milestones'), tanim: t('2011’den bugüne Şehremini Grup şirketlerinin kuruluş tarihleri.', 'Founding dates of the Şehremini Grup companies since 2011.'), govde, acik: true, sinif: 's-taslar' });
}

function haberDizini(b) {
  const { t, u, resim, dil } = b;
  const yillar = [...new Set(haberler.map(h => h.t.slice(0, 4)))];
  const govde = `${iz(b, K(b), [t('Haberler', 'News')])}
<section class="hb"><h1>${t('Haberler', 'News')}</h1>
${yillar.map(y => `<div class="hb-y"><h2>${y}</h2><ul>${haberler.filter(h => h.t.startsWith(y)).map(h => `<li><a href="${u('kurumsal/haberler/' + h.slug)}"><span class="pk-g">${resim(h.g[0], { sizes: '(min-width:900px) 36vw, 100vw' })}</span><span><time datetime="${h.t}">${tarih(h.t, dil)}</time><h3>${t(h.ad)}</h3></span></a></li>`).join('')}</ul></div>`).join('')}
</section>`;
  return sayfa(b, { baslik: t('Haberler', 'News'), tanim: t('Şehremini Grup’tan haberler.', 'News from Şehremini Grup.'), govde });
}

function haber(b, h) {
  const { t, u, resim, dil } = b;
  const i = haberler.indexOf(h), sonra = haberler[(i + 1) % haberler.length];
  const p = h.proje && projeler.find(x => x.slug === h.proje), s = h.sirket && sirketler.find(x => x.slug === h.sirket);
  const govde = `<article class="hd">${iz(b, K(b), [t('Haberler', 'News'), u('kurumsal/haberler')], [t('Haber', 'Article')])}
  <header><time datetime="${h.t}">${tarih(h.t, dil)}</time><h1>${t(h.ad)}</h1></header>
  <figure class="hd-g">${resim(h.g[0], { sizes: '(min-width:1100px) 1040px, 100vw', oncelik: true })}</figure>
  <div class="metin">${h.metin.map(m => `<p>${t(m)}</p>`).join('')}${p ? `<p><a href="${u('projeler/' + p.slug)}">${t('Projeye git:', 'See the project:')} ${t(p.ad)}</a></p>` : ''}${s ? `<p><a href="${u('sirketler/' + s.slug)}">${t('Şirketi tanıyın:', 'Meet the company:')} ${t(s.ad)}</a></p>` : ''}</div>
  ${h.g.length > 1 ? `<div class="hd-e">${h.g.slice(1).map(g => `<figure>${resim(g, { sizes: '(min-width:900px) 50vw, 100vw' })}</figure>`).join('')}</div>` : ''}
</article>
<a class="sonraki" href="${u('kurumsal/haberler/' + sonra.slug)}">${resim(sonra.g[0])}<span><small>${t('Sonraki haber', 'Next article')}</small><strong>${t(sonra.ad)}</strong></span></a>`;
  return sayfa(b, { baslik: t(h.ad), tanim: t(h.metin[0]).slice(0, 155), govde, kapakGorsel: h.g[0] });
}

export const rotalar = () => [['kurumsal', kurumsal], ['kurumsal/hakkimizda', hakkimizda], ['kurumsal/misyon-vizyon', misyon], ['kurumsal/baskanin-mesaji', mesaj], ['kurumsal/yonetim-kurulu', kurul], ['kurumsal/kilometre-taslari', taslar], ['kurumsal/haberler', haberDizini], ...haberler.map(h => ['kurumsal/haberler/' + h.slug, haber, h])];
