import { surdurulebilirlik, projeler, kariyer as KR, iletisim as IL, sirketler, kacis } from '../ortak.mjs';
import { sayfa, iz, projeKart } from './iskelet.mjs';

const U = (b, s) => iz(b, [b.t('Sürdürülebilirlik', 'Sustainability'), b.u('surdurulebilirlik')], [b.t(s.ad)]);
const M = (b, s) => `<div class="metin">${s.metin.map(m => `<p>${b.t(m)}</p>`).join('')}</div>`;
const P = s => projeler.find(p => p.slug === s);

function dizin(b) {
  const { t, u, resim } = b;
  const govde = `<section class="su">
  <div class="su-s">${iz(b, [t('Sürdürülebilirlik', 'Sustainability')])}<div><h1>${t('Ülkesine ve insanına fayda üretmek', 'Creating benefit for country and people')}</h1><p>${t('Vizyonumuz gelir ve kârla sınırlı değil. Vakfımız, yeşil yatırımlarımız ve çalışma ilkelerimiz aynı amaca hizmet ediyor.', 'Our vision goes beyond income and profit. Our foundation, our green investments and the way we work all serve this purpose.')}</p></div></div>
  <ul>${surdurulebilirlik.map((s, i) => `<li><a href="${u('surdurulebilirlik/' + s.slug)}">${resim(s.slug === 'sertifikalar' ? 'enr-2' : s.g, { sizes: '(min-width:900px) 54vw, 100vw', oncelik: !i })}<span><strong>${t(s.ad)}</strong>${t(s.ozet)}</span></a></li>`).join('')}</ul>
</section>`;
  return sayfa(b, { baslik: t('Sürdürülebilirlik', 'Sustainability'), tanim: t('Vakıf, sanat, yeşil yatırımlar, politikalar, sertifikalar ve iş güvenliği.', 'Foundation, arts, green investment, policies, certificates and safety.'), govde, kapakGorsel: 'vakif-2' });
}

const cizim = {
  vakif: (b, s) => { const { t, resim, kok } = b; return `<section class="va"><figure>${resim('vakif-2', { oncelik: true })}</figure><div class="va-l"><img src="${kok}ortak/logo/ersoy-vakfi.svg" alt="Ersoy Eğitim Kültür ve Sanat Vakfı"></div></section>${U(b, s)}
<section class="iki"><div><h1 class="va-h">${t(s.ozet)}</h1>${M(b, s)}</div><figure>${resim('vakif-3', { sizes: '(min-width:900px) 36vw, 100vw' })}</figure></section>
<section class="va-k"><h2>${t('Vakıf yönetimi', 'Foundation board')}</h2><ul>${s.kurul.map(([ad, a, e]) => `<li><strong>${ad}</strong>${t(a, e)}</li>`).join('')}</ul><address>${s.adres}<br><a class="bag" href="mailto:${s.eposta}">${s.eposta}</a></address></section>`; },

  sanat: (b, s) => { const { t, resim } = b; return `<section class="sn-k">${resim('vakif-1', { oncelik: true })}<h1>${t(s.ad)}</h1></section>${U(b, s)}
<section class="tekm">${M(b, s)}</section>
<section class="sn-m"><figure>${resim('restorasyon-1', { sizes: '(min-width:900px) 34vw, 100vw' })}</figure>${projeKart(b, P('silifke-kalesi'), { sizes: '(min-width:900px) 60vw, 100vw' })}</section>`; },

  yatirimlarimiz: (b, s) => { const { t, u, resim } = b; return `${U(b, s)}<section class="ye"><h1>${t(s.ad)}</h1><p class="ye-s"><strong>~700</strong> MWe</p><p class="ye-a">${t('gücünde yenilenebilir enerji yatırımına hizmet verdik', 'of renewable energy investment served')}</p></section>
<div class="ye-g">${['enerji-2', 'enerji-5', 'enerji-3'].map(g => `<figure>${resim(g, { sizes: '(min-width:900px) 40vw, 100vw' })}</figure>`).join('')}</div>
<section class="iki">${M(b, s)}<div class="ye-l"><a class="bag" href="${u('sirketler/sehremini-enerji')}">${t('Şehremini Enerji', 'Şehremini Enerji')}</a><a class="bag" href="${u('sirketler')}#mca-enerji">MCA Enerji</a><a class="bag" href="${u('projeler?kat=enerji')}">${t('Enerji projeleri', 'Energy projects')}</a></div></section>`; },

  politikalar: (b, s) => { const { t } = b; return `${U(b, s)}<section class="po"><h1>${t(s.ozet)}</h1><dl>${s.madde.map(([a, m]) => `<div><dt>${t(a)}</dt><dd>${t(m)}</dd></div>`).join('')}</dl></section>`; },

  sertifikalar: (b, s) => { const { t, resim } = b; return `${U(b, s)}<section class="ce" data-galeri><header><h1>${t(s.ad)}</h1><p>${t(s.ozet)}. ${t('Büyütmek için belgeye tıklayın.', 'Click a document to enlarge it.')}</p></header>${s.belge.map(x => `<figure><button type="button" data-buyut="${b.src(x.g)}" aria-label="${t('Büyüt', 'Enlarge')}: ${kacis(t(x.ad))}">${resim(x.g, { sizes: '400px', oncelik: true, alt: t(x.ad) })}</button><figcaption><strong>${t(x.ad)}</strong>${x.kim}<br>${t(x.veren)}</figcaption></figure>`).join('')}</section>`; },

  'is-sagligi-ve-guvenligi': (b, s) => { const { t, resim } = b; return `<section class="yt isg"><div class="yt-y">${U(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p></div><figure>${resim('santiye-6', { sizes: '(min-width:900px) 60vw, 100vw', oncelik: true })}</figure></section>
<section class="tekm">${M(b, s)}</section><section class="isg-l"><ul>${s.adim.map(([a, m]) => `<li><h2>${t(a)}</h2><p>${t(m)}</p></li>`).join('')}</ul><figure>${resim('santiye-3', { sizes: '(min-width:900px) 42vw, 100vw' })}</figure></section>`; },
};

