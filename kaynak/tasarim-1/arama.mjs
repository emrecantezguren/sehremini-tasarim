// Arama dizini: her dil için tek dosya, ilk aramada yüklenir
import { adres, projeler, sirketler, istirakler, yatirimlar, sektorler, surdurulebilirlik, haberler, yonetim, kategoriler } from '../ortak.mjs';
import { kurumsalSayfalar, sirketGorsel, yer } from './iskelet.mjs';

export function aramaDizini(dil) {
  const i = dil === 'tr' ? 0 : 1, t = x => (Array.isArray(x) ? x[i] : x), h = y => adres(y, dil), L = (a, b) => [a, b][i];
  return [
    ...kurumsalSayfalar.map(([s, a, g]) => ({ b: t(a), n: L('Kurumsal', 'About'), h: h('kurumsal/' + s), g })),
    ...sirketler.map(s => ({ b: t(s.ad), n: t(s.alan), k: s.unvan + ' ' + s.hizmetler.flatMap(x => [t(x.ad), ...x.alt.map(t)]).join(' '), h: h('sirketler/' + s.slug), g: sirketGorsel[s.kisa], one: 1 })),
    ...istirakler.map(s => ({ b: s.ad, n: L('İştirak', 'Affiliate'), k: s.unvan, h: h('sirketler') + '#' + s.slug, g: 'enerji-1' })),
    ...projeler.map(p => ({ b: t(p.ad), n: [yer(p), t(kategoriler[p.kat])].filter(Boolean).join(', '), k: [p.resmi, p.yil, p.isveren && t(p.isveren), p.guc].filter(Boolean).join(' '), h: h('projeler/' + p.slug), g: p.gorsel[0] })),
    ...yatirimlar.map(y => ({ b: t(y.ad), n: L('Yatırımlar', 'Investments'), h: h('yatirimlar/' + y.slug), g: y.g })),
    ...sektorler.map(s => ({ b: t(s.ad), n: L('Sektörler', 'Sectors'), k: t(s.ozet), h: h('sektorler/' + s.slug), g: s.g })),
    ...surdurulebilirlik.map(s => ({ b: t(s.ad), n: L('Sürdürülebilirlik', 'Sustainability'), k: t(s.ozet), h: h('surdurulebilirlik/' + s.slug), g: s.g })),
    ...yonetim.map(k => ({ b: k.ad, n: t(k.gorev), h: h('kurumsal/yonetim-kurulu') + '#' + k.slug, g: 'ic-mimari-1' })),
    ...haberler.map(x => ({ b: t(x.ad), n: L('Haber', 'News'), h: h('kurumsal/haberler/' + x.slug), g: x.g[0] })),
    { b: L('Kariyer', 'Careers'), n: L('İş başvurusu', 'Job applications'), k: 'ik cv', h: h('kariyer'), g: 'vakif-3' },
    { b: L('İletişim', 'Contact'), n: 'Ankara, İstanbul, Balıkesir', k: L('adres telefon harita ofis', 'address phone map office'), h: h('iletisim'), g: 'ic-mimari-1', one: 1 },
  ];
}
