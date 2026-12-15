import { sirketler, istirakler, projeler, surdurulebilirlik, gorseller, kacis } from '../ortak.mjs';
import { sayfa, iz, projeKart, sirketGorsel, ikon } from './iskelet.mjs';

const P = s => projeler.find(p => p.slug === s);
const logo = (b, s) => `<img src="${b.kok}ortak/logo/${s.logo}" alt="${kacis(Array.isArray(s.ad) ? b.t(s.ad) : s.ad)}" loading="lazy">`;

function dizin(b) {
  const { t, u, resim } = b;
  const kart = (s, buyuk) => `<a class="sk${buyuk ? ' sk-b' : ''}" href="${u('sirketler/' + s.slug)}"><span class="pk-g">${resim(sirketGorsel[s.kisa], { sizes: buyuk ? '(min-width:900px) 50vw, 100vw' : '(min-width:900px) 25vw, 100vw' })}</span><span class="sk-l">${logo(b, s)}</span><span class="sk-y"><strong>${t(s.alan)}</strong><span>${t(s.ozet)}</span></span></a>`;
  const govde = `${iz(b, [t('Şirketler', 'Companies')])}
<section class="sd"><h1>${t('Altı şirket, tek grup', 'Six companies, one group')}</h1><p>${t('Planlamayı Şehremini Proje, yapımı Şehremini Yapı üstleniyor. Enerji, sanayi, dış ticaret ve sağlık yatırımlarını dört şirket daha yürütüyor.', 'Şehremini Proje handles planning and Şehremini Yapı construction. Four more companies run our investments in energy, industry, foreign trade and healthcare.')}</p></section>
<div class="sd-b">${sirketler.slice(0, 2).map(s => kart(s, 1)).join('')}</div>
<div class="sd-k">${sirketler.slice(2).map(s => kart(s)).join('')}</div>
<section class="ist"><h2>${t('İştirakler', 'Affiliates')}</h2>${istirakler.map(s => `<article id="${s.slug}"><div>${logo(b, s)}</div><div><h3>${s.ad}</h3><p>${t(s.metin)}</p><p class="ince-y">${s.unvan}</p>${s.web ? `<a class="bag" href="${s.web}" rel="noopener">${s.web.replace('https://', '')}</a>` : ''}</div></article>`).join('')}</section>`;
  return sayfa(b, { baslik: t('Şirketler', 'Companies'), tanim: t('Şehremini Grup’un altı şirketi ve iki iştiraki.', 'The six companies and two affiliates of Şehremini Grup.'), govde });
}

const diger = (b, s) => {
  const { t, u, resim } = b;
  return `<nav class="ds" aria-label="${t('Diğer şirketler', 'Other companies')}"><h2>${t('Diğer şirketler', 'Other companies')}</h2><ul>${sirketler.filter(x => x !== s).map(x => `<li><a href="${u('sirketler/' + x.slug)}">${resim(sirketGorsel[x.kisa], { sizes: '(min-width:900px) 20vw, 50vw' })}<span>${t(x.ad)}<small>${t(x.alan)}</small></span></a></li>`).join('')}</ul></nav>`;
};
const kunye = (b, s, ek = []) => `<dl class="kunye">${[[b.t('Ticari unvan', 'Registered name'), s.unvan], [b.t('Kuruluş', 'Founded'), s.kurulus], ...ek].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const metin = (b, s) => `<div class="metin">${s.metin.map(m => `<p>${b.t(m)}</p>`).join('')}</div>`;
const izS = (b, s) => iz(b, [b.t('Şirketler', 'Companies'), b.u('sirketler')], [b.t(s.ad)]);
const kapak = (b, s, g) => `<section class="sh">${b.resim(g, { oncelik: true })}<div><h1>${b.t(s.ad)}</h1><p>${b.t(s.ozet)}</p></div></section>`;

// Proje: kapak, hizmet dizini, tasarlanan alanların oranlı dağılımı, bina karşılaştırması
function proje(b, s) {
  const { t, u, resim } = b;
  const dagilim = [[62000, ['Sağlık', 'Healthcare'], 'pazarcik-devlet-hastanesi-1'], [43000, ['Müze ve kültür', 'Museums'], 'silifke-kalesi-3'], [13500, ['Eğitim', 'Education'], 'aybu-yasam-merkezi-4'], [13000, ['İdari', 'Administration'], 'rtuk-istanbul-1']];
  const sec = ['pazarcik-devlet-hastanesi', 'samsun-canik-donusum', 'mandarin-oriental-bodrum', 'emirdag-devlet-hastanesi', 'tokat-hal', 'luleburgaz-adsm'].map(P);
  return `${kapak(b, s, 'samsun-canik-donusum-1')}${izS(b, s)}
