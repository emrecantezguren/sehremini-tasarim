import { surdurulebilirlik, kariyer as KR, iletisim as IL, sirketler, kacis } from '../ortak.mjs';
import { sayfa, iz, plan, projeKart, metin, P } from './iskelet.mjs';
import { H as TR, yuzde } from './harita.mjs';
import { ofisKonum, yerlestir } from '../../ortak/veri/konum.mjs';
import { yolla } from './parsel.mjs';

const U = (b, s) => iz(b, [b.t('Sürdürülebilirlik', 'Sustainability'), b.u('surdurulebilirlik')], [b.t(s.ad)]);

// Dizin: basamak basamak inen fotoğraflar
function dizin(b) {
  const { t, u, resim } = b;
  const govde = `<section class="su"><div class="su-y"><h1>${t('Ülkesine ve insanına fayda üretmek', 'Creating benefit for country and people')}</h1><p>${t('Vizyonumuz gelir ve kârla sınırlı değil. Vakfımız, yeşil yatırımlarımız ve çalışma ilkelerimiz aynı amaca hizmet ediyor.', 'Our vision goes beyond income and profit. Our foundation, our green investments and the way we work all serve this purpose.')}</p></div>
  ${surdurulebilirlik.map((s, i) => `<a href="${u('surdurulebilirlik/' + s.slug)}"><span class="su-g">${resim({ sertifikalar: 'enr-2', vakif: 'vakif-2', sanat: 'restorasyon-1' }[s.slug] ?? s.g, { sizes: '(min-width:1100px) 38vw, 100vw', oncelik: i < 2 })}</span><h2>${t(s.ad)}</h2><span>${t(s.ozet)}</span></a>`).join('')}</section>`;
  return sayfa(b, { baslik: t('Sürdürülebilirlik', 'Sustainability'), tanim: t('Vakıf, sanat, yeşil yatırımlar, politikalar, sertifikalar ve iş güvenliği.', 'Foundation, arts, green investment, policies, certificates and safety.'), govde, kapakGorsel: 'vakif-2' });
}

