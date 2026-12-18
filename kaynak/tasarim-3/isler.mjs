import { sirketler, projeler, yatirimlar, sektorler, kategoriler, gorseller, kacis } from '../ortak.mjs';
import { sayfa, kapak, giris, uz, buyuyen, kare, ga, buyut, raf, kunye, kiyas, ciftler, yer, yazi, logo, metin, bag, bas, foto, ikon, P, S } from './iskelet.mjs';

const cumle = (s, dil) => s.charAt(0) + s.slice(1).toLocaleLowerCase(dil === 'tr' ? 'tr' : 'en');
const durumAd = { tamam: ['Tamamlandı', 'Completed'], devam: ['Devam ediyor', 'Ongoing'] };
const sirali = Object.keys(kategoriler).flatMap(k => projeler.filter(p => p.kat === k));
// Dizinde önce fotoğraflı işler, sonra plan işleri
const vitrin = [...projeler].sort((a, c) => (gorseller[c.gorsel[0]].t === 'f') - (gorseller[a.gorsel[0]].t === 'f') || (foto(c).length > 2) - (foto(a).length > 2));

function projeDizini(b) {
  const { t, u } = b, say = k => projeler.filter(p => p.kat === k).length;
  const ara = p => kacis([t(p.ad), p.resmi, p.il, p.ilce, p.isveren && t(p.isveren), p.yil, t(kategoriler[p.kat])].filter(Boolean).join(' '));
  const govde = `<section class="pd" data-projeler><header><h1>${t('Projeler', 'Projects')}</h1>
  <form class="suz" role="search"><label class="al al-a"><span class="gizli">${t('Proje, şehir ya da işveren ara', 'Search project, city or client')}</span>${ikon.ara}<input type="search" name="ara" autocomplete="off" placeholder="${t('Proje ya da şehir', 'Project or city')}"></label><label class="al"><span class="gizli">${t('Durum', 'Status')}</span><select name="durum"><option value="" data-say="${projeler.length}">${t('Tüm durumlar', 'Any status')}</option>${Object.entries(durumAd).map(([k, a]) => `<option value="${k}" data-say="${projeler.filter(p => p.durum === k).length}">${t(a)}</option>`).join('')}</select></label></form></header>
  <div class="pd-k" role="group" aria-label="${t('Konu', 'Field')}"><button type="button" data-kat="" aria-pressed="true">${t('Tümü', 'All')}</button>${Object.entries(kategoriler).map(([k, a]) => `<button type="button" data-kat="${k}" aria-pressed="false">${t(a)} <small>${say(k)}</small></button>`).join('')}</div>
  <div class="pd-d"><p class="suz-s" role="status">${t(`${projeler.length} proje`, `${projeler.length} projects`)}</p><button type="button" data-temizle hidden>${t('Süzgeci temizle', 'Clear filters')}</button></div>
  <ul class="pd-l">${vitrin.map((p, i) => `<li data-d="${p.durum}" data-k="${p.kat}" data-a="${ara(p)}"><a href="${u('projeler/' + p.slug)}">${kare(b, p.gorsel[0], { v: 23, m: 46, oncelik: i < 4 })}<small>${t(kategoriler[p.kat])}</small><h2>${t(p.ad)}</h2><span>${[yer(p), p.yil].filter(Boolean).join(', ')}</span></a></li>`).join('')}</ul>
  <div class="bos" hidden><p>${t('Bu seçime uyan proje yok.', 'No projects match this selection.')}</p><button type="button" class="dz" data-temizle2>${t('Süzgeci temizle', 'Clear filters')}</button></div></section>`;
  return sayfa(b, { baslik: t('Projeler', 'Projects'), tanim: t(`Şehremini Grup’un ${projeler.length} projesi: sağlık, kıyı, enerji, sanayi, turizm ve kentsel dönüşüm.`, `${projeler.length} projects by Şehremini Grup in healthcare, coast, energy, industry, tourism and urban renewal.`), govde, iz: [[t('Projeler', 'Projects')]] });
}

