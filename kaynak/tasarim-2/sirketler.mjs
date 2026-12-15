import fs from 'node:fs';
import { sirketler, istirakler, projeler, surdurulebilirlik, kacis } from '../ortak.mjs';
import { sayfa, iz, plan, projeKart, kiyas, sirketGorsel, logo, metin, P, S } from './iskelet.mjs';
import { haritaCiz, zemin, yuzde } from './harita.mjs';
import { santral, yerlestir } from '../../ortak/veri/konum.mjs';
import { yolla } from './parsel.mjs';

const kure = JSON.parse(fs.readFileSync(new URL('../../ortak/veri/kure.json', import.meta.url)));

// Dizin: her şirket bir fotoğraf ve bir yazı parseli alır; Proje ile Yapı en büyükleri
function dizin(b) {
  const { t, u } = b, g = yolla(1400, 1640), sira = ['proje', 'yapi', 'enerji', 'acs', 'global', 'enr'];
  const d = yolla(390, 2340), dar = (i, y = 0) => { const ust = y + (i < 2 ? 220 : 180), alt = ust + 190, e = i % 2 ? 14 : -14, k = sira[i]; return i === 5 ? d.y(ust + e, ust - e, k, k + 'y') : d.y(ust + e, ust - e, k, d.y(alt - e, alt + e, k + 'y', dar(i + 1, alt))); };
  const oge = Object.fromEntries(sira.flatMap((k, i) => { const s = S(k), h = u('sirketler/' + s.slug), by = i < 2; return [[k, { h, g: sirketGorsel[k], ic: ' ', ek: ' tabindex="-1" aria-hidden="true"', sinif: 'p-duz' }], [k + 'y', { h, sinif: by ? 'p-koyu p-sy' : 'p-acik p-sy', yw: by ? 400 : 270, yh: by ? 270 : 250, bosluk: 34, mw: 340, mh: 140, mbosluk: 22, ic: `<h2>${t(s.ad)}</h2><span>${t(s.ozet)}</span>` }]]; }));
  const govde = `<section class="kb">${iz(b, [t('Şirketler', 'Companies')])}<h1>${t('Altı şirket, tek grup', 'Six companies, one group')}</h1><p>${t('Planlamayı Şehremini Proje, yapımı Şehremini Yapı üstleniyor. Enerji, sanayi, dış ticaret ve sağlık yatırımlarını dört şirket daha yürütüyor.', 'Şehremini Proje handles planning and Şehremini Yapı construction. Four more companies run our investments in energy, industry, foreign trade and healthcare.')}</p></section>
${plan(b, { sinif: 'plan-s', genis: [1400, 1640, g.y(470, 420, g.x(850, 790, 'proje', 'projey', 0, 470), g.y(850, 905, g.x(520, 585, 'yapiy', 'yapi', 420, 900), g.y(1280, 1240, g.x(400, 370, 'enerji', g.x(700, 720, 'enerjiy', g.x(1070, 1035, 'acs', 'acsy', 900, 1280), 900, 1280), 900, 1280), g.x(330, 360, 'globaly', g.x(720, 690, 'global', g.x(1010, 1045, 'enry', 'enr', 1280, 1640), 1280, 1640), 1280, 1640))))], dar: [390, 2340, dar(0)], parsel: oge })}
<section class="is"><h2>${t('İştirakler', 'Affiliates')}</h2>${istirakler.map(s => `<article id="${s.slug}"><div class="is-l">${logo(b, s)}</div><h3>${s.ad}</h3><p>${t(s.metin)}</p><p class="ince">${s.unvan}</p>${s.web ? `<a class="bag" href="${s.web}" rel="noopener">${s.web.replace('https://', '')}</a>` : ''}</article>`).join('')}</section>`;
  return sayfa(b, { baslik: t('Şirketler', 'Companies'), tanim: t('Şehremini Grup’un altı şirketi ve iki iştiraki.', 'The six companies and two affiliates of Şehremini Grup.'), govde });
}

