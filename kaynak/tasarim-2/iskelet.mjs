import fs from 'node:fs';
import path from 'node:path';
import { KOK, kacis, sirketler, istirakler, yatirimlar, sektorler, surdurulebilirlik, kategoriler, iletisim, projeler, gorseller } from '../ortak.mjs';
import { ada, yaziYeri, izgara } from './parsel.mjs';

const svg = ad => fs.readFileSync(path.join(KOK, 'ortak/logo', ad), 'utf8');
export const LOGO = svg('sehremini-grup.svg').replace('<svg', '<svg aria-hidden="true"');
const LOGOTAM = svg('sehremini-grup-tam.svg').replace('<svg', '<svg aria-hidden="true"');
const surum = Date.now().toString(36);

const ik = (d, s = 24) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">${d}</svg>`;
export const ikon = {
  ara: ik('<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>', 22), kapat: ik('<path d="m5 5 14 14M19 5 5 19"/>'),
  sol: ik('<path d="M20 12H4m7-7-7 7 7 7"/>'), sag: ik('<path d="M4 12h16m-7-7 7 7-7 7"/>'), uc: ik('<path d="m9 5 7 7-7 7"/>', 18), dis: ik('<path d="M7 17 17 7M9 7h8v8"/>', 18),
};

// Lejant renkleri: imar planı gösterimlerinden türetildi (sarı konut, mor sanayi, turuncu turizm…)
export const renk = { saglik: '#4fb0d0', idari: '#2f6bb0', kultur: '#a5693c', turizm: '#e8832f', donusum: '#e6bb2e', kiyi: '#159a93', enerji: '#74a13d', sanayi: '#8a59a9', imar: '#4a5f63' };
export const leke = k => `<i class="leke" style="--r:${renk[k]}"></i>`;

export const sirketGorsel = { proje: 'aybu-yasam-merkezi-1', yapi: 'ic-mimari-1', enerji: 'enerji-1', acs: 'acs-marmara-tesisi-2', global: 'tokat-hal-10', enr: 'enr-1' };
export const kurumsalSayfalar = [
  ['hakkimizda', ['Hakkımızda', 'Who we are'], 'emirdag-devlet-hastanesi-2', ['Altı şirketin kuruluş sırası ve gruptaki yeri', 'How the six companies came together']],
  ['misyon-vizyon', ['Misyon, vizyon, hedefler', 'Mission, vision, goals'], 'silifke-kalesi-3', ['Neyi, neden yaptığımız', 'What we do and why']],
  ['baskanin-mesaji', ['Başkanın mesajı', 'Chairman’s message'], 'ic-mimari-2', ['Burhan Ersoy’dan', 'From Burhan Ersoy']],
  ['yonetim-kurulu', ['Yönetim kurulu', 'Board of directors'], 'ic-mimari-1', ['Üç üye ve özgeçmişleri', 'Three members and their biographies']],
  ['kilometre-taslari', ['Kilometre taşları', 'Milestones'], 'marmara-osb-6', ['2011’den 2025’e dokuz adım', 'Nine steps from 2011 to 2025']],
  ['haberler', ['Haberler', 'News'], 'marmara-osb-8', ['Projelerden ve şirketlerden', 'From our projects and companies']],
];
export const yer = p => [p.ilce, p.il].filter((x, i, a) => x && a.indexOf(x) === i).join(', ');