// Çok fotoğraflı işlerin kapağı; k: koyu görsel, siyah sayfa. soz: sayfanın tek cümlesi, proje metninden
const KAPAK = {
  'rtuk-istanbul': { g: 'rtuk-istanbul-6', k: 1, odak: '50% 60%', soz: ['Daha ferah bir çalışma ortamı ve daha çok gün ışığı için açık ofis katları tasarlandı.', 'Open-plan floors were designed for a more spacious workplace and more daylight.'] },
  'samsun-canik-donusum': { g: 'samsun-canik-donusum-1', soz: ['596 bina, 988 parsel ve 1.820 hak sahibi için yeni bir mahalle planı.', 'A new neighbourhood plan for 596 buildings, 988 parcels and 1,820 right holders.'] },
  'marmara-osb': { g: 'marmara-osb-5', odak: '48% 60%', soz: ['2,2 milyon m² alana planlandı, 10 milyon m²’den fazla genişleme alanı var.', 'Planned on 2.2 million m², with room to expand by more than 10 million m².'] },
  'tokat-aile-hizmet-binasi': { g: 'tokat-aile-hizmet-binasi-2', soz: ['Arsadaki tarihi kanal ve anıt ağaç korunacak şekilde tasarlandı.', 'Designed to protect the historic canal and the monumental tree on the plot.'] },
  'pazarcik-devlet-hastanesi': { g: 'pazarcik-devlet-hastanesi-2', soz: ['125 yatak, 259 araçlık otopark ve helipist.', '125 beds, parking for 259 cars and a helipad.'] },
  'silifke-kalesi': { g: 'silifke-kalesi-2', odak: '40% 60%', soz: ['Kaleye gelenler için ziyaretçi merkezi ve satış büfesi, süren kazılar için kazı evi.', 'A visitor centre and a kiosk for those who come to the castle, and an excavation house for the ongoing digs.'] },
  'huyuk-devlet-hastanesi': { g: 'huyuk-devlet-hastanesi-2', soz: ['İki blokta 25 yataklı devlet hastanesi.', 'A 25-bed state hospital in two blocks.'] },
  'tokat-hal': { g: 'tokat-hal-6', k: 1, odak: '50% 70%', soz: ['Dört belediyenin ortak hali: yaklaşık 300.000 m² alanda, 96.480 m² kapalı.', 'A market shared by four municipalities: about 300,000 m² of land, 96,480 m² enclosed.'] },
  'aybu-yasam-merkezi': { g: 'aybu-yasam-merkezi-4', soz: ['Araçlar dış çeperde kalır, orta aks tamamen öğrencilere ayrılır.', 'Vehicles stay at the outer edge, so the central axis belongs entirely to students.'] },
  'gelin-damat': { g: 'gelin-damat-1', k: 1, odak: '50% 100%', soz: ['19 yıllık birikim, ilk zincir marka düğün ve davet salonlarına dönüşüyor.', 'Nineteen years of experience becomes the first chain of branded wedding and event venues.'] },
  'emirdag-devlet-hastanesi': { g: 'emirdag-devlet-hastanesi-2', soz: ['50 yatak, 150 araçlık otopark ve helipist.', '50 beds, parking for 150 cars and a helipad.'] },
  'acs-marmara-tesisi': { g: 'acs-marmara-tesisi-2', k: 1, odak: '60% 100%', soz: ['5.000 m² net sanayi parselinde üretim ve ihracat odaklı tesis.', 'A production and export facility on a 5,000 m² net industrial plot.'] },
  'luleburgaz-adsm': { g: 'luleburgaz-adsm-5', odak: '50% 100%', soz: ['20 ünitlik diş polikliniği, 300 yataklı devlet hastanesiyle aynı parselde.', 'A 20-unit dental clinic on the same plot as the 300-bed state hospital.'] },
};