// Her şirket sayfasında aynı bilgiyi taşıyan künye satırı
const kimlik = (b, s, ek = []) => `<section class="km"><div class="km-l">${logo(b, s)}</div>${metin(b, s.metin)}<dl>${[[b.t('Ticari unvan', 'Registered name'), s.unvan], [b.t('Kuruluş', 'Founded'), s.kurulus], ...ek].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>`;
const izS = (b, s) => iz(b, [b.t('Şirketler', 'Companies'), b.u('sirketler')], [b.t(s.ad)]);
const diger = (b, s) => {
  const { t, u } = b, k = sirketler.filter(x => x !== s), g = yolla(1400, 300), d = yolla(390, 620);
  return `<nav class="dg" aria-label="${t('Diğer şirketler', 'Other companies')}"><h2>${t('Diğer şirketler', 'Other companies')}</h2>${plan(b, { sinif: 'plan-k', genis: [1400, 300, g.x(300, 260, 'a', g.x(560, 590, 'b', g.x(870, 840, 'c', g.x(1120, 1150, 'd', 'e'))))], dar: [390, 620, d.y(210, 190, d.x(200, 185, 'a', 'b'), d.y(400, 420, d.x(190, 205, 'c', 'd'), 'e'))], baslikSeviye: 'h3',
    parsel: Object.fromEntries(k.map((x, i) => ['abcde'[i], { h: u('sirketler/' + x.slug), g: sirketGorsel[x.kisa], ad: t(x.ad), not: t(x.alan), yw: 190, yh: 70, bosluk: 26, mw: 130, mh: 66, sizes: '(min-width:1100px) 20vw, 50vw' }])) })}</nav>`;
};

// Proje: kapak beş hizmet parseline bölünür, her parsel aşağıdaki açıklamasına iner
function proje(b, s) {
  const { t, u } = b, g = yolla(1400, 900), d = yolla(390, 1060), h = s.hizmetler, isler = projeler.filter(p => p.sirket.includes('proje'));
  const gr = ['marmara-osb-1', 'emirdag-devlet-hastanesi-1', 'samsun-canik-donusum-1', 'restorasyon-2', 'etut-1'];
  const rk = { saglik: '#103840', kultur: '#3f6f78', egitim: '#84a8ad', idari: '#bcd0d3' }, dagilim = [[62000, ['Sağlık yapıları', 'Healthcare'], 'saglik'], [43000, ['Müze ve kültür', 'Museums and culture'], 'kultur'], [13500, ['Eğitim', 'Education'], 'egitim'], [13000, ['İdari yapılar', 'Administration'], 'idari']], top = 131500, sy = n => n.toLocaleString(b.dil === 'tr' ? 'tr-TR' : 'en-GB');
  return `${plan(b, { sinif: 'plan-y', genis: [1400, 900, g.y(500, 440, g.x(560, 510, 'h', g.x(1010, 1050, 's0', 's1')), g.x(430, 470, 's2', g.x(930, 900, 's3', 's4')))], dar: [390, 1060, d.y(290, 265, 'h', d.y(550, 575, 's0', d.y(800, 780, d.x(200, 185, 's1', 's2'), d.x(190, 205, 's3', 's4'))))],
    parsel: { h: { sinif: 'p-koyu', ust: true, yw: 440, yh: 300, bosluk: 46, mw: 320, mh: 190, mbosluk: 22, ic: `<h1>${t(s.ad)}</h1><span>${t(s.ozet)}</span>` }, ...Object.fromEntries(h.map((x, i) => ['s' + i, { h: '#hizmet-' + (i + 1), g: gr[i], ad: t(x.ad), yw: [380, 260, 340, 380, 340][i], yh: 80, mw: i ? 140 : 300, mh: i ? 80 : 40, oncelik: i < 2 }])) } })}
${izS(b, s)}${kimlik(b, s, [[t('Tamamlanan proje', 'Completed projects'), isler.filter(p => p.durum === 'tamam').length]])}
<section class="hz"><h2>${t('Hizmetler', 'Services')}</h2><div>${h.map((x, i) => `<article id="hizmet-${i + 1}"><h3>${t(x.ad)}</h3><ul>${x.alt.map(a => `<li>${t(a)}</li>`).join('')}</ul></article>`).join('')}</div></section>
<section class="at"><h2>${t('131.500 m² kamu yapısı tasarladık', 'We have designed 131,500 m² of public buildings')}</h2><div class="at-c" aria-hidden="true">${dagilim.map(([m, , k]) => `<i style="flex:${m};--r:${rk[k]}"></i>`).join('')}</div>
  <table><thead class="gizli"><tr><th>${t('Kullanım', 'Use')}</th><th>${t('Alan', 'Area')}</th><th>${t('Pay', 'Share')}</th></tr></thead><tbody>${dagilim.map(([m, a, k]) => `<tr><th scope="row"><i class="leke" style="--r:${rk[k]}"></i>${t(a)}</th><td>${sy(m)} m²</td><td>%${Math.round(m / top * 100)}</td></tr>`).join('').replace(/%(\d+)/g, b.dil === 'tr' ? '%$1' : '$1%')}</tbody></table></section>
<section class="ha"><div class="ha-b"><h2>${t('Çalıştığımız yerler', 'Where we have worked')}</h2><a class="bag" href="${u('projeler')}">${t('Tüm projeler', 'All projects')}</a></div>${haritaCiz(b, { liste: isler, secili: P('tokat-hal') })}</section>
<section class="cb"><div class="cb-y"><h2>${t('Tokat Aile Hizmet Binası', 'Tokat Family Services Building')}</h2><p>${t('Tasarımı solda, tamamlanan bina sağda.', 'The design on the left, the completed building on the right.')}</p><a class="bag" href="${u('projeler/tokat-aile-hizmet-binasi')}">${t('Projeyi inceleyin', 'View the project')}</a></div>${kiyas(b, P('tokat-aile-hizmet-binasi'))}</section>`;
}