export function menu(b) {
  const { t, u } = b;
  return [
    { ad: t('Kurumsal', 'About'), yol: 'kurumsal', alt: kurumsalSayfalar.map(([s, a, g]) => ({ ad: t(a), h: u('kurumsal/' + s), g, y: 'kurumsal/' + s })) },
    { ad: t('Şirketler', 'Companies'), yol: 'sirketler', alt: [...sirketler.map(s => ({ ad: t(s.ad), not: t(s.alan), h: u('sirketler/' + s.slug), g: sirketGorsel[s.kisa], y: 'sirketler/' + s.slug })), ...istirakler.map(s => ({ ad: s.ad, not: t('İştirak', 'Affiliate'), h: u('sirketler') + '#' + s.slug, g: s.slug === 'mca-enerji' ? 'enerji-5' : 'marmara-osb-7' }))] },
    { ad: t('Projeler', 'Projects'), yol: 'projeler', alt: Object.entries(kategoriler).map(([k, a]) => ({ ad: t(a), k, h: u('projeler?kat=' + k), g: projeler.find(p => p.kat === k).gorsel[0] })) },
    { ad: t('Yatırımlar', 'Investments'), yol: 'yatirimlar', alt: yatirimlar.map(y => ({ ad: t(y.ad), h: u('yatirimlar/' + y.slug), g: y.g, y: 'yatirimlar/' + y.slug })) },
    { ad: t('Sektörler', 'Sectors'), yol: 'sektorler', alt: sektorler.map(s => ({ ad: t(s.ad), not: t(s.ozet), h: u('sektorler/' + s.slug), g: s.g, y: 'sektorler/' + s.slug })) },
    { ad: t('Sürdürülebilirlik', 'Sustainability'), yol: 'surdurulebilirlik', alt: surdurulebilirlik.map(s => ({ ad: t(s.ad), h: u('surdurulebilirlik/' + s.slug), g: s.slug === 'sertifikalar' ? 'enr-2' : s.g, y: 'surdurulebilirlik/' + s.slug })) },
    { ad: t('Kariyer', 'Careers'), yol: 'kariyer' },
    { ad: t('İletişim', 'Contact'), yol: 'iletisim' },
  ].map(m => ({ ...m, h: u(m.yol) }));
}

const dilSec = b => `<p class="dil"><span class="gizli">${b.t('Dil', 'Language')}</span>${b.dil === 'tr' ? `<span aria-current="true" lang="tr">TR</span><a href="${b.diger}" hreflang="en" lang="en" aria-label="English">EN</a>` : `<a href="${b.diger}" hreflang="tr" lang="tr" aria-label="Türkçe">TR</a><span aria-current="true" lang="en">EN</span>`}</p>`;

// Paftanın lejant sütunu: menü hep solda durur, bulunulan bölümün alt sayfaları içinde açılır
function lejant(b, M) {
  const { t, u } = b, [bol] = b.yol.split('/');
  return `<header class="lej" data-lej>
  <a class="logo" href="${u('')}" aria-label="Şehremini Grup, ${t('ana sayfa', 'home page')}">${LOGO}</a>
  <nav class="lej-m" aria-label="${t('Ana menü', 'Main menu')}"><ul>${M.map((m, i) => `
    <li${m.alt ? ' data-ucan' : ''}${bol === m.yol ? ' class="bu"' : ''}><div class="lej-s"><a href="${m.h}"${b.yol === m.yol ? ' aria-current="page"' : ''}>${m.ad}</a>${m.alt ? `<button type="button" aria-expanded="false" aria-controls="u-${i}" aria-label="${kacis(m.ad)}: ${t('alt sayfalar', 'sub-pages')}">${ikon.uc}</button>` : ''}</div>
      ${m.alt && bol === m.yol && m.yol !== 'projeler' ? `<ul class="lej-a">${m.alt.filter(a => a.y).map(a => `<li><a href="${a.h}"${b.yol.startsWith(a.y) ? ' aria-current="page"' : ''}>${a.ad}</a></li>`).join('')}</ul>` : ''}
      ${m.alt ? `<div class="ucan" id="u-${i}"><p class="ucan-ad">${m.ad}</p><ul>${m.alt.map(a => `<li><a href="${a.h}" data-g="${b.src(a.g, 1)}">${a.k ? leke(a.k) : ''}<span>${a.ad}${a.not ? `<small>${a.not}</small>` : ''}</span></a></li>`).join('')}</ul><div class="ucan-g"><img data-src="${b.src(m.alt[0].g, 1)}" alt="" width="640" height="420"></div></div>` : ''}</li>`).join('')}
  </ul></nav>
  <a class="lej-t" href="tel:+903124661418">+90 312 466 14 18</a>
  <div class="lej-e">${dilSec(b)}<button class="ikon-d" type="button" data-ara-ac aria-label="${t('Sitede ara', 'Search the site')}">${ikon.ara}</button><button class="menu-d" type="button" data-menu-ac aria-expanded="false" aria-controls="mobil-menu"><span class="gizli">${t('Menü', 'Menu')}</span><i></i><i></i></button></div>
</header>
<div class="mobil" id="mobil-menu" hidden><nav aria-label="${t('Mobil menü', 'Mobile menu')}">
  ${M.map(m => m.alt ? `<details name="mobil"><summary>${m.ad}</summary><ul><li><a href="${m.h}">${t('Genel bakış', 'Overview')}</a></li>${m.alt.map(a => `<li><a href="${a.h}">${a.k ? leke(a.k) : ''}${a.ad}</a></li>`).join('')}</ul></details>` : `<a class="tek" href="${m.h}">${m.ad}</a>`).join('\n  ')}
</nav></div>`;
}

