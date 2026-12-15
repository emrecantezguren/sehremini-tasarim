import fs from 'node:fs';
import path from 'node:path';
import { KOK, kacis, sirketler, istirakler, yatirimlar, sektorler, surdurulebilirlik, kategoriler, iletisim, projeler } from '../ortak.mjs';

const svg = ad => fs.readFileSync(path.join(KOK, 'ortak/logo', ad), 'utf8');
const LOGO = svg('sehremini-grup.svg').replace('<svg', '<svg aria-hidden="true"');
const surum = Date.now().toString(36);

const ikon = {
  ara: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
  kapat: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>',
  sol: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg>',
  sag: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>',
};
export { ikon, LOGO };

export const kurumsalSayfalar = [
  ['hakkimizda', ['Hakkımızda', 'Who we are'], 'huyuk-devlet-hastanesi-2'],
  ['misyon-vizyon', ['Misyon, vizyon, hedefler', 'Mission, vision, goals'], 'silifke-kalesi-1'],
  ['baskanin-mesaji', ['Başkanın mesajı', 'Chairman’s message'], 'rtuk-istanbul-1'],
  ['yonetim-kurulu', ['Yönetim kurulu', 'Board of directors'], 'ic-mimari-1'],
  ['kilometre-taslari', ['Kilometre taşları', 'Milestones'], 'marmara-osb-6'],
  ['haberler', ['Haberler', 'News'], 'gelin-damat-1'],
];

// Menü ağacı. Üst menü, mobil menü ve alt bilgi aynı kaynaktan üretilir.
export function menu(b) {
  const { t, u } = b;
  return [
    { ad: t('Kurumsal', 'About'), h: u('kurumsal'), yol: 'kurumsal', ozet: t('Altı şirketli bir grubun kim olduğu, kimlerin yönettiği ve nereden geldiği.', 'Who the group is, who leads it and where it comes from.'),
      alt: kurumsalSayfalar.map(([s, a, g]) => ({ ad: t(a), h: u('kurumsal/' + s), g })) },
    { ad: t('Şirketler', 'Companies'), h: u('sirketler'), yol: 'sirketler', ozet: t('Her biri kendi alanında çalışan altı grup şirketi ve iki iştirak.', 'Six group companies, each in its own field, and two affiliates.'),
      alt: [...sirketler.map(s => ({ ad: t(s.ad), not: t(s.alan), h: u('sirketler/' + s.slug), g: sirketGorsel[s.kisa] })), ...istirakler.map(s => ({ ad: s.ad, not: t('İştirak', 'Affiliate'), h: u('sirketler') + '#' + s.slug, g: s.slug === 'mca-enerji' ? 'enerji-1' : 'marmara-osb-7' }))] },
    { ad: t('Yatırımlar', 'Investments'), h: u('yatirimlar'), yol: 'yatirimlar', ozet: t('Grubun yatırım yaptığı altı alan.', 'The six fields the group invests in.'),
      alt: yatirimlar.map(y => ({ ad: t(y.ad), h: u('yatirimlar/' + y.slug), g: y.g })) },
    { ad: t('Projeler', 'Projects'), h: u('projeler'), yol: 'projeler', ozet: t(`Hastaneden feribot iskelesine ${projeler.length} proje.`, `${projeler.length} projects, from hospitals to ferry terminals.`),
      alt: [{ ad: t('Tüm projeler', 'All projects'), h: u('projeler'), g: 'silifke-kalesi-1' }, { ad: t('Tamamlanan', 'Completed'), h: u('projeler?durum=tamam'), g: 'pazarcik-devlet-hastanesi-1' }, { ad: t('Devam eden', 'Ongoing'), h: u('projeler?durum=devam'), g: 'marmara-osb-1' },
        ...Object.entries(kategoriler).map(([k, a]) => ({ ad: t(a), h: u('projeler?kat=' + k), g: projeler.find(p => p.kat === k).gorsel[0], ince: 1 }))] },
    { ad: t('Sektörler', 'Sectors'), h: u('sektorler'), yol: 'sektorler', ozet: t('Çalıştığımız dört sektör ve bu sektörlerdeki işlerimiz.', 'The four sectors we work in, with our work in each.'),
      alt: sektorler.map(s => ({ ad: t(s.ad), not: t(s.ozet), h: u('sektorler/' + s.slug), g: s.g })) },
    { ad: t('Sürdürülebilirlik', 'Sustainability'), h: u('surdurulebilirlik'), yol: 'surdurulebilirlik', ozet: t('Vakıf, sanat, yeşil yatırım ve çalışma ilkelerimiz.', 'Foundation, arts, green investment and how we work.'),
      alt: surdurulebilirlik.map(s => ({ ad: t(s.ad), h: u('surdurulebilirlik/' + s.slug), g: s.slug === 'sertifikalar' ? 'enr-1' : s.g })) },
    { ad: t('Kariyer', 'Careers'), h: u('kariyer'), yol: 'kariyer' },
    { ad: t('İletişim', 'Contact'), h: u('iletisim'), yol: 'iletisim' },
  ];
}
export const sirketGorsel = { proje: 'huyuk-devlet-hastanesi-1', yapi: 'santiye-1', enerji: 'ayas-101-ges-1', acs: 'acs-marmara-tesisi-2', global: 'tokat-hal-11', enr: 'enr-1' };