// Yapı: dört hizmet, bir binanın kesitindeki dört kat
function yapi(b, s) {
  const { t, resim } = b;
  const kat = [['ic-mimari-1', ['Ofis ve mağazaların iç mekânını tasarımdan mobilyaya teslim ediyoruz.', 'We hand over offices and shops complete, from design to furniture.']], ['restorasyon-1', ['Raspa, karot ve malzeme numuneleriyle yapının özgün katmanlarını belirliyor, uygulamayı buna göre yürütüyoruz.', 'Scraping, core samples and material tests reveal the original layers, and the work follows from them.']], ['santiye-4', ['Kullanılan yapıları yeni ihtiyaca göre yeniliyoruz.', 'We renew existing buildings for new needs.']], ['santiye-1', ['Geliştirdiğimiz projelerin yapımını yüklenici olarak üstleniyoruz.', 'We build the projects we develop as the contractor.']]];
  const h = [...s.hizmetler].reverse(), g = yolla(1400, 760), d = yolla(390, 900), ic = ['ic-mimari-3', 'ic-mimari-2', 'ic-mimari-7', 'ic-mimari-5', 'ic-mimari-6'];
  return `<section class="ks-b">${izS(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p></section>
<section class="ks" data-kesit aria-label="${t('Hizmetler', 'Services')}"><div class="ks-c"><svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12 20 2h60l20 10z"/></svg>${h.map((x, i) => `<div class="ks-k${i ? '' : ' on'}">${resim(kat[i][0], { sizes: '80vw', oncelik: i < 2 })}<button type="button" aria-expanded="${!i}" aria-controls="kat-${i}">${t(x.ad)}</button><div class="ks-y" id="kat-${i}"><div><p>${t(kat[i][1])}</p>${x.alt.length ? `<ul>${x.alt.map(a => `<li>${t(a)}</li>`).join('')}</ul>` : ''}</div></div></div>`).join('')}</div><div class="ks-z" aria-hidden="true"></div></section>
${kimlik(b, s)}
<section class="ki"><h2>${t('İç mimari işlerimiz', 'Our interior work')}</h2>${plan(b, { genis: [1400, 760, g.x(300, 265, 'a', g.x(610, 640, 'b', g.x(930, 900, 'c', g.x(1160, 1190, 'd', 'e'))))], dar: [390, 900, d.y(310, 290, d.x(200, 185, 'a', 'b'), d.y(600, 620, 'c', d.x(190, 205, 'd', 'e')))], parsel: Object.fromEntries(ic.map((x, i) => ['abcde'[i], { g: x, alt: t('Anahtar teslim iç mimari işi', 'Turnkey interior project'), sizes: '(min-width:1100px) 24vw, 60vw' }])) })}</section>
<section class="gd">${projeKart(b, P('gelin-damat'), { sinif: 'pk-g2', sizes: '84vw', h: 'h2' })}</section>`;
}

