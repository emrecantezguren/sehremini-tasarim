/* Tasarım 3 · Ufuk */
(() => {
  const { $, $$, kok, L, sakin, duz } = ORTAK, genis = matchMedia('(min-width: 1240px)'), fare = matchMedia('(hover: hover)');

  // Zemindeki menü: paneller yerden yükselir. Fareyle kısa bir beklemeyle, klavye ve dokunmayla ok düğmesinden.
  const zem = $('[data-zemin]'), pn = $$('[data-panel]', zem); let acik = null, z;
  const panel = li => {
    if (li === acik) return; acik = li;
    pn.forEach(x => { const a = x === li; x.classList.toggle('acik', a); $('button', x).setAttribute('aria-expanded', a); });
    if (li) $$('img[data-src]', li).forEach(im => { im.src = im.dataset.src; delete im.dataset.src; });
  };
  pn.forEach(li => {
    li.addEventListener('mouseenter', () => { if (!fare.matches) return; clearTimeout(z); z = setTimeout(() => panel(li), acik ? 140 : 90); });
    $('button', li).addEventListener('click', e => { clearTimeout(z); panel(e.currentTarget.getAttribute('aria-expanded') === 'true' ? null : li); });
  });
  $$('.zm > ul > li:not([data-panel]), .logo, .zemin-e', zem).forEach(x => x.addEventListener('mouseenter', () => { clearTimeout(z); z = setTimeout(() => panel(null), 160); }));
  zem.addEventListener('mouseleave', () => { clearTimeout(z); z = setTimeout(() => panel(null), 240); });
  zem.addEventListener('focusout', e => { if (acik && e.relatedTarget && !acik.contains(e.relatedTarget)) panel(null); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && acik) { const d = $('button', acik); panel(null); d.focus(); } });
  document.addEventListener('pointerdown', e => { if (acik && !zem.contains(e.target)) panel(null); });

  // Dar ekran menüsü
  const md = $('[data-menu-ac]'), mm = $('#mobil-menu');
  const menuyu = a => { mm.hidden = !a; md.setAttribute('aria-expanded', a); document.body.style.overflow = a ? 'hidden' : ''; };
  md.addEventListener('click', () => menuyu(mm.hidden));
  $$('a', mm).forEach(a => a.addEventListener('click', () => menuyu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mm.hidden) { menuyu(false); md.focus(); } });
  genis.addEventListener('change', e => { if (e.matches) menuyu(false); else panel(null); }); document.addEventListener('arama', () => { menuyu(false); panel(null); });

  // Ana sayfa kapağı: seçilen şirketin binası yükselir, gökyüzü onun saatine döner
  const as = $('[data-sahneler]');
  if (as) {
    const r = $$('.as-r', as), goks = ['sabah', 'ogle', 'aksam', 'gece'];
    $('[role=tablist]', as).addEventListener('sec', e => r.forEach((x, i) => { const a = i === e.detail; x.classList.toggle('indi', !a && x.classList.contains('on')); x.classList.toggle('on', a); if (a) goks.forEach(g => as.classList.toggle('gok-' + g, g === x.dataset.gok)); }));
    addEventListener('load', () => setTimeout(() => $$('img[loading=lazy]', as).forEach(i => { i.loading = 'eager'; }), 600));
  }

  // Çizim ile bina arasında geçiş
  $$('[data-gecis]').forEach(g => { const d = $$('button', g); d.forEach((x, i) => x.addEventListener('click', () => { g.classList.toggle('bina', !!i); d.forEach(y => y.setAttribute('aria-pressed', y === x)); })); });

  // Şehremini Proje: hizmet seçilince listesi açılır, görseli yerden yükselir
  const hz = $('[data-hizmet]');
  if (hz) { const l = $$(':scope > ul > li', hz), g = $$('.hz-g figure', hz); l.forEach((x, i) => $('button', x).addEventListener('click', () => l.forEach((y, j) => { y.classList.toggle('on', i === j); $('button', y).setAttribute('aria-expanded', i === j); g[j].classList.toggle('on', i === j); }))); }

  // Yatırım katmanları: üzerine gelinen ya da odaklanan katman açılır
  const kt = $$('.kt-y li'), katman = x => kt.forEach(y => y.classList.toggle('on', y === x));
  if (kt.length) { katman(kt[0]); kt.forEach(x => { x.addEventListener('mouseenter', () => katman(x)); x.addEventListener('focusin', () => katman(x)); }); }

  // Proje silueti ve süzgeci
  const pd = $('[data-projeler]');
  if (pd) {
    const f = $('.suz', pd), li = $$('.pd-l li', pd), yapi = $$('.pd-s a', pd), kat = $$('[data-kat]', pd), ad = $('.pd-a strong', pd), yr = $('.pd-a span', pd), ilk = [ad.textContent, yr.textContent];
    let k = '';
    let dur = ilk; const ac = x => { yapi.forEach(y => y.classList.toggle('on', y === x)); ad.textContent = x ? x.dataset.ad : dur[0]; yr.textContent = x ? x.dataset.yer : dur[1]; };
    yapi.forEach(x => x.addEventListener('mouseenter', () => { if (fare.matches && !x.classList.contains('yok')) ac(x); }));
    $('.pd-s', pd).addEventListener('mouseleave', () => ac(null));
    const suz = yaz => {
      const q = duz(f.ara.value.trim()).split(/\s+/).filter(Boolean), d = f.durum.value; let n = 0;
      li.forEach((x, i) => { const u = (!k || x.dataset.k === k) && (!d || x.dataset.d === d) && q.every(w => duz(x.dataset.a).includes(w)); x.hidden = !u; yapi[i].classList.toggle('yok', !u); n += u; });
      const s = !!(k || d || q.length), say = L(`${n} proje`, `${n} project${n === 1 ? '' : 's'}`); dur = s ? [say, n ? ilk[1] : ''] : ilk;
      ac(null); kat.forEach(x => x.setAttribute('aria-pressed', x.dataset.kat === k)); $('.suz-s', pd).textContent = say; $('[data-temizle]', pd).hidden = !s || !n; $('.bos', pd).hidden = !!n;
      if (yaz) { const a = new URLSearchParams(); if (k) a.set('kat', k); if (d) a.set('durum', d); if (q.length) a.set('ara', f.ara.value.trim()); history.replaceState(null, '', a.size ? '?' + a : location.pathname); }
    };
    kat.forEach(x => x.addEventListener('click', () => { k = k === x.dataset.kat ? '' : x.dataset.kat; suz(1); x.scrollIntoView({ block: 'nearest', inline: 'center', behavior: sakin ? 'auto' : 'smooth' }); }));
    f.addEventListener('submit', e => e.preventDefault()); f.addEventListener('input', () => suz(1));
    $$('[data-temizle], [data-temizle2]', pd).forEach(x => x.addEventListener('click', () => { k = ''; f.reset(); suz(1); f.ara.focus({ preventScroll: true }); }));
    const a = new URLSearchParams(location.search); if (kat.some(x => x.dataset.kat && x.dataset.kat === a.get('kat'))) k = a.get('kat'); if ([...f.durum.options].some(o => o.value === a.get('durum'))) { f.durum.value = a.get('durum'); f.durum.dispatchEvent(new Event('esle')); } f.ara.value = a.get('ara') || ''; if (a.size) { suz(); $('[aria-pressed=true]', pd).scrollIntoView({ block: 'nearest', inline: 'center' }); }
  }
})();