function ust(b, M, acik) {
  const { t, u, resim } = b;
  const bol = b.yol.split('/')[0];
  return `<header class="ust${acik ? ' ust-acik' : ''}" data-ust>
  <div class="ust-ic">
    <a class="logo" href="${u('')}" aria-label="Şehremini Grup, ${t('ana sayfa', 'home page')}">${LOGO}</a>
    <nav class="ana-menu" aria-label="${t('Ana menü', 'Main menu')}"><ul>
      ${M.map(m => `<li${m.alt ? ' class="acilir"' : ''}><a href="${m.h}"${bol === m.yol ? ' aria-current="true"' : ''}>${m.ad}</a>${m.alt ? `
        <div class="panel"><div class="panel-ic">
          <div class="panel-bas"><p class="panel-ad">${m.ad}</p><p>${m.ozet}</p></div>
          <ul class="panel-liste" style="--r:${Math.ceil(m.alt.length / 2)}">${m.alt.map(a => `<li${a.ince ? ' class="ince"' : ''}><a href="${a.h}" data-g="${b.src(a.g, 1)}">${a.ad}${a.not ? `<small>${a.not}</small>` : ''}</a></li>`).join('')}</ul>
          <div class="panel-gorsel"><img data-src="${b.src(m.alt[0].g, 1)}" alt="" width="640" height="420"></div>
        </div></div>` : ''}</li>`).join('\n      ')}
    </ul></nav>
    <div class="ust-sag">
      <p class="dil"><span class="gizli">${t('Dil', 'Language')}</span>${b.dil === 'tr' ? `<span aria-current="true" lang="tr">TR</span><a href="${b.diger}" hreflang="en" lang="en" aria-label="English">EN</a>` : `<a href="${b.diger}" hreflang="tr" lang="tr" aria-label="Türkçe">TR</a><span aria-current="true" lang="en">EN</span>`}</p>
      <button class="ikon-d" type="button" data-ara-ac aria-label="${t('Sitede ara', 'Search the site')}">${ikon.ara}</button>
      <button class="menu-d" type="button" data-menu-ac aria-expanded="false" aria-controls="mobil-menu"><span class="gizli">${t('Menü', 'Menu')}</span><i></i><i></i></button>
    </div>
  </div>
</header>
<div class="mobil" id="mobil-menu" hidden><nav aria-label="${t('Mobil menü', 'Mobile menu')}">
  ${M.map(m => m.alt ? `<details name="mobil"><summary>${m.ad}</summary><ul><li><a href="${m.h}">${t('Genel bakış', 'Overview')}</a></li>${m.alt.filter(a => !a.ince && a.h !== m.h).map(a => `<li><a href="${a.h}">${a.ad}</a></li>`).join('')}</ul></details>` : `<a class="tek" href="${m.h}">${m.ad}</a>`).join('\n  ')}
</nav></div>`;
}

