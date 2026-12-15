// Türkiye haritası: proje işaretleri lejant renginde, kart haritanın yanında sabit durur
import { projeler, kategoriler, kacis } from '../ortak.mjs';
import { harita as H, konum, yerlestir, ac } from '../../ortak/veri/konum.mjs';
import { renk, leke, yer } from './iskelet.mjs';

// Marmara yakınlaştırması: harita biriminde görünen pencere
const M = (() => { const [x0, y0] = yerlestir([25.95, 41.58]), [x1] = yerlestir([30.75, 41]); const w = x1 - x0; return { x: x0, y: y0, o: H.w / w }; })();
const yuzde = ([x, y]) => [(x / H.w * 100).toFixed(2), (y / H.h * 100).toFixed(2)];

export function haritaCiz(b, { liste = projeler, secili, yakin = true, sinif = '', lejant = true, seviye = 'h3' } = {}) {
  const { t, u } = b, yerli = liste.filter(p => konum[p.slug]), ham = yerli.map(p => yerlestir(konum[p.slug]));
  const tr = ac(ham, 15.5), mr = ac(ham.map(([x, y]) => [(x - M.x) * M.o, (y - M.y) * M.o]), 24), ilk = secili ?? yerli[0];
  const kart = p => `<a class="hk" href="${u('projeler/' + p.slug)}"><span class="hk-g">${b.resim(p.gorsel[0], { sizes: '360px' })}</span><span class="hk-y"><span>${leke(p.kat)}${t(kategoriler[p.kat])}</span><${seviye}>${t(p.ad)}</${seviye}><span>${[yer(p), p.yil].filter(Boolean).join(', ')}</span></span></a>`;
  const kat = Object.entries(kategoriler).filter(([k]) => liste.some(p => p.kat === k));
  return `<div class="hr ${sinif}" data-harita>
  <div class="hr-c"><div class="hr-s" tabindex="-1"><div class="hr-z" style="--mx:${(-M.x / H.w * M.o * 100).toFixed(2)}%;--my:${(-M.y / H.h * M.o * 100).toFixed(2)}%;--mo:${M.o.toFixed(3)}"><svg viewBox="0 0 ${H.w} ${H.h}" aria-hidden="true"><path d="${H.d}"/></svg>
    ${yerli.map((p, i) => { const [x, y] = yuzde(tr[i]), [mx, my] = yuzde(mr[i]); return `<a class="ig${p === ilk ? ' on' : ''}${mx < 0 || mx > 100 || my < 0 || my > 100 ? ' dis' : ''}" href="${u('projeler/' + p.slug)}" style="--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%;--r:${renk[p.kat]}" data-k="${p.kat}" data-ad="${kacis(t(p.ad))}" data-yer="${kacis([yer(p), p.yil].filter(Boolean).join(', '))}" data-g="${b.src(p.gorsel[0], 1)}" data-kat="${kacis(t(kategoriler[p.kat]))}" aria-label="${kacis(t(p.ad) + ', ' + yer(p))}"></a>`; }).join('')}</div></div>
    ${yakin ? `<div class="hr-y" role="group" aria-label="${t('Harita görünümü', 'Map view')}"><button type="button" data-yakin="" aria-pressed="true">${t('Türkiye', 'Turkey')}</button><button type="button" data-yakin="marmara" aria-pressed="false">Marmara</button></div>` : ''}</div>
  <div class="hr-k">${kart(ilk)}</div>
  ${lejant ? `<ul class="hr-l" aria-label="${t('Lejant', 'Legend')}">${kat.map(([k, a]) => `<li><button type="button" data-kat="${k}" aria-pressed="false">${leke(k)}<span>${t(a)}</span><small>${liste.filter(p => p.kat === k).length}</small></button></li>`).join('')}</ul>` : ''}
</div>`;
}
export { H, M, yuzde };
