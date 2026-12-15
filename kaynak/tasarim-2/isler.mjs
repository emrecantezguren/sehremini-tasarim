import { sirketler, projeler, yatirimlar, sektorler, kategoriler, gorseller, kacis } from '../ortak.mjs';
import { sayfa, iz, plan, adaCiz, projeKart, kiyas, ciftler, yer, leke, logo, metin, P, S } from './iskelet.mjs';
import { haritaCiz, yuzde } from './harita.mjs';
import { konum, yerlestir } from '../../ortak/veri/konum.mjs';
import { yolla } from './parsel.mjs';

const cumle = (s, dil) => s.charAt(0) + s.slice(1).toLocaleLowerCase(dil === 'tr' ? 'tr' : 'en');
const durumAd = { tamam: ['Tamamlandı', 'Completed'], devam: ['Devam ediyor', 'Ongoing'] };
const yazi = (b, p) => [yer(p), p.yil].filter(Boolean).join(', ');

// Dizin: harita, altında lejant (kategori süzgeci), altında lejant sırasıyla gruplanmış liste
function projeDizini(b) {
  const { t, u } = b;
  const govde = `<section class="pd" data-projeler>
  <div class="pd-b"><h1>${t('Projeler', 'Projects')}</h1>
  <form class="suz" role="search"><label class="al"><span>${t('Durum', 'Status')}</span><select name="durum"><option value="" data-say="${projeler.length}">${t('Tümü', 'All')}</option>${Object.entries(durumAd).map(([k, a]) => `<option value="${k}" data-say="${projeler.filter(p => p.durum === k).length}">${t(a)}</option>`).join('')}</select></label><label class="al"><span>${t('Proje, şehir ya da işveren', 'Project, city or client')}</span><input type="search" name="ara" autocomplete="off"></label></form></div>
  ${haritaCiz(b, { secili: P('samsun-canik-donusum'), seviye: 'h2' })}
  <div class="pd-s"><p class="suz-s" role="status">${t(`${projeler.length} proje`, `${projeler.length} projects`)}</p><button type="button" class="bag" data-temizle hidden>${t('Süzgeci temizle', 'Clear filters')}</button></div>
  ${Object.entries(kategoriler).map(([k, a]) => `<section class="gr"><h2>${leke(k)}${t(a)}</h2><ul class="n${projeler.filter(p => p.kat === k).length}">${projeler.filter(p => p.kat === k).map(p => `<li data-d="${p.durum}" data-k="${k}" data-s="${u('projeler/' + p.slug).split('/').filter(Boolean).at(-1)}" data-a="${kacis([t(p.ad), p.resmi, p.il, p.ilce, p.isveren && t(p.isveren), p.yil, t(a)].filter(Boolean).join(' '))}"><a href="${u('projeler/' + p.slug)}"><span class="gr-g${gorseller[p.gorsel[0]].t === 'p' ? ' cizim' : ''}">${b.resim(p.gorsel[0], { sizes: '(min-width:1100px) 40vw, (min-width:640px) 45vw, 92vw' })}</span><h3>${t(p.ad)}</h3><span>${yazi(b, p)}</span></a></li>`).join('')}</ul></section>`).join('\n  ')}
  <div class="bos" hidden><p>${t('Bu seçime uyan proje yok.', 'No projects match this selection.')}</p><button type="button" class="dugme" data-temizle2>${t('Süzgeci temizle', 'Clear filters')}</button></div>
</section>`;
  return sayfa(b, { baslik: t('Projeler', 'Projects'), tanim: t(`Şehremini Grup’un ${projeler.length} projesi: sağlık, kıyı, enerji, sanayi, turizm ve kentsel dönüşüm.`, `${projeler.length} projects by Şehremini Grup in healthcare, coast, energy, industry, tourism and urban renewal.`), govde });
}

