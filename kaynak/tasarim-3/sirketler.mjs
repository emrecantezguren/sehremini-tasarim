import fs from 'node:fs';
import { sirketler, istirakler, projeler, surdurulebilirlik, kacis } from '../ortak.mjs';
import { sayfa, iz, sahne, siluet, oran, cadde, sirketGorsel, logo, metin, bag, ikon, P, S } from './iskelet.mjs';

const kure = JSON.parse(fs.readFileSync(new URL('../../ortak/veri/kure-ufuk.json', import.meta.url)));

// Dizin: altı şirket, altı ayrı gökyüzü
const bant = { proje: ['huyuk-devlet-hastanesi-2', 'sabah'], yapi: ['gelin-damat-1', 'gece'], enerji: ['enerji-5', 'ogle'], acs: ['marmara-osb-5', 'sabah'], global: ['tokat-hal-7', 'aksam'], enr: ['luleburgaz-adsm-5', 'ogle'] };
function dizin(b) {
  const { t, u } = b;
  const govde = `<section class="sd"><h1>${t('Altı şirket, tek grup', 'Six companies, one group')}</h1><p>${t('Planlamayı Şehremini Proje, yapımı Şehremini Yapı üstleniyor. Enerji, sanayi, dış ticaret ve sağlık yatırımlarını dört şirket daha yürütüyor.', 'Şehremini Proje handles planning and Şehremini Yapı construction. Four more companies run our investments in energy, industry, foreign trade and healthcare.')}</p></section>
<ul class="sb">${['proje', 'yapi', 'enerji', 'acs', 'global', 'enr'].map(S).map((s, i) => { const [g, gok] = bant[s.kisa]; return `<li><a class="gok-${gok}${i < 2 ? ' sb-b' : ''}${i % 2 ? ' sb-s' : ''}" href="${u('sirketler/' + s.slug)}"><span class="sb-y"><small>${t(s.alan)}</small><h2>${t(s.ad)}</h2><span>${t(s.ozet)}</span><em>${t('Şirketi tanıyın', 'Meet the company')}</em></span><span class="sb-g">${siluet(b, g, { sizes: '(min-width:900px) 64vw, 100vw', oncelik: !i })}</span></a></li>`; }).join('')}</ul>
<section class="is"><h2>${t('İştirakler', 'Affiliates')}</h2>${istirakler.map(s => `<article id="${s.slug}"><div class="is-l">${logo(b, s)}</div><h3>${s.ad}</h3><p>${t(s.metin)}</p><p class="ince">${s.unvan}</p>${s.web ? `<a class="bag" href="${s.web}" rel="noopener">${s.web.replace('https://', '')}</a>` : ''}</article>`).join('')}</section>`;
  return sayfa(b, { baslik: t('Şirketler', 'Companies'), tanim: t('Şehremini Grup’un altı şirketi ve iki iştiraki.', 'The six companies and two affiliates of Şehremini Grup.'), govde });
}

// Künye: logo, kısa tanıtım ve resmî bilgiler
const kimlik = (b, s, ek = []) => `<section class="km"><div class="km-l">${logo(b, s)}</div>${metin(b, s.metin)}<dl>${[[b.t('Ticari unvan', 'Registered name'), s.unvan], [b.t('Kuruluş', 'Founded'), s.kurulus], ...ek].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>`;
const izS = (b, s) => iz(b, [b.t('Şirketler', 'Companies'), b.u('sirketler')], [b.t(s.ad)]);
const diger = (b, s) => `<nav class="sr" aria-label="${b.t('Diğer şirketler', 'Other companies')}"><h2>${b.t('Diğer şirketler', 'Other companies')}</h2><ul>${sirketler.filter(x => x !== s).map(x => `<li><a href="${b.u('sirketler/' + x.slug)}"><span>${b.t(x.alan)}</span><strong>${b.t(x.ad)}</strong></a></li>`).join('')}</ul></nav>`;

