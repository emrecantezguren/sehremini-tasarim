import { surdurulebilirlik, kariyer as KR, iletisim as IL, sirketler, kacis } from '../ortak.mjs';
import { sayfa, kapak, giris, kare, buyut, metin, bag, bas, ikon, P } from './iskelet.mjs';
import { belgeler } from './sirketler.mjs';

const gor = { vakif: 'vakif-2', sanat: 'vakif-1', yatirimlarimiz: 'enerji-2', politikalar: 'silifke-kalesi-2', sertifikalar: 'enr-2', 'is-sagligi-ve-guvenligi': 'santiye-6' };

function dizin(b) {
  const { t, u } = b;
  const govde = `${kapak(b, 'burdur-ges-1', { h1: t('Ülkesine ve insanına fayda üretmek', 'Creating benefit for country and people'), acik: true, odak: '50% 100%', alt: t('Burdur Güneş Enerji Santrali', 'Burdur Solar Power Plant') })}
<section class="mt"><p>${t('Vizyonumuz gelir ve kârla sınırlı değil. Vakfımız, yeşil yatırımlarımız ve çalışma ilkelerimiz aynı amaca hizmet ediyor.', 'Our vision goes beyond income and profit. Our foundation, our green investments and the way we work all serve this purpose.')}</p></section>
<ul class="su">${surdurulebilirlik.map(s => `<li><a href="${u('surdurulebilirlik/' + s.slug)}">${kare(b, gor[s.slug], { v: 14, m: 28 })}<span><h2>${t(s.ad)}</h2><small>${t(s.ozet)}</small></span>${ikon.sag}</a></li>`).join('')}</ul>`;
  return sayfa(b, { baslik: t('Sürdürülebilirlik', 'Sustainability'), tanim: t('Vakıf, sanat, yeşil yatırımlar, politikalar, sertifikalar ve iş güvenliği.', 'Foundation, arts, green investment, policies, certificates and safety.'), govde, kapakGorsel: 'vakif-2', iz: [[t('Sürdürülebilirlik', 'Sustainability')]] });
}

