// Parsel geometrisi: bir dikdörtgeni yollar böler, kalan her parça bir parsel olur.
// Ağaç: ['ad'] ya da { yol: [x1,y1,x2,y2], a: solda/üstte kalan, b: sağda/altta kalan }
// Her parsel için kapalı (yol yokken) ve açık (yol açılınca) çokgen, aynı sayıda köşeyle üretilir;
// böylece CSS ikisi arasında yumuşak geçiş yapabilir.

const kes = (p, [x1, y1, x2, y2]) => {
  const s = ([x, y]) => (x2 - x1) * (y - y1) - (y2 - y1) * (x - x1), A = [], B = [];
  p.forEach((q, i) => {
    const r = p[(i + 1) % p.length], a = s(q), b = s(r);
    (a >= 0 ? A : B).push(q);
    if ((a >= 0) !== (b >= 0)) { const t = a / (a - b), k = [q[0] + (r[0] - q[0]) * t, q[1] + (r[1] - q[1]) * t]; A.push(k); B.push(k); }
  });
  return [A, B];
};
const orta = p => p.reduce((s, q) => [s[0] + q[0] / p.length, s[1] + q[1] / p.length], [0, 0]);
const temiz = p => p.filter((q, i) => { const r = p[(i + 1) % p.length]; return Math.hypot(q[0] - r[0], q[1] - r[1]) > .5; });

// Dışbükey çokgeni içe çeker; kâğıdın kenarındaki kenarlar yerinde kalır
function cek(p, d, W, H) {
  const n = p.length, kenar = p.map((q, i) => {
    const r = p[(i + 1) % n], sinir = (Math.abs(q[0] - r[0]) < .1 && (q[0] < .1 || q[0] > W - .1)) || (Math.abs(q[1] - r[1]) < .1 && (q[1] < .1 || q[1] > H - .1));
    const u = Math.hypot(r[0] - q[0], r[1] - q[1]); let nx = -(r[1] - q[1]) / u, ny = (r[0] - q[0]) / u; const o = orta(p);
    if ((o[0] - q[0]) * nx + (o[1] - q[1]) * ny < 0) { nx = -nx; ny = -ny; }
    const m = sinir ? 0 : d; return { a: [q[0] + nx * m, q[1] + ny * m], v: [r[0] - q[0], r[1] - q[1]], sinir };
  });
  return p.map((_, i) => {
    const e = kenar[(i - 1 + n) % n], f = kenar[i], c = e.v[0] * f.v[1] - e.v[1] * f.v[0];
    const t = ((f.a[0] - e.a[0]) * f.v[1] - (f.a[1] - e.a[1]) * f.v[0]) / c;
    return { n: [e.a[0] + e.v[0] * t, e.a[1] + e.v[1] * t], yol: !e.sinir && !f.sinir };
  });
}
// Köşe kırığı (pah): iki yolun birleştiği köşeler kırılır
const pahla = (k, s) => k.flatMap(({ n, yol }, i) => {
  const b = k[(i - 1 + k.length) % k.length].n, c = k[(i + 1) % k.length].n, git = q => { const u = Math.hypot(q[0] - n[0], q[1] - n[1]), m = yol ? Math.min(s, u * .3) : 0; return [n[0] + (q[0] - n[0]) / u * m, n[1] + (q[1] - n[1]) / u * m]; };
  return [git(b), git(c)];
});

