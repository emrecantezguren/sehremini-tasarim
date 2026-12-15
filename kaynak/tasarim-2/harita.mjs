// Türkiye haritası: her ile bir iğne, her proje iğnede bir boncuk. Marmara görünümünde her proje kendi yerine iner.
import { projeler, kategoriler, kacis } from '../ortak.mjs';
import { harita as H, konum, yerlestir, igneler } from '../../ortak/veri/konum.mjs';
import { yer } from './iskelet.mjs';

// Marmara yakınlaştırması: harita biriminde görünen pencere
const M = (() => { const [x0, y0] = yerlestir([25.95, 41.58]), [x1] = yerlestir([30.75, 41]); const w = x1 - x0; return { x: x0, y: y0, o: H.w / w }; })();
const yuzde = ([x, y]) => [(x / H.w * 100).toFixed(2), (y / H.h * 100).toFixed(2)];

// İğnenin ucundan başına: yatay, dikey, sap boyu (harita birimi) ve sapın açısı
export const sap = ([dx, dy], o = '') => `--${o}dx:${dx.toFixed(1)};--${o}dy:${dy.toFixed(1)};--${o}l:${Math.hypot(dx, dy).toFixed(1)};--${o}a:${(Math.atan2(dx, -dy) * 180 / Math.PI).toFixed(1)}deg`;
// Zemin: kıyıyı izleyen ince çizgilerle basılı harita
export const zemin = () => `<svg viewBox="0 0 ${H.w} ${H.h}" aria-hidden="true"><defs><path id="tr" d="${H.d}"/></defs><g class="ky">${[34, 31.8, 23.4, 21.2, 13, 10.6].map((k, i) => `<use href="#tr" class="${i % 2 ? 'b' : 'c'}" style="stroke-width:${k}"/>`).join('')}</g><use href="#tr" class="ul"/></svg>`;

// Projeleri illere toplar; birbirine yakın illerin iğneleri yatayda biraz açılır
function iller(liste, ham) {
  const g = {}; liste.forEach((p, i) => { (g[p.il] ??= { p: [], n: [] }).p.push(p); g[p.il].n.push(ham[i]); });
  const d = Object.values(g); d.forEach(x => { x.p.sort((a, b) => (+a.yil || 9999) - (+b.yil || 9999)); x.yer = [0, 1].map(e => x.n.reduce((t, n) => t + n[e], 0) / x.n.length); });
  for (let t = 0; t < 200; t++) for (let i = 0; i < d.length; i++) for (let j = i + 1; j < d.length; j++) {
    const [a, b] = [d[i], d[j]], ust = x => x.yer[1] - 24 - x.p.length * 19, dx = b.yer[0] - a.yer[0];
    if (Math.abs(dx) >= 25 || a.yer[1] < ust(b) || b.yer[1] < ust(a)) continue;
    const k = (25 - Math.abs(dx)) / 4 * (dx < 0 ? -1 : 1); a.yer[0] -= k; b.yer[0] += k;
  }
  return g;
}

export function haritaCiz(b, { liste = projeler, secili, yakin = true, sinif = '', lejant = true, seviye = 'h3' } = {}) {
  const { t, u } = b, yerli = liste.filter(p => konum[p.slug]), ham = yerli.map(p => yerlestir(konum[p.slug]));
  const mh = ham.map(([x, y]) => [(x - M.x) * M.o, (y - M.y) * M.o]), ic = mh.map(([x, y]) => x >= 0 && x <= H.w && y >= 0 && y <= H.h);
  const il = iller(yerli, ham), mi = igneler(mh.filter((_, i) => ic[i]), { boy: 44, ara: 34, enAz: 24 }); let mk = 0; const mr = ic.map(v => v ? mi[mk++] : [0, -44]), ilk = secili ?? yerli[0];
  const kart = p => `<a class="hk" href="${u('projeler/' + p.slug)}"><span class="hk-g">${b.resim(p.gorsel[0], { sizes: '360px' })}</span><span class="hk-y"><span>${t(kategoriler[p.kat])}</span><${seviye}>${t(p.ad)}</${seviye}><span>${[yer(p), p.yil].filter(Boolean).join(', ')}</span></span></a>`;
  const kat = Object.entries(kategoriler).filter(([k]) => liste.some(p => p.kat === k));
  return `<div class="hr ${sinif}" data-harita>
  <div class="hr-c"><div class="hr-s" tabindex="-1"><div class="hr-z" style="--mx:${(-M.x / H.w * M.o * 100).toFixed(2)}%;--my:${(-M.y / H.h * M.o * 100).toFixed(2)}%;--mo:${M.o.toFixed(3)}">${zemin()}
    ${yerli.map((p, i) => { const g = il[p.il], [x, y] = yuzde(g.yer), [mx, my] = yuzde(mh[i]); return `<a class="ig${p === ilk ? ' on' : ''}${ic[i] ? '' : ' dis'}" href="${u('projeler/' + p.slug)}" style="--x:${x};--y:${(y * H.h / H.w).toFixed(2)};--mx:${mx};--my:${(my * H.h / H.w).toFixed(2)};--k:${g.p.indexOf(p)};${sap(mr[i], 'm')}" data-il="${kacis(p.il)}" data-k="${p.kat}" data-ad="${kacis(t(p.ad))}" data-yer="${kacis([yer(p), p.yil].filter(Boolean).join(', '))}" data-g="${b.src(p.gorsel[0], 1)}" data-kat="${kacis(t(kategoriler[p.kat]))}" aria-label="${kacis(t(p.ad) + ', ' + yer(p))}"><i></i></a>`; }).join('')}${Object.entries(il).filter(([, g]) => g.p.length > 2).map(([ad, g]) => { const [x, y] = yuzde(g.yer); return `<span class="ig-il${ad === 'Balıkesir' ? ' alt' : ''}" data-il="${kacis(ad)}" style="--x:${x};--y:${(y * H.h / H.w).toFixed(2)};--k:${g.p.length}" aria-hidden="true">${b.dil === 'en' ? ad.replace('İ', 'I') : ad} <small>${g.p.length}</small></span>`; }).join('')}</div></div>
    ${yakin ? `<div class="hr-a"><div class="hr-y" role="group" aria-label="${t('Harita görünümü', 'Map view')}"><button type="button" data-yakin="" aria-pressed="true">${t('Türkiye', 'Turkey')}</button><button type="button" data-yakin="marmara" aria-pressed="false">Marmara</button></div><p>${t('Her boncuk bir proje', 'Each bead is a project')}</p></div>` : ''}</div>
  <div class="hr-k">${kart(ilk)}</div>
  ${lejant ? `<ul class="hr-l" aria-label="${t('Lejant', 'Legend')}">${kat.map(([k, a]) => `<li><button type="button" data-kat="${k}" aria-pressed="false"><span>${t(a)}</span><small>${liste.filter(p => p.kat === k).length}</small></button></li>`).join('')}</ul>` : ''}
</div>`;
}
export { H, M, yuzde };