// Proje anteti: çizim paftasındaki bilgi kutusu, konum haritasıyla
function kunye(b, p) {
  const { t, u } = b, k = konum[p.slug], [x, y] = k ? yuzde(yerlestir(k)) : [];
  const K = [[t('Yer', 'Location'), yer(p)], [t('Yıl', 'Year'), p.yil], [t('Alan', 'Area'), p.alan && t(p.alan)], [t('Güç', 'Capacity'), p.guc], [t('İşveren', 'Client'), p.isveren && t(p.isveren)], [t('Kategori', 'Category'), `${leke(p.kat)}<a href="${u('projeler?kat=' + p.kat)}">${t(kategoriler[p.kat])}</a>`], [t('Durum', 'Status'), t(durumAd[p.durum])],
    [t('Şirket', 'Company'), p.sirket.map(S).map(s => `<a href="${u('sirketler/' + s.slug)}">${t(s.ad)}</a>`).join(', ')], ...p.kunye.map(([k, v]) => [cumle(t(k), b.dil), t(v)]).filter(([, v]) => !p.alan || v !== t(p.alan))].filter(([, v]) => v);
  return `<div class="pa">${k ? `<a class="pa-h" href="${u('projeler')}" aria-label="${t('Bütün projeleri haritada gör', 'See all projects on the map')}"><span><img src="${b.site}varlik/turkiye.svg" alt="" width="1200" height="520"><i style="left:${x}%;top:${y}%"></i></span></a>` : ''}<dl>${K.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>`;
}

// Kuş uçuşu en yakın üç proje; yeri olmayan projede aynı kategoriden
function yakin(b, p) {
  const { t, u } = b, k = konum[p.slug], uz = q => Math.hypot((konum[q.slug][0] - k[0]) * .78, konum[q.slug][1] - k[1]);
  const l = (k ? projeler.filter(q => q !== p && konum[q.slug]).sort((a, c) => uz(a) - uz(c)) : projeler.filter(q => q !== p && q.kat === p.kat)).slice(0, 3), g = yolla(1400, 420), d = yolla(390, 600);
  return `<nav class="pn"><div class="ha-b"><h2>${k ? t('Yakındaki projeler', 'Projects nearby') : t('Benzer projeler', 'Similar projects')}</h2><a class="bag" href="${u('projeler')}">${t('Haritaya dön', 'Back to the map')}</a></div>${plan(b, { genis: [1400, 420, g.x(500, 450, 'a', g.x(900, 945, 'b', 'c'))], dar: [390, 600, d.y(210, 190, 'a', d.y(395, 415, 'b', 'c'))], baslikSeviye: 'h3', parsel: Object.fromEntries(l.map((q, i) => ['abc'[i], { h: u('projeler/' + q.slug), g: q.gorsel[0], ad: t(q.ad), not: yazi(b, q), yw: 340, yh: 100, mw: 330, mh: 80, sizes: '(min-width:1100px) 30vw, 100vw' }])) })}</nav>`;
}