const cizim = {
  vakif(b, s) {
    const { t, kok } = b;
    return { govde: `<section class="va"><img src="${kok}ortak/logo/ersoy-vakfi.svg" alt="" width="220" height="100"><h1>${t(s.ozet)}</h1></section><div class="ga">${kare(b, 'vakif-2', { v: 50, m: 94, oncelik: true, alt: t('Konferans salonu', 'Conference hall') })}${kare(b, 'vakif-1', { v: 50, m: 94, oncelik: true, alt: t('Dolu bir konser salonu', 'A full concert hall') })}</div>
<section class="mt">${metin(b, s.metin)}</section>
<section class="bl bl-s">${bas(t('Vakıf yönetimi', 'Foundation board'))}<dl class="kn">${s.kurul.map(([ad, a, e]) => `<div><dt>${ad}</dt><dd>${t(a, e)}</dd></div>`).join('')}<div><dt>${t('Adres', 'Address')}</dt><dd>${s.adres}</dd></div><div><dt>${t('E-posta', 'E-mail')}</dt><dd><a href="mailto:${s.eposta}">${s.eposta}</a></dd></div></dl></section>` };
  },
  sanat(b, s) {
    const { t, u } = b, r = ['silifke-kalesi-1', 'restorasyon-1', 'restorasyon-3', 'vakif-1'];
    return { tema: 'koyu', govde: `${giris(t(s.ad), t(s.ozet))}<div class="ga" data-galeri>${r.map((g, i) => buyut(b, g, i + 1, [t('Silifke Kalesi Kazı Evi, mimari proje görseli', 'Silifke Castle Excavation House, design image'), t('Restorasyon çalışması', 'Restoration work'), t('Özgün duvar katmanları', 'Original wall layers'), t('Dolu bir konser salonu', 'A full concert hall')][i], { v: 50, m: 94, oncelik: i < 2 })).join('')}</div>
<section class="mt">${metin(b, s.metin)}<div class="hd-b">${bag(u('projeler/silifke-kalesi'), t(P('silifke-kalesi').ad))}</div></section><div class="bl"></div>` };
  },
  yatirimlarimiz(b, s) {
    const { t, u } = b, r = [['enerji-5', ['Rüzgâr', 'Wind']], ['enerji-6', ['Güneş', 'Solar']], ['enerji-3', ['Su', 'Hydro']], ['enerji-4', ['Biyogaz', 'Biogas']]];
    return { govde: `${giris(t(s.ad), t(s.ozet))}<ul class="al4 al4-b">${r.map(([g, a]) => `<li>${kare(b, g, { v: 24, m: 46, oncelik: true })}<strong>${t(a)}</strong></li>`).join('')}</ul>
<section class="en-r"><p><strong style="background-image:linear-gradient(rgb(0 0 0/.26),rgb(0 0 0/.26)),url(${b.src('enerji-2')})">~700 MWe</strong><span>${t('gücünde yenilenebilir enerji yatırımına hizmet verdik', 'of renewable energy investment served')}</span></p></section>
<section class="mt" style="padding-top:0">${metin(b, s.metin)}<div class="hd-b">${bag(u('sirketler/sehremini-enerji'), 'Şehremini Enerji')}${bag(u('sirketler') + '#mca-enerji', 'MCA Enerji')}${bag(u('projeler?kat=enerji'), t('Enerji projeleri', 'Energy projects'))}</div></section><div class="bl"></div>` };
  },
  politikalar(b, s) {
    const { t } = b;
    return { govde: `${giris(t(s.ad), t(s.ozet))}<dl class="po">${s.madde.map(([a, m]) => `<div><dt>${t(a)}</dt><dd>${t(m)}</dd></div>`).join('')}</dl>` };
  },
  sertifikalar(b, s) {
    const { t } = b;
    return { govde: `${giris(t(s.ad), `${t(s.ozet)}. ${t('Tamamını görmek için belgeye tıklayın.', 'Click a document to see it in full.')}`)}<section class="bl-s" data-galeri><h2 class="gizli">${t('Belgeler', 'Documents')}</h2>${belgeler(b, s.belge)}</section>` };
  },
  'is-sagligi-ve-guvenligi'(b, s) {
    const { t } = b;
    return { tema: 'koyu', govde: `<section class="yt"><div><h1 class="u2">${t(s.ad)}</h1>${metin(b, s.metin)}</div>${kare(b, 'santiye-6', { v: 50, m: 94, oncelik: true, alt: t('Koruyucu eldivenle taş kesimi', 'Stone cutting with protective gloves') })}</section>
<section class="bl bl-s">${bas(t(s.ozet))}<ol class="rq rq-g rq-u">${s.adim.map(([a, m], i) => `<li><b aria-hidden="true">${i + 1}</b><div><h3>${t(a)}</h3><p>${t(m)}</p></div></li>`).join('')}</ol></section>` };
  },
};
function surdur(b, s) {
  const { t, u } = b, { tema, govde } = cizim[s.slug](b, s);
  return sayfa(b, { baslik: t(s.ad), tanim: t(s.ozet), tema, govde, kapakGorsel: s.g, iz: [[t('Sürdürülebilirlik', 'Sustainability'), u('surdurulebilirlik')], [t(s.ad)]],
    yerel: { ad: t('Sürdürülebilirlik', 'Sustainability'), h: u('surdurulebilirlik'), l: surdurulebilirlik.map(x => [t(x.ad), u('surdurulebilirlik/' + x.slug), x === s]) } });
}

const alan = (b, ad, etiket, { tur = 'text', zorunlu = true, tamam = '', sinif = '' } = {}) => `<label class="al ${sinif}"><span>${etiket}${zorunlu ? '' : ` <i>(${b.t('isteğe bağlı', 'optional')})</i>`}</span>${tur === 'metin' ? `<textarea name="${ad}" rows="4"${zorunlu ? ' required' : ''}></textarea>` : `<input name="${ad}" type="${tur}"${tamam ? ` autocomplete="${tamam}"` : ''}${zorunlu ? ' required' : ''}>`}</label>`;

function kariyer(b) {
  const { t } = b;
  const govde = `<section class="yt kr-u"><div><h1 class="u1">${t('Birlikte çalışalım', 'Work with us')}</h1><p>${t(KR.metin)}</p></div>${kare(b, 'vakif-3', { v: 50, m: 94, oncelik: true, alt: t('Birlikte çalışan gençler', 'Young people working together') })}</section>
<section class="fo" id="basvuru"><form class="form" data-posta="${KR.eposta}" data-konu="${t('İş başvurusu', 'Job application')}" novalidate><h2>${t('Başvuru formu', 'Application form')}</h2>
  ${alan(b, 'ad', t('Ad soyad', 'Full name'), { tamam: 'name', sinif: 'al-t' })}${alan(b, 'eposta', t('E-posta', 'E-mail'), { tur: 'email', tamam: 'email' })}${alan(b, 'telefon', t('Telefon', 'Phone'), { tur: 'tel', tamam: 'tel' })}
  <label class="al"><span>${t('Başvurduğunuz şirket', 'Company')}</span><select name="sirket"><option>${t('Fark etmez', 'No preference')}</option>${sirketler.map(s => `<option>${t(s.ad)}</option>`).join('')}</select></label>
  ${alan(b, 'meslek', t('Mesleğiniz', 'Profession'), { tamam: 'organization-title' })}
  ${alan(b, 'mesaj', t('Kendinizden kısaca bahsedin', 'Tell us briefly about yourself'), { tur: 'metin', sinif: 'al-t' })}
  <div class="al-t"><button class="dz">${t('Başvuruyu hazırla', 'Prepare application')}</button><p class="form-n">${t('E-posta uygulamanız bilgiler yazılmış olarak açılır. Göndermeden önce özgeçmişinizi ekleyin.', 'Your e-mail app opens with the details filled in. Attach your CV before sending.')}</p><p class="form-d" role="status"></p></div>
</form><p class="fo-n">${t('Özgeçmişinizi doğrudan da gönderebilirsiniz:', 'You can also send your CV directly:')} <a href="mailto:${KR.eposta}">${KR.eposta}</a></p></section>`;
  return sayfa(b, { baslik: t('Kariyer', 'Careers'), tanim: t(KR.metin).slice(0, 155), govde, kapakGorsel: 'vakif-3', iz: [[t('Kariyer', 'Careers')]] });
}