// Alt bilgi, çizim paftalarının köşesindeki antet gibi kurulur
function antet(b) {
  const { t, u, kok } = b;
  return `<footer class="antet-k"><div class="antet">
  <div class="an-l">${LOGOTAM}</div>
  <div class="an-c"><p>${t('Bir arsanız, projeniz ya da yatırımınız varsa konuşalım.', 'If you have land, a project or an investment in mind, let’s talk.')}</p><a class="dugme" href="${u('iletisim')}">${t('Bize yazın', 'Write to us')}</a></div>
  ${iletisim.ofisler.map(o => `<address><strong>${t(o.ad)}</strong><span>${o.adres}</span><a href="tel:${o.tel[0].replace(/ /g, '')}">${o.tel[0]}</a></address>`).join('')}
  <nav class="an-m" aria-label="${t('Alt menü', 'Footer menu')}"><ul>${menu(b).map(m => `<li><a href="${m.h}">${m.ad}</a></li>`).join('')}</ul></nav>
  <div class="an-s"><a href="mailto:info@sehreminiproje.com.tr">info@sehreminiproje.com.tr</a><a href="${kok}ortak/dosya/sehremini-grup-katalog.pdf">${t('Kurumsal katalog (PDF, 8,5 MB)', 'Corporate catalogue (PDF, 8.5 MB)')}</a></div>
  <div class="an-t"><span>© 2026 Şehremini Grup</span><a href="${kok}tasarim-1/${b.dosya}">${t('Bu sayfayı Tasarım 1’de gör', 'See this page in Design 1')}</a><a href="${kok}">${t('Tasarım seçimine dön', 'Back to the design selection')}</a></div>
</div></footer>`;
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
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${kacis(tam)}</title>
<meta name="description" content="${kacis(tanim)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#ffffff">
<meta property="og:title" content="${kacis(tam)}"><meta property="og:description" content="${kacis(tanim)}">${kapakGorsel ? `<meta property="og:image" content="${b.src(kapakGorsel)}">` : ''}
<link rel="alternate" hreflang="${dil === 'tr' ? 'en' : 'tr'}" href="${b.diger}">
<link rel="icon" href="${kok}ortak/logo/simge.svg" type="image/svg+xml">
<link rel="preload" href="${kok}ortak/font/literata-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${kok}ortak/font/instrument-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${site}varlik/stil.css?${surum}">
<script>document.documentElement.classList.add('js');try{if(sessionStorage.pafta)document.documentElement.classList.add('gordu');sessionStorage.pafta=1}catch{}</script>
<script src="${site}varlik/betik.js?${surum}" defer></script>
</head>
<body class="${sinif}">
<a class="atla" href="#icerik">${t('İçeriğe geç', 'Skip to content')}</a>
${lejant(b, menu(b))}
<div class="pafta">
<main id="icerik">
${govde}
</main>
${antet(b)}
</div>
${arama(b)}
</body>
</html>
`;
}

// ---- Parçalar ----
export const iz = (b, ...p) => `<nav class="iz" aria-label="${b.t('Konum', 'Breadcrumb')}"><ol><li><a href="${b.u('')}">${b.t('Ana sayfa', 'Home')}</a></li>${p.map(([ad, h]) => `<li>${h ? `<a href="${h}">${ad}</a>` : `<span aria-current="page">${ad}</span>`}</li>`).join('')}</ol></nav>`;

// Plan: parsellere bölünmüş alan. Geniş ve dar ekran için ayrı kesim alır.
// parsel: { h, g, ad, not, ic (hazır HTML), sinif, odak, ust, yw, yh }
export function plan(b, { genis, dar, parsel, sinif = '', zemin = '', etiket = '', yol = 12, pah = 18, baslikSeviye = 'h2' }) {
  const [W, H, A] = genis, [w, h, a] = dar, G = ada(W, H, A, { yol, pah }), D = ada(w, h, a, { yol: 7, pah: 10 });
  const say = Object.keys(parsel).length;
  return `<div class="plan ${sinif}" style="--en:${W}/${H};--men:${w}/${h}"${etiket ? ` role="group" aria-label="${kacis(etiket)}"` : ''}>${Object.entries(parsel).map(([ad, p], i) => {
    const g = G[ad], d = D[ad]; if (!g || !d) throw new Error('Parsel yok: ' + ad);
    const y = yaziYeri(g, W, H, p.yw ?? 300, p.yh ?? 92, { ust: p.ust, bosluk: p.bosluk ?? 30 }), m = yaziYeri(d, w, h, p.mw ?? 150, p.mh ?? 64, { ust: p.must ?? p.ust, bosluk: p.mbosluk ?? 16 });
    const st = `--k:${g.kapali};--a:${g.acik};--d:${g.dar};--mk:${d.kapali};--ma:${d.acik};--md:${d.dar};--yl:${y.sol}%;--yy:${p.ust ? y.ust : y.alt}%;--yw:${y.en}%;--myl:${m.sol}%;--myy:${(p.must ?? p.ust) ? m.ust : m.alt}%;--myw:${m.en}%;--s:${i}`;
    const kutu = o => o.kutu.replace(/left|top|width|height/g, x => '--' + x[0]), km = o => o.kutu.replace(/left|top|width|height/g, x => '--m' + x[0]);
    const E = p.h ? 'a' : p.buyut ? 'button' : 'div', ic = p.ic ?? (p.ad ? `<${baslikSeviye}>${p.ad}</${baslikSeviye}>${p.not ? `<span>${p.not}</span>` : ''}` : '');
    return `<${E}${p.h ? ` href="${p.h}"` : p.buyut ? ` type="button" data-buyut="${b.src(p.g)}" aria-label="${kacis(p.buyut)}"` : ''} class="p ${p.sinif ?? ''}${p.g ? ' p-f' : ''}${p.ust ? ' p-u' : ''}${(p.must ?? p.ust) ? ' p-mu' : ''}" style="${st}"${p.ek ?? ''}><span class="p-i">${p.g ? `<span class="p-g" style="${kutu(g)};${km(d)}">${b.resim(p.g, { sizes: p.sizes ?? '(min-width:1100px) 45vw, 100vw', oncelik: p.oncelik, odak: p.odak, alt: p.alt ?? '' })}</span>` : ''}${zemin ? `<span class="p-z">${b.resim(zemin, { oncelik: true })}</span>` : ''}</span>${ic ? `<span class="p-y">${ic}</span>` : ''}</${E}>`;
  }).join('')}</div>`.replace('--say', say);
}

export function projeKart(b, p, { sizes = '(min-width:1100px) 28vw, 100vw', h = 'h3', sinif = '' } = {}) {
  const { t, u, resim } = b;
  return `<a class="pk ${sinif}" href="${u('projeler/' + p.slug)}"><span class="pk-g">${resim(p.gorsel[0], { sizes })}</span><span class="pk-y"><${h}>${t(p.ad)}</${h}><span>${leke(p.kat)}${[yer(p), p.yil].filter(Boolean).join(', ') || t(kategoriler[p.kat])}</span></span></a>`;
}

export const ciftler = { 'tokat-aile-hizmet-binasi': [1, 7], 'rtuk-istanbul': [7, 8], 'pazarcik-devlet-hastanesi': [1, 11] };
export function kiyas(b, p) {
  const { t, resim } = b, [x, y] = ciftler[p.slug].map(n => `${p.slug}-${n}`);
  return `<div class="kiyas" data-kiyas>
  <figure class="kiyas-a">${resim(x, { sizes: '70vw', alt: t(`${p.ad[0]}, mimari proje görseli`, `${p.ad[1]}, design image`) })}<figcaption>${t('Proje', 'Design')}</figcaption></figure>
  <figure class="kiyas-b">${resim(y, { sizes: '70vw', alt: t(`${p.ad[0]}, tamamlanan binanın fotoğrafı`, `${p.ad[1]}, photograph of the completed building`) })}<figcaption>${t('Bina', 'Building')}</figcaption></figure>
  <button type="button" class="kiyas-k" role="slider" aria-label="${t('Proje ile binayı karşılaştır', 'Compare design and building')}" aria-valuemin="12" aria-valuemax="88" aria-valuenow="50"><i></i></button>
</div>`;
}
export const P = s => { const p = projeler.find(x => x.slug === s); if (!p) throw new Error('Proje yok: ' + s); return p; };
export const S = s => sirketler.find(x => x.slug === s || x.kisa === s);
export const logo = (b, s) => `<img src="${b.kok}ortak/logo/${s.logo}" alt="${kacis(Array.isArray(s.ad) ? b.t(s.ad) : s.ad)}" loading="lazy">`;
export const metin = (b, m, s = '') => `<div class="metin ${s}">${m.map(x => `<p>${b.t(x)}</p>`).join('')}</div>`;
export const foto = p => p.gorsel.filter(g => gorseller[g].t === 'f');

// Fotoğraf adası. genis/dar: satırdaki kare sayıları; oge(g, i) → parsel seçenekleri
const bolum = { 1: [1], 2: [2], 3: [1, 2], 4: [1, 3], 5: [2, 3], 6: [1, 2, 3], 7: [2, 3, 2], 8: [1, 2, 3, 2], 9: [2, 3, 1, 3], 10: [1, 2, 3, 1, 3], 11: [1, 2, 3, 2, 3], 12: [1, 3, 2, 3, 1, 2] };
const bolumDar = { 1: [1], 2: [1, 1], 3: [1, 2], 4: [1, 2, 1], 5: [1, 2, 2], 6: [1, 2, 1, 2], 7: [1, 2, 2, 2], 8: [1, 2, 1, 2, 2], 9: [1, 2, 2, 2, 2], 10: [1, 2, 1, 2, 2, 2], 11: [1, 2, 2, 2, 2, 2], 12: [1, 2, 1, 2, 2, 2, 2] };
export function adaCiz(b, liste, oge, { boy = { 1: 720, 2: 540, 3: 430 }, boyDar = { 1: 250, 2: 210 }, sinif = '', etiket = '' } = {}) {
  const n = liste.length;
  return plan(b, { sinif: 'plan-f ' + sinif, etiket, baslikSeviye: 'h3', genis: izgara(1400, bolum[n], boy), dar: izgara(390, bolumDar[n], boyDar, .05), parsel: Object.fromEntries(liste.map((x, i) => ['g' + i, oge(x, i, bolum[n])])) });
}