function alt(b, M) {
  const { t, u, kok } = b;
  const [ank, ist, bal] = iletisim.ofisler;
  return `<footer class="alt">
  <div class="alt-cagri"><h2>${t('Arsanız, projeniz ya da yatırımınız için konuşalım.', 'Let’s talk about your land, project or investment.')}</h2><a class="dugme" href="${u('iletisim')}">${t('Bize yazın', 'Write to us')}</a></div>
  <div class="alt-ic">
    <div class="alt-ofis">
      ${[ank, ist, bal].map(o => `<address><strong>${t(o.ad)}</strong>${o.adres}<br><a href="tel:${o.tel[0].replace(/ /g, '')}">${o.tel[0]}</a></address>`).join('')}
      <p><a href="mailto:info@sehreminiproje.com.tr">info@sehreminiproje.com.tr</a></p>
    </div>
    <nav class="alt-menu" aria-label="${t('Alt menü', 'Footer menu')}">
      ${M.filter(m => m.alt && ['kurumsal', 'sirketler', 'yatirimlar', 'surdurulebilirlik'].includes(m.yol)).map(m => `<div><a class="alt-bas" href="${m.h}">${m.ad}</a><ul>${m.alt.slice(0, m.yol === 'sirketler' ? 6 : 9).map(a => `<li><a href="${a.h}">${a.ad}</a></li>`).join('')}</ul></div>`).join('')}
      <div><span class="alt-bas">${t('Diğer', 'More')}</span><ul>${M.filter(m => ['projeler', 'sektorler', 'kariyer', 'iletisim'].includes(m.yol)).map(m => `<li><a href="${m.h}">${m.ad}</a></li>`).join('')}<li><a href="${kok}ortak/dosya/sehremini-grup-katalog.pdf">${t('Kurumsal katalog (PDF)', 'Corporate catalogue (PDF)')}</a></li></ul></div>
    </nav>
  </div>
  <div class="alt-logo">${LOGO}</div>
  <div class="alt-son"><p>© 2026 Şehremini Grup</p><p class="alt-gec"><a href="${kok}tasarim-2/${b.dosya}">${t('Bu sayfayı Tasarım 2’de gör', 'See this page in Design 2')}</a><a href="${kok}tasarim-3/${b.dosya}">${t('Tasarım 3’te gör', 'See it in Design 3')}</a><a href="${kok}">${t('Tasarım seçimine dön', 'Back to the design selection')}</a></p></div>
</footer>`;
}

function arama(b) {
  const { t } = b;
  return `<dialog class="ara" data-ara aria-label="${t('Site içi arama', 'Site search')}"><form method="dialog"><label for="ara-k">${t('Ne arıyorsunuz?', 'What are you looking for?')}</label><button class="ikon-d" value="kapat" aria-label="${t('Aramayı kapat', 'Close search')}">${ikon.kapat}</button></form>
  <input id="ara-k" type="search" autocomplete="off" placeholder="${t('Proje, şirket, şehir', 'Project, company, city')}"><p class="ara-durum" role="status"></p><ul class="ara-sonuc"></ul></dialog>`;
}