const cizim = {
  vakif(b, s) {
    const { t, resim, kok } = b, g = yolla(1400, 820), d = yolla(390, 820);
    return `${plan(b, { sinif: 'plan-y', genis: [1400, 820, g.x(930, 860, g.y(560, 520, 'a', 'b'), g.y(300, 350, 'l', 'c'))], dar: [390, 820, d.y(290, 270, 'a', d.y(470, 490, 'l', d.x(205, 185, 'b', 'c')))],
      parsel: { a: { g: 'vakif-2', oncelik: true }, b: { g: 'vakif-1' }, c: { g: 'vakif-3' }, l: { sinif: 'p-acik p-vl', yw: 380, yh: 150, bosluk: 50, mw: 345, mh: 120, ic: `<img src="${kok}ortak/logo/ersoy-vakfi.svg" alt="Ersoy Eğitim Kültür ve Sanat Vakfı">` } } })}
${U(b, s)}<section class="va"><h1>${t(s.ozet)}</h1>${metin(b, s.metin)}</section>
<section class="va-k"><h2>${t('Vakıf yönetimi', 'Foundation board')}</h2><table><tbody>${s.kurul.map(([ad, a, e]) => `<tr><th scope="row">${ad}</th><td>${t(a, e)}</td></tr>`).join('')}</tbody></table><address>${s.adres}<a class="bag" href="mailto:${s.eposta}">${s.eposta}</a></address></section>`;
  },
  sanat(b, s) {
    const { t, u, resim } = b;
    return `<section class="st"><figure>${resim('restorasyon-1', { sizes: '(min-width:1100px) 30vw, 100vw', oncelik: true })}</figure><div>${U(b, s)}<h1>${t(s.ad)}</h1>${metin(b, s.metin)}</div><figure>${resim('restorasyon-4', { sizes: '(min-width:1100px) 22vw, 50vw' })}</figure></section>
<section class="st-p">${projeKart(b, P('silifke-kalesi'), { sizes: '84vw', h: 'h2', sinif: 'pk-g2' })}</section>`;
  },
  yatirimlarimiz(b, s) {
    const { t, u } = b, g = yolla(1400, 760), d = yolla(390, 820);
    return `${plan(b, { sinif: 'plan-y', genis: [1400, 760, g.x(620, 560, g.y(460, 420, 'h', 'a', ), g.y(330, 380, 'b', 'c'))], dar: [390, 820, d.y(330, 305, 'h', d.y(570, 590, 'b', d.x(205, 185, 'a', 'c')))],
      parsel: { h: { sinif: 'p-koyu p-yb', ust: true, yw: 460, yh: 300, bosluk: 44, mw: 330, mh: 230, mbosluk: 22, ic: `<h1>${t(s.ad)}</h1><strong>~700 MWe</strong><span>${t('gücünde yenilenebilir enerji yatırımına hizmet verdik', 'of renewable energy investment served')}</span>` }, a: { g: 'enerji-3', sizes: '(min-width:1100px) 40vw, 50vw' }, b: { g: 'enerji-5', oncelik: true }, c: { g: 'enerji-2', sizes: '(min-width:1100px) 50vw, 50vw' } } })}
${U(b, s)}<section class="va"><div><h2>${t(s.ozet)}</h2><p class="va-b"><a class="bag" href="${u('sirketler/sehremini-enerji')}">Şehremini Enerji</a><a class="bag" href="${u('sirketler')}#mca-enerji">MCA Enerji</a><a class="bag" href="${u('projeler?kat=enerji')}">${t('Enerji projeleri', 'Energy projects')}</a></p></div>${metin(b, s.metin)}</section>`;
  },
  // İmar planlarının "plan notları" gibi numaralı maddeler
  politikalar(b, s) {
    const { t } = b;
    return `<section class="po">${U(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}</p><ol>${s.madde.map(([a, m]) => `<li><h2>${t(a)}</h2><p>${t(m)}</p></li>`).join('')}</ol></section>`;
  },
  sertifikalar(b, s) {
    const { t, resim } = b;
    return `<section class="sf" data-galeri><header>${U(b, s)}<h1>${t(s.ad)}</h1><p>${t(s.ozet)}. ${t('Büyütmek için belgeye tıklayın.', 'Click a document to enlarge it.')}</p></header>${s.belge.map(x => `<article><button type="button" data-buyut="${b.src(x.g)}" aria-label="${t('Büyüt', 'Enlarge')}: ${kacis(t(x.ad))}">${resim(x.g, { sizes: '(min-width:1100px) 30vw, 80vw', oncelik: true, alt: t(x.ad) })}</button><div><h2>${t(x.ad)}</h2><dl><div><dt>${t('Belge sahibi', 'Holder')}</dt><dd>${x.kim}</dd></div><div><dt>${t('Veren kurum', 'Issued by')}</dt><dd>${t(x.veren)}</dd></div></dl></div></article>`).join('')}</section>`;
  },
  'is-sagligi-ve-guvenligi'(b, s) {
    const { t, resim } = b;
    return `<section class="ig-b"><figure>${resim('santiye-6', { sizes: '84vw', oncelik: true })}</figure><div>${U(b, s)}<h1>${t(s.ad)}</h1>${metin(b, s.metin)}</div></section>
<section class="ig-a"><h2>${t(s.ozet)}</h2><ol>${s.adim.map(([a, m]) => `<li><h3>${t(a)}</h3><p>${t(m)}</p></li>`).join('')}</ol></section>`;
  },
};
const surdur = (b, s) => sayfa(b, { baslik: b.t(s.ad), tanim: b.t(s.ozet), govde: cizim[s.slug](b, s) + `<nav class="sg" aria-label="${b.t('Sürdürülebilirlik başlıkları', 'Sustainability topics')}"><ul>${surdurulebilirlik.filter(x => x !== s).map(x => `<li><a href="${b.u('surdurulebilirlik/' + x.slug)}">${b.t(x.ad)}</a></li>`).join('')}</ul></nav>`, kapakGorsel: s.g });

const alan = (b, ad, etiket, { tur = 'text', zorunlu = true, tamam = '', sinif = '' } = {}) => `<label class="al ${sinif}"><span>${etiket}${zorunlu ? '' : ` <i>(${b.t('isteğe bağlı', 'optional')})</i>`}</span>${tur === 'metin' ? `<textarea name="${ad}" rows="5"${zorunlu ? ' required' : ''}></textarea>` : `<input name="${ad}" type="${tur}"${tamam ? ` autocomplete="${tamam}"` : ''}${zorunlu ? ' required' : ''}>`}</label>`;

function kariyer(b) {
  const { t, u, resim } = b;
  const govde = `<section class="ka"><div class="ka-s"><figure>${resim('ic-mimari-1', { oncelik: true, sizes: '(min-width:1100px) 40vw, 100vw' })}</figure><h1>${t('Birlikte çalışalım', 'Work with us')}</h1><p>${t(KR.metin)}</p><p>${t('Özgeçmişinizi doğrudan da gönderebilirsiniz:', 'You can also send your CV directly:')} <a class="bag" href="mailto:${KR.eposta}">${KR.eposta}</a></p></div>
<form class="form" data-posta="${KR.eposta}" data-konu="${t('İş başvurusu', 'Job application')}" novalidate><h2>${t('Başvuru formu', 'Application form')}</h2>
  ${alan(b, 'ad', t('Ad soyad', 'Full name'), { tamam: 'name', sinif: 'al-t' })}${alan(b, 'eposta', t('E-posta', 'E-mail'), { tur: 'email', tamam: 'email' })}${alan(b, 'telefon', t('Telefon', 'Phone'), { tur: 'tel', tamam: 'tel' })}
  <label class="al"><span>${t('Başvurduğunuz şirket', 'Company')}</span><select name="sirket"><option>${t('Fark etmez', 'No preference')}</option>${sirketler.map(s => `<option>${t(s.ad)}</option>`).join('')}</select></label>
  ${alan(b, 'meslek', t('Mesleğiniz', 'Profession'), { tamam: 'organization-title' })}
  ${alan(b, 'mesaj', t('Kendinizden kısaca bahsedin', 'Tell us briefly about yourself'), { tur: 'metin', sinif: 'al-t' })}
  <div class="al-t"><button class="dugme">${t('Başvuruyu hazırla', 'Prepare application')}</button><p class="form-n">${t('E-posta uygulamanız bilgiler yazılmış olarak açılır. Göndermeden önce özgeçmişinizi ekleyin.', 'Your e-mail app opens with the details filled in. Attach your CV before sending.')}</p><p class="form-d" role="status"></p></div>
</form></section>`;
  return sayfa(b, { baslik: t('Kariyer', 'Careers'), tanim: t(KR.metin).slice(0, 155), govde, kapakGorsel: 'ic-mimari-1' });
}