// Üç ayrı düzen: çok fotoğraflı yapı, paftalı plan, tek görselli iş
function proje(b, p) {
  const { t, u, resim, i } = b, ad = t(p.ad), [ilk, ...devam] = p.metin[i];
  const foto = p.gorsel.filter(g => gorseller[g].t === 'f'), pafta = p.gorsel.filter(g => gorseller[g].t === 'p'), cift = ciftler[p.slug]?.map(x => `${p.slug}-${x}`) ?? [];
  const izP = iz(b, [t('Projeler', 'Projects'), u('projeler')], [ad]), alt = (g, n) => `${ad}, ${t('görsel', 'image')} ${n + 1}`, buyut = t('Görseli büyüt', 'Enlarge image');
  const uzun = devam.length > 2 ? `<p>${devam[0]}</p><details><summary>${t('Plan ve onay ayrıntıları', 'Planning details')}</summary>${devam.slice(1).map(m => `<p>${m}</p>`).join('')}</details>` : devam.map(m => `<p>${m}</p>`).join('');
  const yz = `<div class="pr-m">${ilk ? `<p class="pr-i">${ilk}</p>` : ''}${uzun}</div>`;
  const sirali = l => { const s = [...l], j = s.findIndex(g => gorseller[g].w >= 1200 && gorseller[g].w > gorseller[g].h * 1.2); if (j > 0) s.unshift(s.splice(j, 1)[0]); return s; };
  const ada = l => adaCiz(b, sirali(l), (g, n, [birinci]) => ({ g, buyut, sinif: 'p-duz', alt: alt(g, p.gorsel.indexOf(g)), sizes: n === 0 && birinci === 1 ? '(min-width:1100px) 82vw, 100vw' : '(min-width:1100px) 45vw, 100vw' }));
  const paftalar = (l, n = 0) => `<div class="pf">${l.length > 1 ? `<div role="tablist" aria-label="${t('Paftalar', 'Sheets')}">${l.map((g, j) => `<button type="button" role="tab" id="s-${j}" aria-controls="pf-${j}" aria-selected="${j === n}"${j === n ? '' : ' tabindex="-1"'} aria-label="${gorseller[g].t === 'p' ? t('Pafta', 'Sheet') : t('Görsel', 'Image')} ${j + 1}"><img src="${b.src(g, 1)}" alt="" loading="lazy" width="160" height="82"></button>`).join('')}</div>` : ''}${l.map((g, j) => `<div ${l.length > 1 ? `role="tabpanel" id="pf-${j}" aria-labelledby="s-${j}"` : ''}${j === n ? '' : ' hidden'}><button type="button" data-buyut="${b.src(g)}" aria-label="${buyut}">${resim(g, { sizes: '(min-width:1100px) 78vw, 100vw', oncelik: j === n, alt: alt(g, j) })}</button></div>`).join('')}</div>`;
  let govde;
  if (foto.length >= 4) {
    const kalan = foto.slice(1).filter(g => !cift.includes(g));
    govde = `<article class="pr pr-a" data-galeri><figure class="pr-k">${resim(foto[0], { oncelik: true, alt: ad, sizes: '(min-width:1100px) 82vw, 100vw' })}</figure>
  <header>${izP}<h1>${ad}</h1></header>
  <div class="pr-o">${yz}${kunye(b, p)}</div>
  ${cift.length ? `<section class="pr-c"><h2>${t('Projesi ve kendisi', 'The design and the real thing')}</h2>${kiyas(b, p)}</section>` : ''}
  ${kalan.length ? `<section class="pr-g"><h2 class="gizli">${t('Görseller', 'Images')}</h2>${ada(kalan)}</section>` : ''}
  ${pafta.length ? `<section class="pr-p"><h2>${t('Paftalar', 'Plan sheets')}</h2>${pafta.map(g => `<button type="button" data-buyut="${b.src(g)}" aria-label="${buyut}">${resim(g, { sizes: '(min-width:1100px) 50vw, 100vw', alt: alt(g, p.gorsel.indexOf(g)) })}</button>`).join('')}</section>` : ''}</article>`;
  } else if (pafta.length) {
    govde = `<article class="pr pr-b" data-galeri><header>${izP}<h1>${ad}</h1></header>${paftalar(p.gorsel)}
  <div class="pr-o">${yz}${kunye(b, p)}</div></article>`;
  } else {
    govde = `<article class="pr pr-t" data-galeri><div class="pr-s"><figure><button type="button" data-buyut="${b.src(foto[0])}" aria-label="${buyut}">${resim(foto[0], { oncelik: true, alt: ad, sizes: '(min-width:1100px) 50vw, 100vw' })}</button></figure><div><header>${izP}<h1>${ad}</h1></header>${yz}</div></div>
  ${foto.length === 2 ? `<div class="pr-y"><button type="button" data-buyut="${b.src(foto[1])}" aria-label="${buyut}">${resim(foto[1], { sizes: '(min-width:1100px) 40vw, 100vw', alt: alt(foto[1], 1) })}</button>${kunye(b, p)}</div>` : kunye(b, p)}${foto.length > 2 ? `<div class="pr-g">${ada(foto.slice(1))}</div>` : ''}</article>`;
  }
  return sayfa(b, { baslik: ad, tanim: (ilk || `${ad}, ${yer(p)}`).slice(0, 158), govde: govde + yakin(b, p), kapakGorsel: p.gorsel[0] });
}