export function sayfa(b, { baslik, tanim, govde, sinif = '', acik = false, kapakGorsel }) {
  const { t, kok, site, dil } = b;
  const M = menu(b);
  const tam = baslik ? `${baslik} | Şehremini Grup` : t('Şehremini Grup: planlama, mimarlık, inşaat ve enerji', 'Şehremini Grup: planning, architecture, construction and energy');
  // Sayı ile birimi aynı satırda kalsın
  govde = govde.replace(/(\d\+?) (m²|MWe|MWm|MW|hektar|ha|km|milyon|million|bin|TL)(?![\wçğıöşü])/g, '$1\u00a0$2').replace(/(milyon|million|bin)\u0020(m²|metrekare)/g, '$1\u00a0$2');
  return `<!DOCTYPE html>
<html lang="${dil}" data-site="${site}" data-kok="${kok}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${kacis(tam)}</title>
<meta name="description" content="${kacis(tanim)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#1d1b1f">
<meta property="og:title" content="${kacis(tam)}"><meta property="og:description" content="${kacis(tanim)}">${kapakGorsel ? `<meta property="og:image" content="${b.src(kapakGorsel)}">` : ''}
<link rel="alternate" hreflang="${dil === 'tr' ? 'en' : 'tr'}" href="${b.diger}">
<link rel="icon" href="${kok}ortak/logo/simge.svg" type="image/svg+xml">
<link rel="preload" href="${kok}ortak/font/mona-sans-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${site}varlik/stil.css?${surum}">
<script>document.documentElement.classList.add('js')</script>
<script src="${site}varlik/betik.js?${surum}" defer></script>
</head>
<body class="${sinif}">
<a class="atla" href="#icerik">${t('İçeriğe geç', 'Skip to content')}</a>
${ust(b, M, acik)}
<main id="icerik">
${govde}
</main>
${alt(b, M)}
${arama(b)}
</body>
</html>
`;
}

// ---- Sayfalarda tekrar kullanılan parçalar ----

export const iz = (b, ...parca) => `<nav class="iz" aria-label="${b.t('Konum', 'Breadcrumb')}"><ol><li><a href="${b.u('')}">${b.t('Ana sayfa', 'Home')}</a></li>${parca.map(([ad, h]) => `<li>${h ? `<a href="${h}">${ad}</a>` : `<span aria-current="page">${ad}</span>`}</li>`).join('')}</ol></nav>`;

export const yer = p => [p.ilce, p.il].filter((x, i, a) => x && a.indexOf(x) === i).join(', ');

export function projeKart(b, p, { sinif = '', sizes = '(min-width:900px) 33vw, 100vw', h = 'h3' } = {}) {
  const { t, u, resim } = b;
  return `<a class="pk ${sinif}" href="${u('projeler/' + p.slug)}"><span class="pk-g">${resim(p.gorsel[0], { sizes })}</span><span class="pk-y"><${h}>${t(p.ad)}</${h}><span>${[yer(p), p.yil].filter(Boolean).join(' · ')}</span></span></a>`;
}

// Çizilen / yapılan: aynı binanın projesi ile bitmiş fotoğrafı, çekilebilir ayraçla
export const ciftler = { 'tokat-aile-hizmet-binasi': [1, 7], 'rtuk-istanbul': [7, 8], 'pazarcik-devlet-hastanesi': [1, 11] };
export function kiyas(b, p, { gizli = false, id = '' } = {}) {
  const { t, resim } = b;
  const [x, y] = ciftler[p.slug].map(n => `${p.slug}-${n}`);
  return `<div class="kiyas" data-kiyas${id ? ` id="${id}"` : ''}${gizli ? ' hidden' : ''}>
  <figure class="kiyas-a">${resim(x, { sizes: '70vw', alt: t(`${p.ad[0]}, mimari proje görseli`, `${p.ad[1]}, design image`) })}<figcaption>${t('Çizdiğimiz', 'As designed')}</figcaption></figure>
  <figure class="kiyas-b">${resim(y, { sizes: '70vw', alt: t(`${p.ad[0]}, tamamlanan binanın fotoğrafı`, `${p.ad[1]}, photograph of the completed building`) })}<figcaption>${t('Yapılan', 'As built')}</figcaption></figure>
  <button type="button" class="kiyas-k" role="slider" aria-label="${t('Proje ile binayı karşılaştır', 'Compare design and building')}" aria-valuemin="15" aria-valuemax="85" aria-valuenow="50"><svg viewBox="0 0 40 24" width="34" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 5 5 12l7 7M28 5l7 7-7 7"/></svg></button>
</div>`;
}