// Öne çıkan üç bilgi: alan, kat, yıl ya da durum
function ozler(b, p) {
  const { t, i } = b, o = [];
  if (p.alan) { const m = t(p.alan).match(/^([\d.,]+)\s*((?:milyon |million )?\S+)\s*(.*)$/); o.push([m[1].replace(/([.,]\d\d)$/, x => (m[1].replace(/\D/g, '').length > 5 ? '' : x)), m[2], m[3] || t('alan', 'area')]); }
  const kat = p.kunye.find(([k]) => k[0] === 'Kat Adedi')?.[1][0].match(/^(\d?)B\+Z\+(\d)/);
  if (kat) { const bd = +(kat[1] || 1); o.push([bd + 1 + +kat[2], '', bd > 1 ? t('kat, ikisi bodrum', 'storeys, two below ground') : t('kat, biri bodrum', 'storeys, one below ground')]); }
  if (p.guc) { const [n, x] = p.guc.split(' '); o.push([i ? n.replace(',', '.') : n, x, t('güç', 'capacity')]); }
  if (p.yil) o.push([p.yil, '', t('yıl', 'year')]);
  return o.length < 2 ? '' : `<dl class="oz" style="--n:${o.length}">${o.map(([n, x, a]) => `<div><dt>${a}</dt><dd>${n}${x ? `<small>${x}</small>` : ''}</dd></div>`).join('')}</dl>`;
}

function kunyeL(b, p) {
  const { t, u } = b;
  return [[t('Yer', 'Location'), yer(p)], [t('Yıl', 'Year'), p.yil], [t('Alan', 'Area'), p.alan && t(p.alan)], [t('Güç', 'Capacity'), p.guc && (b.i ? p.guc.replace(',', '.') : p.guc)], [t('İşveren', 'Client'), p.isveren && t(p.isveren)], [t('Konu', 'Field'), `<a href="${u('projeler?kat=' + p.kat)}">${t(kategoriler[p.kat])}</a>`], [t('Durum', 'Status'), t(durumAd[p.durum])],
    [t('Şirket', 'Company'), p.sirket.map(S).map(s => `<a href="${u('sirketler/' + s.slug)}">${t(s.ad)}</a>`).join(', ')], ...p.kunye.map(([k, v]) => [cumle(t(k), b.dil), t(v)]).filter(([, v]) => !p.alan || v !== t(p.alan))];
}

function siradaki(b, p) {
  const { t, u } = b, n = sirali.length, i = sirali.indexOf(p), on = sirali[(i - 1 + n) % n], so = sirali[(i + 1) % n];
  return `<nav class="sn" aria-label="${t('Diğer projeler', 'Other projects')}"><a class="sn-a" href="${u('projeler/' + so.slug)}">${kare(b, so.gorsel[0], { v: 42, m: 92 })}<span><small>${t('Sıradaki proje', 'Next project')}</small><strong>${t(so.ad)}</strong><span>${yazi(b, so)}</span></span></a><p>${bag(u('projeler/' + on.slug), t(`Önceki: ${on.ad[0]}`, `Previous: ${on.ad[1]}`))}${bag(u('projeler'), t('Tüm projeler', 'All projects'))}</p></nav>`;
}

