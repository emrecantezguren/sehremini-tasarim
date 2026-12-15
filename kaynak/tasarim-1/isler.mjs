import { sirketler, projeler, yatirimlar, sektorler, kategoriler, gorseller, kacis } from '../ortak.mjs';
import { sayfa, iz, projeKart, kiyas, ciftler, yer, ikon } from './iskelet.mjs';

const S = s => sirketler.find(x => x.slug === s);
const cumle = (s, dil) => s.charAt(0) + s.slice(1).toLocaleLowerCase(dil === 'tr' ? 'tr' : 'en');
const durumAd = { tamam: ['Tamamlandı', 'Completed'], devam: ['Devam ediyor', 'Ongoing'] };

function projeDizini(b) {
  const { t, u, resim } = b;
  const say = k => projeler.filter(p => p.kat === k).length;
  const govde = `${iz(b, [t('Projeler', 'Projects')])}
<section class="pd" data-projeler><h1>${t('Projeler', 'Projects')}</h1>
  <form class="suz" role="search" onsubmit="return false">
    <fieldset class="suz-d"><legend class="gizli">${t('Durum', 'Status')}</legend>${[['', ['Tümü', 'All']], ['tamam', ['Tamamlanan', 'Completed']], ['devam', ['Devam eden', 'Ongoing']]].map(([v, a], i) => `<label><input type="radio" name="durum" value="${v}"${i ? '' : ' checked'}><span>${t(a)}</span></label>`).join('')}</fieldset>
    <label class="suz-k"><span class="gizli">${t('Kategori', 'Category')}</span><select name="kat"><option value="" data-say="${projeler.length}">${t('Tüm kategoriler', 'All categories')}</option>${Object.entries(kategoriler).map(([k, a]) => `<option value="${k}" data-say="${say(k)}">${t(a)}</option>`).join('')}</select></label>
    <label class="suz-a"><span class="gizli">${t('Proje, şehir ya da işveren ara', 'Search project, city or client')}</span><input type="search" name="ara" placeholder="${t('Proje, şehir ya da işveren', 'Project, city or client')}"></label>
    <div class="suz-g" role="group" aria-label="${t('Görünüm', 'View')}"><button type="button" data-gorunum="izgara" aria-pressed="true">${t('Görsel', 'Images')}</button><button type="button" data-gorunum="liste" aria-pressed="false">${t('Liste', 'List')}</button></div>
  </form>
  <p class="suz-s" role="status">${t(`${projeler.length} proje`, `${projeler.length} projects`)}</p>
  <ul class="pl">${projeler.map(p => `<li data-d="${p.durum}" data-k="${p.kat}" data-a="${kacis([t(p.ad), p.resmi, p.il, p.ilce, p.isveren && t(p.isveren), p.yil, t(kategoriler[p.kat])].filter(Boolean).join(' '))}"><a class="pk" href="${u('projeler/' + p.slug)}"><span class="pk-g${gorseller[p.gorsel[0]].t === 'p' ? ' plan' : ''}">${resim(p.gorsel[0], { sizes: '(min-width:1100px) 33vw, (min-width:640px) 50vw, 100vw' })}</span><span class="pk-y"><h2>${t(p.ad)}</h2><span class="pl-y">${yer(p)}</span><span class="pl-k">${t(kategoriler[p.kat])}</span><span class="pl-t">${p.yil || ''}</span></span></a></li>`).join('\n')}</ul>
  <div class="bos" hidden><p>${t('Bu seçime uyan proje yok.', 'No projects match this selection.')}</p><button type="button" class="dugme" data-temizle>${t('Filtreleri temizle', 'Clear filters')}</button></div>
</section>`;
  return sayfa(b, { baslik: t('Projeler', 'Projects'), tanim: t(`Şehremini Grup’un ${projeler.length} projesi: sağlık, kıyı, enerji, sanayi, turizm ve kentsel dönüşüm.`, `${projeler.length} projects by Şehremini Grup in healthcare, coast, energy, industry, tourism and urban renewal.`), govde });
}

