import { sirketler, projeler, yatirimlar, sektorler, kategoriler, gorseller, kacis } from '../ortak.mjs';
import { sayfa, iz, sahne, siluet, oran, cadde, gecis, ciftler, projeSiluet, yer, yazi, logo, metin, bag, foto, P, S } from './iskelet.mjs';

const cumle = (s, dil) => s.charAt(0) + s.slice(1).toLocaleLowerCase(dil === 'tr' ? 'tr' : 'en');
const durumAd = { tamam: ['Tamamlandı', 'Completed'], devam: ['Devam ediyor', 'Ongoing'] };
const sirali = Object.keys(kategoriler).flatMap(k => projeler.filter(p => p.kat === k));

// Dizin: 46 proje tek bir şehir silueti. Üzerine gelinen yapı açılır, süzgece uymayan yere çekilir
function projeDizini(b) {
  const { t, u, resim } = b, boy = [62, 84, 51, 96, 70, 44, 88, 58, 76, 100, 48, 66, 92, 54, 80];
  const ara = p => kacis([t(p.ad), p.resmi, p.il, p.ilce, p.isveren && t(p.isveren), p.yil, t(kategoriler[p.kat])].filter(Boolean).join(' '));
  const say = k => projeler.filter(p => p.kat === k).length;
  const govde = `<section class="pd" data-projeler>
  <div class="pd-u gok-ogle"><header><h1>${t('Projeler', 'Projects')}</h1>
  <form class="suz" role="search"><label class="al"><span>${t('Durum', 'Status')}</span><select name="durum"><option value="" data-say="${projeler.length}">${t('Tümü', 'All')}</option>${Object.entries(durumAd).map(([k, a]) => `<option value="${k}" data-say="${projeler.filter(p => p.durum === k).length}">${t(a)}</option>`).join('')}</select></label><label class="al"><span>${t('Proje, şehir ya da işveren', 'Project, city or client')}</span><input type="search" name="ara" autocomplete="off"></label></form></header>
  <div class="pd-s" aria-hidden="true">${sirali.map((p, i) => `<a tabindex="-1" href="${u('projeler/' + p.slug)}" style="--b:${boy[(i * 7 + (i >> 3)) % 15]}%" data-ad="${kacis(t(p.ad))}" data-yer="${kacis(yazi(b, p))}"><img src="${b.src(p.gorsel[0], 1)}" alt="" width="${gorseller[p.gorsel[0]].w}" height="${gorseller[p.gorsel[0]].h}" style="background-color:${gorseller[p.gorsel[0]].c}" loading="lazy" decoding="async"></a>`).join('')}</div></div>
  <div class="pd-z yer"><p class="pd-a" aria-hidden="true"><strong>${t(`${projeler.length} proje, tek ufuk çizgisi`, `${projeler.length} projects on one skyline`)}</strong><span>${t('Bir yapının üzerine gelin', 'Hover over a building')}</span></p>
  <div class="pd-k" role="group" aria-label="${t('Kategori', 'Category')}"><button type="button" data-kat="" aria-pressed="true">${t('Tümü', 'All')}</button>${Object.entries(kategoriler).map(([k, a]) => `<button type="button" data-kat="${k}" aria-pressed="false">${t(a)} <small>${say(k)}</small></button>`).join('')}</div></div>
  <div class="pd-l"><div class="pd-d"><p class="suz-s" role="status">${t(`${projeler.length} proje`, `${projeler.length} projects`)}</p><button type="button" class="bag" data-temizle hidden>${t('Süzgeci temizle', 'Clear filters')}</button></div>
  <ul>${sirali.map(p => `<li data-d="${p.durum}" data-k="${p.kat}" data-a="${ara(p)}"><a href="${u('projeler/' + p.slug)}"><span class="pd-g">${resim(p.gorsel[0], { sizes: '(min-width:900px) 220px, 40vw' })}</span><span class="pd-n"><h2>${t(p.ad)}</h2><span>${yazi(b, p)}</span></span><small>${t(kategoriler[p.kat])}</small></a></li>`).join('')}</ul>
  <div class="bos" hidden><p>${t('Bu seçime uyan proje yok.', 'No projects match this selection.')}</p><button type="button" class="dugme" data-temizle2>${t('Süzgeci temizle', 'Clear filters')}</button></div></div>
</section>`;
  return sayfa(b, { baslik: t('Projeler', 'Projects'), tanim: t(`Şehremini Grup’un ${projeler.length} projesi: sağlık, kıyı, enerji, sanayi, turizm ve kentsel dönüşüm.`, `${projeler.length} projects by Şehremini Grup in healthcare, coast, energy, industry, tourism and urban renewal.`), govde });
}

