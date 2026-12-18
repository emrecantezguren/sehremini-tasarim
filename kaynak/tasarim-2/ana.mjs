import { projeler, yatirimlar, haberler, sirketler, tarih } from '../ortak.mjs';
import { sayfa, plan, P, S, sirketGorsel, yer, kiyas, ciftler } from './iskelet.mjs';
import { haritaCiz } from './harita.mjs';

const ilSayisi = new Set(projeler.map(p => p.il).filter(Boolean)).size;

// Açılış planı: kent havadan görünür, yollar açılır, her parsel bir şirkete ayrılır
const genis = [1400, 1000, { yol: [0, 640, 1400, 520], a: { yol: [590, 0, 520, 1000], a: { yol: [0, 452, 700, 372], a: 'baslik', b: 'harita' }, b: { yol: [1110, 0, 1180, 1000], a: 'proje', b: 'enerji' } },
  b: { yol: [545, 0, 470, 1000], a: 'yapi', b: { yol: [840, 400, 800, 1000], a: 'acs', b: { yol: [1120, 400, 1150, 1000], a: 'global', b: 'enr' } } } }];
const dar = [390, 1230, { yol: [0, 345, 390, 305], a: 'baslik', b: { yol: [0, 580, 390, 615], a: 'proje', b: { yol: [0, 850, 390, 820], a: { yol: [215, 500, 190, 900], a: 'yapi', b: 'enerji' }, b: { yol: [0, 1040, 390, 1065], a: { yol: [180, 800, 205, 1100], a: 'acs', b: 'global' }, b: { yol: [226, 1000, 205, 1230], a: 'enr', b: 'harita' } } } } }];

// Arsadan yapıya dört pafta
const katman = [
  ['etut-1', ['Arsa ölçülür', 'The land is surveyed'], ['Hâlihazır harita ve zemin etüdü hazırlanır, mülkiyet araştırılır.', 'We map the site, test the ground and research ownership.'], 'proje', null],
  ['elbistan-seker-fabrikasi-2', ['Planı çizilir', 'The plan is drawn'], ['Nazım ve uygulama imar planları kurum onaylarıyla kesinleşir.', 'Master and zoning plans are finalised with the authorities.'], 'proje', 'elbistan-seker-fabrikasi'],
  ['samsun-canik-donusum-3', ['Mimarisi tasarlanır', 'The buildings are designed'], ['Mimari ve mühendislik projeleri aynı ekipte tamamlanır.', 'One team completes the architecture and engineering.'], 'proje', 'samsun-canik-donusum'],
  ['santiye-1', ['Yapısı kurulur', 'It gets built'], ['Yapım, tadilat ve anahtar teslim iç mimari işleri sahada yürür.', 'Construction, refurbishment and turnkey interiors follow on site.'], 'yapi', null],
];

const secmeG = [1400, 860, { yol: [0, 470, 1400, 400], a: { yol: [760, 0, 830, 860], a: 'a', b: 'b' }, b: { yol: [430, 300, 395, 860], a: 'c', b: { yol: [930, 300, 975, 860], a: 'd', b: 'e' } } }];
const secmeD = [390, 1080, { yol: [0, 250, 390, 225], a: 'a', b: { yol: [0, 455, 390, 480], a: 'b', b: { yol: [0, 700, 390, 675], a: { yol: [205, 400, 185, 720], a: 'c', b: 'd' }, b: 'e' } } }];

