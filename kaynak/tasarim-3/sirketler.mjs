import fs from 'node:fs';
import { sirketler, istirakler, projeler, surdurulebilirlik, kacis } from '../ortak.mjs';
import { sayfa, kapak, giris, buyuyen, kare, buyut, serit, raf, kunye, digerleri, sirketGorsel, sirketKutu, logo, metin, bag, bas, ikon, P, S } from './iskelet.mjs';

const kure = JSON.parse(fs.readFileSync(new URL('../../ortak/veri/kure-genis.json', import.meta.url)));

// Dizin: altı şirket ürün rafı gibi yan yana; altında hangi iş için kime gidileceği
function dizin(b) {
  const { t, u } = b;
  const is = [
    ['proje', ['Hastane, okul ya da idari bina tasarlatmak', 'Designing a hospital, school or office building']], ['proje', ['İmar planı hazırlatmak ya da değiştirmek', 'Preparing or amending a zoning plan']], ['proje', ['Kentsel dönüşüm projesi yürütmek', 'Running an urban renewal project']],
    ['yapi', ['Bina yaptırmak ya da yenilemek', 'Building or renovating']], ['yapi', ['Tarihi yapıyı restore ettirmek', 'Restoring a historic building']], ['yapi', ['Ofis ya da mağazayı anahtar teslim döşetmek', 'Fitting out an office or shop, turnkey']],
    ['enerji', ['Güneş, rüzgâr, su ya da biyogaz santrali kurmak', 'Setting up a solar, wind, hydro or biogas plant']], ['global', ['İhracat ya da ithalat yapmak', 'Exporting or importing']], ['enr', ['İlaç ve medikal ürün tedarik etmek', 'Sourcing medicine and medical products']], ['enr', ['Tedavi için Türkiye’ye gelmek', 'Coming to Turkey for treatment']],
  ];
  const govde = `${giris(t('Altı şirket, altı uzmanlık', 'Six companies, six fields'), t('Planlamayı Şehremini Proje, yapımı Şehremini Yapı üstleniyor. Enerji, sanayi, dış ticaret ve sağlık yatırımlarını dört şirket daha yürütüyor.', 'Şehremini Proje handles planning and Şehremini Yapı construction. Four more companies run our investments in energy, industry, foreign trade and healthcare.'))}
<ul class="sl">${sirketler.map((s, i) => `<li><a href="${u('sirketler/' + s.slug)}">${kare(b, sirketGorsel[s.kisa], { v: 30, m: 92, oncelik: i < 3 })}<h2>${t(s.ad)}</h2><p class="sl-a">${t(s.alan)}</p><p>${t(s.ozet)}</p><dl><div><dt>${t('Kuruluş', 'Founded')}</dt><dd>${s.kurulus.slice(-4)}</dd></div></dl><span class="bag">${t('Şirketi tanıyın', 'Meet the company')}${ikon.sag}</span></a></li>`).join('')}</ul>
<section class="ban">${bas(t('Kiminle çalışacağınızı bulun', 'Find the right company'))}<ul class="kb">${is.map(([s, a]) => `<li><a href="${u('sirketler/' + S(s).slug)}"><span>${t(a)}</span><strong>${t(S(s).ad)}${ikon.sag}</strong></a></li>`).join('')}</ul></section>
<section class="bl bl-s">${bas(t('İştirakler', 'Affiliates'))}<div class="isk">${istirakler.map(s => `<article id="${s.slug}"><div class="isk-l">${logo(b, s)}</div><h3>${s.ad}</h3><p>${t(s.metin)}</p><p class="ince">${s.unvan}</p>${s.web ? `<a class="bag" href="${s.web}" rel="noopener">${s.web.replace('https://www.', '')}${ikon.sag}</a>` : ''}</article>`).join('')}</div></section>`;
  return sayfa(b, { baslik: t('Şirketler', 'Companies'), tanim: t('Şehremini Grup’un altı şirketi ve iki iştiraki.', 'The six companies and two affiliates of Şehremini Grup.'), govde, iz: [[t('Şirketler', 'Companies')]] });
}

const kimlik = (b, s, ek = []) => kunye(b, [[b.t('Ticari unvan', 'Registered name'), s.unvan], [b.t('Kuruluş', 'Founded'), s.kurulus], ...ek]);
const tanit = (b, s, sinif = '') => `<section class="mt ${sinif}"><div class="mt-l">${logo(b, s)}</div>${metin(b, s.metin)}</section>`;
const tum = b => bag(b.u('projeler'), b.t('Tüm projeler', 'All projects'));