function proje(b, p) {
  const { t, u, i } = b, ad = t(p.ad), [ilk, ...devam] = p.metin[i], k = KAPAK[p.slug], n = p.gorsel.length;
  const karet = (g, j, o) => buyut(b, g, j + 1, `${ad}, ${gorseller[g].t === 'p' ? t('plan paftası', 'plan sheet') : t('görsel', 'image')} ${j + 1}`, o);
  const uzun = devam.length > 2 ? `<p>${devam[0]}</p><details class="ay"><summary>${t('Plan ve onay ayrıntıları', 'Planning details')}${ikon.asagi}</summary>${devam.slice(1).map(m => `<p>${m}</p>`).join('')}</details>` : devam.map(m => `<p>${m}</p>`).join('');
  const K = kunye(b, kunyeL(b, p)), l = [], ek = { dugme: [t('Projeler', 'Projects'), u('projeler')] };
  let govde, tema = 'acik';
  if (k) { // Tam ekran kapak, öne çıkan sayılar, tek cümle, kare galeri
    tema = k.k ? 'koyu' : 'acik';
    const kalan = p.gorsel.filter(g => g !== k.g && !ciftler[p.slug]?.some(x => `${p.slug}-${x}` === g)), kz = ga(kalan.length);
    if (ciftler[p.slug]) l.push(['cizim', t('Çizim ve bina', 'Design and building')]); if (kalan.length) l.push(['galeri', t('Görseller', 'Images')]); l.push(['kunye', t('Künye', 'Details')]);
    govde = `${kapak(b, k.g, { h1: ad, alt2: yer(p) || t(kategoriler[p.kat]), acik: !k.k, odak: k.odak ?? '50% 70%', alt: ad })}${ozler(b, p)}
<section class="yz"><p data-kelime>${t(k.soz)}</p></section>
${ciftler[p.slug] ? `<section class="cb" id="cizim"><h2 class="b2-o">${t('Çizim ve bina', 'Design and building')}</h2>${kiyas(b, p)}</section>` : ''}
<section class="${ciftler[p.slug] ? 'bl ' : ''}an ok"><p class="an-i">${ilk}</p><div>${uzun}</div></section>
${kalan.length ? `<section class="bl" id="galeri" data-galeri><h2 class="gizli">${t('Görseller', 'Images')}</h2><div class="ga ${kz}">${kalan.map((g, j) => karet(g, j, { v: 50, m: 94 })).join('')}</div></section>` : ''}
${K}`;
  } else if (p.gorsel.some(g => gorseller[g].t === 'p')) { // Plan işleri: bilgi solda sabit, paftalar sağda
    if (n > 1) l.push(['paftalar', t('Paftalar', 'Sheets')]); l.push(['kunye', t('Künye', 'Details')]);
    govde = `<div class="pf"><div class="pf-y"><div><small>${t(kategoriler[p.kat])}</small><h1${uz(ad)}>${ad}</h1><p class="pf-n">${yazi(b, p)}</p>${ilk ? `<div class="ok"><p class="an-i">${ilk}</p>${uzun}</div>` : ''}</div></div><section class="pf-g ${n > 1 ? ga(n - 1) : ''}" id="paftalar" data-galeri><h2 class="gizli">${t('Paftalar ve görseller', 'Sheets and images')}</h2>${p.gorsel.map((g, j) => karet(g, j, { v: j ? 27 : 55, m: j ? 46 : 94, oncelik: !j })).join('')}</section></div>
${K}`;
  } else { // Tek fotoğraflı iş: yarısı fotoğraf, yarısı yazı
    tema = 'koyu'; l.push(['kunye', t('Künye', 'Details')]);
    const kalan = p.gorsel.slice(1);
    govde = `<section class="tk" data-galeri><div class="tk-g">${karet(p.gorsel[0], 0, { v: 50, m: 94, oncelik: true })}</div><div class="tk-y"><small>${t(kategoriler[p.kat])}</small><h1${uz(ad)}>${ad}</h1><p class="pf-n">${yazi(b, p)}</p>${ilk ? `<div class="ok"><p class="an-i">${ilk}</p>${uzun}</div>` : ''}</div>${kalan.length ? `<div class="tk-k">${kalan.length === 1 ? K : ''}${kalan.map((g, j) => karet(g, j + 1, { v: 50, m: 94 })).join('')}</div>` : ''}</section>
${kalan.length === 1 ? '' : K}`;
  }
  return sayfa(b, { baslik: ad, tanim: (ilk || `${ad}, ${yer(p)}`).slice(0, 158), tema, govde: govde + siradaki(b, p), kapakGorsel: p.gorsel[0], yerel: { ad, l: l.map(([x, a]) => [a, '#' + x]), ...ek }, iz: [[t('Projeler', 'Projects'), u('projeler')], [ad]] });
}

