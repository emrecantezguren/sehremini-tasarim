import { sirketler, istirakler, projeler, haberler, tarih } from '../ortak.mjs';
import { sayfa, kapak, kare, raf, yukselen, logo, bag, bas, P } from './iskelet.mjs';

const kutu = { proje: ['huyuk-devlet-hastanesi-1', '62% 100%'], yapi: ['ic-mimari-1', '58% 100%'], enerji: ['enerji-5', '42% 100%'], acs: ['acs-marmara-tesisi-2', '58% 100%'], global: ['tokat-hal-6', '60% 100%'], enr: ['enr-1', '50% 100%'] };
export const sirketKutulari = b => `<section class="dk">${sirketler.map(s => { const [g, o] = kutu[s.kisa]; return `<article>${kare(b, g, { odak: o })}<div><h2>${b.t(s.ad)}</h2><p>${b.t(s.alan)}</p><a class="dz" href="${b.u('sirketler/' + s.slug)}" aria-label="${b.t(`${s.ad[0]}: şirketi tanıyın`, `${s.ad[1]}: meet the company`)}">${b.t('Tanıyın', 'Discover')}</a></div></article>`; }).join('')}</section>`;

export function ana(b) {
  const { t, u, dil } = b;
  const ilk = kapak(b, 'rtuk-istanbul-1', { h1: t('Altı şirket.<br class="dar"> Tek grup.', 'Six companies.<br class="dar"> One group.'), boy: 14, odak: '50% 62%', alt: t('RTÜK İstanbul Hizmet Binası, gece görünümü', 'RTÜK Istanbul Office Building at night'),
    alt2: t('Şehir planlama, mimarlık, inşaat, enerji, sanayi, dış ticaret ve sağlık alanlarında çalışıyoruz.', 'We work in urban planning, architecture, construction, energy, industry, foreign trade and healthcare.'),
    dugme: `<a class="dz" href="${u('kurumsal/hakkimizda')}">${t('Grubu tanıyın', 'About the group')}</a><a class="dz dz-c" href="${u('projeler')}">${t('Projeler', 'Projects')}</a>`,
    imza: `<a href="${u('projeler/rtuk-istanbul')}">${t('RTÜK İstanbul Hizmet Binası, Beşiktaş', 'RTÜK Istanbul Office Building, Beşiktaş')}</a>`, sinif: 'kh-ana' });

  const soz = `<section class="yz ko"><p data-kelime>${t('2011’de tek şirketle başladık. Bugün altı şirketle planlıyor, tasarlıyor, inşa ediyor ve enerjiye yatırım yapıyoruz.', 'We started in 2011 with a single company. Today six companies plan, design, build and invest in energy.')}</p></section>`;

  const ortak = `<section class="ot"><h2>${t('İştirakler', 'Affiliates')}</h2>${istirakler.map(s => `<a href="${u('sirketler') + '#' + s.slug}">${logo(b, s)}<span>${s.ad}</span></a>`).join('')}</section>`;

  const vitrin = ['marmara-osb', 'gelin-damat', 'tokat-aile-hizmet-binasi', 'samsun-canik-donusum', 'rtuk-istanbul', 'aybu-yasam-merkezi', 'silifke-kalesi', 'burdur-ges', 'pazarcik-devlet-hastanesi', 'mandarin-oriental-kurucesme'].map(P);

  const tamam = projeler.filter(p => p.durum === 'tamam').length, suren = projeler.length - tamam;
  const sayi = `<section class="ban"><div class="rs"><div class="rs-b"><h2>${t('Rakamlarla grup', 'The group in figures')}</h2><p>${t(`${tamam} proje tamamlandı, ${suren} proje sürüyor.`, `${tamam} projects completed, ${suren} under way.`)}</p>${bag(u('projeler'), t('Projeleri görün', 'See the projects'))}</div><dl class="rq rq-c"><div><dt>${t('ilk şirketimizin kuruluşu', 'our first company was founded')}</dt><dd>2011</dd></div><div><dt>${t('proje, 23 ilde', 'projects in 23 provinces')}</dt><dd>${projeler.length}</dd></div><div><dt>${t('tasarladığımız kamu yapısı', 'of public buildings designed')}</dt><dd>${t('131.500', '131,500')}<small>m²</small></dd></div><div><dt>${t('hizmet verdiğimiz enerji yatırımı, yaklaşık', 'of energy investment served, approximately')}</dt><dd>700<small>MWe</small></dd></div></dl></div></section>`;

  const haber = `<section class="bl">${bas(t('Haberler', 'News'), bag(u('kurumsal/haberler'), t('Tüm haberler', 'All news')))}<ul class="hb">${haberler.slice(0, 3).map(h => haberKart(b, h)).join('')}</ul></section>`;

  return sayfa(b, { baslik: '', tema: 'koyu', tanim: t('Şehremini Grup altı şirketiyle şehir planlama, mimarlık, inşaat, enerji, sanayi ve sağlık alanlarında çalışır.', 'Şehremini Grup works in urban planning, architecture, construction, energy, industry and healthcare with six companies.'), kapakGorsel: 'rtuk-istanbul-1', sinif: 's-ana',
    govde: ilk + soz + sirketKutulari(b) + ortak + yukselen(b, P('rtuk-istanbul'), t('Önce çizdik, sonra yapıldı.', 'First drawn, then built.')) + raf(b, vitrin, { baslik: t(`${projeler.length} projeye yakından bakın`, `A closer look at ${projeler.length} projects`), link: bag(u('projeler'), t('Tüm projeler', 'All projects')) }) + sayi + haber + `<section class="cg ko"><h2>${t('Bir projeniz mi var?', 'Do you have a project?')}</h2><a class="dz" href="${u('iletisim')}">${t('Bize yazın', 'Write to us')}</a></section>` });
}

export const haberKart = (b, h) => `<li><a href="${b.u('kurumsal/haberler/' + h.slug)}">${kare(b, h.g[0], { v: 30, m: 92 })}<time datetime="${h.t}">${tarih(h.t, b.dil)}</time><h3>${b.t(h.ad)}</h3></a></li>`;