// Proje: büyüyen görsel, açılan hizmet listesi, kamu yapılarının dağılımı
function proje(b, s) {
  const { t } = b, isler = projeler.filter(p => p.sirket.includes('proje')), g = ['elbistan-seker-fabrikasi-2', 'aybu-yasam-merkezi-2', 'samsun-canik-donusum-6', 'restorasyon-2', 'etut-1'];
  const alan = [['62.000', '62,000', ['Sağlık yapıları', 'Healthcare'], 'emirdag-devlet-hastanesi-5'], ['43.000', '43,000', ['Müze yapıları', 'Museums'], 'silifke-kalesi-4'], ['13.500', '13,500', ['Eğitim yapıları', 'Education'], 'aybu-yasam-merkezi-3'], ['13.000', '13,000', ['İdari binalar', 'Administration'], 'tokat-aile-hizmet-binasi-3']];
  return { tema: 'acik', l: [['hizmetler', t('Hizmetler', 'Services')], ['projeler', t('Projeler', 'Projects')], ['kunye', t('Künye', 'Details')]], govde: `${giris(t(s.ad), t(s.ozet), `<a class="dz" href="#hizmetler">${t('Hizmetleri görün', 'See the services')}</a>`)}
${buyuyen(b, 'huyuk-devlet-hastanesi-1', '50% 55%', t('Hüyük Devlet Hastanesi, mimari proje görseli', 'Hüyük State Hospital, design image'))}
${tanit(b, s)}
<section class="ban" id="hizmetler">${bas(t('Beş hizmet, tek ekip', 'Five services, one team'))}<div class="hz" data-hizmet><ul>${s.hizmetler.map((x, i) => `<li${i === 1 ? ' class="on"' : ''}><button type="button" aria-expanded="${i === 1}" aria-controls="hz-${i}">${ikon.arti}<span>${t(x.ad)}</span></button><div id="hz-${i}"><div><h3>${t(x.ad)}</h3><ul>${x.alt.map(a => `<li>${t(a)}</li>`).join('')}</ul></div></div></li>`).join('')}</ul><div class="hz-g">${g.map((x, i) => kare(b, x, { v: 46, m: 92, sinif: i === 1 ? 'on' : '', alt: t(s.hizmetler[i].ad) })).join('')}</div></div></section>
<section class="bl">${bas(t('131.500 m² kamu yapısı tasarladık', 'We have designed 131,500 m² of public buildings'))}<ul class="al4">${alan.map(([m, e, a, x]) => `<li>${kare(b, x, { v: 24, m: 46 })}<strong>${t(m, e)} m²</strong><span>${t(a)}</span></li>`).join('')}</ul></section>
${raf(b, ['rtuk-istanbul', 'pazarcik-devlet-hastanesi', 'huyuk-devlet-hastanesi', 'tokat-aile-hizmet-binasi', 'silifke-kalesi', 'luleburgaz-adsm', 'tokat-hal', 'samsun-canik-donusum'].map(P), { baslik: t('Projelerinden seçmeler', 'Selected projects'), link: tum(b), id: 'projeler' })}
${kimlik(b, s, [[t('Tamamlanan proje', 'Completed projects'), isler.filter(p => p.durum === 'tamam').length]])}` };
}