// Yatırımlar: altı büyük ad; üzerine gelinenin fotoğrafı sağdaki karede
function yatirimDizini(b) {
  const { t, u } = b;
  const govde = `<section class="yd" data-liste><h1>${t('Altı alanda yatırım yapıyoruz', 'We invest in six fields')}</h1><ul>${yatirimlar.map((y, i) => `<li${i ? '' : ' class="on"'}><a href="${u('yatirimlar/' + y.slug)}">${kare(b, y.g, { v: 42, m: 92, oncelik: !i })}<span><strong>${t(y.ad)}</strong><small>${t(y.ozet)}</small></span></a></li>`).join('')}</ul></section>`;
  return sayfa(b, { baslik: t('Yatırımlar', 'Investments'), tanim: yatirimlar.map(y => t(y.ad)).join(', '), govde, iz: [[t('Yatırımlar', 'Investments')]] });
}

function yatirim(b, y) {
  const { t, u } = b, n = yatirimlar.length, j = yatirimlar.indexOf(y), yz = t(y.ad);
  const ilgili = (y.slug === 'insaat' ? ['gelin-damat', 'tokat-aile-hizmet-binasi', 'pazarcik-devlet-hastanesi', 'rtuk-istanbul'].map(P) : projeler.filter(p => y.kat.includes(p.kat) && foto(p).includes(p.gorsel[0]))).slice(0, 8);
  const govde = `<section class="yt"><div><h1${uz(yz)}>${yz}</h1><p>${t(y.ozet)}</p></div>${kare(b, y.g, { v: 50, m: 94, oncelik: true })}</section>
<section class="mt">${metin(b, y.metin)}</section>
${y.adim ? `<section class="ban">${bas(t('Arsadan ruhsata', 'From land to permit'))}<ol class="rq rq-c rq-n rq-5">${y.adim.map((a, i) => `<li><b aria-hidden="true">${String(i + 1).padStart(2, '0')}</b><span>${t(a)}</span></li>`).join('')}</ol></section>` : ''}
${y.veri ? `<section class="ban"><div class="rs"><div class="rs-b"><h2>Marmara OSB</h2>${bag(u('projeler/marmara-osb'), t('Projeyi inceleyin', 'View the project'))}</div><dl class="rq rq-c rq-k">${y.veri.map(([a, e, c, f]) => `<div><dt>${t(c, f)}</dt><dd>${t(a, e)}</dd></div>`).join('')}</dl></div></section>` : ''}
<section class="bl">${bas(t('Bu alandaki şirketlerimiz', 'Our companies in this field'))}<ul class="ysk">${y.sirket.map(S).map(s => `<li><a href="${u('sirketler/' + s.slug)}"><span>${logo(b, s)}</span><strong>${t(s.ad)}</strong><small>${t(s.alan)}</small></a></li>`).join('')}</ul></section>
${ilgili.length ? raf(b, ilgili, { baslik: t('İlgili projeler', 'Related projects'), link: y.slug === 'insaat' ? bag(u('projeler'), t('Tüm projeler', 'All projects')) : bag(u('projeler?kat=' + y.kat[0]), t(kategoriler[y.kat[0]])) }) : ''}
<nav class="oy" aria-label="${t('Diğer yatırım alanları', 'Other investment fields')}">${[(j - 1 + n) % n, (j + 1) % n].map((k, i) => `<a href="${u('yatirimlar/' + yatirimlar[k].slug)}"><small>${i ? t('Sonraki alan', 'Next field') : t('Önceki alan', 'Previous field')}</small><strong>${t(yatirimlar[k].ad)}</strong></a>`).join('')}</nav>`;
  return sayfa(b, { baslik: t(`${y.ad[0]} yatırımları`, `${y.ad[1]} investments`), tanim: t(y.ozet), govde, kapakGorsel: y.g, iz: [[t('Yatırımlar', 'Investments'), u('yatirimlar')], [yz]],
    yerel: { ad: t('Yatırımlar', 'Investments'), h: u('yatirimlar'), l: yatirimlar.map(x => [t(x.ad), u('yatirimlar/' + x.slug), x === y]) } });
}

