// Tasarım 3 · Ufuk. Sayfa gökyüzüdür: binalar kendi siluetleriyle alttaki zemine basar.
import fs from 'node:fs';
import path from 'node:path';
import { KOK, kacis, sirketler, istirakler, yatirimlar, sektorler, surdurulebilirlik, kategoriler, iletisim, projeler, gorseller } from '../ortak.mjs';

const svg = ad => fs.readFileSync(path.join(KOK, 'ortak/logo', ad), 'utf8');
export const LOGO = svg('sehremini-grup.svg').replace('<svg', '<svg aria-hidden="true"');
const LOGOTAM = svg('sehremini-grup-tam.svg').replace('<svg', '<svg aria-hidden="true"');
const SILUET = JSON.parse(fs.readFileSync(path.join(KOK, 'ortak/veri/siluet.json')));
const surum = Date.now().toString(36);

const ik = (d, s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">${d}</svg>`;
export const ikon = {
  ara: ik('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>', 22), kapat: ik('<path d="m5 5 14 14M19 5 5 19"/>'),
  sol: ik('<path d="M20 12H4m7-7-7 7 7 7"/>'), sag: ik('<path d="M4 12h16m-7-7 7 7-7 7"/>'), yukari: ik('<path d="m6 15 6-6 6 6"/>', 16),
};

export const sirketGorsel = { proje: 'emirdag-devlet-hastanesi-2', yapi: 'ic-mimari-1', enerji: 'enerji-5', acs: 'acs-marmara-tesisi-2', global: 'tokat-hal-5', enr: 'enr-1' };
export const kurumsalSayfalar = [
  ['hakkimizda', ['Hakkımızda', 'Who we are'], 'pazarcik-devlet-hastanesi-1', ['Altı şirketin kuruluş sırası ve gruptaki yeri', 'How the six companies came together']],
  ['misyon-vizyon', ['Misyon, vizyon, hedefler', 'Mission, vision, goals'], 'silifke-kalesi-1', ['Neyi, neden yaptığımız', 'What we do and why']],
  ['baskanin-mesaji', ['Başkanın mesajı', 'Chairman’s message'], 'samsun-canik-donusum-5', ['Burhan Ersoy’dan', 'From Burhan Ersoy']],
  ['yonetim-kurulu', ['Yönetim kurulu', 'Board of directors'], 'ic-mimari-1', ['Üç üye ve özgeçmişleri', 'Three members and their biographies']],
  ['kilometre-taslari', ['Kilometre taşları', 'Milestones'], 'santiye-1', ['2011’den 2025’e dokuz adım', 'Nine steps from 2011 to 2025']],
  ['haberler', ['Haberler', 'News'], 'marmara-osb-8', ['Projelerden ve şirketlerden', 'From our projects and companies']],
];
export const yer = p => [p.ilce, p.il].filter((x, i, a) => x && a.indexOf(x) === i).join(', ');

// Silueti çıkarılmış projeler: görsel, gökyüzü, yazının binaya ne kadar yaklaşabileceği (genişliğin payı), dar ekranda büyütme ve odak
export const projeSiluet = {
  'rtuk-istanbul': { g: 'rtuk-istanbul-7', gok: 'sabah', cek: 0, mw: 2, mx: .45 },
  'samsun-canik-donusum': { g: 'samsun-canik-donusum-6', gok: 'ogle', cek: .035, mw: 1.9, mx: .75 },
  'marmara-osb': { g: 'marmara-osb-5', gok: 'sabah', cek: 0, mw: 2.2, mx: .5 },
  'tokat-aile-hizmet-binasi': { g: 'tokat-aile-hizmet-binasi-2', gok: 'sabah', cek: .01, mw: 2.1, mx: .55 },
  'pazarcik-devlet-hastanesi': { g: 'pazarcik-devlet-hastanesi-1', gok: 'ogle', cek: .12, mw: 1.75, mx: .2, yan: 'sag' },
  'silifke-kalesi': { g: 'silifke-kalesi-2', gok: 'aksam', cek: 0, mw: 2.2, mx: .35 },
  'huyuk-devlet-hastanesi': { g: 'huyuk-devlet-hastanesi-2', gok: 'sabah', cek: .1, mw: 2, mx: .55 },
  'tokat-hal': { g: 'tokat-hal-7', gok: 'ogle', cek: 0, mw: 2.6, mx: .75 },
  'aybu-yasam-merkezi': { g: 'aybu-yasam-merkezi-2', gok: 'sabah', cek: 0, mw: 1.9, mx: .5 },
  'gelin-damat': { g: 'gelin-damat-1', gok: 'gece', cek: 0, mw: 1.7, mx: .12 },
  'emirdag-devlet-hastanesi': { g: 'emirdag-devlet-hastanesi-2', gok: 'sabah', cek: .06, mw: 2.1, mx: .38 },
  'burdur-ges': { g: 'burdur-ges-1', gok: 'ogle', cek: .05, mw: 2, mx: .6 },
  'luleburgaz-adsm': { g: 'luleburgaz-adsm-5', gok: 'ogle', cek: .02, mw: 1.7, mx: .3 },
  'ovacik-imar-plani': { g: 'ovacik-imar-plani-1', gok: 'aksam', cek: 0, mw: 2.6, mx: .7 },
};
export const ayar = g => Object.values(projeSiluet).find(x => x.g === g) ?? {};

// Saydam siluet görseli
export const siluet = (b, id, { alt = '', sizes = '100vw', oncelik = false, sinif = '' } = {}) => {
  const s = SILUET[id]; if (!s) throw new Error('Siluet yok: ' + id);
  const y = k => `${b.kok}ortak/siluet/${id}${k ? '-k' : ''}.webp`;
  return `<img src="${y()}" srcset="${y(1)} ${s.k}w, ${y()} ${s.w}w" sizes="${sizes}" width="${s.w}" height="${s.h}" alt="${kacis(alt)}"${sinif ? ` class="${sinif}"` : ''}${oncelik ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
};
export const oran = id => { const s = SILUET[id]; return +(s.h / s.w).toFixed(4); };

// Sahne: yazı gökyüzünde, bina zeminde. yan: yazının durduğu taraf
export function sahne(b, { g, gok = 'sabah', cek = 0, mw = 2, mx = .5, yan = 'sol', ic, alt = '', sinif = '' }) {
  return `<section class="sahne gok-${gok} y-${yan} ${sinif}" style="--o:${oran(g)};--cek:${cek};--mw:${mw};--mx:${mx}"><div class="sahne-y">${ic}</div><div class="sahne-g">${siluet(b, g, { alt, oncelik: true, sizes: `(min-width:900px) 100vw, ${Math.round(mw * 100)}vw` })}</div></section>`;
}

export function menu(b) {
  const { t, u } = b;
  return [
    { ad: t('Kurumsal', 'About'), yol: 'kurumsal', oz: t('Kim olduğumuz, nereden geldiğimiz', 'Who we are and where we come from'), alt: kurumsalSayfalar.map(([s, a, g]) => ({ ad: t(a), h: u('kurumsal/' + s), g, y: 'kurumsal/' + s })) },
    { ad: t('Şirketler', 'Companies'), yol: 'sirketler', oz: t('Altı şirket, iki iştirak', 'Six companies, two affiliates'), alt: [...sirketler.map(s => ({ ad: t(s.ad), h: u('sirketler/' + s.slug), g: sirketGorsel[s.kisa], y: 'sirketler/' + s.slug })), ...istirakler.map(s => ({ ad: s.ad, h: u('sirketler') + '#' + s.slug, g: s.slug === 'mca-enerji' ? 'enerji-1' : 'marmara-osb-12' }))] },
    { ad: t('Projeler', 'Projects'), yol: 'projeler', oz: t(`${projeler.length} proje, dokuz konu`, `${projeler.length} projects, nine fields`), alt: Object.entries(kategoriler).map(([k, a]) => ({ ad: t(a), h: u('projeler?kat=' + k), g: { kiyi: 'efesanport-1', enerji: 'ayas-101-ges-1', sanayi: 'tokat-hal-1', imar: 'ovacik-imar-plani-1', turizm: 'mandarin-oriental-kurucesme-1', kultur: 'aybu-yasam-merkezi-1' }[k] ?? projeler.find(p => p.kat === k).gorsel[0] })) },
    { ad: t('Yatırımlar', 'Investments'), yol: 'yatirimlar', oz: t('Altı alan', 'Six fields'), alt: yatirimlar.map(y => ({ ad: t(y.ad), h: u('yatirimlar/' + y.slug), g: y.g, y: 'yatirimlar/' + y.slug })) },
    { ad: t('Sektörler', 'Sectors'), yol: 'sektorler', oz: t('Dört sektör', 'Four sectors'), alt: sektorler.map(s => ({ ad: t(s.ad), h: u('sektorler/' + s.slug), g: s.g, y: 'sektorler/' + s.slug })) },
    { ad: t('Sürdürülebilirlik', 'Sustainability'), yol: 'surdurulebilirlik', oz: t('Vakıf, sanat ve çalışma ilkelerimiz', 'Foundation, arts and how we work'), alt: surdurulebilirlik.map(s => ({ ad: t(s.ad), h: u('surdurulebilirlik/' + s.slug), g: { sertifikalar: 'enr-2', sanat: 'restorasyon-1' }[s.slug] ?? s.g, y: 'surdurulebilirlik/' + s.slug })) },
    { ad: t('Kariyer', 'Careers'), yol: 'kariyer' },
    { ad: t('İletişim', 'Contact'), yol: 'iletisim' },
  ].map(m => ({ ...m, h: u(m.yol) }));
}

const dilSec = b => `<p class="dil"><span class="gizli">${b.t('Dil', 'Language')}</span>${b.dil === 'tr' ? `<span aria-current="true" lang="tr">TR</span><a href="${b.diger}" hreflang="en" lang="en" aria-label="English">EN</a>` : `<a href="${b.diger}" hreflang="tr" lang="tr" aria-label="Türkçe">TR</a><span aria-current="true" lang="en">EN</span>`}</p>`;

// Zemin: menü sayfanın altında sabit durur, panelleri yerden yükselir
const boylar = [62, 88, 72, 100, 58, 82, 94, 66, 78];
function zemin(b, M) {
  const { t, u } = b, [bol] = b.yol.split('/');
  return `<header class="zemin" data-zemin>
  <a class="logo" href="${u('')}" aria-label="Şehremini Grup, ${t('ana sayfa', 'home page')}">${LOGO}</a>
  <nav class="zm" aria-label="${t('Ana menü', 'Main menu')}"><ul>${M.map((m, i) => `
    <li${m.alt ? ' data-panel' : ''}${bol === m.yol ? ' class="bu"' : ''}><a class="zm-a" href="${m.h}"${b.yol === m.yol ? ' aria-current="page"' : ''}>${m.ad}</a>${m.alt ? `<button type="button" aria-expanded="false" aria-controls="p-${i}" aria-label="${kacis(m.ad)}: ${t('alt sayfalar', 'sub-pages')}">${ikon.yukari}</button>
      <div class="panel" id="p-${i}"><div class="panel-y"><p>${m.ad}</p><span>${m.oz}</span></div><ul>${m.alt.map((a, j) => `<li style="--b:${boylar[(j + i * 2) % 9]}%"><a href="${a.h}"${a.y && b.yol.startsWith(a.y) ? ' aria-current="page"' : ''}><span>${a.ad}</span><img data-src="${b.src(a.g, 1)}" alt="" width="200" height="240"></a></li>`).join('')}</ul></div>` : ''}</li>`).join('')}
  </ul></nav>
  <div class="zemin-e">${dilSec(b)}<button class="ikon-d" type="button" data-ara-ac aria-label="${t('Sitede ara', 'Search the site')}">${ikon.ara}</button><button class="menu-d" type="button" data-menu-ac aria-expanded="false" aria-controls="mobil-menu"><span class="gizli">${t('Menü', 'Menu')}</span><i></i><i></i></button></div>
</header>
<div class="mobil" id="mobil-menu" hidden><nav aria-label="${t('Mobil menü', 'Mobile menu')}">
  ${M.map(m => m.alt ? `<details name="mobil"><summary>${m.ad}</summary><ul><li><a href="${m.h}">${t('Genel bakış', 'Overview')}</a></li>${m.alt.map(a => `<li><a href="${a.h}">${a.ad}</a></li>`).join('')}</ul></details>` : `<a class="tek" href="${m.h}">${m.ad}</a>`).join('\n  ')}
</nav></div>`;
}

function toprak(b) {
  const { t, u, kok } = b;
  return `<footer class="toprak">
  <div class="tp-u"><div class="tp-l">${LOGOTAM}</div><p>${t('Arsadan binaya, enerjiden sağlığa altı şirket.', 'Six companies, from land to building, from energy to health.')}</p><a class="dugme d-acik" href="${u('iletisim')}">${t('Bize yazın', 'Write to us')}</a></div>
  <div class="tp-o">${iletisim.ofisler.map(o => `<address><strong>${t(o.ad)}</strong><span>${o.adres}</span><a href="tel:${o.tel[0].replace(/ /g, '')}">${o.tel[0]}</a></address>`).join('')}</div>
  <nav class="tp-m" aria-label="${t('Alt menü', 'Footer menu')}"><ul>${menu(b).map(m => `<li><a href="${m.h}">${m.ad}</a></li>`).join('')}</ul></nav>
  <div class="tp-s"><span>© 2026 Şehremini Grup</span><a href="mailto:info@sehreminiproje.com.tr">info@sehreminiproje.com.tr</a><a href="${kok}ortak/dosya/sehremini-grup-katalog.pdf">${t('Kurumsal katalog (PDF, 8,5 MB)', 'Corporate catalogue (PDF, 8.5 MB)')}</a></div>
  <div class="tp-s tp-g"><span>${t('Bu sayfanın diğer tasarımları:', 'This page in the other designs:')}</span><a href="${kok}tasarim-1/${b.dosya}">${t('Tasarım 1', 'Design 1')}</a><a href="${kok}tasarim-2/${b.dosya}">${t('Tasarım 2', 'Design 2')}</a><a href="${kok}">${t('Tasarım seçimine dön', 'Back to the design selection')}</a></div>
</footer>`;
}

const arama = ({ t }) => `<dialog class="ara" data-ara aria-label="${t('Site içi arama', 'Site search')}"><form method="dialog"><label for="ara-k">${t('Ne arıyorsunuz?', 'What are you looking for?')}</label><button class="ikon-d" value="kapat" aria-label="${t('Aramayı kapat', 'Close search')}">${ikon.kapat}</button></form>
  <input id="ara-k" type="search" autocomplete="off" placeholder="${t('Proje, şirket, şehir', 'Project, company, city')}"><p class="ara-durum" role="status"></p><ul class="ara-sonuc"></ul></dialog>`;

export function sayfa(b, { baslik, tanim, govde, sinif = '', kapakGorsel }) {
  const { t, kok, site, dil } = b;
  const tam = baslik ? `${baslik} | Şehremini Grup` : t('Şehremini Grup: planlama, mimarlık, inşaat ve enerji', 'Şehremini Grup: planning, architecture, construction and energy');
  govde = govde.replace(/(\d\+?) (m²|MWe|MWm|MW|hektar|ha|km|milyon|million|bin|TL)(?![\wçğıöşü])/g, '$1 $2').replace(/(milyon|million|bin) (m²|metrekare)/g, '$1 $2');
  return `<!DOCTYPE html>
<html lang="${dil}" data-site="${site}" data-kok="${kok}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${kacis(tam)}</title>
<meta name="description" content="${kacis(tanim)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#3b1120">
<meta property="og:title" content="${kacis(tam)}"><meta property="og:description" content="${kacis(tanim)}">${kapakGorsel ? `<meta property="og:image" content="${b.src(kapakGorsel)}">` : ''}
<link rel="alternate" hreflang="${dil === 'tr' ? 'en' : 'tr'}" href="${b.diger}">
<link rel="icon" href="${kok}ortak/logo/simge.svg" type="image/svg+xml">
<link rel="preload" href="${kok}ortak/font/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${kok}ortak/font/archivo-latin-ext.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${site}varlik/stil.css?${surum}">
<script>document.documentElement.classList.add('js')</script>
<script src="${site}varlik/betik.js?${surum}" defer></script>
</head>
<body class="${sinif}">
<a class="atla" href="#icerik">${t('İçeriğe geç', 'Skip to content')}</a>
${zemin(b, menu(b))}
<main id="icerik">
${govde}
</main>
${toprak(b)}
${arama(b)}
</body>
</html>
`;
}

// ---- Parçalar ----
export const iz = (b, ...p) => `<nav class="iz" aria-label="${b.t('Konum', 'Breadcrumb')}"><ol><li><a href="${b.u('')}">${b.t('Ana sayfa', 'Home')}</a></li>${p.map(([ad, h]) => `<li>${h ? `<a href="${h}">${ad}</a>` : `<span aria-current="page">${ad}</span>`}</li>`).join('')}</ol></nav>`;
export const P = s => { const p = projeler.find(x => x.slug === s); if (!p) throw new Error('Proje yok: ' + s); return p; };
export const S = s => sirketler.find(x => x.slug === s || x.kisa === s);
export const logo = (b, s) => `<img src="${b.kok}ortak/logo/${s.logo}" alt="${kacis(Array.isArray(s.ad) ? b.t(s.ad) : s.ad)}" loading="lazy">`;
export const metin = (b, m, s = '') => `<div class="metin ${s}">${m.map(x => `<p>${b.t(x)}</p>`).join('')}</div>`;
export const yazi = (b, p) => [yer(p), p.yil].filter(Boolean).join(', ') || b.t(kategoriler[p.kat]);
export const bag = (h, ad, s = '') => `<a class="bag ${s}" href="${h}">${ad}</a>`;

// Cadde: projeler aynı zemin çizgisinde yan yana, adları toprağın içinde
export function cadde(b, liste, { baslik, seviye = 'h2', gok = 'sabah', link = '' } = {}) {
  const { t, u, resim } = b, h3 = seviye === 'h2' ? 'h3' : 'h4';
  return `<section class="cadde gok-${gok}" data-serit><div class="cd-b"><${seviye}>${baslik}</${seviye}>${link}<div class="cd-d"><button type="button" data-geri aria-label="${t('Önceki projeler', 'Previous projects')}">${ikon.sol}</button><button type="button" data-ileri aria-label="${t('Sonraki projeler', 'Next projects')}">${ikon.sag}</button></div></div>
  <ul>${liste.map((p, i) => { const s = projeSiluet[p.slug], si = s && s.gok !== 'gece', o = si ? Math.min(.62, Math.max(.4, oran(s.g))) : .66, b2 = [92, 78, 100, 84, 70, 96, 80][i % 7] * (o < .5 ? .72 : 1); return `<li style="--o:${o};--b:${(b2 / 100).toFixed(2)}${si ? `;--mx:${s.mx * 100}%` : ''}"><a href="${u('projeler/' + p.slug)}"><span class="cd-g">${si ? siluet(b, s.g, { sizes: '(min-width:900px) 46vw, 90vw' }) : resim(p.gorsel[0], { sizes: '(min-width:900px) 36vw, 80vw' })}</span><span class="cd-y"><${h3}>${t(p.ad)}</${h3}><span>${yazi(b, p)}</span></span></a></li>`; }).join('')}</ul></section>`;
}

// Çizim ile bina: düğmeye basınca bina zeminden yükselerek çizimin yerini alır
export const ciftler = { 'tokat-aile-hizmet-binasi': [1, 7], 'rtuk-istanbul': [7, 8], 'pazarcik-devlet-hastanesi': [1, 11] };
export function gecis(b, p) {
  const { t, resim } = b, [x, y] = ciftler[p.slug].map(n => `${p.slug}-${n}`);
  return `<div class="gecis" data-gecis><figure>${resim(x, { sizes: '100vw', alt: t(`${p.ad[0]}, mimari proje görseli`, `${p.ad[1]}, design image`) })}</figure><figure class="gecis-u">${resim(y, { sizes: '100vw', alt: t(`${p.ad[0]}, tamamlanan binanın fotoğrafı`, `${p.ad[1]}, photograph of the completed building`) })}</figure>
  <div class="gecis-d" role="group" aria-label="${t('Çizim ya da bina', 'Design or building')}"><button type="button" aria-pressed="true">${t('Çizim', 'Design')}</button><button type="button" aria-pressed="false">${t('Bina', 'Building')}</button></div></div>`;
}
export const foto = p => p.gorsel.filter(g => gorseller[g].t === 'f');