// Yapı: siyah zemin, dört iş kolu dört büyük karede, iç mekânlar yana kayar
function yapi(b, s) {
  const { t, u } = b;
  const kol = [['santiye-1', ['Geliştirdiğimiz projelerin yapımını yüklenici olarak üstleniyoruz.', 'We build the projects we develop as the contractor.']], ['santiye-4', ['Kullanılan yapıları yeni ihtiyaca göre yeniliyoruz.', 'We renew existing buildings for new needs.']], ['restorasyon-1', ['Raspa, karot ve malzeme numuneleriyle yapının özgün katmanlarını belirliyor, uygulamayı buna göre yürütüyoruz.', 'Scraping, core samples and material tests reveal the original layers, and the work follows from them.']], ['ic-mimari-4', ['Ofis ve mağazaların iç mekânını tasarımdan mobilyaya teslim ediyoruz.', 'We hand over offices and shops complete, from design to furniture.']]];
  const ic = ['ic-mimari-2', 'ic-mimari-3', 'ic-mimari-6', 'ic-mimari-7', 'ic-mimari-5', 'ic-mimari-1'];
  return { tema: 'koyu', l: [['hizmetler', t('İş kolları', 'Lines of work')], ['ic-mekan', t('İç mekânlar', 'Interiors')], ['kunye', t('Künye', 'Details')]], govde: `${kapak(b, 'ic-mimari-1', { h1: t(s.ad), alt2: t(s.ozet), odak: '50% 70%', alt: t('Anahtar teslim toplantı odası', 'Turnkey meeting room') })}
${tanit(b, s)}
<section class="bl" id="hizmetler">${bas(t('Dört iş kolu', 'Four lines of work'))}<ul class="ga kol">${s.hizmetler.map((x, i) => `<li>${kare(b, kol[i][0], { v: 50, m: 94 })}<div><h3>${t(x.ad)}</h3><p>${t(kol[i][1])}</p></div></li>`).join('')}</ul></section>
<section class="bl" id="ic-mekan" data-galeri>${bas(t('Anahtar teslim iç mekânlar', 'Turnkey interiors'))}${serit(b, ic.map((g, i) => `<li>${buyut(b, g, i + 1, t('Anahtar teslim iç mimari işi', 'Turnkey interior project'), { v: 32, m: 80 })}</li>`).join(''), { geri: t('Önceki görseller', 'Previous images'), ileri: t('Sonraki görseller', 'Next images') })}<p class="liste">${s.hizmetler[3].alt.map(a => t(a)).join(', ')}.</p></section>
<section class="bl"><div class="iki">${kare(b, 'gelin-damat-2', { v: 42, m: 92, alt: t('Gelin Damat Düğün ve Davet Salonu, iç mekân', 'Gelin Damat wedding hall, interior') })}<div><h2>${t(P('gelin-damat').ad)}</h2><p>${P('gelin-damat').metin[b.i][0]}</p>${bag(u('projeler/gelin-damat'), t('Projeyi inceleyin', 'View the project'))}</div></div></section>
${kimlik(b, s)}` };
}

// Enerji: rakam fotoğrafın kendisinden kesilir; santraller gücüne göre uzayan satırlar
function enerji(b, s) {
  const { t, u, dil } = b, sayi = x => parseFloat(x[2].replace(',', '.')), yaz = x => dil === 'tr' ? x[2] : x[2].replace(',', '.'), isler = projeler.filter(p => p.kat === 'enerji');
  return { tema: 'acik', l: [['santraller', t('Santraller', 'Plants')], ['hizmetler', t('Hizmetler', 'Services')], ['projeler', t('Projeler', 'Projects')], ['kunye', t('Künye', 'Details')]], govde: `${kapak(b, 'enerji-5', { h1: t(s.ad), alt2: t(s.ozet), acik: true, odak: '30% 100%', alt: t('Yeşil ovada rüzgâr türbinleri', 'Wind turbines on a green plain') })}
${tanit(b, s)}
<section class="en-r"><p><strong style="background-image:linear-gradient(rgb(0 0 0/.26),rgb(0 0 0/.26)),url(${b.src('enerji-6')})">~700 MWe</strong><span>${t('gücünde enerji yatırımına hizmet verdik', 'of energy investment served to date')}</span></p></section>
<section class="ko en-t" id="santraller">${bas(t('Hizmet verdiğimiz büyük santraller', 'Major plants we have served'))}<ol>${[...s.tesisler].sort((x, y) => sayi(y) - sayi(x)).map(x => `<li style="--p:${(sayi(x) / 128).toFixed(3)}"><b>${yaz(x).split(' ')[0]}<small>${yaz(x).split(' ')[1]}</small></b><div><strong>${t(x[0])}</strong><span>${t(x[1])}, ${x[3]}</span></div><i aria-hidden="true"></i></li>`).join('')}</ol></section>
<section class="ban" id="hizmetler" style="margin-top:0"><div class="rs"><div class="rs-b"><h2>${t('Arsadan şebekeye altı iş', 'Six tasks from land to grid')}</h2></div><ol class="rq rq-c rq-n">${s.hizmetler.map((h, i) => `<li><b aria-hidden="true">${String(i + 1).padStart(2, '0')}</b><span>${t(h.ad)}</span></li>`).join('')}</ol></div></section>
${raf(b, ['burdur-ges', 'ayas-101-ges', 'ayas-120-ges', 'kangal-res', 'igne-ges', 'manavgat-biyogaz', 'moran-hes'].map(P), { baslik: t('Enerji projeleri', 'Energy projects'), id: 'projeler', link: bag(u('projeler?kat=enerji'), t(`${isler.length} projenin tamamı`, `All ${isler.length} projects`)) })}
${kimlik(b, s, [[t('Hizmet verilen güç', 'Capacity served'), '~700 MWe']])}` };
}