// Enerji: santraller haritada, dairelerin alanı kurulu güçle orantılı
function enerji(b, s) {
  const { t, u, resim, dil } = b, sayi = x => parseFloat(x[2].replace(',', '.')), yaz = x => dil === 'tr' ? x[2] : x[2].replace(',', '.'), isler = projeler.filter(p => p.kat === 'enerji');
  return `<section class="ek">${resim('ayas-101-ges-1', { oncelik: true })}<div>${izS(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p></div></section>
${kimlik(b, s, [[t('Hizmet verilen güç', 'Capacity served'), '~700 MWe']])}
<section class="es" data-santral><h2>${t('Hizmet verdiğimiz büyük santraller', 'Major plants we have served')}</h2><div class="es-h">${zemin()}${s.tesisler.map((x, i) => { const [a, c] = yuzde(yerlestir(santral[i])); return `<i style="--x:${a}%;--y:${c}%;--h:${(sayi(x) * .105).toFixed(2)}" aria-hidden="true"><b>${yaz(x).replace(/\s*MW.*/, '')}<small> MWe</small></b></i>`; }).join('')}</div>
<ol>${s.tesisler.map(x => `<li tabindex="0"><strong>${t(x[0])}</strong><span>${yaz(x)}</span><small>${t(x[1])}, ${x[3]}</small></li>`).join('')}</ol><p class="ince">${t('İğnelerin boyu santralin gücüyle orantılıdır.', 'Pin heights are proportional to plant capacity.')}</p></section>
<section class="ad6"><h2>${t('Arsadan şebekeye altı iş', 'Six tasks from land to grid')}</h2><ol>${s.hizmetler.map(h => `<li>${t(h.ad)}</li>`).join('')}</ol></section>
<section class="ep"><div class="ha-b"><h2>${t('Enerji projeleri', 'Energy projects')}</h2><a class="bag" href="${u('projeler?kat=enerji')}">${t(`${isler.length} projenin tamamı`, `All ${isler.length} projects`)}</a></div><div class="ep-i">${['kangal-res', 'burdur-ges', 'manavgat-biyogaz', 'moran-hes'].map(x => projeKart(b, P(x), { sizes: '(min-width:1100px) 38vw, 100vw' })).join('')}</div></section>`;
}

// ACS: parsel, sanayi alanı ve bölge aynı ölçekte iç içe üç kare
function acs(b, s) {
  const { t, u, resim } = b, k = [[2200000, ['2,2 milyon m²', '2.2 million m²'], ['Marmara OSB’nin planlanan toplam alanı', 'Total planned area of Marmara OSB']], [1350000, ['1,35 milyon m²', '1.35 million m²'], ['Bölgedeki sanayi alanı', 'Industrial land in the zone']], [5000, ['5.000 m²', '5,000 m²'], ['ACS Marmara’ya ön tahsisli net parsel', 'Net plot pre-allocated to ACS Marmara']]];
  return `<section class="ac"><figure>${resim('acs-marmara-tesisi-2', { oncelik: true, alt: t('ACS Marmara tesisi, mimari proje görseli', 'ACS Marmara facility, design image') })}</figure><div>${izS(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p></div></section>
${kimlik(b, s)}
<section class="ol"><div class="ol-y"><h2>${t('Bölgenin ve parselin ölçüsü', 'The zone and the plot, to scale')}</h2><dl>${k.map(([, n, a], i) => `<div class="o${i}"><dt>${t(n)}</dt><dd>${t(a)}</dd></div>`).join('')}</dl><p class="ince">${t('Üç kare aynı ölçekte çizildi; konum göstermez.', 'The three squares share one scale; they do not show location.')}</p></div><div class="ol-k" aria-hidden="true">${k.map(([m], i) => `<i class="o${i}" style="width:${(Math.sqrt(m / k[0][0]) * 100).toFixed(2)}%"></i>`).join('')}</div></section>
<figure class="ac-g">${resim('acs-marmara-tesisi-3', { sizes: '84vw', alt: t('Tesisin havadan görünüşü, mimari proje görseli', 'Aerial view of the facility, design image') })}</figure>
<section class="ac-o"><a class="ac-oa" href="${u('projeler/marmara-osb')}" aria-label="${t('Marmara OSB projesi', 'The Marmara OSB project')}">${resim('marmara-osb-1', { sizes: '(min-width:1100px) 46vw, 100vw' })}</a><div><h2>${t('Planını bizim çizdiğimiz bölgede', 'In a zone we planned ourselves')}</h2><p>${t('Marmara OSB’nin ön fizibilitesini, zemin etüdünü ve imar planlarını grup şirketimiz Şehremini Proje hazırladı. ACS Marmara yatırımını aynı bölgede yapıyor.', 'The pre-feasibility study, geotechnical survey and zoning plans of Marmara OSB were prepared by our group company Şehremini Proje. ACS Marmara is investing in the same zone.')}</p><a class="bag" href="${u('projeler/marmara-osb')}">${t('Marmara OSB projesi', 'The Marmara OSB project')}</a></div></section>`;
}

