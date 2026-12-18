// Tasarım 3 · Vitrin. Arayüz yalnız siyah, beyaz ve gri; renk fotoğraftan gelir. Sayfa içindeki bütün görseller aynı kare çerçevededir.
import fs from 'node:fs';
import path from 'node:path';
import { KOK, kacis, sirketler, istirakler, yatirimlar, sektorler, surdurulebilirlik, kategoriler, iletisim, projeler, gorseller } from '../ortak.mjs';
import { ODAK } from './odak.mjs';

const svg = ad => fs.readFileSync(path.join(KOK, 'ortak/logo', ad), 'utf8');
export const LOGO = svg('sehremini-grup.svg').replace('<svg', '<svg aria-hidden="true"');
const surum = Date.now().toString(36);

const ik = (d, s = 20, k = 1.8) => `<svg viewBox="0 0 20 20" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${k}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
export const ikon = {
  ara: ik('<circle cx="8.8" cy="8.8" r="5.6"/><path d="m13 13 4 4"/>', 20, 1.6), kapat: ik('<path d="m4.5 4.5 11 11M15.5 4.5l-11 11"/>'),
  sol: ik('<path d="m12 4-6 6 6 6"/>'), sag: ik('<path d="m8 4 6 6-6 6"/>'), asagi: ik('<path d="m5 7.5 5 5 5-5"/>', 16, 2), arti: ik('<path d="M10 4v12M4 10h12"/>', 18),
};

export const sirketGorsel = { proje: 'huyuk-devlet-hastanesi-1', yapi: 'ic-mimari-1', enerji: 'enerji-5', acs: 'acs-marmara-tesisi-2', global: 'tokat-hal-6', enr: 'enr-1' };
export const sirketKutu = { proje: ['huyuk-devlet-hastanesi-1', '62% 100%'], yapi: ['ic-mimari-1', '58% 100%'], enerji: ['enerji-5', '42% 100%'], acs: ['acs-marmara-tesisi-2', '58% 100%'], global: ['tokat-hal-6', '60% 100%'], enr: ['enr-1', '50% 100%'] };
export const kurumsalSayfalar = [
  ['hakkimizda', ['Hakkımızda', 'Who we are'], 'emirdag-devlet-hastanesi-2', ['Altı şirketin kuruluş sırası ve gruptaki yeri', 'How the six companies came together']],
  ['misyon-vizyon', ['Misyon, vizyon, hedefler', 'Mission, vision, goals'], 'silifke-kalesi-1', ['Neyi, neden yaptığımız', 'What we do and why']],
  ['baskanin-mesaji', ['Başkanın mesajı', 'Chairman’s message'], 'samsun-canik-donusum-5', ['Burhan Ersoy’dan', 'From Burhan Ersoy']],
  ['yonetim-kurulu', ['Yönetim kurulu', 'Board of directors'], 'ic-mimari-1', ['Üç üye ve özgeçmişleri', 'Three members and their biographies']],
  ['kilometre-taslari', ['Kilometre taşları', 'Milestones'], 'santiye-1', ['2011’den 2025’e dokuz adım', 'Nine steps from 2011 to 2025']],
  ['haberler', ['Haberler', 'News'], 'marmara-osb-8', ['Projelerden ve şirketlerden', 'From our projects and companies']],
];
export const yer = p => [p.ilce, p.il].filter((x, i, a) => x && a.indexOf(x) === i).join(', ');
export const P = s => { const p = projeler.find(x => x.slug === s); if (!p) throw new Error('Proje yok: ' + s); return p; };
export const S = s => sirketler.find(x => x.slug === s || x.kisa === s);
export const foto = p => p.gorsel.filter(g => gorseller[g].t === 'f');
export const yazi = (b, p) => [yer(p), p.yil].filter(Boolean).join(', ') || b.t(kategoriler[p.kat]);

// ---- Görseller ----
// Kare çerçeve. v ve m: geniş ve dar ekranda çerçevenin eni, ekran genişliğinin yüzdesi
const boyut = (g, v, m) => { const r = Math.max(1, gorseller[g].w / gorseller[g].h); return `(max-width:800px) ${Math.round(m * r)}vw, ${Math.round(v * r)}vw`; };
const odagi = (g, o) => { const x = o ?? ODAK[g]; return x === undefined ? '' : typeof x === 'number' ? `${x}% 50%` : x; };
const ham = (b, g, { v = 50, m = 100, alt = '', oncelik = false, odak } = {}) => b.resim(g, { alt, oncelik, sizes: boyut(g, v, m), odak: odagi(g, odak) });
const pl = g => gorseller[g].t === 'p' ? 'pl ' : ''; // beyaz paftanın çerçevesi ince çizgiyle belli olur
// Galeri düzeni: satırlar ikişer ya da üçer kareyle hep dolu kalır
export const ga = n => n === 1 ? 'ga-1' : n % 3 === 0 ? 'ga-0' : n === 4 || n === 2 ? '' : n % 3 === 1 ? 'ga-4' : 'ga-2';
export const kare = (b, g, o = {}) => `<span class="kap kr ${pl(g)}${o.sinif ?? ''}">${ham(b, g, o)}</span>`;
export const buyut = (b, g, n, ad, o = {}) => `<button type="button" class="kap kr by-d ${pl(g)}${o.sinif ?? ''}" data-buyut="${b.src(g)}" aria-label="${b.t('Görseli büyüt', 'Enlarge image')}: ${n}">${ham(b, g, { ...o, alt: ad })}<i>${ikon.arti}</i></button>`;
export const logo = (b, s) => `<img class="lg-s" src="${b.kok}ortak/logo/${s.logo}" alt="${kacis(Array.isArray(s.ad) ? b.t(s.ad) : s.ad)}" loading="lazy">`;

// ---- Parçalar ----
export const metin = (b, m) => m.map(x => `<p>${b.t(x)}</p>`).join('');
export const bag = (h, ad, s = '') => `<a class="bag ${s}" href="${h}">${ad}${ikon.sag}</a>`;
export const bas = (baslik, ek = '', h = 'h2') => `<div class="bb"><${h}>${baslik}</${h}>${ek}</div>`;

// Tam ekran kapak: koyu görselde siyaha, açık gökyüzünde beyaza erir
export const kapak = (b, g, { h1, alt2 = '', dugme = '', imza = '', acik = false, odak = '50% 60%', alt = '', boy = 0, sinif = '' }) => `<section class="kh ${acik ? 'kh-a' : 'ko'} ${sinif}" data-kay><div class="kh-g">${b.resim(g, { alt, odak, oncelik: true, sizes: '(max-aspect-ratio:1/1) 200vw, 110vw' })}</div><div class="kh-y"><h1${uz(h1, boy)}>${h1}</h1>${alt2 ? `<p>${alt2}</p>` : ''}${dugme ? `<div class="dzl">${dugme}</div>` : ''}</div>${imza ? `<small>${imza}</small>` : ''}</section>`;
// Başlık uzadıkça harf boyu küçülür
export const uz = (s, n = 0) => { const k = n || s.replace(/<[^>]+>/g, '').length; return k > 40 ? ' class="u3"' : k > 26 ? ' class="u2"' : k > 15 ? ' class="u1"' : ''; };
// Sayfa girişi: ortada başlık ve tek cümle
export const giris = (h1, p = '', ek = '') => `<section class="sh"><h1${uz(h1)}>${h1}</h1>${p ? `<p${p.length > 130 ? ' class="uzun"' : ''}>${p}</p>` : ''}${ek}</section>`;
// Kaydırdıkça büyüyüp ekranı dolduran görsel
export const buyuyen = (b, g, odak = '50% 55%', alt = '') => `<section class="by" data-buyuyen><div><div class="kap">${b.resim(g, { alt, odak, sizes: '(max-width:800px) 180vw, 100vw' })}</div></div></section>`;

const okler = (b, g, i) => `<div class="rk"><button type="button" data-geri aria-label="${g}">${ikon.sol}</button><button type="button" data-ileri aria-label="${i}">${ikon.sag}</button></div>`;
export const serit = (b, li, { sinif = '', geri, ileri } = {}) => `<div class="rf ${sinif}" data-serit><ul>${li}</ul>${okler(b, geri ?? b.t('Önceki projeler', 'Previous projects'), ileri ?? b.t('Sonraki projeler', 'Next projects'))}</div>`;
export const raf = (b, liste, { baslik, link = '', id = '' }) => `<section class="bl"${id ? ` id="${id}"` : ''}>${bas(baslik, link)}${serit(b, liste.map(p => `<li class="rf-p"><a href="${b.u('projeler/' + p.slug)}">${kare(b, p.gorsel[0], { v: 32, m: 80 })}<span class="rf-y"><small>${b.t(kategoriler[p.kat])}</small><strong>${b.t(p.ad)}</strong></span></a></li>`).join(''))}</section>`;

export const kunye = (b, l, id = 'kunye') => `<section class="bl" id="${id}">${bas(b.t('Künye', 'Details'))}<dl class="kn">${l.filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>`;
export const digerleri = (b, baslik, l) => `<nav class="bl dg" aria-label="${baslik}">${bas(baslik)}<ul style="--n:${l.length}">${l.map(([h, ad, alt, g]) => `<li><a href="${h}"${g ? ' class="dg-f"' : ''}>${g ? `<span class="kap">${ham(b, g[0], { v: 24, m: 66, odak: g[1] })}</span>` : ''}<strong>${ad}</strong><span>${alt}</span></a></li>`).join('')}</ul></nav>`;

// Çizilen ile yapılanı aynı karede karşılaştırma
export const ciftler = { 'tokat-aile-hizmet-binasi': [1, 7], 'rtuk-istanbul': [7, 8], 'pazarcik-devlet-hastanesi': [1, 11] };
const cift = (b, p) => ciftler[p.slug].map((n, j) => ham(b, `${p.slug}-${n}`, { v: 58, alt: `${b.t(p.ad)}, ${j ? b.t('tamamlanan binanın fotoğrafı', 'photograph of the completed building') : b.t('mimari proje görseli', 'design image')}` }));
export function kiyas(b, p) {
  const { t } = b, [x, y] = cift(b, p);
  return `<div class="ks" data-kiyas><div class="kap">${x}</div><div class="kap">${y}</div><i></i><button type="button" class="kiyas-k" role="slider" aria-label="${t('Çizim ile binayı karşılaştırın', 'Compare the design with the building')}" aria-valuemin="6" aria-valuemax="94" aria-valuenow="50">${ikon.sol}${ikon.sag}</button><span>${t('Çizdiğimiz', 'Our design')}</span><span>${t('Yapılan', 'As built')}</span></div>`;
}
export function yukselen(b, p, baslik) {
  const { t, u } = b, [x, y] = cift(b, p);
  return `<section class="ya ko" data-yukselen><div><div class="ya-s"><h2>${baslik}</h2><div class="ya-o"><p>${t('Çizdiğimiz', 'Our design')}<small>${t(p.ad)}</small></p><div class="kap">${x}${y}<i></i></div><p>${t('Yapılan', 'As built')}<small>${yazi(b, p)}</small></p></div>${bag(u('projeler/' + p.slug), t('Projeyi inceleyin', 'View the project'))}</div></div></section>`;
}

// ---- İskelet ----
export function menu(b) {
  const { t, u } = b, L = (a, y) => ({ ad: a, h: u(y), y: y.split(/[?#]/)[0] });
  const kat = Object.entries(kategoriler).map(([k, a]) => L(t(a), 'projeler?kat=' + k));
  return [
    { ad: t('Kurumsal', 'About'), yol: 'kurumsal', alt: kurumsalSayfalar.map(([s, a]) => L(t(a), 'kurumsal/' + s)) },
    { ad: t('Şirketler', 'Companies'), yol: 'sirketler', alt: sirketler.map(s => L(t(s.ad), 'sirketler/' + s.slug)), ek: [t('İştirakler', 'Affiliates'), istirakler.map(s => L(s.ad, 'sirketler#' + s.slug))] },
    { ad: t('Yatırımlar', 'Investments'), yol: 'yatirimlar', alt: yatirimlar.map(y => L(t(y.ad), 'yatirimlar/' + y.slug)) },
    { ad: t('Projeler', 'Projects'), yol: 'projeler', alt: kat.slice(0, 5), ek: [t('Diğer konular', 'More fields'), kat.slice(5)] },
    { ad: t('Sektörler', 'Sectors'), yol: 'sektorler', alt: sektorler.map(s => L(t(s.ad), 'sektorler/' + s.slug)) },
    { ad: t('Sürdürülebilirlik', 'Sustainability'), yol: 'surdurulebilirlik', alt: surdurulebilirlik.map(s => L(t(s.ad), 'surdurulebilirlik/' + s.slug)) },
    { ad: t('Kariyer', 'Careers'), yol: 'kariyer' },
    { ad: t('İletişim', 'Contact'), yol: 'iletisim' },
  ].map(m => ({ ...m, h: u(m.yol) }));
}

const dilSec = b => `<p class="dil"><span class="gizli">${b.t('Dil', 'Language')}</span>${b.dil === 'tr' ? `<span aria-current="true" lang="tr">TR</span><a href="${b.diger}" hreflang="en" lang="en" aria-label="English">EN</a>` : `<a href="${b.diger}" hreflang="tr" lang="tr" aria-label="Türkçe">TR</a><span aria-current="true" lang="en">EN</span>`}</p>`;

function ust(b, M, yerelVar) {
  const { t, u } = b, [bol] = b.yol.split('/'), bu = a => a.y && a.y === b.yol ? ' aria-current="page"' : '';
  const grup = (l, s = '') => `<ul${s}>${l.map(a => `<li><a href="${a.h}"${bu(a)}>${a.ad}</a></li>`).join('')}</ul>`;
  return `<header class="ust${yerelVar ? ' yuz' : ''}" data-ust><div class="ust-i">
  <a class="lg" href="${u('')}" aria-label="Şehremini Grup, ${t('ana sayfa', 'home page')}">${LOGO}</a>
  <nav aria-label="${t('Ana menü', 'Main menu')}"><ul>${M.map((m, i) => `<li${bol === m.yol ? ' class="bu"' : ''}><a href="${m.h}"${m.alt ? ` data-p="${i}"` : ''}${b.yol === m.yol ? ' aria-current="page"' : ''}>${m.ad}</a>${m.alt ? `<button type="button" data-p="${i}" aria-expanded="false" aria-controls="pn-${i}" aria-label="${kacis(m.ad)}: ${t('alt sayfalar', 'sub-pages')}">${ikon.asagi}</button>` : ''}</li>`).join('')}</ul></nav>
  <div class="ust-e">${dilSec(b)}<button class="ik" type="button" data-ara-ac aria-label="${t('Sitede ara', 'Search the site')}">${ikon.ara}</button><button class="ik mb" type="button" data-menu-ac aria-expanded="false" aria-controls="mobil-menu" aria-label="${t('Menü', 'Menu')}"><i></i><i></i></button></div></div>
  <div class="pn">${M.map((m, i) => m.alt ? `<section id="pn-${i}" aria-label="${kacis(m.ad)}"><div class="pn-b"><a class="pn-k" href="${m.h}">${t('Genel bakış', 'Overview')}</a>${grup(m.alt)}</div>${m.ek ? `<div><p class="pn-k">${m.ek[0]}</p>${grup(m.ek[1])}</div>` : ''}</section>` : '').join('')}</div>
</header><div class="ort" aria-hidden="true"></div>
<div class="mobil" id="mobil-menu" hidden><nav aria-label="${t('Mobil menü', 'Mobile menu')}">
  ${M.map(m => m.alt ? `<details name="mobil"><summary>${m.ad}${ikon.asagi}</summary><ul><li><a href="${m.h}">${t('Genel bakış', 'Overview')}</a></li>${[...m.alt, ...(m.ek?.[1] ?? [])].map(a => `<li><a href="${a.h}">${a.ad}</a></li>`).join('')}</ul></details>` : `<a class="tek" href="${m.h}">${m.ad}</a>`).join('\n  ')}
</nav></div>`;
}

// Sayfanın kendi menüsü: üst menünün altında, kaydırınca tepede kalır
const yerelMenu = (b, { ad, h, l, dugme }) => `<div class="yr" data-yerel><p>${h ? `<a href="${h}">${ad}</a>` : ad}</p>${l.length ? `<button type="button" aria-expanded="false" aria-controls="yr-l" aria-label="${b.t('Bu bölümün sayfaları', 'Pages in this section')}">${ikon.asagi}</button><nav id="yr-l" aria-label="${kacis(ad)}"><ul>${l.map(([a, y, bu]) => `<li><a href="${y}"${bu ? ' aria-current="page"' : ''}>${a}</a></li>`).join('')}</ul></nav>` : ''}${dugme ? `<a class="dz" href="${dugme[1]}">${dugme[0]}</a>` : ''}</div>`;
export const yerelKurumsal = b => ({ ad: b.t('Kurumsal', 'About'), h: b.u('kurumsal'), l: kurumsalSayfalar.map(([s, a]) => [b.t(a), b.u('kurumsal/' + s), b.yol.startsWith('kurumsal/' + s)]) });

function alt(b, M, iz) {
  const { t, u, kok } = b, m = y => M.find(x => x.yol === y), tel = x => `<a href="tel:${x.replace(/ /g, '')}">${x}</a>`;
  const g = (y, ek = []) => `<div><h2><a href="${m(y).h}">${m(y).ad}</a></h2><ul>${[...m(y).alt, ...(m(y).ek?.[1] ?? []), ...ek].map(a => `<li><a href="${a.h}">${a.ad}</a></li>`).join('')}</ul></div>`;
  return `<footer class="alt">
  ${iz ? `<nav class="iz" aria-label="${t('Konum', 'Breadcrumb')}"><ol><li><a href="${u('')}">${t('Ana sayfa', 'Home')}</a></li>${iz.map(([ad, h]) => `<li>${h ? `<a href="${h}">${ad}</a>` : `<span aria-current="page">${ad}</span>`}</li>`).join('')}</ol></nav>` : ''}
  <nav class="alt-m" aria-label="${t('Alt menü', 'Footer menu')}">${g('kurumsal', [m('kariyer'), m('iletisim')])}${g('sirketler')}${g('projeler')}${g('yatirimlar')}${g('surdurulebilirlik')}${g('sektorler')}</nav>
  <div class="alt-o">${iletisim.ofisler.map(o => `<address><strong>${t(o.ad)}</strong>${o.adres}<br>${tel(o.tel[0])}</address>`).join('')}</div>
  <div class="alt-s"><span>© 2026 Şehremini Grup</span><a href="mailto:info@sehreminiproje.com.tr">info@sehreminiproje.com.tr</a><a href="${kok}ortak/dosya/sehremini-grup-katalog.pdf">${t('Kurumsal katalog (PDF, 8,5 MB)', 'Corporate catalogue (PDF, 8.5 MB)')}</a></div>
  <div class="alt-s"><span>${t('Bu sayfanın diğer tasarımları:', 'This page in the other designs:')}</span><a href="${kok}tasarim-1/${b.dosya}">${t('Tasarım 1', 'Design 1')}</a><a href="${kok}tasarim-2/${b.dosya}">${t('Tasarım 2', 'Design 2')}</a><a href="${kok}">${t('Tasarım seçimine dön', 'Back to the design selection')}</a></div>
</footer>`;
}

const arama = ({ t }) => `<dialog class="ara" data-ara aria-label="${t('Site içi arama', 'Site search')}"><form method="dialog"><label for="ara-k">${ikon.ara}<span class="gizli">${t('Ne arıyorsunuz?', 'What are you looking for?')}</span></label><input id="ara-k" type="search" autocomplete="off" placeholder="${t('Proje, şirket ya da şehir', 'Project, company or city')}"><button class="ik" value="kapat" formnovalidate aria-label="${t('Aramayı kapat', 'Close search')}">${ikon.kapat}</button></form><p class="ara-durum" role="status"></p><ul class="ara-sonuc"></ul></dialog>`;

// tema: 'acik' ya da 'koyu'. yerel: sayfanın kendi menüsü. iz: altbilgideki konum satırı
export function sayfa(b, { baslik, tanim, govde, tema = 'acik', yerel, iz, sinif = '', kapakGorsel }) {
  const { t, kok, site, dil } = b, M = menu(b);
  const tam = baslik ? `${baslik} | Şehremini Grup` : t('Şehremini Grup: planlama, mimarlık, inşaat ve enerji', 'Şehremini Grup: planning, architecture, construction and energy');
  govde = govde.replace(/(\d\+?) (m²|MWe|MWm|MW|hektar|ha|km|milyon|million|bin|TL)(?![\wçğıöşü])/g, '$1 $2').replace(/(milyon|million|bin) (m²|metrekare)/g, '$1 $2');
  return `<!DOCTYPE html>
<html lang="${dil}" data-site="${site}" data-kok="${kok}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${kacis(tam)}</title>
<meta name="description" content="${kacis(tanim)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="${tema === 'koyu' ? '#000000' : '#ffffff'}">
<meta property="og:title" content="${kacis(tam)}"><meta property="og:description" content="${kacis(tanim)}">${kapakGorsel ? `<meta property="og:image" content="${b.src(kapakGorsel)}">` : ''}
<link rel="alternate" hreflang="${dil === 'tr' ? 'en' : 'tr'}" href="${b.diger}">
<link rel="icon" href="${kok}ortak/logo/simge.svg" type="image/svg+xml">
<link rel="preload" href="${kok}ortak/font/hanken-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${kok}ortak/font/hanken-grotesk-latin-ext.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${site}varlik/stil.css?${surum}">
<script>document.documentElement.classList.add('js')</script>
<script src="${site}varlik/betik.js?${surum}" defer></script>
</head>
<body class="${tema} ${sinif}">
<a class="atla" href="#icerik">${t('İçeriğe geç', 'Skip to content')}</a>
${ust(b, M, !!yerel)}
${yerel ? yerelMenu(b, yerel) : ''}
<main id="icerik">
${govde}
</main>
${alt(b, M, iz)}
${arama(b)}
</body>
</html>
`;
}