export function ada(W, H, agac, { yol = 12, pah = 18 } = {}) {
  const parsel = {};
  const don = (p, d) => {
    if (typeof d === 'string') { parsel[d] = temiz(p); return; }
    let [A, B] = kes(p, d.yol); const [x1, y1, x2, y2] = d.yol, oa = orta(A), ob = orta(B);
    const yatik = Math.abs(x2 - x1) > Math.abs(y2 - y1);
    if (yatik ? oa[1] > ob[1] : oa[0] > ob[0]) [A, B] = [B, A];
    don(A, d.a); don(B, d.b);
  };
  don([[0, 0], [W, 0], [W, H], [0, H]], agac);
  const yuzde = p => p.map(([x, y]) => `${(x / W * 100).toFixed(2)}% ${(y / H * 100).toFixed(2)}%`).join(',');
  return Object.fromEntries(Object.entries(parsel).map(([ad, p]) => {
    const acik = cek(p, yol / 2, W, H), ic = pahla(acik, pah), x = ic.map(q => q[0]), y = ic.map(q => q[1]), [x0, x1, y0, y1] = [Math.min(...x), Math.max(...x), Math.min(...y), Math.max(...y)];
    return [ad, {
      kapali: yuzde(p.flatMap(q => [q, q])), acik: yuzde(ic), dar: yuzde(pahla(cek(p, yol / 2 + 5, W, H).map((q, i) => ({ n: q.n, yol: acik[i].yol })), pah)), nokta: ic,
      kutu: `left:${(x0 / W * 100).toFixed(2)}%;top:${(y0 / H * 100).toFixed(2)}%;width:${((x1 - x0) / W * 100).toFixed(2)}%;height:${((y1 - y0) / H * 100).toFixed(2)}%`,
    }];
  }));
}

// Çokgenin içinde, yazının sığdığı en alt (ya da en üst) sol konum: yüzde olarak
export function yaziYeri({ nokta }, W, H, w, h, { ust = false, bosluk = 26 } = {}) {
  const sinir = y => { const k = []; nokta.forEach((q, i) => { const r = nokta[(i + 1) % nokta.length]; if ((q[1] <= y) !== (r[1] <= y)) k.push(q[0] + (r[0] - q[0]) * (y - q[1]) / (r[1] - q[1])); }); return k.length > 1 ? [Math.min(...k), Math.max(...k)] : null; };
  const ys = nokta.map(q => q[1]), a = Math.min(...ys), z = Math.max(...ys); let iyi = null;
  for (let i = 0; i <= 60; i++) {
    const alt = ust ? a + bosluk + h + (z - a - h) * i / 60 : z - bosluk - (z - a - h) * i / 60, s = [alt - h, alt - h / 2, alt].map(sinir);
    if (s.some(x => !x)) continue;
    const x0 = Math.max(...s.map(x => x[0])) + bosluk, x1 = Math.min(...s.map(x => x[1])) - bosluk * .6;
    if (!iyi || x1 - x0 > iyi.g) iyi = { g: x1 - x0, x0, alt };
    if (x1 - x0 >= w) break;
  }
  return { sol: +(iyi.x0 / W * 100).toFixed(2), alt: +((1 - iyi.alt / H) * 100).toFixed(2), ust: +((iyi.alt - h) / H * 100).toFixed(2), en: +(iyi.g / W * 100).toFixed(2) };
}

// Ağaç kurmak için kısa yol: y = yatay yol (üst, alt), x = dikey yol (sol, sağ)
export const yolla = (W, H) => ({
  y: (sol, sag, a, b) => ({ yol: [0, sol, W, sag], a, b }),
  x: (ust, alt, a, b, y0 = 0, y1 = H) => ({ yol: [ust, y0, alt, y1], a, b }),
});

// Fotoğraf adası: satırdaki kare sayısına göre (ör. [1,3,2]) eğimli yollarla bölünmüş ağaç. Yapraklar sırayla g0, g1…
export function izgara(W, satir, boy, egim = .032) {
  const H = satir.reduce((n, s) => n + boy[s], 0), { y, x } = yolla(W, H); let i = 0, ust = 0, yon = 1;
  const satirKur = (n, y0, y1, r) => {
    const ad = Array.from({ length: n }, () => 'g' + i++), e = W * egim, pay = r % 2 ? [.55, .45] : [.44, .56], sinir = n === 2 ? [pay[0] * W] : n === 3 ? [W * (r % 2 ? .3 : .37), W * (r % 2 ? .68 : .66)] : [];
    const bol = j => j === n - 1 ? ad[j] : x(sinir[j] + (j + r) % 2 * e - e / 2, sinir[j] - (j + r) % 2 * e + e / 2, ad[j], bol(j + 1), y0, y1);
    return bol(0);
  };
  const kur = r => { const y0 = ust, y1 = ust + boy[satir[r]], e = W * egim * .5 * yon; yon = -yon; const bu = satirKur(satir[r], y0, y1, r); ust = y1; return r === satir.length - 1 ? bu : y(y1 + e, y1 - e, bu, kur(r + 1)); };
  return [W, H, kur(0)];
}