// ACS: bölge, sanayi alanı ve parsel iç içe üç kare; alanları gerçek oranında
function acs(b, s) {
  const { t, u } = b;
  return { tema: 'acik', l: [['olcek', t('Parsel', 'The plot')], ['tesis', t('Tesis', 'The facility')], ['kunye', t('Künye', 'Details')]], govde: `${giris(t(s.ad), t(s.ozet))}
${buyuyen(b, 'acs-marmara-tesisi-2', '60% 50%', t('ACS Marmara üretim tesisi, mimari proje görseli', 'ACS Marmara production facility, design image'))}
${tanit(b, s)}
<section class="ban" id="olcek"><div class="iki"><div class="ol" aria-hidden="true"><i><i></i><i></i></i></div><div><h2>${t('Bölge ve parsel, aynı ölçekte', 'The zone and the plot at the same scale')}</h2><dl class="ol-l"><div><dt>${t('2,2 milyon m²', '2.2 million m²')}</dt><dd>${t('Marmara OSB’nin planlanan toplam alanı', 'Total planned area of Marmara OSB')}</dd></div><div><dt>${t('1,35 milyon m²', '1.35 million m²')}</dt><dd>${t('Bölgedeki sanayi alanı', 'Industrial land in the zone')}</dd></div><div><dt>${t('5.000 m²', '5,000 m²')}</dt><dd>${t('ACS Marmara’ya ön tahsisli net parsel', 'Net plot pre-allocated to ACS Marmara')}</dd></div></dl></div></div></section>
<section class="bl" id="tesis" data-galeri>${bas(t('Planlanan tesis', 'The planned facility'), bag(u('projeler/acs-marmara-tesisi'), t('Projeyi inceleyin', 'View the project')))}<div class="ga">${['acs-marmara-tesisi-3', 'acs-marmara-tesisi-1'].map((g, i) => buyut(b, g, i + 1, t('ACS Marmara tesisi, mimari proje görseli', 'ACS Marmara facility, design image'), { v: 50, m: 94 })).join('')}</div></section>
<section class="bl"><div class="iki iki-t">${kare(b, 'marmara-osb-1', { v: 42, m: 92, alt: t('Marmara OSB yönetim binası, mimari proje görseli', 'Marmara OSB administration building, design image') })}<div><h2>${t('Planını bizim çizdiğimiz bölgede', 'In a zone we planned ourselves')}</h2><p>${t('Marmara OSB’nin ön fizibilitesini, zemin etüdünü ve imar planlarını grup şirketimiz Şehremini Proje hazırladı. ACS Marmara yatırımını aynı bölgede yapıyor.', 'The pre-feasibility study, geotechnical survey and zoning plans of Marmara OSB were prepared by our group company Şehremini Proje. ACS Marmara is investing in the same zone.')}</p>${bag(u('projeler/marmara-osb'), t('Marmara OSB projesi', 'The Marmara OSB project'))}</div></div></section>
${kimlik(b, s)}` };
}

// Global: siyahta beyaz çizgi küre, altında üç iş tek sütunda
function global(b, s) {
  const { t } = b, a = [['Yerli üreticinin ürününü yeni ülkelere ulaştırıyoruz.', 'We bring the products of local manufacturers to new countries.'], ['Grup şirketlerinin ve iş ortaklarının ihtiyaç duyduğu ürünleri getiriyoruz.', 'We source the products our companies and partners need.'], ['Tek pazara bağlı kalmadan ihracatı farklı ülkelere yayıyoruz.', 'We spread exports across countries instead of relying on a single market.']];
  return { tema: 'koyu', l: [['hizmetler', t('Hizmetler', 'Services')], ['kunye', t('Künye', 'Details')]], govde: `<section class="gb ko" data-kay><div class="kh-y"><h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p></div><svg viewBox="0 0 1000 1000" role="img" aria-label="${t('Türkiye’nin işaretlendiği dünya küresi', 'Globe with Turkey highlighted')}"><circle cx="500" cy="500" r="498"/><path class="ag" d="${kure.ag}"/><path class="ka" d="${kure.kara}"/><path class="tr" d="${kure.tr}"/></svg></section>
${tanit(b, s)}
<section class="bl" id="hizmetler"><dl class="gl">${s.hizmetler.map((h, i) => `<div><dt>${t(h.ad)}</dt><dd>${t(a[i])}</dd></div>`).join('')}</dl></section>
<section class="bl"><div class="ga">${kare(b, 'tokat-hal-6', { v: 50, m: 94, alt: t('Tokat Hali soğuk depo, mimari proje görseli', 'Cold storage of Tokat market, design image') })}${kare(b, 'tokat-hal-5', { v: 50, m: 94, alt: t('Tokat Hali yükleme peronları, mimari proje görseli', 'Loading docks of Tokat market, design image') })}</div></section>
${kimlik(b, s)}` };
}

