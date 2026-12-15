import { surdurulebilirlik, kariyer as KR, iletisim as IL, sirketler, kacis } from '../ortak.mjs';
import { sayfa, iz, sahne, siluet, oran, metin, bag, P } from './iskelet.mjs';

const U = (b, s) => iz(b, [b.t('Sürdürülebilirlik', 'Sustainability'), b.u('surdurulebilirlik')], [b.t(s.ad)]);

// Dizin: rüzgâr ovası, altı başlık toprağın içinde
function dizin(b) {
  const { t, u } = b;
  const govde = `${sahne(b, { g: 'enerji-5', gok: 'aksam', cek: .13, mw: 1.9, mx: .1, yan: 'sag', alt: t('Rüzgâr türbinleri', 'Wind turbines'), ic: `<h1>${t('Ülkesine ve insanına fayda üretmek', 'Creating benefit for country and people')}</h1>`, sinif: 'su-s' })}
<section class="su yer"><p>${t('Vizyonumuz gelir ve kârla sınırlı değil. Vakfımız, yeşil yatırımlarımız ve çalışma ilkelerimiz aynı amaca hizmet ediyor.', 'Our vision goes beyond income and profit. Our foundation, our green investments and the way we work all serve this purpose.')}</p><ul>${surdurulebilirlik.map(s => `<li><a href="${u('surdurulebilirlik/' + s.slug)}"><h2>${t(s.ad)}</h2><span>${t(s.ozet)}</span></a></li>`).join('')}</ul></section>`;
  return sayfa(b, { baslik: t('Sürdürülebilirlik', 'Sustainability'), tanim: t('Vakıf, sanat, yeşil yatırımlar, politikalar, sertifikalar ve iş güvenliği.', 'Foundation, arts, green investment, policies, certificates and safety.'), govde, kapakGorsel: 'vakif-2' });
}

const cizim = {
  vakif(b, s) {
    const { t, resim, kok } = b;
    return `<section class="va gok-sabah"><div>${U(b, s)}<img class="va-l" src="${kok}ortak/logo/ersoy-vakfi.svg" alt=""><h1>${t(s.ozet)}</h1>${metin(b, s.metin)}</div><div class="va-g"><figure>${resim('vakif-2', { sizes: '(min-width:900px) 34vw, 100vw', oncelik: true })}</figure><figure>${resim('vakif-1', { sizes: '(min-width:900px) 18vw, 50vw' })}</figure></div></section>
<section class="va-k yer"><div><h2>${t('Vakıf yönetimi', 'Foundation board')}</h2><address>${s.adres}<a class="bag" href="mailto:${s.eposta}">${s.eposta}</a></address></div><table><tbody>${s.kurul.map(([ad, a, e]) => `<tr><th scope="row">${ad}</th><td>${t(a, e)}</td></tr>`).join('')}</tbody></table></section>`;
  },
  // Tablolar raydan sarkar
  sanat(b, s) {
    const { t, u, resim } = b, r = [['restorasyon-1', .9], ['silifke-kalesi-3', 1.35], ['restorasyon-4', .8], ['vakif-1', 1.1]];
    return `<section class="st gok-aksam"><div class="st-r" data-galeri>${r.map(([g, w], i) => `<button type="button" style="--w:${w};--ip:${[70, 34, 116, 58][i]}px" data-buyut="${b.src(g)}" aria-label="${t('Görseli büyüt', 'Enlarge image')}: ${i + 1}">${resim(g, { sizes: '(min-width:900px) 28vw, 60vw', oncelik: i < 2 })}</button>`).join('')}</div>
<div class="st-y"><div>${U(b, s)}<h1>${t(s.ad)}</h1>${bag(u('projeler/silifke-kalesi'), t(P('silifke-kalesi').ad))}</div>${metin(b, s.metin)}</div></section>`;
  },
  // Dört santral fotoğrafı, ufuk çizgileri aynı hizada
  yatirimlarimiz(b, s) {
    const { t, u, resim } = b, r = [['enerji-2', 42], ['enerji-3', 55], ['burdur-ges-1', 38], ['enerji-1', 50]];
    return `<section class="yv gok-ogle"><div class="yv-y">${U(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p></div><div class="yv-g">${r.map(([g, y], i) => `<figure style="--b:${[78, 100, 64, 88][i]}%">${resim(g, { sizes: '(min-width:900px) 26vw, 50vw', oncelik: true, odak: `50% ${y}%` })}</figure>`).join('')}</div></section>
<section class="yv-m"><p class="yv-r"><strong>~700 MWe</strong><span>${t('gücünde yenilenebilir enerji yatırımına hizmet verdik', 'of renewable energy investment served')}</span></p><div>${metin(b, s.metin)}<p class="hd-b">${bag(u('sirketler/sehremini-enerji'), 'Şehremini Enerji')}${bag(u('sirketler') + '#mca-enerji', 'MCA Enerji')}${bag(u('projeler?kat=enerji'), t('Enerji projeleri', 'Energy projects'))}</p></div></section>`;
  },
  politikalar(b, s) {
    const { t } = b;
    return `<section class="po">${U(b, s)}<h1>${t(s.ad)}</h1><p class="po-i">${t(s.ozet)}</p><dl>${s.madde.map(([a, m]) => `<div><dt>${t(a)}</dt><dd>${t(m)}</dd></div>`).join('')}</dl></section>`;
  },
  sertifikalar(b, s) {
    const { t, resim } = b;
    return `<section class="sf gok-sabah" data-galeri><header>${U(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}. ${t('Büyütmek için belgeye tıklayın.', 'Click a document to enlarge it.')}</p></header><div class="sf-r">${s.belge.map(x => `<article><button type="button" data-buyut="${b.src(x.g)}" aria-label="${t('Büyüt', 'Enlarge')}: ${kacis(t(x.ad))}">${resim(x.g, { sizes: '(min-width:900px) 30vw, 80vw', oncelik: true, alt: t(x.ad) })}</button><div><h2>${t(x.ad)}</h2><p>${x.kim}</p><p class="ince">${t(x.veren)}</p></div></article>`).join('')}</div></section>`;
  },
  'is-sagligi-ve-guvenligi'(b, s) {
    const { t, resim } = b;
    return `<section class="ig"><figure>${resim('santiye-6', { sizes: '(min-width:900px) 56vw, 100vw', oncelik: true })}</figure><div>${U(b, s)}<h1>${t(s.ad)}</h1>${metin(b, s.metin)}</div></section>
<section class="ig-a yer"><h2>${t(s.ozet)}</h2><ol>${s.adim.map(([a, m], i) => `<li style="--i:${i}"><h3>${t(a)}</h3><p>${t(m)}</p></li>`).join('')}</ol></section>`;
  },
};
const surdur = (b, s) => sayfa(b, { baslik: b.t(s.ad), tanim: b.t(s.ozet), govde: cizim[s.slug](b, s) + `<nav class="sg" aria-label="${b.t('Sürdürülebilirlik başlıkları', 'Sustainability topics')}"><ul>${surdurulebilirlik.filter(x => x !== s).map(x => `<li><a href="${b.u('surdurulebilirlik/' + x.slug)}">${b.t(x.ad)}</a></li>`).join('')}</ul></nav>`, kapakGorsel: s.g });

