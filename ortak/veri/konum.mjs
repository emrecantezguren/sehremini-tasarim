// Projelerin ilçe ölçeğinde konumu: [boylam, enlem]. Parsel koordinatı değildir.
// Yeri belli olmayan Gelin Damat haritada yer almaz.
import fs from 'node:fs';

export const harita = JSON.parse(fs.readFileSync(new URL('./turkiye.json', import.meta.url)));
export const konum = {
  'mandarin-oriental-bodrum': [27.38, 37.13], 'rtuk-istanbul': [29.01, 41.05], 'samsun-canik-donusum': [36.35, 41.27], 'mandarin-oriental-kurucesme': [29.035, 41.058],
  'marmara-osb': [27.95, 40.28], 'tokat-aile-hizmet-binasi': [36.55, 40.32], 'pazarcik-devlet-hastanesi': [37.3, 37.49], 'silifke-kalesi': [33.93, 36.38], 'bodrum-loft': [27.33, 37.11],
  'huyuk-devlet-hastanesi': [31.6, 37.95], 'tokat-hal': [36.08, 40.39], 'aybu-yasam-merkezi': [33.03, 40.24], 'emirdag-devlet-hastanesi': [31.15, 39.02], 'burdur-ges': [30.29, 37.72],
  'acs-marmara-tesisi': [27.99, 40.27], 'luleburgaz-adsm': [27.36, 41.4], 'efesanport': [29.54, 40.77], 'ceyhan-enerji-bolgesi': [36.05, 36.95], 'seddulbahir-kilavuz-istasyonu': [26.19, 40.04],
  'eskihisar-feribot-iskelesi': [29.43, 40.77], 'istinye-iskelesi': [29.055, 41.11], 'harem-iskelesi': [29.01, 41.01], 'kangal-res': [37.39, 39.24], 'ayas-101-ges': [32.33, 40.02],
  'ayas-120-ges': [32.4, 40.05], 'akyurt-ges': [33.09, 40.13], 'igne-ges': [32.68, 40.21], 'calta-ges': [32.6, 40.26], 'gunyuzu-ges': [31.81, 39.38], 'sungurlu-ges': [34.37, 40.17],
  'cayirhan-ges': [31.68, 40.1], 'berat-hes': [32.35, 36.8], 'moran-hes': [38.77, 40.32], 'manavgat-biyogaz': [31.44, 36.79], 'elbistan-seker-fabrikasi': [37.2, 38.2],
  'topcular-feribot-iskelesi': [29.45, 40.69], 'sariyer-iskelesi': [29.057, 41.167], 'sirkeci-feribot-iskelesi': [28.98, 41.015], 'cinarcik-iskelesi': [29.12, 40.65], 'bandirma-iskelesi': [27.965, 40.353],
  'marmara-adasi-iskelesi': [27.555, 40.585], 'avsa-adasi-iskelesi': [27.5, 40.51], 'opet-marmara-ereglisi': [27.95, 40.97], 'ovacik-imar-plani': [32.92, 41.08], 'yenimahalle-bati-sitesi': [32.73, 39.97],
};
export const santral = [[37.39, 39.24], [30.29, 37.72], [36.58, 37.2], [43.26, 38.42], [32.46, 36.99], [41.27, 39.9]];
export const ofisKonum = { ankara: [32.78, 39.91], istanbul: [29.12, 41.01], balikesir: [27.97, 40.32] };

// Harita birimi (0…w, 0…h)
export const yerlestir = ([b, e]) => [(b - harita.bati) * harita.k, (harita.kuzey - e) * harita.k * harita.c];

// Üst üste binen işaretleri birbirinden iter; aradaki uzaklık en az `ara` olur
export function ac(noktalar, ara, tur = 400) {
  const n = noktalar.map(p => [...p]);
  for (let t = 0; t < tur; t++) {
    let oynadi = false;
    for (let i = 0; i < n.length; i++) for (let j = i + 1; j < n.length; j++) {
      let dx = n[j][0] - n[i][0], dy = n[j][1] - n[i][1], u = Math.hypot(dx, dy);
      if (u >= ara) continue;
      if (u < .01) { dx = Math.cos(i); dy = Math.sin(i); u = 1; }
      const f = (ara - Math.min(u, ara)) / 2 * .5 / u; n[i][0] -= dx * f; n[i][1] -= dy * f; n[j][0] += dx * f; n[j][1] += dy * f; oynadi = true;
    }
    if (!oynadi) break;
  }
  return n;
}
