import { sirketler, istirakler, yatirimlar, haberler, tarih } from '../ortak.mjs';
import { sayfa, siluet, oran, ayar, projeSiluet, cadde, gecis, logo, bag, P, S } from './iskelet.mjs';

// Kapakta altı şirket: her birinin binası ve gökyüzü ayrı
const SAHNE = [
  ['proje', 'huyuk-devlet-hastanesi', { g: 'huyuk-devlet-hastanesi-1', gok: 'sabah', cek: .085, mw: 2.1, mx: .5 }],
  ['yapi', 'gelin-damat', { gok: 'gece', cek: .015, mw: 1.7, mx: .12 }],
  ['enerji', 'burdur-ges', { gok: 'ogle', cek: .02, mw: 2, mx: .6 }],
  ['acs', 'marmara-osb', { gok: 'sabah', cek: 0, mw: 2.2, mx: .5 }],
  ['global', 'tokat-hal', { gok: 'aksam', cek: 0, mw: 2.6, mx: .75 }],
  ['enr', 'luleburgaz-adsm', { gok: 'ogle', cek: .02, mw: 1.7, mx: .3 }],
].map(([k, p, x]) => ({ s: S(k), p: P(p), ...projeSiluet[p], ...x }));

export function ana(b) {
  const { t, u, resim, dil } = b;
  const kapak = `<section class="as gok-sabah" data-sahneler>
  <h1>${t('Şehrin ufkunu<br>çiziyoruz', 'We draw the<br>city’s horizon')}</h1>
  <div class="as-l" role="tablist" aria-label="${t('Grup şirketleri', 'Group companies')}">${SAHNE.map((x, i) => `<button type="button" role="tab" id="s-${i}" aria-controls="k-${i}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${t(x.s.ad)}</button>`).join('')}</div>
  <div class="as-g">${SAHNE.map((x, i) => `<div class="as-r${i ? '' : ' on'}" data-gok="${x.gok}" style="--o:${oran(x.g)};--cek:${x.cek};--mw:${x.mw};--mx:${x.mx}">${siluet(b, x.g, { oncelik: !i, sizes: `(min-width:900px) 100vw, ${x.mw * 100}vw`, alt: t(x.p.ad) })}</div>`).join('')}</div>
  <div class="as-k">${SAHNE.map((x, i) => `<div role="tabpanel" id="k-${i}" aria-labelledby="s-${i}"${i ? ' hidden' : ''}><h2>${t(x.s.ad)}</h2><p>${t(x.s.ozet)}</p>${bag(u('sirketler/' + x.s.slug), t('Şirketi tanıyın', 'Meet the company'))}<a class="as-p" href="${u('projeler/' + x.p.slug)}">${t('Görseldeki proje:', 'Pictured:')} <span>${t(x.p.ad)}</span></a></div>`).join('')}</div>
</section>`;

  const giris = `<section class="an-g"><h2>${t('2011’de tek şirketle başladık. Bugün altı şirketle planlıyor, tasarlıyor, inşa ediyor ve enerjiye yatırım yapıyoruz.', 'We started in 2011 with a single company. Today six companies plan, design, build and invest in energy.')}</h2>
  <div><p>${t('Kamu kurumları için 131.500 m² bina tasarladık. Yaklaşık 700 MWe gücünde enerji yatırımına hizmet verdik.', 'We have designed 131,500 m² of public buildings and served energy investments of about 700 MWe.')}</p>${bag(u('kurumsal/hakkimizda'), t('Grubu tanıyın', 'About the group'))}</div>
  <ul class="an-l">${[...sirketler.map(s => [s, u('sirketler/' + s.slug)]), ...istirakler.map(s => [s, u('sirketler') + '#' + s.slug])].map(([s, h]) => `<li><a href="${h}">${logo(b, s)}</a></li>`).join('')}</ul></section>`;

  const iki = `<section class="an-i"><div class="an-ib"><h2>${t('Biri çiziyor, biri yapıyor', 'One draws, one builds')}</h2><p>${t('Pazarcık Devlet Hastanesi, önce çizimde sonra yerinde.', 'Pazarcık State Hospital, first on paper and then on site.')} ${bag(u('projeler/pazarcik-devlet-hastanesi'), t('Projeyi inceleyin', 'View the project'))}</p></div>${gecis(b, P('pazarcik-devlet-hastanesi'))}
  <div class="an-is">${['proje', 'yapi'].map(S).map(s => `<article><h3>${t(s.ad)}</h3><p>${t(s.ozet)}</p><ul>${s.hizmetler.map(h => `<li>${t(h.ad)}</li>`).join('')}</ul><a class="dugme d-acik" href="${u('sirketler/' + s.slug)}">${t(`${s.ad[0]} sayfası`, `Visit ${s.ad[1]}`)}</a></article>`).join('')}</div></section>`;

  const enerji = `<section class="an-e gok-ogle"><div class="an-ey"><h2>${t('Yaklaşık 700 MWe enerji yatırımına hizmet verdik', 'We have served about 700 MWe of energy investment')}</h2><p>${t('Rüzgâr, güneş, su ve biyogaz santrallerinin planlamasında, izinlerinde ve kurulumunda çalıştık.', 'We have worked on the planning, permits and installation of wind, solar, hydro and biogas plants.')}</p>${bag(u('sirketler/sehremini-enerji'), 'Şehremini Enerji')}</div><div class="an-eg"><span aria-hidden="true">700</span>${siluet(b, 'enerji-5', { alt: t('Rüzgâr türbinleri', 'Wind turbines') })}</div></section>`;

  const alan = `<section class="an-y"><h2>${t('Altı alanda yatırım yapıyoruz', 'We invest in six fields')}</h2><ul>${yatirimlar.map(y => `<li><a href="${u('yatirimlar/' + y.slug)}"><strong>${t(y.ad)}</strong><span>${t(y.ozet)}</span></a></li>`).join('')}</ul></section>`;

  const haber = `<section class="an-h"><div class="an-hb"><h2>${t('Haberler', 'News')}</h2>${bag(u('kurumsal/haberler'), t('Tüm haberler', 'All news'))}</div><ul>${haberler.slice(0, 3).map((h, i) => `<li style="--b:${[1, .7, .84][i]}"><a href="${u('kurumsal/haberler/' + h.slug)}"><span class="an-hg">${resim(h.g[0], { sizes: '(min-width:900px) 40vw, 100vw' })}</span><time datetime="${h.t}">${tarih(h.t, dil)}</time><h3>${t(h.ad)}</h3></a></li>`).join('')}</ul></section>`;

  const son = `<section class="an-s gok-aksam" style="--o:${oran('silifke-kalesi-4')}"><div><h2>${t('Bir arsanız, projeniz ya da yatırımınız varsa konuşalım', 'If you have land, a project or an investment in mind, let’s talk')}</h2><a class="dugme" href="${u('iletisim')}">${t('Bize yazın', 'Write to us')}</a></div>${siluet(b, 'silifke-kalesi-4', { alt: t('Silifke Kalesi Kazı Evi, mimari proje görseli', 'Silifke Castle Excavation House, design image') })}</section>`;

  const sokak = ['rtuk-istanbul', 'emirdag-devlet-hastanesi', 'silifke-kalesi', 'samsun-canik-donusum', 'aybu-yasam-merkezi', 'tokat-aile-hizmet-binasi', 'tokat-hal', 'huyuk-devlet-hastanesi', 'mandarin-oriental-kurucesme', 'marmara-osb'].map(P);
  return sayfa(b, { baslik: '', tanim: t('Şehremini Grup altı şirketiyle şehir planlama, mimarlık, inşaat, enerji, sanayi ve sağlık alanlarında çalışır.', 'Şehremini Grup works in urban planning, architecture, construction, energy, industry and healthcare with six companies.'),
    govde: kapak + giris + iki + cadde(b, sokak, { baslik: t('Projelerimizden bir cadde', 'A street of our projects'), gok: 'sabah', link: bag(u('projeler'), t('Tüm projeler', 'All projects')) }) + enerji + alan + haber + son, sinif: 's-ana', kapakGorsel: 'huyuk-devlet-hastanesi-1' });
}