// Künye: proje bilgileri tek listede
function kunye(b, p) {
  const { t, u } = b;
  const K = [[t('Yer', 'Location'), yer(p)], [t('Yıl', 'Year'), p.yil], [t('Alan', 'Area'), p.alan && t(p.alan)], [t('Güç', 'Capacity'), p.guc], [t('İşveren', 'Client'), p.isveren && t(p.isveren)], [t('Kategori', 'Category'), `<a href="${u('projeler?kat=' + p.kat)}">${t(kategoriler[p.kat])}</a>`], [t('Durum', 'Status'), t(durumAd[p.durum])],
    [t('Şirket', 'Company'), p.sirket.map(S).map(s => `<a href="${u('sirketler/' + s.slug)}">${t(s.ad)}</a>`).join(', ')], ...p.kunye.map(([k, v]) => [cumle(t(k), b.dil), t(v)]).filter(([, v]) => !p.alan || v !== t(p.alan))].filter(([, v]) => v);
  return `<dl class="pk">${K.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}

// Önceki ve sonraki proje: zemine basan iki yapı
function komsu(b, p) {
  const { t, u, resim } = b, n = sirali.length, i = sirali.indexOf(p);
  return `<nav class="pn" aria-label="${t('Diğer projeler', 'Other projects')}">${[sirali[(i - 1 + n) % n], sirali[(i + 1) % n]].map((q, j) => `<a href="${u('projeler/' + q.slug)}"><span class="pn-y"><small>${j ? t('Sonraki proje', 'Next project') : t('Önceki proje', 'Previous project')}</small><strong>${t(q.ad)}</strong><span>${yazi(b, q)}</span></span><span class="pn-g">${resim(q.gorsel[0], { sizes: '(min-width:900px) 26vw, 45vw' })}</span></a>`).join('')}</nav>`;
}

// Görselleri aynı zemin çizgisine basan sıralara böler; sıradaki genişlikler değişir, boylar siluet çizer
const desen = { 1: [[1]], 2: [[1.5, 1]], 3: [[1.25, .8, 1]], 4: [[1.6, 1], [1, 1.45]], 5: [[1.5, 1], [.85, 1.25, 1]], 6: [[1.2, .8, 1], [1, 1.5, .75]], 7: [[1.6, 1], [.8, 1.2, 1], [1, 1.5]], 8: [[1.2, .8, 1], [1, 1.6], [.85, 1, 1.3]] };
function sira(b, ad, l, n0 = 0) {
  const { t, resim } = b, buyut = t('Görseli büyüt', 'Enlarge image'); let j = 0; const g = [];
  while (l.length - j > 0) { const kalan = l.length - j, d = desen[Math.min(8, kalan)]; for (const r of d) { g.push(r.map(w => [l[j++], w])); } }
  return g.map(r => `<div class="uf">${r.map(([g2, w]) => { const n = l.indexOf(g2) + n0 + 1; return `<button type="button" style="--w:${w}${r.length === 1 ? `;--gw:${Math.round(gorseller[g2].w * 1.15)}px;--or:${(gorseller[g2].w / gorseller[g2].h).toFixed(3)}` : ''}" data-buyut="${b.src(g2)}" aria-label="${buyut}: ${n}">${resim(g2, { sizes: r.length === 1 ? '(min-width:900px) 94vw, 100vw' : '(min-width:900px) 48vw, 100vw', alt: `${ad}, ${t('görsel', 'image')} ${n}` })}</button>`; }).join('')}</div>`).join('');
}

function proje(b, p) {
  const { t, u, resim, i } = b, ad = t(p.ad), [ilk, ...devam] = p.metin[i], s = projeSiluet[p.slug];
  const ft = foto(p), pafta = p.gorsel.filter(g => gorseller[g].t === 'p'), cift = ciftler[p.slug]?.map(x => `${p.slug}-${x}`) ?? [], buyut = t('Görseli büyüt', 'Enlarge image');
  const izP = iz(b, [t('Projeler', 'Projects'), u('projeler')], [ad]);
  const uzun = devam.length > 2 ? `<p>${devam[0]}</p><details class="ay"><summary>${t('Plan ve onay ayrıntıları', 'Planning details')}</summary>${devam.slice(1).map(m => `<p>${m}</p>`).join('')}</details>` : devam.map(m => `<p>${m}</p>`).join('');
  const yz = ilk ? `<div class="pr-m"><p class="pr-i">${ilk}</p>${uzun ? `<div>${uzun}</div>` : ''}</div>` : '';
  const levha = (g, n, oncelik) => `<button type="button" data-buyut="${b.src(g)}" aria-label="${buyut}: ${n + 1}">${resim(g, { oncelik, sizes: '(min-width:900px) 62vw, 100vw', alt: `${ad}, ${gorseller[g].t === 'p' ? t('plan paftası', 'plan sheet') : t('görsel', 'image')} ${n + 1}` })}</button>`;
  let govde;
  if (s) { // Bina gökyüzünde, künye toprağın içinde
    const kalan = ft.filter(g => g !== s.g && !cift.includes(g));
    govde = `<article class="pa" data-galeri>${sahne(b, { ...s, alt: ad, ic: `${izP}<h1>${ad}</h1>` })}<div class="pa-z yer">${kunye(b, p)}</div>${yz}
  ${cift.length ? `<section class="pa-c"><h2>${t('Çizimden binaya', 'From drawing to building')}</h2>${gecis(b, p)}</section>` : ''}
  ${kalan.length ? `<section class="pa-g"><h2 class="gizli">${t('Görseller', 'Images')}</h2>${sira(b, ad, kalan)}</section>` : ''}
  ${pafta.length ? `<section class="pa-p"><h2>${t('Plan paftaları', 'Plan sheets')}</h2><div>${pafta.map((g, n) => levha(g, n)).join('')}</div></section>` : ''}</article>`;
  } else if (pafta.length) { // Plan işleri: bilgi solda sabit, paftalar sağda üst üste
    govde = `<article class="pb" data-galeri><div class="pb-y"><div>${izP}<h1>${ad}</h1>${yz}${kunye(b, p)}</div></div><div class="pb-g">${p.gorsel.map((g, n) => levha(g, n, !n)).join('')}</div></article>`;
  } else { // Az görselli iş: yapı yere basar, künye yanında
    const [a, ...kalan] = ft;
    govde = `<article class="pc" data-galeri><div class="pc-u gok-${{ turizm: 'aksam', kiyi: 'ogle' }[p.kat] ?? 'sabah'}"><header>${izP}<h1>${ad}</h1></header><div class="pc-g">${levha(a, 0, true)}</div>${kunye(b, p)}</div>${yz}
  ${kalan.length ? `<section class="pa-g">${sira(b, ad, kalan, 1)}</section>` : ''}</article>`;
  }
  return sayfa(b, { baslik: ad, tanim: (ilk || `${ad}, ${yer(p)}`).slice(0, 158), govde: govde + komsu(b, p), kapakGorsel: p.gorsel[0] });
}

// Yatırımlar: gökten toprağa inen altı katman; seçilen katman açılır
function yatirimDizini(b) {
  const { t, u, resim } = b;
  const govde = `<section class="kt-y"><h1>${t('Altı alanda yatırım yapıyoruz', 'We invest in six fields')}</h1>
<ul>${yatirimlar.map((y, i) => `<li><a href="${u('yatirimlar/' + y.slug)}"><span class="kt-g">${resim(y.g, { sizes: '(min-width:900px) 58vw, 100vw', oncelik: !i })}</span><span class="kt-m"><strong>${t(y.ad)}</strong><span>${t(y.ozet)}</span></span></a></li>`).join('')}</ul></section>`;
  return sayfa(b, { baslik: t('Yatırımlar', 'Investments'), tanim: yatirimlar.map(y => t(y.ad)).join(', '), govde, sinif: 's-yatirim' });
}

function yatirim(b, y) {
  const { t, u, resim } = b, n = yatirimlar.length, j = yatirimlar.indexOf(y);
  const ilgili = (y.slug === 'insaat' ? ['gelin-damat', 'tokat-aile-hizmet-binasi', 'pazarcik-devlet-hastanesi', 'rtuk-istanbul'].map(P) : projeler.filter(p => y.kat.includes(p.kat) && foto(p).includes(p.gorsel[0]))).slice(0, 8);
  const govde = `<article class="yt gok-${['sabah', 'aksam', 'ogle'][j % 3]}"><header>${iz(b, [t('Yatırımlar', 'Investments'), u('yatirimlar')], [t(y.ad)])}<h1>${t(y.ad)}</h1><p>${t(y.ozet)}</p></header><figure>${resim(y.g, { sizes: '(min-width:900px) 60vw, 100vw', oncelik: true })}</figure></article>
<section class="yt-m">${metin(b, y.metin)}<div class="yt-s"><h2>${t('Bu alandaki şirketlerimiz', 'Our companies in this field')}</h2>${y.sirket.map(S).map(s => `<a href="${u('sirketler/' + s.slug)}"><span>${logo(b, s)}</span><strong>${t(s.ad)}</strong><small>${t(s.alan)}</small></a>`).join('')}</div></section>
${y.adim ? `<section class="yt-a"><h2>${t('Arsadan ruhsata', 'From land to permit')}</h2><ol style="--n:${y.adim.length}">${y.adim.map((a, i) => `<li style="--i:${i}">${t(a)}</li>`).join('')}</ol></section>` : ''}
${y.veri ? `<section class="yt-v yer"><h2>Marmara OSB</h2><dl>${y.veri.map(([a, e, c, f]) => `<div><dd>${t(a, e)}</dd><dt>${t(c, f)}</dt></div>`).join('')}</dl></section>` : ''}
${ilgili.length ? cadde(b, ilgili, { baslik: t('İlgili projeler', 'Related projects'), gok: ['ogle', 'sabah', 'aksam'][j % 3], link: bag(u('projeler?kat=' + y.kat[0]), t(kategoriler[y.kat[0]])) }) : ''}
<nav class="sn" aria-label="${t('Diğer yatırım alanları', 'Other investment fields')}">${[(j - 1 + n) % n, (j + 1) % n].map((k, i) => `<a href="${u('yatirimlar/' + yatirimlar[k].slug)}"><small>${i ? t('Sonraki alan', 'Next field') : t('Önceki alan', 'Previous field')}</small><strong>${t(yatirimlar[k].ad)}</strong></a>`).join('')}</nav>`;
  return sayfa(b, { baslik: t(`${y.ad[0]} yatırımları`, `${y.ad[1]} investments`), tanim: t(y.ozet), govde, kapakGorsel: y.g });
}

// Sektörler: dört sütun, dört gökyüzü
const sg = { gayrimenkul: ['samsun-canik-donusum-6', 'sabah', .7], turizm: ['gelin-damat-1', 'gece', .18], sanayi: ['marmara-osb-5', 'ogle', .46], teknoloji: ['enerji-5', 'aksam', .2, ';--k:58vw;--s:50svh'] };
function sektorDizini(b) {
  const { t, u } = b;
  const govde = `<h1 class="gizli">${t('Sektörler', 'Sectors')}</h1><div class="sk">${sektorler.map(s => { const [g, gok, x, ek = ''] = sg[s.slug]; return `<a class="gok-${gok}" href="${u('sektorler/' + s.slug)}" style="--o:${oran(g)};--mx:${x}${ek}"><span class="sk-y"><strong>${t(s.ad)}</strong><span>${t(s.ozet)}</span></span><span class="sk-g">${siluet(b, g, { oncelik: true, sizes: '(min-width:900px) 80vw, 170vw' })}</span></a>`; }).join('')}</div>`;
  return sayfa(b, { baslik: t('Sektörler', 'Sectors'), tanim: sektorler.map(s => t(s.ad)).join(', '), govde, sinif: 's-sektor' });
}

const ss = {
  gayrimenkul: { g: 'samsun-canik-donusum-1', gok: 'sabah', cek: .02, mw: 2, mx: .5 }, turizm: { g: 'gelin-damat-1', gok: 'gece', cek: .01, mw: 1.7, mx: .12 },
  sanayi: { g: 'tokat-hal-7', gok: 'ogle', cek: .02, mw: 2.6, mx: .75 }, teknoloji: { g: 'burdur-ges-1', gok: 'aksam', cek: .05, mw: 2, mx: .6 },
};
function sektor(b, s) {
  const { t, u } = b, hepsi = projeler.filter(p => s.kat.includes(p.kat)), gor = hepsi.filter(p => foto(p).includes(p.gorsel[0])).sort((a, c) => (projeSiluet[a.slug]?.g === ss[s.slug].g) - (projeSiluet[c.slug]?.g === ss[s.slug].g) || foto(c).length - foto(a).length).slice(0, 7);
  const govde = `${sahne(b, { ...ss[s.slug], alt: '', ic: `${iz(b, [t('Sektörler', 'Sectors'), u('sektorler')], [t(s.ad)])}<h1>${t(s.ad)}</h1>` })}
<section class="se"><p class="pr-i">${t(s.metin)}</p></section>
${cadde(b, gor, { baslik: t('Bu sektörden projeler', 'Projects in this sector'), gok: ss[s.slug].gok === 'gece' ? 'aksam' : ss[s.slug].gok })}
${hepsi.length > gor.length ? `<section class="se-l yer"><h2>${t(`Listenin tamamı: ${hepsi.length} proje`, `Full list: ${hepsi.length} projects`)}</h2><ul>${hepsi.map(p => `<li><a href="${u('projeler/' + p.slug)}"><strong>${t(p.ad)}</strong><span>${yazi(b, p)}</span></a></li>`).join('')}</ul></section>` : ''}
<nav class="sr" aria-label="${t('Diğer sektörler', 'Other sectors')}"><h2>${t('Diğer sektörler', 'Other sectors')}</h2><ul>${sektorler.filter(x => x !== s).map(x => `<li><a href="${u('sektorler/' + x.slug)}"><span>${t(x.ozet)}</span><strong>${t(x.ad)}</strong></a></li>`).join('')}</ul></nav>`;
  return sayfa(b, { baslik: t(`${s.ad[0]}, sektörler`, `${s.ad[1]}, sectors`), tanim: t(s.ozet), govde, kapakGorsel: s.g });
}

export const rotalar = () => [['projeler', projeDizini], ...projeler.map(p => ['projeler/' + p.slug, proje, p]), ['yatirimlar', yatirimDizini], ...yatirimlar.map(y => ['yatirimlar/' + y.slug, yatirim, y]), ['sektorler', sektorDizini], ...sektorler.map(s => ['sektorler/' + s.slug, sektor, s])];