// Galeri satırları: tek, çift, tek, çift… Her fotoğraf kendi oranında kalır; dikey fotoğraf tek başına satır almaz
const oran = g => gorseller[g].w / gorseller[g].h;
function satirlar(liste) {
  const kuyruk = [...liste], s = []; let tek = true;
  while (kuyruk.length) {
    if (kuyruk.length === 1 || oran(kuyruk[0]) > 2.2) { s.push(kuyruk.splice(0, 1)); tek = false; continue; }
    if (tek) { const i = kuyruk.findIndex(g => oran(g) >= 1.3); if (i >= 0) s.push(kuyruk.splice(i, 1)); }
    else { const i = kuyruk.findIndex((g, j) => j && oran(g) <= 2.2); s.push(i > 0 ? [kuyruk.splice(i, 1)[0], kuyruk.shift()].reverse() : kuyruk.splice(0, 1)); }
    tek = !tek;
  }
  const son = s.at(-1);
  if (s.length > 1 && son?.length === 1 && oran(son[0]) < 1.3) { s.pop(); s.at(-1).push(son[0]); }
  return s;
}

function proje(b, p) {
  const { t, u, resim, i } = b;
  const n = projeler.indexOf(p), once = projeler[(n - 1 + projeler.length) % projeler.length], sonra = projeler[(n + 1) % projeler.length];
  const foto = p.gorsel.filter(g => gorseller[g].t === 'f'), plan = p.gorsel.filter(g => gorseller[g].t === 'p');
  const cift = ciftler[p.slug]?.map(x => `${p.slug}-${x}`) ?? [];
  const kapak = foto[0], kalan = foto.slice(1).filter(g => !cift.includes(g));
  const [ilk, ...devam] = p.metin[i];
  const K = [[t('Yer', 'Location'), yer(p)], [t('Yıl', 'Year'), p.yil], [t('Alan', 'Area'), p.alan && t(p.alan)], [t('Güç', 'Capacity'), p.guc], [t('İşveren', 'Client'), p.isveren && t(p.isveren)], [t('Kategori', 'Category'), `<a href="${u('projeler?kat=' + p.kat)}">${t(kategoriler[p.kat])}</a>`], [t('Durum', 'Status'), t(durumAd[p.durum])],
    [t('Şirket', 'Company'), p.sirket.map(k => sirketler.find(s => s.kisa === k)).map(s => `<a href="${u('sirketler/' + s.slug)}">${t(s.ad)}</a>`).join(', ')], ...p.kunye.map(([k, v]) => [cumle(t(k), b.dil), t(v)]).filter(([, v]) => !p.alan || v !== t(p.alan))].filter(([, v]) => v);
  const dugme = (g, sizes, alt) => `<button type="button" data-buyut="${b.src(g)}" aria-label="${t('Görseli büyüt', 'Enlarge image')}">${resim(g, { sizes, alt })}</button>`;
  const ad = t(p.ad);
  const govde = `<article class="pr${kapak ? '' : ' pr-p'}" data-galeri>
  ${kapak ? `<figure class="pr-k">${resim(kapak, { oncelik: true, alt: ad })}</figure>` : ''}
  ${iz(b, [t('Projeler', 'Projects'), u('projeler')], [ad])}
  <header class="pr-b"><h1>${ad}</h1></header>
  <div class="pr-o"><div class="metin">${ilk ? `<p class="on-soz">${ilk}</p>` : ''}${devam.length > 2 ? `<p>${devam[0]}</p><details class="devam"><summary>${t('Plan ve onay ayrıntıları', 'Planning details')}</summary>${devam.slice(1).map(m => `<p>${m}</p>`).join('')}</details>` : devam.map(m => `<p>${m}</p>`).join('')}</div>
    <dl class="kunye">${K.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>
  ${cift.length ? `<section class="pr-c"><h2>${t('Çizilen ve yapılan', 'Designed and built')}</h2>${kiyas(b, p)}</section>` : ''}
  ${kalan.length ? `<div class="pr-g">${satirlar(kalan).map(s => `<div${s.length === 1 && gorseller[s[0]].w < 1000 ? ` class="az" style="--w:${gorseller[s[0]].w}px"` : ''}>${s.map(g => { const o = s.length > 1 || gorseller[g].w < 1000 ? oran(g) : Math.max(oran(g), 1.9); return `<figure style="--o:${o.toFixed(3)};--d:${Math.max(oran(g), .8).toFixed(3)}">${dugme(g, s.length > 1 ? '(min-width:900px) 60vw, 100vw' : '100vw', `${ad}, ${t('görsel', 'image')} ${foto.indexOf(g) + 1}`)}</figure>`; }).join('')}</div>`).join('')}</div>` : ''}
  ${plan.length ? `<section class="pr-pl"><h2>${t('Paftalar', 'Plan sheets')}</h2><div>${plan.map((g, j) => `<figure>${dugme(g, '(min-width:900px) 50vw, 100vw', `${ad}, ${t('pafta', 'sheet')} ${j + 1}`)}</figure>`).join('')}</div></section>` : ''}
</article>
<nav class="pr-n" aria-label="${t('Proje gezinme', 'Project navigation')}">${[[once, t('Önceki', 'Previous')], [sonra, t('Sonraki', 'Next')]].map(([x, a]) => `<a href="${u('projeler/' + x.slug)}">${resim(x.gorsel[0], { sizes: '50vw' })}<span><small>${a}</small><strong>${t(x.ad)}</strong></span></a>`).join('')}</nav>`;
  return sayfa(b, { baslik: ad, tanim: (ilk || `${ad}, ${yer(p)}`).slice(0, 158), govde, acik: !!kapak, sinif: 's-proje-d', kapakGorsel: p.gorsel[0] });
}