// Yatırımlar: kaydırdıkça üst üste yığılan paftalar
function yatirimDizini(b) {
  const { t, u, resim } = b;
  const govde = `<section class="kb"><h1>${t('Altı alanda yatırım yapıyoruz', 'We invest in six fields')}</h1></section>
<ul class="yg">${yatirimlar.map((y, i) => `<li style="--n:${i}"><a href="${u('yatirimlar/' + y.slug)}"><span class="yg-y"><strong>${t(y.ad)}</strong><span>${t(y.ozet)}</span></span><span class="yg-g">${resim(y.g, { sizes: '(min-width:1100px) 50vw, 100vw', oncelik: !i })}</span></a></li>`).join('')}</ul>`;
  return sayfa(b, { baslik: t('Yatırımlar', 'Investments'), tanim: yatirimlar.map(y => t(y.ad)).join(', '), govde });
}

// Yatırım alanı: solda sabit kalan görsel, sağda akan bilgi
function yatirim(b, y) {
  const { t, u, resim } = b, n = yatirimlar.length, j = yatirimlar.indexOf(y), g = yolla(1400, 420), d = yolla(390, 600);
  const ilgili = (y.slug === 'insaat' ? ['gelin-damat', 'tokat-aile-hizmet-binasi', 'pazarcik-devlet-hastanesi'].map(P) : projeler.filter(p => y.kat.includes(p.kat) && gorseller[p.gorsel[0]].t === 'f' && p.gorsel[0] !== y.g)).slice(0, 3);
  const pl = { genis: [1400, 420, g.x(440, 490, 'a', g.x(960, 915, 'b', 'c'))], dar: [390, 600, d.y(190, 210, 'a', d.y(415, 395, 'b', 'c'))] };
  const kartlar = ilgili.length === 3 ? pl : ilgili.length === 2 ? { genis: [1400, 420, g.x(740, 690, 'a', 'b')], dar: [390, 420, yolla(390, 420).y(220, 200, 'a', 'b')] } : { genis: [1400, 420, 'a'], dar: [390, 240, 'a'] };
  const govde = `<section class="yt"><figure>${resim(y.g, { sizes: '(min-width:1100px) 40vw, 100vw', oncelik: true })}</figure><div>${iz(b, [t('Yatırımlar', 'Investments'), u('yatirimlar')], [t(y.ad)])}<h1>${t(y.ad)}</h1><p class="pr-i">${t(y.ozet)}</p>${metin(b, y.metin)}
  ${y.adim ? `<section class="yt-a"><h2>${t('Arsadan ruhsata', 'From land to permit')}</h2><ol>${y.adim.map(a => `<li>${t(a)}</li>`).join('')}</ol></section>` : ''}
  ${y.veri ? `<section class="yt-v"><h2>Marmara OSB</h2><dl>${y.veri.map(([a, e, c, f]) => `<div><dt>${t(c, f)}</dt><dd>${t(a, e)}</dd></div>`).join('')}</dl></section>` : ''}
  <section class="yt-s"><h2>${t('Bu alandaki şirketlerimiz', 'Our companies in this field')}</h2>${y.sirket.map(S).map(s => `<a href="${u('sirketler/' + s.slug)}"><span>${logo(b, s)}</span><strong>${t(s.ad)}</strong><small>${t(s.alan)}</small></a>`).join('')}</section></div></section>
${ilgili.length ? `<section class="pn"><div class="ha-b"><h2>${t('İlgili projeler', 'Related projects')}</h2><a class="bag" href="${u('projeler?kat=' + y.kat[0])}">${t(kategoriler[y.kat[0]])}</a></div>${plan(b, { ...kartlar, baslikSeviye: 'h3', parsel: Object.fromEntries(ilgili.map((q, i) => ['abc'[i], { h: u('projeler/' + q.slug), g: q.gorsel[0], ad: t(q.ad), not: yazi(b, q), yw: 340, yh: 100, mw: 330, mh: 80, sizes: '(min-width:1100px) 30vw, 100vw' }])) })}</section>` : ''}
<nav class="sn" aria-label="${t('Diğer yatırım alanları', 'Other investment fields')}">${[(j - 1 + n) % n, (j + 1) % n].map((k, i) => `<a href="${u('yatirimlar/' + yatirimlar[k].slug)}"><small>${i ? t('Sonraki alan', 'Next field') : t('Önceki alan', 'Previous field')}</small>${t(yatirimlar[k].ad)}</a>`).join('')}</nav>`;
  return sayfa(b, { baslik: t(`${y.ad[0]} yatırımları`, `${y.ad[1]} investments`), tanim: t(y.ozet), govde, kapakGorsel: y.g });
}