const alan = (b, ad, etiket, { tur = 'text', zorunlu = true, tamam = '', sinif = '' } = {}) => `<label class="al ${sinif}"><span>${etiket}${zorunlu ? '' : ` <i>(${b.t('isteğe bağlı', 'optional')})</i>`}</span>${tur === 'metin' ? `<textarea name="${ad}" rows="4"${zorunlu ? ' required' : ''}></textarea>` : `<input name="${ad}" type="${tur}"${tamam ? ` autocomplete="${tamam}"` : ''}${zorunlu ? ' required' : ''}>`}</label>`;

function kariyer(b) {
  const { t } = b;
  const govde = `${sahne(b, { g: 'aybu-yasam-merkezi-2', gok: 'ogle', cek: .02, mw: 1.9, mx: .5, alt: t('AYBÜ Yaşam Merkezi, mimari proje görseli', 'AYBU Life Centre, design image'), ic: `<h1>${t('Birlikte çalışalım', 'Work with us')}</h1>` })}
<section class="ka"><div><p class="pr-i">${t(KR.metin)}</p><p>${t('Özgeçmişinizi doğrudan da gönderebilirsiniz:', 'You can also send your CV directly:')}<br><a class="bag" href="mailto:${KR.eposta}">${KR.eposta}</a></p></div>
<form class="form" data-posta="${KR.eposta}" data-konu="${t('İş başvurusu', 'Job application')}" novalidate><h2>${t('Başvuru formu', 'Application form')}</h2>
  ${alan(b, 'ad', t('Ad soyad', 'Full name'), { tamam: 'name', sinif: 'al-t' })}${alan(b, 'eposta', t('E-posta', 'E-mail'), { tur: 'email', tamam: 'email' })}${alan(b, 'telefon', t('Telefon', 'Phone'), { tur: 'tel', tamam: 'tel' })}
  <label class="al"><span>${t('Başvurduğunuz şirket', 'Company')}</span><select name="sirket"><option>${t('Fark etmez', 'No preference')}</option>${sirketler.map(s => `<option>${t(s.ad)}</option>`).join('')}</select></label>
  ${alan(b, 'meslek', t('Mesleğiniz', 'Profession'), { tamam: 'organization-title' })}
  ${alan(b, 'mesaj', t('Kendinizden kısaca bahsedin', 'Tell us briefly about yourself'), { tur: 'metin', sinif: 'al-t' })}
  <div class="al-t"><button class="dugme">${t('Başvuruyu hazırla', 'Prepare application')}</button><p class="form-n">${t('E-posta uygulamanız bilgiler yazılmış olarak açılır. Göndermeden önce özgeçmişinizi ekleyin.', 'Your e-mail app opens with the details filled in. Attach your CV before sending.')}</p><p class="form-d" role="status"></p></div>
</form></section>`;
  return sayfa(b, { baslik: t('Kariyer', 'Careers'), tanim: t(KR.metin).slice(0, 155), govde, kapakGorsel: 'aybu-yasam-merkezi-2' });
}