// ENR: iki iş kolu iki büyük kare, belgeler aynı kare çerçevede
function enr(b, s) {
  const { t } = b, belge = surdurulebilirlik.find(x => x.slug === 'sertifikalar').belge;
  return { tema: 'acik', l: [['hizmetler', t('Hizmetler', 'Services')], ['belgeler', t('Belgeler', 'Licences')], ['kunye', t('Künye', 'Details')]], govde: `${giris(t(s.ad), t(s.ozet))}
<section class="dk dk-e"><article>${kare(b, 'enr-1', { odak: '50% 100%', oncelik: true, alt: t('ENR Ecza Ticarethanesi, Çankaya', 'ENR pharmaceutical warehouse in Çankaya, Ankara') })}<div><h2>${t('İlaç ve medikal', 'Medicine and medical')}</h2><p>${t('Ecza deposu ruhsatıyla ilaç ve tıbbi ürün tedarik ediyoruz.', 'We supply medicine and medical products under a pharmaceutical warehouse licence.')}</p></div></article><article>${kare(b, 'luleburgaz-adsm-1', { odak: '50% 100%', oncelik: true, alt: t('Lüleburgaz Ağız ve Diş Sağlığı Merkezi, mimari proje görseli', 'Lüleburgaz dental health centre, design image') })}<div><h2>${t('Sağlık turizmi', 'Health tourism')}</h2><p>${t('A Grubu Seyahat Acentası olarak Türkiye’de tedavi olmak isteyenlere hizmet veriyoruz.', 'As a licensed Group A travel agency we serve people who want to be treated in Turkey.')}</p></div></article></section>
${tanit(b, s)}
<section class="bl" id="hizmetler">${bas(t('Çalışma ilkelerimiz', 'How we work'))}<ol class="rq rq-g">${s.hizmetler.map((h, i) => `<li><b aria-hidden="true">${i + 1}</b><span>${t(h.ad)}</span></li>`).join('')}</ol></section>
<section class="bl" id="belgeler" data-galeri>${bas(t('Belgelerimiz', 'Our licences'))}${belgeler(b, belge)}</section>
${kimlik(b, s)}` };
}
export const belgeler = (b, l) => `<ul class="blg">${l.map((x, i) => `<li>${buyut(b, x.g, i + 1, b.t(x.ad), { v: 42, m: 92, odak: '50% 0%', sinif: 'blg-k' })}<h3>${b.t(x.ad)}</h3><p>${x.kim}</p><p class="ince">${b.t(x.veren)}</p></li>`).join('')}</ul>`;

const cizim = { proje, yapi, enerji, acs, global, enr };
function sirket(b, s) {
  const { t, u } = b, { tema, l, govde } = cizim[s.kisa](b, s);
  return sayfa(b, { baslik: t(s.ad), tanim: t(s.ozet), tema, sinif: 's-' + s.kisa, kapakGorsel: sirketGorsel[s.kisa], iz: [[t('Şirketler', 'Companies'), u('sirketler')], [t(s.ad)]],
    yerel: { ad: t(s.ad), l: l.map(([i, a]) => [a, '#' + i]), dugme: [t('İletişim', 'Contact'), u('iletisim')] },
    govde: govde + digerleri(b, t('Grubun diğer şirketleri', 'Other group companies'), sirketler.filter(x => x !== s).map(x => [u('sirketler/' + x.slug), t(x.ad), t(x.alan), sirketKutu[x.kisa]])) });
}

export const rotalar = () => [['sirketler', dizin], ...sirketler.map(s => ['sirketler/' + s.slug, sirket, s])];