// Yatırımlar: iki sütunlu, kaydırmalı yüksek görseller
function yatirimDizini(b) {
  const { t, u, resim } = b;
  const govde = `${iz(b, [t('Yatırımlar', 'Investments')])}
<section class="yd"><h1>${t('Altı alanda yatırım yapıyoruz', 'We invest in six fields')}</h1>
<div>${[0, 1].map(k => `<ul>${yatirimlar.filter((_, i) => i % 2 === k).map(y => `<li><a class="pk" href="${u('yatirimlar/' + y.slug)}"><span class="pk-g">${resim(y.g, { sizes: '(min-width:900px) 46vw, 100vw' })}</span><span class="pk-y"><h3>${t(y.ad)}</h3><span>${t(y.ozet)}</span></span></a></li>`).join('')}</ul>`).join('')}</div></section>`;
  return sayfa(b, { baslik: t('Yatırımlar', 'Investments'), tanim: yatirimlar.map(y => t(y.ad)).join(', '), govde });
}

function yatirim(b, y) {
  const { t, u, resim } = b;
  const ilgili = projeler.filter(p => y.kat.includes(p.kat) && gorseller[p.gorsel[0]].t === 'f' && p.gorsel[0] !== y.g);
  const sira = y.slug === 'insaat' ? ['gelin-damat', 'tokat-aile-hizmet-binasi', 'pazarcik-devlet-hastanesi'].map(s => projeler.find(p => p.slug === s)) : ilgili.slice(0, 3);
  const i = yatirimlar.indexOf(y), sonra = yatirimlar[(i + 1) % yatirimlar.length];
  const govde = `<section class="yt"><div class="yt-y">${iz(b, [t('Yatırımlar', 'Investments'), u('yatirimlar')], [t(y.ad)])}<h1>${t(y.ad)}</h1><p>${t(y.ozet)}</p></div><figure>${resim(y.g, { sizes: '(min-width:900px) 60vw, 100vw', oncelik: true })}</figure></section>
<section class="iki"><div class="metin">${y.metin.map(m => `<p>${t(m)}</p>`).join('')}</div><div class="yt-s"><h2>${t('Bu alandaki şirketlerimiz', 'Our companies in this field')}</h2>${y.sirket.map(S).map(s => `<a href="${u('sirketler/' + s.slug)}"><img src="${b.kok}ortak/logo/${s.logo}" alt="${kacis(t(s.ad))}" loading="lazy"><span><strong>${t(s.ad)}</strong>${t(s.alan)}</span></a>`).join('')}</div></section>
${y.adim ? `<section class="adim"><h2>${t('Süreç', 'The process')}</h2><ol>${y.adim.map(a => `<li>${t(a)}</li>`).join('')}</ol></section>` : ''}
${y.veri ? `<section class="veri"><h2>Marmara OSB</h2><dl>${y.veri.map(([a, e, c, d]) => `<div><dd>${t(a, e)}</dd><dt>${t(c, d)}</dt></div>`).join('')}</dl></section>` : ''}
<section class="ps"><div class="secme-b"><h2>${t('İlgili projeler', 'Related projects')}</h2><a class="bag" href="${u('projeler?kat=' + y.kat[0])}">${t(kategoriler[y.kat[0]])}</a></div><div class="izgara">${sira.map(p => projeKart(b, p)).join('')}</div></section>
<a class="sonraki" href="${u('yatirimlar/' + sonra.slug)}">${resim(sonra.g)}<span><small>${t('Sonraki alan', 'Next field')}</small><strong>${t(sonra.ad)}</strong></span></a>`;
  return sayfa(b, { baslik: t(`${y.ad[0]} yatırımları`, `${y.ad[1]} investments`), tanim: t(y.ozet), govde, kapakGorsel: y.g });
}

