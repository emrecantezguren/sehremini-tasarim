import fs from 'node:fs';
import path from 'node:path';
import { KOK, baglam, yaz } from '../ortak.mjs';
import { ana } from './ana.mjs';
import { aramaDizini } from './arama.mjs';
import { H } from './harita.mjs';

const SITE = 'tasarim-2';
const BURASI = path.join(KOK, 'kaynak', SITE);

export async function uret() {
  const rotalar = [['', ana]];
  for (const f of ['kurumsal', 'sirketler', 'isler', 'diger']) {
    const d = path.join(BURASI, f + '.mjs');
    if (fs.existsSync(d)) rotalar.push(...(await import(d)).rotalar());
  }
  let n = 0;
  for (const dil of ['tr', 'en']) for (const [yol, ciz, ...ek] of rotalar) {
    const b = baglam(dil, yol);
    yaz(SITE, b.dosya + 'index.html', ciz(b, ...ek));
    n++;
  }
  for (const dil of ['tr', 'en']) yaz(SITE, `varlik/arama-${dil}.js`, 'window.ARAMA=' + JSON.stringify(aramaDizini(dil)));
  const oku = p => fs.readFileSync(path.join(BURASI, p), 'utf8');
  yaz(SITE, 'varlik/stil.css', oku('stil.css'));
  yaz(SITE, 'varlik/betik.js', oku('../ortak-betik.js') + oku('betik.js'));
  yaz(SITE, 'varlik/turkiye.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${H.w} ${H.h}"><defs><path id="t" d="${H.d}"/></defs><g fill="none" stroke-linejoin="round">${[[40, '#dde8e9'], [35, '#f2f6f6'], [20, '#cbdbdd'], [14, '#f2f6f6']].map(([k, r]) => `<use href="#t" stroke="${r}" stroke-width="${k}"/>`).join('')}</g><use href="#t" fill="#cddcde"/></svg>`);
  return n;
}
