import { sirketler, projeler, yatirimlar, haberler, hakkimizda, tarih } from '../ortak.mjs';
import { sayfa, projeKart, kiyas, ciftler, sirketGorsel, yer } from './iskelet.mjs';

const P = s => projeler.find(p => p.slug === s);
const cepheGorsel = { proje: 'huyuk-devlet-hastanesi-1', yapi: 'gelin-damat-1', enerji: 'ayas-101-ges-1', acs: 'marmara-osb-6', global: 'tokat-hal-11', enr: 'luleburgaz-adsm-1' };

export function ana(b) {
  const { t, u, resim } = b;
  const cift = Object.keys(ciftler).map(P);
  const [once, ...diger] = haberler;
  const mozaik = ['silifke-kalesi', 'mandarin-oriental-kurucesme', 'bodrum-loft', 'rtuk-istanbul', 'aybu-yasam-merkezi', 'marmara-osb'].map(P);
  const govde = `
<section class="cephe" data-cephe aria-label="${t('Grup şirketleri', 'Group companies')}">
  <div class="cephe-g" aria-hidden="true">${sirketler.map((s, i) => `<div${i ? '' : ' class="on"'}>${i ? resim(cepheGorsel[s.kisa]).replace(' src=', ' data-src=').replace(' srcset=', ' data-srcset=') : resim(cepheGorsel[s.kisa], { oncelik: true })}</div>`).join('')}</div>
  <div class="cephe-b"><h1>${t('Şehri planlıyor, yapıyı kuruyoruz.', 'We plan the city and build it.')}</h1></div>
  <ol class="cephe-k">
    ${sirketler.map((s, i) => `<li class="kanat${i ? '' : ' on'}"><a href="${u('sirketler/' + s.slug)}"><span class="kanat-ad">${t(s.ad)}</span><span class="kanat-d"><span>${t(s.ozet)}</span><span class="kanat-git">${t('Şirketi tanıyın', 'Meet the company')}</span></span></a></li>`).join('\n    ')}
  </ol>
  <button type="button" class="cephe-dur" data-cephe-dur aria-pressed="false"><span class="dur">${t('Durdur', 'Pause')}</span><span class="oynat">${t('Oynat', 'Play')}</span></button>
</section>

<section class="grup">
  <p class="grup-y">${t(hakkimizda.giris)}</p>
  <div class="grup-a">
    <dl class="kunye">
      <div><dt>${t('Kuruluş', 'Founded')}</dt><dd>2011</dd></div>
      <div><dt>${t('Grup şirketi', 'Group companies')}</dt><dd>6</dd></div>
      <div><dt>${t('Hizmet verilen enerji yatırımı', 'Energy investment served')}</dt><dd>${t('~700 MWe', '~700 MWe')}</dd></div>
      <div><dt>${t('Tasarlanan kamu yapısı', 'Public buildings designed')}</dt><dd>${t('131.500 m²', '131,500 m²')}</dd></div>
    </dl>
    <a class="bag" href="${u('kurumsal/hakkimizda')}">${t('Grubu tanıyın', 'About the group')}</a>
  </div>
</section>

<section class="kapilar" aria-label="${t('Proje ve yapı', 'Design and construction')}">
  ${sirketler.slice(0, 2).map(s => `<a class="kapi" href="${u('sirketler/' + s.slug)}">${resim(s.kisa === 'proje' ? 'samsun-canik-donusum-1' : 'santiye-1', { sizes: '(min-width:900px) 50vw, 100vw' })}
    <div class="kapi-y"><h2>${t(s.ad)}</h2><ul>${s.hizmetler.slice(0, 5).map(h => `<li>${t(h.ad)}</li>`).join('')}</ul></div></a>`).join('\n  ')}
</section>

<section class="ayakta">
  <div class="ayakta-b"><h2>${t('Çizdiklerimiz bugün ayakta.', 'What we drew is standing today.')}</h2>
  <p>${t('Solda projesi, sağda bitmiş hali. Ortadaki çizgiyi sürükleyin.', 'The design on the left, the finished building on the right. Drag the line between them.')}</p></div>
  <div class="ayakta-s" role="tablist" aria-label="${t('Binalar', 'Buildings')}">${cift.map((p, i) => `<button type="button" role="tab" id="s-${p.slug}" aria-controls="k-${p.slug}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${t(p.ad)}<small>${[yer(p), t(p.alan)].join(' · ')}</small></button>`).join('')}</div>
  <div class="ayakta-k">${cift.map((p, i) => `<div role="tabpanel" id="k-${p.slug}" aria-labelledby="s-${p.slug}"${i ? ' hidden' : ''}>${kiyas(b, p)}</div>`).join('')}</div>
</section>

<section class="secme">
  <div class="secme-b"><h2>${t('Seçili projeler', 'Selected projects')}</h2><a class="bag" href="${u('projeler')}">${t(`${projeler.length} projenin tamamı`, `All ${projeler.length} projects`)}</a></div>
  <div class="mozaik">${mozaik.map((p, i) => projeKart(b, p, { sinif: 'm' + (i + 1), sizes: i === 0 || i === 2 ? '(min-width:900px) 66vw, 100vw' : '(min-width:900px) 34vw, 100vw' })).join('')}</div>
</section>

<section class="alanlar" data-alanlar>
  <div class="alanlar-l"><h2>${t('Yatırım yaptığımız alanlar', 'Where we invest')}</h2>
    <ul>${yatirimlar.map((y, i) => `<li><a href="${u('yatirimlar/' + y.slug)}" data-i="${i}"${i ? '' : ' class="on"'}><strong>${t(y.ad)}</strong><span>${t(y.ozet)}</span></a></li>`).join('')}</ul></div>
  <div class="alanlar-g" aria-hidden="true">${yatirimlar.map((y, i) => `<div${i ? '' : ' class="on"'}>${resim(y.g, { sizes: '(min-width:900px) 50vw, 1px' })}</div>`).join('')}</div>
</section>

<section class="gundem">
  <div class="secme-b"><h2>${t('Haberler', 'News')}</h2><a class="bag" href="${u('kurumsal/haberler')}">${t('Tüm haberler', 'All news')}</a></div>
  <div class="gundem-i">
    <a class="gundem-o" href="${u('kurumsal/haberler/' + once.slug)}">${resim(once.g[0], { sizes: '(min-width:900px) 50vw, 100vw' })}<time datetime="${once.t}">${tarih(once.t, b.dil)}</time><h3>${t(once.ad)}</h3></a>
    <ul>${diger.slice(0, 4).map(h => `<li><a href="${u('kurumsal/haberler/' + h.slug)}">${resim(h.g[0], { sizes: '180px' })}<span><time datetime="${h.t}">${tarih(h.t, b.dil)}</time><strong>${t(h.ad)}</strong></span></a></li>`).join('')}</ul>
  </div>
</section>

<section class="vakif-b">${resim('vakif-1', { sizes: '100vw' })}
  <div><h2>${t('Kazandığımızı paylaşmak için bir vakıf kurduk.', 'We set up a foundation to share what we earn.')}</h2><p>${t('Ersoy Eğitim Kültür ve Sanat Vakfı 2022’den beri eğitim, kültür, sanat ve sosyal hizmetler alanında çalışıyor.', 'Since 2022 the Ersoy Education, Culture and Arts Foundation has worked in education, culture, the arts and social services.')}</p><a class="dugme" href="${u('surdurulebilirlik/vakif')}">${t('Vakfı tanıyın', 'About the foundation')}</a></div>
</section>`;
  return sayfa(b, { tanim: t(hakkimizda.giris), govde, sinif: 's-ana', acik: true, kapakGorsel: 'huyuk-devlet-hastanesi-1' });
}