// Global: Türkiye merkezli yerküre
function global(b, s) {
  const { t, resim } = b, a = [['Yerli üreticinin ürününü yeni ülkelere ulaştırıyoruz.', 'We bring the products of local manufacturers to new countries.'], ['Grup şirketlerinin ve iş ortaklarının ihtiyaç duyduğu ürünleri getiriyoruz.', 'We source the products our companies and partners need.'], ['Tek pazara bağlı kalmadan ihracatı farklı ülkelere yayıyoruz.', 'We spread exports across countries instead of relying on a single market.']];
  return `<section class="gb"><div>${izS(b, s)}<h1>${t('Türkiye’de üretileni dünyaya taşıyoruz', 'Taking what Turkey makes to the world')}</h1><p>${t(s.ozet)}</p></div><svg viewBox="0 0 1000 1000" aria-hidden="true"><circle cx="500" cy="500" r="498"/><path class="ag" d="${kure.ag}"/><path class="ka" d="${kure.kara}"/><path class="tr" d="${kure.tr}"/></svg></section>
${kimlik(b, s)}
<section class="gb-h"><figure>${resim('tokat-hal-5', { sizes: '(min-width:1100px) 46vw, 100vw', alt: t('Tokat Hali yükleme peronları, mimari proje görseli', 'Loading docks of Tokat market, design image') })}</figure><dl>${s.hizmetler.map((h, i) => `<div><dt>${t(h.ad)}</dt><dd>${t(a[i])}</dd></div>`).join('')}</dl></section>`;
}

// ENR: kapakta belgeler, altında iki iş kolu
function enr(b, s) {
  const { t, resim } = b, belge = surdurulebilirlik.find(x => x.slug === 'sertifikalar').belge;
  return `<section class="en" data-galeri><div>${izS(b, s)}<h1>${t('İlaçtan sağlık turizmine', 'From medicine to health tourism')}</h1><p>${t(s.ozet)}</p></div>${belge.map(x => `<figure><button type="button" data-buyut="${b.src(x.g)}" aria-label="${t('Büyüt', 'Enlarge')}: ${kacis(t(x.ad))}">${resim(x.g, { sizes: '300px', oncelik: true, alt: t(x.ad) })}</button><figcaption><strong>${t(x.ad)}</strong>${t(x.veren)}</figcaption></figure>`).join('')}</section>
${kimlik(b, s)}
<section class="en-i"><figure>${resim('enr-1', { sizes: '(min-width:1100px) 42vw, 100vw', alt: t('ENR Ecza Ticarethanesi, Çankaya', 'ENR pharmaceutical warehouse in Çankaya, Ankara') })}</figure><div><h2>${t('İlaç ve medikal', 'Medicine and medical products')}</h2><p>${t('Ecza deposu ruhsatıyla ilaç ve tıbbi ürün tedarik ediyor, ihracatı ülke mevzuatına uygun yürütüyoruz.', 'Licensed as a pharmaceutical warehouse, we supply medicine and medical products and export them in line with each country’s regulations.')}</p><ul>${s.hizmetler.map(h => `<li>${t(h.ad)}</li>`).join('')}</ul></div>
<div><h2>${t('Sağlık turizmi', 'Health tourism')}</h2><p>${t('ENR Ankara Travel Agency, A Grubu Seyahat Acentası belgesiyle ve TÜRSAB üyeliğiyle Türkiye’de tedavi olmak isteyenlere hizmet veriyor.', 'ENR Ankara Travel Agency, a licensed Group A agency and TÜRSAB member, serves people who want to be treated in Turkey.')}</p></div><figure>${resim('huyuk-devlet-hastanesi-1', { sizes: '(min-width:1100px) 42vw, 100vw', alt: t('Hüyük Devlet Hastanesi, mimari proje görseli', 'Hüyük State Hospital, design image') })}</figure></section>`;
}

const cizim = { proje, yapi, enerji, acs, global, enr };
const sirket = (b, s) => sayfa(b, { baslik: b.t(s.ad), tanim: b.t(s.ozet), govde: cizim[s.kisa](b, s) + diger(b, s), sinif: 's-' + s.kisa, kapakGorsel: sirketGorsel[s.kisa] });

export const rotalar = () => [['sirketler', dizin], ...sirketler.map(s => ['sirketler/' + s.slug, sirket, s])];