// Sektörler: tek ekran, alttaki düğmelerle değişen dört tam ekran sahne
const sahne = { gayrimenkul: ['samsun-canik-donusum-6', '60% 60%'], turizm: ['mandarin-oriental-kurucesme-1', '50% 60%'], sanayi: ['marmara-osb-1', '50% 60%'], teknoloji: ['enerji-6', '50% 80%'] };
function sektorDizini(b) {
  const { t, u } = b;
  const govde = `<section class="se ko"><h1 class="gizli">${t('Sektörler', 'Sectors')}</h1>${sektorler.map((s, i) => `<div class="se-p" role="tabpanel" id="se-${s.slug}" aria-labelledby="sd-${s.slug}"${i ? ' hidden' : ''}>${b.resim(sahne[s.slug][0], { odak: sahne[s.slug][1], oncelik: !i, sizes: '(max-aspect-ratio:1/1) 200vw, 100vw' })}<div><h2>${t(s.ad)}</h2><p>${t(s.ozet)}</p><a class="dz" href="${u('sektorler/' + s.slug)}">${t('Sektörü inceleyin', 'Explore the sector')}</a></div></div>`).join('')}
<div class="se-d" role="tablist" aria-label="${t('Sektörler', 'Sectors')}">${sektorler.map((s, i) => `<button type="button" role="tab" id="sd-${s.slug}" aria-controls="se-${s.slug}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${t(s.ad)}</button>`).join('')}</div></section>`;
  return sayfa(b, { baslik: t('Sektörler', 'Sectors'), tanim: sektorler.map(s => t(s.ad)).join(', '), govde, tema: 'koyu', iz: [[t('Sektörler', 'Sectors')]] });
}

const skapak = { gayrimenkul: ['samsun-canik-donusum-5', 0, '50% 70%'], turizm: ['mandarin-oriental-kurucesme-1', 1, '50% 70%'], sanayi: ['tokat-hal-10', 0, '50% 80%'], teknoloji: ['ayas-120-ges-1', 1, '50% 90%'] };
function sektor(b, s) {
  const { t, u } = b, [g, k, odak] = skapak[s.slug], hepsi = projeler.filter(p => s.kat.includes(p.kat)), gor = hepsi.filter(p => foto(p).includes(p.gorsel[0])).sort((a, c) => foto(c).length - foto(a).length).slice(0, 8);
  const govde = `${kapak(b, g, { h1: t(s.ad), alt2: t(s.ozet), acik: !k, odak })}
<section class="mt"><p>${t(s.metin)}</p></section>
${raf(b, gor, { baslik: t('Bu sektörden projeler', 'Projects in this sector') })}
${hepsi.length > gor.length ? `<section class="bl">${bas(t(`Listenin tamamı: ${hepsi.length} proje`, `Full list: ${hepsi.length} projects`))}<ul class="kb">${hepsi.map(p => `<li><a href="${u('projeler/' + p.slug)}"><span>${t(p.ad)}</span><strong>${yazi(b, p)}${ikon.sag}</strong></a></li>`).join('')}</ul></section>` : ''}<div class="bl"></div>`;
  return sayfa(b, { baslik: t(`${s.ad[0]}, sektörler`, `${s.ad[1]}, sectors`), tanim: t(s.ozet), govde, tema: k ? 'koyu' : 'acik', kapakGorsel: s.g, iz: [[t('Sektörler', 'Sectors'), u('sektorler')], [t(s.ad)]],
    yerel: { ad: t('Sektörler', 'Sectors'), h: u('sektorler'), l: sektorler.map(x => [t(x.ad), u('sektorler/' + x.slug), x === s]) } });
}

export const rotalar = () => [['projeler', projeDizini], ...projeler.map(p => ['projeler/' + p.slug, proje, p]), ['yatirimlar', yatirimDizini], ...yatirimlar.map(y => ['yatirimlar/' + y.slug, yatirim, y]), ['sektorler', sektorDizini], ...sektorler.map(s => ['sektorler/' + s.slug, sektor, s])];