<section class="iki">${metin(b, s)}${kunye(b, s, [[t('Tamamlanan proje', 'Completed projects'), projeler.filter(p => p.sirket.includes('proje') && p.durum === 'tamam').length]])}</section>
<section class="hiz" data-alanlar><div class="hiz-l"><h2>${t('Hizmetler', 'Services')}</h2><ul>${s.hizmetler.map((h, i) => `<li><details name="hiz"${i ? '' : ' open'}><summary data-i="${i}">${t(h.ad)}</summary><ul>${h.alt.map(a => `<li>${t(a)}</li>`).join('')}</ul></details></li>`).join('')}</ul></div>
  <div class="alanlar-g" aria-hidden="true">${s.hizmetler.map((h, i) => `<div class="${i ? '' : 'on'}${gorseller[h.g].t === 'p' ? ' plan' : ''}">${resim(h.g, { sizes: '(min-width:900px) 50vw, 100vw' })}</div>`).join('')}</div></section>
<section class="dag"><h2>${t('131.500 m² kamu yapısı tasarladık', 'We have designed 131,500 m² of public buildings')}</h2><ul>${[[0], [1], [2, 3]].map(g => { const oge = ([m, a, r]) => `<div style="flex:${m}">${resim(r, { sizes: '50vw' })}<span><strong>${m.toLocaleString(b.dil === 'tr' ? 'tr-TR' : 'en-GB')} m²</strong>${t(a)}</span></div>`; return `<li style="flex:${g.reduce((n, j) => n + dagilim[j][0], 0)}">${g.map(j => oge(dagilim[j])).join('')}</li>`; }).join('')}</ul></section>
<section class="ps"><div class="secme-b"><h2>${t('Projelerden', 'From our projects')}</h2><a class="bag" href="${u('projeler')}">${t('Tüm projeler', 'All projects')}</a></div><div class="izgara">${sec.map(p => projeKart(b, p)).join('')}</div></section>`;
}

// Yapı: bölünmüş kapak, şantiyeden bitmiş mekâna yatay şerit, karşılaştırma
function yapi(b, s) {
  const { t, resim } = b;
  const serit = [['santiye-1', ['Karkas ve tesisat', 'Structure and services']], ['santiye-2', ['Alçı ve yüzey', 'Plaster and surfaces']], ['santiye-6', ['İmalat', 'Fabrication']], ['santiye-3', ['Kaplama öncesi', 'Before finishes']], ['ic-mimari-1', ['Teslim', 'Handover']], ['ic-mimari-2', ['Teslim', 'Handover']]];
  const ic = ['ic-mimari-6', 'ic-mimari-3', 'ic-mimari-4', 'ic-mimari-5'];
  return `<section class="yk"><div class="yk-y">${izS(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p>${kunye(b, s)}</div><figure>${resim('santiye-1', { sizes: '(min-width:900px) 55vw, 100vw', oncelik: true, alt: t('Ofis katında tavan imalatı sürerken', 'Ceiling works under way on an office floor') })}</figure></section>
<section class="tekm">${metin(b, s)}</section>
<section class="serit" data-serit><div class="secme-b"><h2>${t('Şantiyeden teslime', 'From site to handover')}</h2><div class="serit-d"><button type="button" class="ikon-d" data-geri aria-label="${t('Geri', 'Back')}">${ikon.sol}</button><button type="button" class="ikon-d" data-ileri aria-label="${t('İleri', 'Forward')}">${ikon.sag}</button></div></div><ul tabindex="0">${serit.map(([g, a]) => `<li>${resim(g, { sizes: '(min-width:900px) 46vw, 84vw' })}<span>${t(a)}</span></li>`).join('')}</ul></section>
<section class="rest"><div class="rest-y"><h2>${t('Restorasyon', 'Restoration')}</h2><p>${t('Tarihi yapılarda önce dinliyoruz: raspa, karot ve malzeme numuneleriyle yapının özgün katmanlarını belirliyor, uygulamayı buna göre yürütüyoruz.', 'With historic buildings we listen first: scraping, core samples and material tests reveal the original layers, and the work follows from them.')}</p></div>${['restorasyon-1', 'restorasyon-3', 'restorasyon-2', 'restorasyon-7'].map(g => `<figure>${resim(g, { sizes: '(min-width:900px) 25vw, 50vw' })}</figure>`).join('')}</section>
<section class="icm"><div><h2>${t('Anahtar teslim iç mimari', 'Turnkey interiors')}</h2><ul>${s.hizmetler[3].alt.map(a => `<li>${t(a)}</li>`).join('')}</ul></div>${ic.map(g => `<figure>${resim(g, { sizes: '(min-width:900px) 33vw, 50vw' })}</figure>`).join('')}</section>
<section class="ps"><div class="secme-b"><h2>${t('Uygulanan iş', 'Current work')}</h2></div>${projeKart(b, P('gelin-damat'), { sinif: 'genis', sizes: '100vw' })}</section>`;
}

// Enerji: santraller güçleriyle orantılı çubuklarla listelenir
function enerji(b, s) {
  const { t, u, resim } = b;
  const sayi = x => parseFloat(x[2].replace(',', '.'));
  const ger = projeler.filter(p => p.kat === 'enerji');
  return `${kapak(b, s, 'ayas-101-ges-1')}${izS(b, s)}
<section class="iki">${metin(b, s)}${kunye(b, s, [[t('Hizmet verilen güç', 'Capacity served'), '~700 MWe']])}</section>
<section class="mw"><h2>${t('Hizmet verdiğimiz büyük santraller', 'Major plants we have served')}</h2><ul>${s.tesisler.map(x => `<li><span class="mw-a"><strong>${t(x[0])}</strong>${t(x[1])}, ${x[3]}</span><span class="mw-c"><i style="width:${(sayi(x) / 128 * 100).toFixed(1)}%"></i></span><span class="mw-d">${b.dil === 'tr' ? x[2] : x[2].replace(',', '.')}</span></li>`).join('')}</ul></section>
<section class="ens">${[['enerji-5', ['Rüzgâr', 'Wind']], ['enerji-6', ['Güneş', 'Solar']], ['enerji-3', ['Su', 'Hydro']], ['enerji-4', ['Biyogaz', 'Biogas']]].map(([g, a]) => `<figure>${resim(g, { sizes: '(min-width:900px) 25vw, 50vw' })}<figcaption>${t(a)}</figcaption></figure>`).join('')}</section>
<section class="adim"><h2>${t('Arsadan şebekeye', 'From land to grid')}</h2><ol>${s.hizmetler.map(h => `<li>${t(h.ad)}</li>`).join('')}</ol></section>
<section class="ps"><div class="secme-b"><h2>${t('Enerji projeleri', 'Energy projects')}</h2><a class="bag" href="${u('projeler?kat=enerji')}">${t(`${ger.length} projenin tamamı`, `All ${ger.length} projects`)}</a></div><div class="izgara">${['burdur-ges', 'ayas-120-ges', 'kangal-res'].map(x => projeKart(b, P(x))).join('')}</div></section>`;
}

// ACS: koyu zemin, tesis görselleri ve bölgenin rakamları
function acs(b, s) {
  const { t, u, resim } = b;
  const v = [[['5.000 m²', '5,000 m²'], ['ön tahsisli net sanayi parseli', 'net industrial plot, pre-allocated']], [['1,35 milyon m²', '1.35 million m²'], ['bölgedeki toplam sanayi alanı', 'industrial land in the zone']], [['2,2 milyon m²', '2.2 million m²'], ['planlanan toplam alan', 'total planned area']]];
  return `<div class="acs"><section class="acs-k">${resim('acs-marmara-tesisi-2', { oncelik: true, alt: t('ACS Marmara tesisi, mimari proje görseli', 'ACS Marmara facility, design image') })}<h1>${t(s.ad)}</h1></section>
${izS(b, s)}
<section class="acs-m"><p class="buyuk">${t(s.metin[0])}</p><p>${t(s.metin[1])}</p></section>
<ul class="acs-v">${v.map(([n, a]) => `<li><strong>${t(n)}</strong>${t(a)}</li>`).join('')}</ul>
<section class="acs-g">${['acs-marmara-tesisi-3'].map(g => `<figure>${resim(g, { sizes: '100vw' })}</figure>`).join('')}</section></div>
<section class="iki"><div class="metin"><h2>${t('Planını bizim çizdiğimiz bölgede', 'In a zone we planned ourselves')}</h2><p>${t('Marmara OSB’nin ön fizibilitesini, zemin etüdünü ve imar planlarını grup şirketimiz Şehremini Proje hazırladı. ACS Marmara yatırımını aynı bölgede yapıyor.', 'The pre-feasibility study, geotechnical survey and zoning plans of Marmara OSB were prepared by our group company Şehremini Proje. ACS Marmara is investing in the same zone.')}</p></div>${kunye(b, s)}</section>
<section class="ps">${projeKart(b, P('marmara-osb'), { sinif: 'genis', sizes: '100vw' })}</section>`;
}

// Global: yazı öncelikli, tek geniş görsel
function global(b, s) {
  const { t, resim } = b;
  return `${izS(b, s)}<section class="gl"><h1>${t('Türkiye’de üretileni dünyaya taşıyoruz.', 'Taking what Turkey makes to the world.')}</h1><div class="gl-l">${logo(b, s)}</div></section>
<figure class="tam">${resim('tokat-hal-5', { oncelik: true, alt: t('Tokat Hali yükleme peronları, mimari proje görseli', 'Loading docks of Tokat market, design image') })}</figure>
<section class="iki">${metin(b, s)}${kunye(b, s)}</section>
<section class="gl-h">${s.hizmetler.map((h, i) => `<div><h2>${t(h.ad)}</h2><p>${t([['Yerli üreticinin ürününü yeni ülkelere ulaştırıyoruz.', 'We bring the products of local manufacturers to new countries.'], ['Grup şirketlerinin ve iş ortaklarının ihtiyaç duyduğu ürünleri getiriyoruz.', 'We source the products our companies and partners need.'], ['Tek pazara bağlı kalmadan ihracatı farklı ülkelere yayıyoruz.', 'We spread exports across countries instead of relying on a single market.']][i])}</p></div>`).join('')}</section>`;
}

// ENR: iki iş kolu yan yana, belgeler açıkta
function enr(b, s) {
  const { t, u, resim } = b;
  const belge = surdurulebilirlik.find(x => x.slug === 'sertifikalar').belge;
  return `<section class="enr-k"><div>${izS(b, s)}<div class="enr-l">${logo(b, s)}</div><h1>${t('İlaçtan sağlık turizmine', 'From medicine to health tourism')}</h1><p>${t(s.ozet)}</p></div><figure>${resim('enr-1', { sizes: '(min-width:900px) 50vw, 100vw', oncelik: true, alt: t('ENR Ecza Ticarethanesi, Çankaya', 'ENR pharmaceutical warehouse in Çankaya, Ankara') })}</figure></section>
<section class="enr-i"><div><h2>${t('İlaç ve medikal', 'Medicine and medical products')}</h2><p>${t('Ecza deposu ruhsatıyla ilaç ve tıbbi ürün tedarik ediyor, ihracatı ülke mevzuatına uygun yürütüyoruz.', 'Licensed as a pharmaceutical warehouse, we supply medicine and medical products and export them in line with each country’s regulations.')}</p><ul>${s.hizmetler.map(h => `<li>${t(h.ad)}</li>`).join('')}</ul></div>
<div><h2>${t('Sağlık turizmi', 'Health tourism')}</h2><p>${t('ENR Ankara Travel Agency, A Grubu Seyahat Acentası belgesiyle ve TÜRSAB üyeliğiyle Türkiye’de tedavi olmak isteyenlere hizmet veriyor.', 'ENR Ankara Travel Agency, a licensed Group A agency and TÜRSAB member, serves people who want to be treated in Turkey.')}</p><ul>${[['A Grubu Seyahat Acentası belgesi', 'Group A travel agency licence'], ['TÜRSAB üyeliği', 'TÜRSAB membership']].map(x => `<li>${t(x)}</li>`).join('')}</ul></div></section>
<section class="iki">${metin(b, s)}${kunye(b, s)}</section>
<section class="blg" data-galeri><h2>${t('Belgeler', 'Licences')}</h2>${belge.map(x => `<figure><button type="button" data-buyut="${b.src(x.g)}" aria-label="${t('Büyüt', 'Enlarge')}: ${kacis(t(x.ad))}">${resim(x.g, { sizes: '300px' })}</button><figcaption><strong>${t(x.ad)}</strong>${t(x.veren)}</figcaption></figure>`).join('')}</section>`;
}

const cizim = { proje, yapi, enerji, acs, global, enr };
const acikUst = { proje: 1, enerji: 1, acs: 1 };
const sirket = (b, s) => sayfa(b, { baslik: b.t(s.ad), tanim: b.t(s.ozet), govde: cizim[s.kisa](b, s) + diger(b, s), acik: !!acikUst[s.kisa], sinif: 's-' + s.kisa, kapakGorsel: sirketGorsel[s.kisa] });

export const rotalar = () => [['sirketler', dizin], ...sirketler.map(s => ['sirketler/' + s.slug, sirket, s])];