function iletisim(b) {
  const { t } = b;
  const gmap = o => `https://www.google.com/maps?q=${encodeURIComponent(o.harita)}&hl=${b.dil}&z=${o.slug === 'balikesir' ? 10 : 15}&output=embed`;
  const govde = `<section class="il" data-harita-sekme><h1>${t('İletişim', 'Contact')}</h1>
  <div class="sek" role="tablist" aria-label="${t('Ofisler', 'Offices')}">${IL.ofisler.map((o, i) => `<button type="button" role="tab" id="o-${o.slug}" aria-controls="p-${o.slug}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${(([sh, ...e]) => `${sh}<span class="sek-e"> ${e.join(' ')}</span>`)(t(o.ad).split(' '))}</button>`).join('')}</div>
  ${IL.ofisler.map((o, i) => `<div class="il-p" role="tabpanel" id="p-${o.slug}" aria-labelledby="o-${o.slug}"${i ? ' hidden' : ''}><address><p>${o.adres}</p>${o.tel.map(x => `<a class="il-t" href="tel:${x.replace(/ /g, '')}">${x}</a>`).join('')}<a class="dz" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.harita)}" target="_blank" rel="noopener">${t('Yol tarifi al', 'Get directions')}</a></address><div class="kap kr"><iframe title="${kacis(t(o.ad))} ${t('haritası', 'map')}" ${i ? 'data-src' : 'src'}="${kacis(gmap(o))}" loading="lazy" referrerpolicy="no-referrer"></iframe></div></div>`).join('')}
</section>
<section class="fo" id="yazin"><form class="form" data-posta="${IL.birimler[0][1]}" novalidate><h2>${t('Bize yazın', 'Write to us')}</h2>
  <label class="al al-t"><span>${t('Konu', 'Subject')}</span><select name="birim" data-birim>${IL.birimler.map(([a, e]) => `<option value="${e}">${t(a)}</option>`).join('')}</select></label>
  ${alan(b, 'ad', t('Ad soyad', 'Full name'), { tamam: 'name' })}${alan(b, 'kurum', t('Kurum', 'Organisation'), { zorunlu: false, tamam: 'organization' })}${alan(b, 'eposta', t('E-posta', 'E-mail'), { tur: 'email', tamam: 'email' })}${alan(b, 'telefon', t('Telefon', 'Phone'), { tur: 'tel', zorunlu: false, tamam: 'tel' })}
  ${alan(b, 'mesaj', t('Mesajınız', 'Your message'), { tur: 'metin', sinif: 'al-t' })}
  <div class="al-t"><button class="dz">${t('Mesajı hazırla', 'Prepare message')}</button><p class="form-n">${t('Mesajınız seçtiğiniz birimin adresiyle e-posta uygulamanızda açılır.', 'Your message opens in your e-mail app, addressed to the department you chose.')}</p><p class="form-d" role="status"></p></div>
</form></section>
<section class="bl bl-s">${bas(t('Birimler', 'Departments'))}<dl class="kn">${IL.birimler.map(([a, e]) => `<div><dt>${t(a)}</dt><dd><a href="mailto:${e}">${e}</a></dd></div>`).join('')}</dl></section>`;
  return sayfa(b, { baslik: t('İletişim', 'Contact'), tanim: t('Şehremini Grup Ankara, İstanbul ve Balıkesir ofisleri.', 'Şehremini Grup offices in Ankara, Istanbul and Balıkesir.'), govde, iz: [[t('İletişim', 'Contact')]] });
}

export const rotalar = () => [['surdurulebilirlik', dizin], ...surdurulebilirlik.map(s => ['surdurulebilirlik/' + s.slug, surdur, s]), ['kariyer', kariyer], ['iletisim', iletisim]];