// İletişim: ofis adları gökyüzünde; seçilen ofisin haritası zemine basar, form toprağın içinde
function iletisim(b) {
  const { t } = b;
  const gmap = o => `https://www.google.com/maps?q=${encodeURIComponent(o.harita)}&hl=${b.dil}&z=${o.slug === 'balikesir' ? 10 : 15}&output=embed`;
  const govde = `<section class="il gok-sabah" data-harita-sekme><div class="il-u"><h1>${t('İletişim', 'Contact')}</h1>
  <div role="tablist" aria-label="${t('Ofisler', 'Offices')}">${IL.ofisler.map((o, i) => `<button type="button" role="tab" id="o-${o.slug}" aria-controls="p-${o.slug}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${t(o.ad)}</button>`).join('')}</div></div>
  ${IL.ofisler.map((o, i) => `<div class="il-p" role="tabpanel" id="p-${o.slug}" aria-labelledby="o-${o.slug}"${i ? ' hidden' : ''}><address><span>${o.adres}</span>${o.tel.map(x => `<a class="il-t" href="tel:${x.replace(/ /g, '')}">${x}</a>`).join('')}<a class="bag" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.harita)}" target="_blank" rel="noopener">${t('Yol tarifi al', 'Get directions')}</a></address><div class="il-g"><iframe title="${kacis(t(o.ad))} ${t('haritası', 'map')}" ${i ? 'data-src' : 'src'}="${kacis(gmap(o))}" loading="lazy" referrerpolicy="no-referrer"></iframe></div></div>`).join('')}
</section>
<section class="il-f yer"><form class="form" data-posta="${IL.birimler[0][1]}" novalidate><h2>${t('Bize yazın', 'Write to us')}</h2>
  <label class="al al-t"><span>${t('Konu', 'Subject')}</span><select name="birim" data-birim>${IL.birimler.map(([a, e]) => `<option value="${e}">${t(a)}</option>`).join('')}</select></label>
  ${alan(b, 'ad', t('Ad soyad', 'Full name'), { tamam: 'name' })}${alan(b, 'kurum', t('Kurum', 'Organisation'), { zorunlu: false, tamam: 'organization' })}${alan(b, 'eposta', t('E-posta', 'E-mail'), { tur: 'email', tamam: 'email' })}${alan(b, 'telefon', t('Telefon', 'Phone'), { tur: 'tel', zorunlu: false, tamam: 'tel' })}
  ${alan(b, 'mesaj', t('Mesajınız', 'Your message'), { tur: 'metin', sinif: 'al-t' })}
  <div class="al-t"><button class="dugme d-acik">${t('Mesajı hazırla', 'Prepare message')}</button><p class="form-n">${t('Mesajınız seçtiğiniz birimin adresiyle e-posta uygulamanızda açılır.', 'Your message opens in your e-mail app, addressed to the department you chose.')}</p><p class="form-d" role="status"></p></div>
</form><div class="il-b"><h2>${t('Birimler', 'Departments')}</h2><dl>${IL.birimler.map(([a, e]) => `<div><dt>${t(a)}</dt><dd><a href="mailto:${e}">${e}</a></dd></div>`).join('')}</dl></div></section>`;
  return sayfa(b, { baslik: t('İletişim', 'Contact'), tanim: t('Şehremini Grup Ankara, İstanbul ve Balıkesir ofisleri.', 'Şehremini Grup offices in Ankara, Istanbul and Balıkesir.'), govde });
}

export const rotalar = () => [['surdurulebilirlik', dizin], ...surdurulebilirlik.map(s => ['surdurulebilirlik/' + s.slug, surdur, s]), ['kariyer', kariyer], ['iletisim', iletisim]];
