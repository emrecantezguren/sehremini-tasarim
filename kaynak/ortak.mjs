// Üç tasarımın paylaştığı yardımcılar: veri, dil, yol ve görsel.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const gorseller = JSON.parse(fs.readFileSync(path.join(KOK, 'ortak/veri/gorseller.json')));
export const projeler = JSON.parse(fs.readFileSync(path.join(KOK, 'ortak/veri/projeler.json')));
export * from '../ortak/veri/icerik.mjs';

export const kacis = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Adresler iki dilde ayrı: /projeler/… ve /en/projects/…
const EN = {
  'kurumsal': 'about', 'hakkimizda': 'who-we-are', 'misyon-vizyon': 'mission-vision', 'baskanin-mesaji': 'chairmans-message', 'yonetim-kurulu': 'board', 'kilometre-taslari': 'milestones', 'haberler': 'news',
  'sirketler': 'companies', 'yatirimlar': 'investments', 'projeler': 'projects', 'sektorler': 'sectors', 'surdurulebilirlik': 'sustainability', 'kariyer': 'careers', 'iletisim': 'contact',
  'proje-gelistirme': 'project-development', 'insaat': 'construction', 'sanayi': 'industry', 'yenilenebilir-enerji': 'renewable-energy', 'saglik': 'healthcare', 'gayrimenkul': 'real-estate', 'turizm': 'tourism', 'teknoloji': 'technology',
  'vakif': 'foundation', 'sanat': 'arts', 'yatirimlarimiz': 'our-investments', 'politikalar': 'policies', 'sertifikalar': 'certificates', 'is-sagligi-ve-guvenligi': 'health-and-safety',
};
export const adres = (yol, dil) => {
  const p = yol.split('/').filter(Boolean);
  if (dil === 'tr') return p.length ? p.join('/') + '/' : '';
  return 'en/' + (p.length ? p.map(x => EN[x] ?? x).join('/') + '/' : '');
};

// Bir sayfa için bağlam: dil, göreli kök, çeviri ve bağlantı yardımcıları
export function baglam(dil, yol) {
  const i = dil === 'tr' ? 0 : 1;
  const dosya = adres(yol, dil);
  const derinlik = dosya.split('/').filter(Boolean).length;
  const site = '../'.repeat(derinlik) || './';
  const kok = '../'.repeat(derinlik + 1);
  const t = (a, b) => (Array.isArray(a) ? a[i] : b === undefined ? a : [a, b][i]);
  const u = (hedef = '') => {
    const [y, ek = ''] = hedef.split(/(?=[?#])/);
    return (site + adres(y, dil)).replace(/^\.\/(?=.)/, '') + ek;
  };
  const diger = site + adres(yol, dil === 'tr' ? 'en' : 'tr');
  const src = (id, kucuk) => `${kok}ortak/gorsel/${id}${kucuk ? '-k' : ''}.webp`;
  const resim = (id, { alt = '', sizes = '100vw', sinif = '', oncelik = false, odak = '' } = {}) => {
    const g = gorseller[id];
    if (!g) throw new Error('Görsel yok: ' + id);
    const boy = sizes === '100vw' ? '(max-aspect-ratio: 3/4) 220vw, 100vw' : sizes;
    const set = g.k < g.w ? ` srcset="${src(id, 1)} ${g.k}w, ${src(id)} ${g.w}w" sizes="${boy}"` : '';
    const st = `background-color:${g.c}` + (odak ? `;object-position:${odak}` : '');
    return `<img src="${src(id)}"${set} width="${g.w}" height="${g.h}" alt="${kacis(alt)}"${sinif ? ` class="${sinif}"` : ''} style="${st}"${oncelik ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
  };
  return { dil, i, yol, t, u, kok, site, diger, src, resim, dosya };
}

export const tarih = (iso, dil) => {
  const ay = dil === 'tr' ? ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'] : ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const [y, a, g] = iso.includes('-') ? iso.split('-') : iso.split('.').reverse();
  return `${+g} ${ay[a - 1]} ${y}`;
};

export function yaz(klasor, dosya, html) {
  const hedef = path.join(KOK, klasor, dosya);
  fs.mkdirSync(path.dirname(hedef), { recursive: true });
  fs.writeFileSync(hedef, html);
}