function surdur(b, s) {
  const { t, u } = b;
  const gez = `<nav class="sg" aria-label="${t('Sürdürülebilirlik başlıkları', 'Sustainability topics')}"><ul>${surdurulebilirlik.map(x => `<li><a href="${u('surdurulebilirlik/' + x.slug)}"${x === s ? ' aria-current="page"' : ''}>${t(x.ad)}</a></li>`).join('')}</ul></nav>`;
  return sayfa(b, { baslik: t(s.ad), tanim: t(s.ozet), govde: cizim[s.slug](b, s) + gez, acik: ['vakif', 'sanat'].includes(s.slug), kapakGorsel: s.g });
}

const alan = (b, ad, etiket, { tur = 'text', zorunlu = true, tamam = '', sinif = '' } = {}) => `<label class="al ${sinif}"><span>${etiket}${zorunlu ? '' : ` <i>(${b.t('isteğe bağlı', 'optional')})</i>`}</span>${tur === 'metin' ? `<textarea name="${ad}" rows="5"${zorunlu ? ' required' : ''}></textarea>` : `<input name="${ad}" type="${tur}"${tamam ? ` autocomplete="${tamam}"` : ''}${zorunlu ? ' required' : ''}>`}</label>`;

function kariyer(b) {
  const { t, resim } = b;
  const govde = `<section class="ka"><figure>${resim('vakif-3', { oncelik: true })}</figure><h1>${t('Birlikte çalışalım', 'Work with us')}</h1></section>
${iz(b, [t('Kariyer', 'Careers')])}
<section class="iki ka-i"><div><div class="metin"><p>${t(KR.metin)}</p></div>
  <p class="ka-e">${t('Özgeçmişinizi doğrudan da gönderebilirsiniz:', 'You can also send your CV directly:')}<br><a class="bag" href="mailto:${KR.eposta}">${KR.eposta}</a></p></div>
<form class="form" data-posta="${KR.eposta}" data-konu="${t('İş başvurusu', 'Job application')}" novalidate><h2>${t('Başvuru formu', 'Application form')}</h2>
  ${alan(b, 'ad', t('Ad soyad', 'Full name'), { tamam: 'name' })}${alan(b, 'eposta', t('E-posta', 'E-mail'), { tur: 'email', tamam: 'email' })}${alan(b, 'telefon', t('Telefon', 'Phone'), { tur: 'tel', tamam: 'tel' })}
  <label class="al"><span>${t('Başvurduğunuz şirket', 'Company')}</span><select name="sirket"><option>${t('Fark etmez', 'No preference')}</option>${sirketler.map(s => `<option>${t(s.ad)}</option>`).join('')}</select></label>
  ${alan(b, 'meslek', t('Mesleğiniz', 'Profession'), { tamam: 'organization-title', sinif: 'al-t' })}
  ${alan(b, 'mesaj', t('Kendinizden kısaca bahsedin', 'Tell us briefly about yourself'), { tur: 'metin', sinif: 'al-t' })}
  <div class="al-t"><button class="dugme">${t('Başvuruyu hazırla', 'Prepare application')}</button><p class="form-n">${t('E-posta uygulamanız bilgiler yazılmış olarak açılır. Göndermeden önce özgeçmişinizi ekleyin.', 'Your e-mail app opens with the details filled in. Attach your CV before sending.')}</p><p class="form-d" role="status"></p></div>
</form></section>`;
  return sayfa(b, { baslik: t('Kariyer', 'Careers'), tanim: t(KR.metin).slice(0, 155), govde, acik: true, kapakGorsel: 'vakif-3' });
}