// Proje: hizmet listesi görseli değiştirir, alanlar zemine basan dört kule olur
function proje(b, s) {
  const { t, u, resim, dil } = b, isler = projeler.filter(p => p.sirket.includes('proje'));
  const gr = ['elbistan-seker-fabrikasi-2', 'aybu-yasam-merkezi-1', 'samsun-canik-donusum-1', 'restorasyon-2', 'etut-1'], sy = n => n.toLocaleString(dil === 'tr' ? 'tr-TR' : 'en-GB');
  const alan = [[62000, ['Sağlık yapıları', 'Healthcare'], 'huyuk-devlet-hastanesi-3'], [43000, ['Müze ve kültür', 'Museums and culture'], 'silifke-kalesi-3'], [13500, ['Eğitim', 'Education'], 'aybu-yasam-merkezi-4'], [13000, ['İdari yapılar', 'Administration'], 'tokat-aile-hizmet-binasi-3']];
  return `${sahne(b, { g: 'pazarcik-devlet-hastanesi-1', gok: 'sabah', cek: .13, mw: 1.75, mx: .2, yan: 'sag', alt: t('Pazarcık Devlet Hastanesi, mimari proje görseli', 'Pazarcık State Hospital, design image'), ic: `${izS(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p>` })}
${kimlik(b, s, [[t('Tamamlanan proje', 'Completed projects'), isler.filter(p => p.durum === 'tamam').length]])}
<section class="hz" data-hizmet><h2>${t('Hizmetler', 'Services')}</h2><div class="hz-g">${gr.map((g, i) => `<figure class="${i ? '' : 'on'}">${resim(g, { sizes: '(min-width:900px) 44vw, 100vw', odak: i ? '' : '100% 50%' })}</figure>`).join('')}</div><ul>${s.hizmetler.map((x, i) => `<li${i ? '' : ' class="on"'}><button type="button" aria-expanded="${!i}" aria-controls="hz-${i}"><h3>${t(x.ad)}</h3></button><div id="hz-${i}"><ul>${x.alt.map(a => `<li>${t(a)}</li>`).join('')}</ul></div></li>`).join('')}</ul></section>
<section class="kl gok-ogle"><h2>${t('131.500 m² kamu yapısı tasarladık', 'We have designed 131,500 m² of public buildings')}</h2><dl>${alan.map(([m, a, g]) => `<div style="--p:${(m / 62000).toFixed(3)}"><dt>${t(a)}</dt><dd>${sy(m)} m²</dd><i>${resim(g, { sizes: '(min-width:900px) 24vw, 50vw' })}</i></div>`).join('')}</dl></section>
${cadde(b, ['tokat-aile-hizmet-binasi', 'silifke-kalesi', 'emirdag-devlet-hastanesi', 'mandarin-oriental-bodrum', 'tokat-hal', 'rtuk-istanbul', 'samsun-canik-donusum', 'luleburgaz-adsm'].map(P), { baslik: t('Tasarladığımız yerler', 'Places we have designed'), link: bag(u('projeler'), t('Tüm projeler', 'All projects')) })}`;
}

// Yapı: gece cephesi; ham inşaat ile bitmiş mekân aynı karede yer değiştirir
function yapi(b, s) {
  const { t, u, resim } = b;
  const kat = [['santiye-1', ['Geliştirdiğimiz projelerin yapımını yüklenici olarak üstleniyoruz.', 'We build the projects we develop as the contractor.']], ['santiye-4', ['Kullanılan yapıları yeni ihtiyaca göre yeniliyoruz.', 'We renew existing buildings for new needs.']], ['restorasyon-1', ['Raspa, karot ve malzeme numuneleriyle yapının özgün katmanlarını belirliyor, uygulamayı buna göre yürütüyoruz.', 'Scraping, core samples and material tests reveal the original layers, and the work follows from them.']], ['ic-mimari-4', ['Ofis ve mağazaların iç mekânını tasarımdan mobilyaya teslim ediyoruz.', 'We hand over offices and shops complete, from design to furniture.']]];
  const ic = ['ic-mimari-2', 'ic-mimari-7', 'ic-mimari-5', 'ic-mimari-6', 'ic-mimari-3'];
  return `${sahne(b, { g: 'gelin-damat-1', gok: 'gece', cek: .01, mw: 1.7, mx: .12, alt: t('Gelin Damat Düğün ve Davet Salonu, mimari proje görseli', 'Gelin Damat wedding and event hall, design image'), ic: `${izS(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p>` })}
${kimlik(b, s)}
<section class="ya"><h2>${t('Dört iş kolu', 'Four lines of work')}</h2><ul>${s.hizmetler.map((x, i) => `<li><figure>${resim(kat[i][0], { sizes: '(min-width:900px) 24vw, 100vw' })}</figure><h3>${t(x.ad)}</h3><p>${t(kat[i][1])}</p></li>`).join('')}</ul></section>
<section class="im gok-aksam" data-galeri><div class="im-y"><h2>${t('Anahtar teslim iç mekânlar', 'Turnkey interiors')}</h2><ul>${s.hizmetler[3].alt.map(a => `<li>${t(a)}</li>`).join('')}</ul></div><div class="im-g">${ic.map((g, i) => `<button type="button" style="--b:${[.8, 1, .66, .9, .74][i]}" data-buyut="${b.src(g)}" aria-label="${t('Görseli büyüt', 'Enlarge image')} ${i + 1}">${resim(g, { sizes: '(min-width:900px) 20vw, 46vw', alt: t('Anahtar teslim iç mimari işi', 'Turnkey interior project') })}</button>`).join('')}</div></section>
<section class="gd yer"><figure>${resim('gelin-damat-2', { sizes: '(min-width:900px) 62vw, 100vw', alt: t('Gelin Damat Düğün ve Davet Salonu, iç mekân', 'Gelin Damat wedding hall, interior') })}</figure><div><h2>${t(P('gelin-damat').ad)}</h2><p>${P('gelin-damat').metin[b.i][0]}</p>${bag(u('projeler/gelin-damat'), t('Projeyi inceleyin', 'View the project'))}</div></section>`;
}

// Enerji: rakam ufukta durur; santraller, gücüyle orantılı güneşler olarak doğar
function enerji(b, s) {
  const { t, u, dil } = b, sayi = x => parseFloat(x[2].replace(',', '.')), yaz = x => dil === 'tr' ? x[2] : x[2].replace(',', '.'), isler = projeler.filter(p => p.kat === 'enerji');
  return `<section class="en gok-ogle"><div class="en-y">${izS(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p></div><div class="an-eg"><span aria-hidden="true">700</span>${siluet(b, 'enerji-5', { oncelik: true, sizes: '(min-width:900px) 100vw, 160vw', alt: t('Rüzgâr türbinleri', 'Wind turbines') })}</div></section>
${kimlik(b, s, [[t('Hizmet verilen güç', 'Capacity served'), '~700 MWe']])}
<section class="gn gok-aksam"><h2>${t('Hizmet verdiğimiz büyük santraller', 'Major plants we have served')}</h2><ol>${s.tesisler.map(x => `<li style="--c:${Math.sqrt(sayi(x) / 128).toFixed(3)}"><i aria-hidden="true"></i><b>${yaz(x)}</b><strong>${t(x[0])}</strong><span>${t(x[1])}, ${x[3]}</span></li>`).join('')}</ol><p class="ince">${t('Güneşlerin alanı santralin gücüyle orantılıdır.', 'The area of each sun is proportional to plant capacity.')}</p></section>
<section class="ad"><h2>${t('Arsadan şebekeye altı iş', 'Six tasks from land to grid')}</h2><ol>${s.hizmetler.map((h, i) => `<li style="--i:${i}">${t(h.ad)}</li>`).join('')}</ol></section>
${cadde(b, ['burdur-ges', 'ayas-101-ges', 'kangal-res', 'manavgat-biyogaz', 'moran-hes', 'igne-ges'].map(P), { baslik: t('Enerji projeleri', 'Energy projects'), gok: 'ogle', link: bag(u('projeler?kat=enerji'), t(`${isler.length} projenin tamamı`, `All ${isler.length} projects`)) })}`;
}

// ACS: tesis cephesi zeminde; bölge ile parsel aynı ölçekte üç çizgi
function acs(b, s) {
  const { t, u, resim } = b, k = [[2200000, ['2,2 milyon m²', '2.2 million m²'], ['Marmara OSB’nin planlanan toplam alanı', 'Total planned area of Marmara OSB']], [1350000, ['1,35 milyon m²', '1.35 million m²'], ['Bölgedeki sanayi alanı', 'Industrial land in the zone']], [5000, ['5.000 m²', '5,000 m²'], ['ACS Marmara’ya ön tahsisli net parsel', 'Net plot pre-allocated to ACS Marmara']]];
  return `<section class="ac gok-sabah"><div>${izS(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p></div><figure>${resim('acs-marmara-tesisi-1', { oncelik: true, alt: t('ACS Marmara tesisi ön cephesi, mimari proje görseli', 'Front of the ACS Marmara facility, design image') })}</figure></section>
${kimlik(b, s)}
<section class="ol"><h2>${t('Bölge ve parsel, aynı ölçekte', 'The zone and the plot at the same scale')}</h2><dl>${k.map(([m, n, a]) => `<div style="--p:${(m / 2200000 * 100).toFixed(3)}%"><dt>${t(n)}</dt><dd>${t(a)}</dd></div>`).join('')}</dl></section>
<section class="ao gok-ogle"><div><h2>${t('Planını bizim çizdiğimiz bölgede', 'In a zone we planned ourselves')}</h2><p>${t('Marmara OSB’nin ön fizibilitesini, zemin etüdünü ve imar planlarını grup şirketimiz Şehremini Proje hazırladı. ACS Marmara yatırımını aynı bölgede yapıyor.', 'The pre-feasibility study, geotechnical survey and zoning plans of Marmara OSB were prepared by our group company Şehremini Proje. ACS Marmara is investing in the same zone.')}</p>${bag(u('projeler/marmara-osb'), t('Marmara OSB projesi', 'The Marmara OSB project'))}</div>${siluet(b, 'marmara-osb-5', { sizes: '(min-width:900px) 100vw, 200vw', alt: t('Marmara OSB girişi, mimari proje görseli', 'Entrance of Marmara OSB, design image') })}</section>`;
}

// Global: ufuk, dünyanın eğrisi olur
function global(b, s) {
  const { t, resim } = b, a = [['Yerli üreticinin ürününü yeni ülkelere ulaştırıyoruz.', 'We bring the products of local manufacturers to new countries.'], ['Grup şirketlerinin ve iş ortaklarının ihtiyaç duyduğu ürünleri getiriyoruz.', 'We source the products our companies and partners need.'], ['Tek pazara bağlı kalmadan ihracatı farklı ülkelere yayıyoruz.', 'We spread exports across countries instead of relying on a single market.']];
  return `<section class="gb gok-aksam"><div>${izS(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p></div><svg viewBox="0 0 1000 1000" aria-hidden="true"><circle cx="500" cy="500" r="498"/><path class="ag" d="${kure.ag}"/><path class="ka" d="${kure.kara}"/><path class="tr" d="${kure.tr}"/></svg></section>
${kimlik(b, s)}
<section class="gl"><figure>${resim('tokat-hal-5', { sizes: '(min-width:900px) 60vw, 100vw', alt: t('Tokat Hali yükleme peronları, mimari proje görseli', 'Loading docks of Tokat market, design image') })}</figure><dl>${s.hizmetler.map((h, i) => `<div><dt>${t(h.ad)}</dt><dd>${t(a[i])}</dd></div>`).join('')}</dl></section>`;
}

// ENR: iki iş kolu yan yana iki cephe; altında belgeler rafta durur
function enr(b, s) {
  const { t, resim } = b, belge = surdurulebilirlik.find(x => x.slug === 'sertifikalar').belge;
  return `<section class="er gok-sabah"><div>${izS(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p></div></section>
<section class="er-i"><article class="gok-sabah"><figure>${resim('enr-1', { sizes: '(min-width:900px) 50vw, 100vw', oncelik: true, alt: t('ENR Ecza Ticarethanesi, Çankaya', 'ENR pharmaceutical warehouse in Çankaya, Ankara') })}</figure><div class="yer"><h2>${t('İlaç ve medikal', 'Medicine and medical products')}</h2><p>${t('Ecza deposu ruhsatıyla ilaç ve tıbbi ürün tedarik ediyor, ihracatı ülke mevzuatına uygun yürütüyoruz.', 'Licensed as a pharmaceutical warehouse, we supply medicine and medical products and export them in line with each country’s regulations.')}</p><ul>${s.hizmetler.map(h => `<li>${t(h.ad)}</li>`).join('')}</ul></div></article>
<article class="gok-ogle"><figure class="er-s">${siluet(b, 'luleburgaz-adsm-5', { sizes: '(min-width:900px) 50vw, 100vw', oncelik: true, alt: t('Lüleburgaz Ağız ve Diş Sağlığı Merkezi, mimari proje görseli', 'Lüleburgaz dental health centre, design image') })}</figure><div class="yer"><h2>${t('Sağlık turizmi', 'Health tourism')}</h2><p>${t('ENR Ankara Travel Agency, A Grubu Seyahat Acentası belgesiyle ve TÜRSAB üyeliğiyle Türkiye’de tedavi olmak isteyenlere hizmet veriyor.', 'ENR Ankara Travel Agency, a licensed Group A agency and TÜRSAB member, serves people who want to be treated in Turkey.')}</p></div></article></section>
${kimlik(b, s)}
<section class="raf gok-aksam" data-galeri><h2>${t('Belgelerimiz', 'Our licences')}</h2><ul>${belge.map(x => `<li><button type="button" data-buyut="${b.src(x.g)}" aria-label="${t('Büyüt', 'Enlarge')}: ${kacis(t(x.ad))}">${resim(x.g, { sizes: '300px', alt: t(x.ad) })}</button><p><strong>${t(x.ad)}</strong>${t(x.veren)}</p></li>`).join('')}</ul></section>`;
}

const cizim = { proje, yapi, enerji, acs, global, enr };
const sirket = (b, s) => sayfa(b, { baslik: b.t(s.ad), tanim: b.t(s.ozet), govde: cizim[s.kisa](b, s) + diger(b, s), sinif: 's-' + s.kisa, kapakGorsel: sirketGorsel[s.kisa] });

export const rotalar = () => [['sirketler', dizin], ...sirketler.map(s => ['sirketler/' + s.slug, sirket, s])];