export function ana(b) {
  const { t, u, resim, dil } = b;
  const sirket = (k, ek = {}) => ({ [k]: { h: u('sirketler/' + S(k).slug), g: sirketGorsel[k], ad: t(S(k).ad), not: t(S(k).alan), sinif: 'p-' + k, ...ek } });
  const secme = ['marmara-osb', 'silifke-kalesi', 'bodrum-loft', 'rtuk-istanbul', 'emirdag-devlet-hastanesi'].map(P);
  const govde = `
<section class="acilis" aria-label="Şehremini Grup">
${plan(b, { genis, dar, sinif: 'plan-a', zemin: 'samsun-canik-donusum-2', etiket: t('Grup şirketleri', 'Group companies'), parsel: {
    baslik: { ic: `<h1>${t('Arsadan şehre, altı şirketle', 'From land to city, with six companies')}</h1>`, sinif: 'p-koyu', ust: true, yw: 420, yh: 320, bosluk: 44, mw: 320, mh: 200, mbosluk: 22 },
    ...sirket('proje', { yw: 420, mw: 340, oncelik: true }), ...sirket('enerji', { yw: 190, yh: 110, mw: 140, mh: 72 }), ...sirket('yapi', { yw: 380, mw: 150, mh: 72 }),
    ...sirket('acs', { yw: 230, yh: 92, mw: 130, mh: 66 }), ...sirket('global', { yw: 230, yh: 92, mw: 140, mh: 66 }), ...sirket('enr', { yw: 200, yh: 110, mw: 150, mh: 92 }),
    harita: { h: u('projeler'), sinif: 'p-kirmizi', ad: t(`${projeler.length} proje`, `${projeler.length} projects`), not: t(`${ilSayisi} ilde, haritada görün`, `in ${ilSayisi} provinces, on the map`), yw: 300, yh: 80, mw: 130, mh: 88 } } })}
</section>

<section class="soz"><p>${t(`Temmuz 2011’de bir <a href="${u('sirketler/sehremini-proje')}">planlama şirketiyle</a> başladık. Bugün planladığımızı <a href="${u('sirketler/sehremini-yapi')}">inşa ediyor</a>, <a href="${u('sirketler/sehremini-enerji')}">enerjiye</a>, <a href="${u('sirketler/acs-marmara')}">sanayiye</a>, <a href="${u('sirketler/enr-ilac-medikal')}">sağlığa</a> ve <a href="${u('sirketler/sehremini-global')}">dış ticarete</a> yatırım yapıyoruz.`, `We started in July 2011 with a <a href="${u('sirketler/sehremini-proje')}">planning company</a>. Today we also <a href="${u('sirketler/sehremini-yapi')}">build</a> what we plan and invest in <a href="${u('sirketler/sehremini-enerji')}">energy</a>, <a href="${u('sirketler/acs-marmara')}">industry</a>, <a href="${u('sirketler/enr-ilac-medikal')}">healthcare</a> and <a href="${u('sirketler/sehremini-global')}">foreign trade</a>.`)}</p>
<a class="bag" href="${u('kurumsal/hakkimizda')}">${t('Grubun hikâyesi', 'The story of the group')}</a></section>

<section class="kat" data-katman>
  <div class="kat-y"><h2>${t('Bir arsa dört paftada yapıya dönüşür', 'Land becomes a building in four sheets')}</h2>
  <ol>${katman.map(([, a, m, s, p], i) => `<li><button type="button" data-i="${i}" aria-pressed="${i === 1}"><strong>${t(a)}</strong><span>${t(m)}</span></button><p><a href="${u('sirketler/' + S(s).slug)}">${t(S(s).ad)}</a>${p ? `<a href="${u('projeler/' + p)}">${t('Görseldeki:', 'Shown:')} ${t(P(p).ad)}</a>` : ''}</p></li>`).join('')}</ol></div>
  <div class="kat-g" aria-hidden="true"><div>${katman.map(([g], i) => `<figure style="--i:${i}"${i === 1 ? ' class="on"' : ''}>${resim(g, { sizes: '(min-width:1100px) 40vw, 80vw', odak: i === 1 ? '100% 50%' : '' })}</figure>`).join('')}</div></div>
</section>

<section class="ha"><div class="ha-b"><h2>${t(`${ilSayisi} ilde ${projeler.length} proje`, `${projeler.length} projects in ${ilSayisi} provinces`)}</h2><a class="bag" href="${u('projeler')}">${t('Proje haritasını aç', 'Open the project map')}</a></div>
${haritaCiz(b, { secili: P('samsun-canik-donusum') })}</section>

<section class="sec5"><h2 class="gizli">${t('Seçili projeler', 'Selected projects')}</h2>${plan(b, { genis: secmeG, dar: secmeD, etiket: t('Seçili projeler', 'Selected projects'), baslikSeviye: 'h3', parsel: Object.fromEntries(secme.map((p, i) => ['abcde'[i], { h: u('projeler/' + p.slug), g: p.gorsel[0], ad: t(p.ad), not: [yer(p), p.yil].filter(Boolean).join(', '), yw: [460, 360, 280, 380, 290][i], yh: [100, 100, 110, 100, 120][i], mw: i === 2 || i === 3 ? 140 : 280, mh: i === 2 || i === 3 ? 84 : 70 }])) })}</section>

<section class="cb"><div class="cb-y"><h2>${t('Projesi ve kendisi', 'The design and the real thing')}</h2><p>${t('Tokat Aile ve Sosyal Hizmetler Binası’nın çizimi solda, bitmiş hali sağda. Ayracı çekerek karşılaştırın.', 'The design of the Tokat Family and Social Services Building is on the left, the finished building on the right. Drag the divider to compare.')}</p><a class="bag" href="${u('projeler/tokat-aile-hizmet-binasi')}">${t('Projeyi inceleyin', 'View the project')}</a></div>${kiyas(b, P('tokat-aile-hizmet-binasi'))}</section>

<section class="ya"><h2>${t('Yatırım alanları', 'Where we invest')}</h2><ul>${yatirimlar.map(y => `<li><a href="${u('yatirimlar/' + y.slug)}"><span class="ya-g">${resim(y.g, { sizes: '(min-width:1100px) 14vw, 34vw' })}</span><span><strong>${t(y.ad)}</strong>${t(y.ozet)}</span></a></li>`).join('')}</ul></section>

<section class="gu"><div class="ha-b"><h2>${t('Haberler', 'News')}</h2><a class="bag" href="${u('kurumsal/haberler')}">${t('Tüm haberler', 'All news')}</a></div>
<ul>${haberler.slice(0, 4).map(h => `<li><a href="${u('kurumsal/haberler/' + h.slug)}"><time datetime="${h.t}">${tarih(h.t, dil)}</time><h3>${t(h.ad)}</h3><span class="gu-g">${resim(h.g[0], { sizes: '(min-width:1100px) 18vw, 34vw' })}</span></a></li>`).join('')}</ul></section>

<section class="vk">${plan(b, { genis: [1400, 620, { yol: [880, 0, 760, 620], a: 'g', b: 'y' }], dar: [390, 560, { yol: [0, 290, 390, 250], a: 'g', b: 'y' }], parsel: { g: { g: 'vakif-1' }, y: { sinif: 'p-koyu', yw: 440, yh: 330, bosluk: 56, mw: 330, mh: 220, mbosluk: 20, ic: `<h2>${t('Kazancın bir kısmı topluma döner', 'Part of what we earn goes back to society')}</h2><span class="vk-m">${t('Ersoy Eğitim Kültür ve Sanat Vakfı 2022’den beri eğitim, kültür ve sosyal hizmetler için çalışıyor.', 'Since 2022 the Ersoy Education, Culture and Arts Foundation has worked for education, culture and social services.')}</span><a class="bag" href="${u('surdurulebilirlik/vakif')}">${t('Vakfı tanıyın', 'About the foundation')}</a>` } } })}</section>`;
  return sayfa(b, { tanim: t('Şehremini Grup, altı şirketiyle planlama, mimarlık, inşaat, enerji, sanayi, dış ticaret ve sağlık alanlarında çalışır.', 'With its six companies, Şehremini Grup works in planning, architecture, construction, energy, industry, foreign trade and healthcare.'), govde, sinif: 's-ana', kapakGorsel: 'samsun-canik-donusum-2' });
}