function iletisim(b) {
  const { t } = b;
  const harita = o => `https://www.google.com/maps?q=${encodeURIComponent(o.harita)}&hl=${b.dil}&z=${o.slug === 'balikesir' ? 10 : 15}&output=embed`;
  const govde = `${iz(b, [t('İletişim', 'Contact')])}
<section class="il"><h1>${t('İletişim', 'Contact')}</h1>
  <div class="il-o"><div role="tablist" aria-label="${t('Ofisler', 'Offices')}">${IL.ofisler.map((o, i) => `<button type="button" role="tab" id="o-${o.slug}" aria-controls="p-${o.slug}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${(([sh, ...e]) => `${sh}<span class="sek-e"> ${e.join(' ')}</span>`)(t(o.ad).split(' '))}</button>`).join('')}</div>
  ${IL.ofisler.map((o, i) => `<div class="il-p" role="tabpanel" id="p-${o.slug}" aria-labelledby="o-${o.slug}"${i ? ' hidden' : ''}><address><span>${o.adres}</span>${o.tel.map(x => `<a href="tel:${x.replace(/ /g, '')}">${x}</a>`).join('')}<a class="bag" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.harita)}" target="_blank" rel="noopener">${t('Yol tarifi al', 'Get directions')}</a></address><div class="harita"><iframe title="${kacis(t(o.ad))} ${t('haritası', 'map')}" ${i ? 'data-src' : 'src'}="${kacis(harita(o))}" loading="lazy" referrerpolicy="no-referrer"></iframe></div></div>`).join('')}</div>
</section>
<section class="iki il-f"><div><h2>${t('Hangi konuda?', 'What is it about?')}</h2><ul class="birim">${IL.birimler.map(([a, e]) => `<li>${t(a)}<a href="mailto:${e}">${e}</a></li>`).join('')}</ul></div>
<form class="form" data-posta="${IL.birimler[0][1]}" novalidate><h2>${t('Bize yazın', 'Write to us')}</h2>
  <label class="al al-t"><span>${t('Konu', 'Subject')}</span><select name="birim" data-birim>${IL.birimler.map(([a, e]) => `<option value="${e}">${t(a)}</option>`).join('')}</select></label>
  ${alan(b, 'ad', t('Ad soyad', 'Full name'), { tamam: 'name' })}${alan(b, 'kurum', t('Kurum', 'Organisation'), { zorunlu: false, tamam: 'organization' })}${alan(b, 'eposta', t('E-posta', 'E-mail'), { tur: 'email', tamam: 'email' })}${alan(b, 'telefon', t('Telefon', 'Phone'), { tur: 'tel', zorunlu: false, tamam: 'tel' })}
  ${alan(b, 'mesaj', t('Mesajınız', 'Your message'), { tur: 'metin', sinif: 'al-t' })}
  <div class="al-t"><button class="dugme">${t('Mesajı hazırla', 'Prepare message')}</button><p class="form-n">${t('Mesajınız seçtiğiniz birimin adresiyle e-posta uygulamanızda açılır.', 'Your message opens in your e-mail app, addressed to the department you chose.')}</p><p class="form-d" role="status"></p></div>
</form></section>`;
  return sayfa(b, { baslik: t('İletişim', 'Contact'), tanim: t('Şehremini Grup Ankara, İstanbul ve Balıkesir ofisleri.', 'Şehremini Grup offices in Ankara, Istanbul and Balıkesir.'), govde });
}

export const rotalar = () => [['surdurulebilirlik', dizin], ...surdurulebilirlik.map(s => ['surdurulebilirlik/' + s.slug, surdur, s]), ['kariyer', kariyer], ['iletisim', iletisim]];