// Sektörler: ekranı dörde bölen görsel pano
function sektorDizini(b) {
  const { t, u, resim } = b;
  const govde = `<h1 class="gizli">${t('Sektörler', 'Sectors')}</h1><div class="dortlu">${sektorler.map((s, i) => `<a href="${u('sektorler/' + s.slug)}">${resim(s.g, { sizes: '(min-width:900px) 50vw, 100vw', oncelik: i < 2 })}<span><strong>${t(s.ad)}</strong>${t(s.ozet)}</span></a>`).join('')}</div>`;
  return sayfa(b, { baslik: t('Sektörler', 'Sectors'), tanim: sektorler.map(s => t(s.ad)).join(', '), govde, acik: true });
}

function sektor(b, s) {
  const { t, u, resim } = b;
  const isler = projeler.filter(p => s.kat.includes(p.kat) && gorseller[p.gorsel[0]].t === 'f');
  const govde = `<section class="se"><figure>${resim(s.g, { oncelik: true })}</figure><div><h1>${t(s.ad)}</h1><p>${t(s.metin)}</p></div></section>
${iz(b, [t('Sektörler', 'Sectors'), u('sektorler')], [t(s.ad)])}
<section class="serit" data-serit><div class="secme-b"><h2>${t('Bu sektördeki işlerimiz', 'Our work in this sector')}</h2><div class="serit-d"><button type="button" class="ikon-d" data-geri aria-label="${t('Geri', 'Back')}">${ikon.sol}</button><button type="button" class="ikon-d" data-ileri aria-label="${t('İleri', 'Forward')}">${ikon.sag}</button></div></div>
<ul tabindex="0">${isler.map(p => `<li>${projeKart(b, p, { sizes: '(min-width:900px) 46vw, 84vw' })}</li>`).join('')}</ul></section>
<nav class="sn" aria-label="${t('Diğer sektörler', 'Other sectors')}">${sektorler.filter(x => x !== s).map(x => `<a href="${u('sektorler/' + x.slug)}">${resim(x.g, { sizes: '33vw' })}<strong>${t(x.ad)}</strong></a>`).join('')}</nav>`;
  return sayfa(b, { baslik: t(`${s.ad[0]}, sektörler`, `${s.ad[1]}, sectors`), tanim: t(s.ozet), govde, acik: true, kapakGorsel: s.g });
}

export const rotalar = () => [['projeler', projeDizini], ...projeler.map(p => ['projeler/' + p.slug, proje, p]), ['yatirimlar', yatirimDizini], ...yatirimlar.map(y => ['yatirimlar/' + y.slug, yatirim, y]), ['sektorler', sektorDizini], ...sektorler.map(s => ['sektorler/' + s.slug, sektor, s])];