// Sektörler: kavşak. Üzerine gelinen köşe büyür, kavşak karşıya kayar
function sektorDizini(b) {
  const { t, u, resim } = b;
  const govde = `<h1 class="gizli">${t('Sektörler', 'Sectors')}</h1><div class="kv">${sektorler.map(s => `<a href="${u('sektorler/' + s.slug)}"><span class="kv-g">${resim(s.g, { sizes: '(min-width:1100px) 55vw, 100vw', oncelik: true })}</span><span class="kv-y"><strong>${t(s.ad)}</strong>${t(s.ozet)}</span></a>`).join('')}</div>`;
  return sayfa(b, { baslik: t('Sektörler', 'Sectors'), tanim: sektorler.map(s => t(s.ad)).join(', '), govde });
}

// Sektör: metin, yalnızca bu sektörün işaretlendiği harita ve fotoğraf adası
function sektor(b, s) {
  const { t, u } = b, hepsi = projeler.filter(p => s.kat.includes(p.kat)), isler = hepsi.filter(p => gorseller[p.gorsel[0]].t === 'f'), i = sektorler.indexOf(s);
  const ana = isler.slice().sort((a, c) => foto(c) - foto(a)).slice(0, Math.min(isler.length, 6));
  const govde = `<section class="se">${iz(b, [t('Sektörler', 'Sectors'), u('sektorler')], [t(s.ad)])}<h1>${t(s.ad)}</h1><p class="pr-i">${t(s.metin)}</p></section>
<section class="se-h">${haritaCiz(b, { liste: hepsi, secili: ana.find(p => konum[p.slug]), lejant: s.kat.length > 1, seviye: 'h2' })}</section>
${adaCiz(b, ana, (p, j, [birinci]) => ({ h: u('projeler/' + p.slug), g: p.gorsel[0], ad: t(p.ad), not: yazi(b, p), yw: j ? 300 : 460, yh: 100, mw: 150, mh: 90, sizes: j || birinci !== 1 ? '(min-width:1100px) 40vw, 100vw' : '(min-width:1100px) 82vw, 100vw' }), { boy: { 1: 620, 2: 500, 3: 400 }, etiket: t('Bu sektördeki projeler', 'Projects in this sector') })}
<nav class="sn sn-3" aria-label="${t('Diğer sektörler', 'Other sectors')}">${sektorler.filter(x => x !== s).map(x => `<a href="${u('sektorler/' + x.slug)}"><small>${t(x.ozet)}</small>${t(x.ad)}</a>`).join('')}</nav>`;
  return sayfa(b, { baslik: t(`${s.ad[0]}, sektörler`, `${s.ad[1]}, sectors`), tanim: t(s.ozet), govde, kapakGorsel: s.g });
}
const foto = p => p.gorsel.filter(g => gorseller[g].t === 'f').length;

export const rotalar = () => [['projeler', projeDizini], ...projeler.map(p => ['projeler/' + p.slug, proje, p]), ['yatirimlar', yatirimDizini], ...yatirimlar.map(y => ['yatirimlar/' + y.slug, yatirim, y]), ['sektorler', sektorDizini], ...sektorler.map(s => ['sektorler/' + s.slug, sektor, s])];