// İletişim: üç ofis Türkiye haritasında; seçilen ofisin sokak haritası altında açılır
function iletisim(b) {
  const { t } = b;
  const gmap = o => `https://www.google.com/maps?q=${encodeURIComponent(o.harita)}&hl=${b.dil}&z=${o.slug === 'balikesir' ? 10 : 15}&output=embed`;
  const govde = `<section class="il" data-harita-sekme><h1>${t('İletişim', 'Contact')}</h1>
  <div class="il-h"><svg viewBox="0 0 ${TR.w} ${TR.h}" aria-hidden="true"><path d="${TR.d}"/></svg><div role="tablist" aria-label="${t('Ofisler', 'Offices')}">${IL.ofisler.map((o, i) => { const [x, y] = yuzde(yerlestir(ofisKonum[o.slug])); return `<button type="button" role="tab" class="il-${o.slug}" style="left:${x}%;top:${y}%" id="o-${o.slug}" aria-controls="p-${o.slug}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}><span>${t(o.ad)}</span></button>`; }).join('')}</div></div>
  ${IL.ofisler.map((o, i) => `<div class="il-p" role="tabpanel" id="p-${o.slug}" aria-labelledby="o-${o.slug}"${i ? ' hidden' : ''}><address><strong>${t(o.ad)}</strong><span>${o.adres}</span>${o.tel.map(x => `<a class="il-t" href="tel:${x.replace(/ /g, '')}">${x}</a>`).join('')}<a class="bag" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.harita)}" target="_blank" rel="noopener">${t('Yol tarifi al', 'Get directions')}</a></address><div class="il-g"><iframe title="${kacis(t(o.ad))} ${t('haritası', 'map')}" ${i ? 'data-src' : 'src'}="${kacis(gmap(o))}" loading="lazy" referrerpolicy="no-referrer"></iframe></div></div>`).join('')}
</section>
<section class="il-f"><div><h2>${t('Doğru birime yazın', 'Reach the right department')}</h2><dl>${IL.birimler.map(([a, e]) => `<div><dt>${t(a)}</dt><dd><a href="mailto:${e}">${e}</a></dd></div>`).join('')}</dl></div>
<form class="form" data-posta="${IL.birimler[0][1]}" novalidate><h2>${t('Bize yazın', 'Write to us')}</h2>
  <label class="al al-t"><span>${t('Konu', 'Subject')}</span><select name="birim" data-birim>${IL.birimler.map(([a, e]) => `<option value="${e}">${t(a)}</option>`).join('')}</select></label>
  ${alan(b, 'ad', t('Ad soyad', 'Full name'), { tamam: 'name' })}${alan(b, 'kurum', t('Kurum', 'Organisation'), { zorunlu: false, tamam: 'organization' })}${alan(b, 'eposta', t('E-posta', 'E-mail'), { tur: 'email', tamam: 'email' })}${alan(b, 'telefon', t('Telefon', 'Phone'), { tur: 'tel', zorunlu: false, tamam: 'tel' })}
  ${alan(b, 'mesaj', t('Mesajınız', 'Your message'), { tur: 'metin', sinif: 'al-t' })}
  <div class="al-t"><button class="dugme">${t('Mesajı hazırla', 'Prepare message')}</button><p class="form-n">${t('Mesajınız seçtiğiniz birimin adresiyle e-posta uygulamanızda açılır.', 'Your message opens in your e-mail app, addressed to the department you chose.')}</p><p class="form-d" role="status"></p></div>
</form></section>`;
  return sayfa(b, { baslik: t('İletişim', 'Contact'), tanim: t('Şehremini Grup Ankara, İstanbul ve Balıkesir ofisleri.', 'Şehremini Grup offices in Ankara, Istanbul and Balıkesir.'), govde });
}

export const rotalar = () => [['surdurulebilirlik', dizin], ...surdurulebilirlik.map(s => ['surdurulebilirlik/' + s.slug, surdur, s]), ['kariyer', kariyer], ['iletisim', iletisim]];
