/* Tasarım 2 · Pafta */
(() => {
  const { $, $$, L, sakin, duz } = ORTAK, genis = matchMedia('(min-width: 1100px)'), fare = matchMedia('(hover: hover)');

  // Lejant: alt sayfalar yandan açılır. Fareyle kısa bir beklemeyle, klavyeyle ok düğmesinden.
  const lej = $('[data-lej]'), uc = $$('[data-ucan]', lej); let acik = null, z;
  const ucan = li => {
    if (li === acik) return; acik = li;
    uc.forEach(x => { const a = x === li; x.classList.toggle('acik', a); $('button', x).setAttribute('aria-expanded', a); });
    if (li) { const im = $('.ucan-g img', li); if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } }
  };
  uc.forEach(li => {
    const d = $('button', li), im = $('.ucan-g img', li);
    li.addEventListener('mouseenter', () => { if (!fare.matches) return; clearTimeout(z); z = setTimeout(() => ucan(li), acik ? 160 : 90); });
    d.addEventListener('click', () => { clearTimeout(z); const a = d.getAttribute('aria-expanded') === 'true'; ucan(a ? null : li); });
    $$('[data-g]', li).forEach(a => ['mouseenter', 'focus'].forEach(o => a.addEventListener(o, () => { clearTimeout(z); delete im.dataset.src; im.src = a.dataset.g; })));
    $('.ucan', li).addEventListener('mouseenter', () => clearTimeout(z));
  });
  $$('.lej-m > ul > li:not([data-ucan]), .logo, .lej-e', lej).forEach(x => x.addEventListener('mouseenter', () => { clearTimeout(z); z = setTimeout(() => ucan(null), 160); }));
  lej.addEventListener('mouseleave', () => { clearTimeout(z); z = setTimeout(() => ucan(null), 220); });
  lej.addEventListener('focusout', e => { if (acik && e.relatedTarget && !acik.contains(e.relatedTarget)) ucan(null); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && acik) { const d = $('button', acik); ucan(null); d.focus(); } });
  document.addEventListener('pointerdown', e => { if (acik && !lej.contains(e.target)) ucan(null); });

  // Dar ekran menüsü
  const md = $('[data-menu-ac]'), mm = $('#mobil-menu');
  const menuyu = a => { mm.hidden = !a; md.setAttribute('aria-expanded', a); document.body.style.overflow = a ? 'hidden' : ''; };
  md.addEventListener('click', () => menuyu(mm.hidden));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mm.hidden) { menuyu(false); md.focus(); } });
  genis.addEventListener('change', e => e.matches && menuyu(false)); document.addEventListener('arama', () => { menuyu(false); ucan(null); });

  // Dört pafta: bölüm görününce katmanlar ayrılır, seçilen öne çıkar
  const kt = $('[data-katman]');
  if (kt) {
    const d = $$('button[data-i]', kt), f = $$('.kat-g figure', kt);
    const sec = n => { d.forEach((x, j) => x.setAttribute('aria-pressed', j === n)); f.forEach((x, j) => x.classList.toggle('on', j === n)); };
    d.forEach((x, j) => { x.addEventListener('click', () => sec(j)); x.closest('li').addEventListener('mouseenter', () => fare.matches && sec(j)); });
    if (sakin || !('IntersectionObserver' in window)) kt.classList.add('ayrik');
    else new IntersectionObserver((e, o) => e.forEach(x => { if (x.isIntersecting) { kt.classList.add('ayrik'); o.disconnect(); } }), { threshold: .3 }).observe($('.kat-g', kt));
  }

  // Bina kesiti: tıklanan kat açılır
  const ks = $('[data-kesit]');
  if (ks) $$('.ks-k', ks).forEach((k, i, h) => $('button', k).addEventListener('click', () => h.forEach(x => { const a = x === k; x.classList.toggle('on', a); $('button', x).setAttribute('aria-expanded', a); })));

  // Kilometre taşları: yol, ekranın ortasına kadar kırmızıyla çizilir
  const yo = $('[data-yol]');
  if (yo) {
    const li = $$('li', yo); let bek = false;
    const ciz = () => { bek = false; const o = innerHeight * .62; li.forEach(x => { const r = x.getBoundingClientRect(); x.style.setProperty('--d', sakin ? 1 : Math.max(0, Math.min(1, (o - r.top) / r.height)).toFixed(3)); }); };
    addEventListener('scroll', () => { if (!bek) { bek = true; requestAnimationFrame(ciz); } }, { passive: true }); addEventListener('resize', ciz); ciz();
  }

  // Santraller: liste ile haritadaki daire birbirini işaretler
  const es = $('[data-santral]');
  if (es) { const da = $$('.es-h i', es), li = $$('li', es); [da, li].forEach(g => g.forEach((x, i) => { const s = a => { da[i].classList.toggle('on', a); li[i].classList.toggle('on', a); }; x.addEventListener('mouseenter', () => s(true)); x.addEventListener('mouseleave', () => s(false)); x.addEventListener('focus', () => s(true)); x.addEventListener('blur', () => s(false)); })); }

  // Harita
  $$('[data-harita]').forEach(h => {
    const ig = $$('.ig', h), k = $('.hr-k .hk', h), im = $('img', k), [kat, yer] = $$('.hk-y > span', k), ad = $('h2, h3', k), lj = $$('.hr-l button', h), sh = $('.hr-s', h);
    const goster = a => {
      if (a.classList.contains('on')) return; ig.forEach(x => x.classList.toggle('on', x === a));
      k.href = a.href; im.removeAttribute('srcset'); im.src = a.dataset.g; ad.textContent = a.dataset.ad; yer.textContent = a.dataset.yer;
      kat.textContent = a.dataset.kat;
    };
    h.goster = goster;
    // Süzülünce ildeki boncuklar yeniden dizilir
    const etiket = $$('.ig-il', h), sira = ig.map(a => [a, +a.style.getPropertyValue('--k')]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
    h.diz = () => { const n = {}; sira.forEach(a => { if (a.classList.contains('sol')) return; const i = a.dataset.il; n[i] = n[i] || 0; a.style.setProperty('--k', n[i]++); }); etiket.forEach(e => { const k = n[e.dataset.il] || 0; e.classList.toggle('sol', !k); if (k) { e.style.setProperty('--k', k); $('small', e).textContent = k; } }); };
    // Sık bölgelerde imlece (ya da parmağa) en yakın işaret seçilir; dokununca kart değişir, kart projeyi açar
    const hz = $('.hr-z', h), enYakin = e => { let iyi = null, u = 26; ig.forEach(a => { if (a.classList.contains('sol') || getComputedStyle(a).visibility === 'hidden') return; const r = a.getBoundingClientRect(), m = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY); if (m < u) { u = m; iyi = a; } }); return iyi; };
    hz.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const a = enYakin(e); hz.style.cursor = a ? 'pointer' : ''; if (a) goster(a); });
    hz.addEventListener('click', e => { if (!e.detail) return; const a = enYakin(e); if (!a) return; e.preventDefault(); if (!fare.matches) goster(a); else if (e.metaKey || e.ctrlKey) open(a.href); else location.href = a.href; });
    ig.forEach(a => a.addEventListener('focus', () => a.matches(':focus-visible') && goster(a)));
    const suz = kt => { lj.forEach(d => d.setAttribute('aria-pressed', d.dataset.kat === kt)); ig.forEach(a => a.classList.toggle('sol', !!kt && a.dataset.k !== kt)); h.diz(); const i = ig.find(a => !a.classList.contains('sol')); if (i && $('.ig.on', h)?.classList.contains('sol')) goster(i); };
    h.suz = suz;
    if (!h.closest('[data-projeler]')) lj.forEach(d => d.addEventListener('click', () => suz(d.getAttribute('aria-pressed') === 'true' ? '' : d.dataset.kat)));
    $$('[data-yakin]', h).forEach(d => d.addEventListener('click', () => { h.classList.toggle('marmara', !!d.dataset.yakin); $$('[data-yakin]', h).forEach(x => x.setAttribute('aria-pressed', x === d)); if (d.dataset.yakin) sh.scrollLeft = 0; }));
  });

  // Proje dizini: lejant süzgeçtir, harita ve liste birlikte değişir
  const pd = $('[data-projeler]');
  if (pd) {
    const f = $('form', pd), gr = $$('.gr', pd), li = $$('.gr li', pd), lj = $$('.hr-l button', pd), h = $('[data-harita]', pd), du = $('.suz-s', pd), bos = $('.bos', pd); let kat = '';
    li.forEach(x => { x.a = duz(x.dataset.a); });
    const suz = yaz => {
      const v = Object.fromEntries(new FormData(f)), q = duz(v.ara.trim()).split(/\s+/).filter(Boolean); let n = 0; const var_ = new Set();
      li.forEach(x => { const g = (!v.durum || x.dataset.d === v.durum) && (!kat || x.dataset.k === kat) && q.every(w => x.a.includes(w)); x.hidden = !g; n += g; if (g) var_.add(x.dataset.s); });
      gr.forEach(g => { g.hidden = !$('li:not([hidden])', g); }); lj.forEach(d => d.setAttribute('aria-pressed', d.dataset.kat === kat));
      $$('.ig', h).forEach(a => a.classList.toggle('sol', !var_.has(a.pathname.split('/').at(-2)))); h.diz(); const ilk = $('.ig:not(.sol)', h); if (ilk && $('.ig.on', h).classList.contains('sol')) h.goster(ilk);
      bos.hidden = n > 0; du.textContent = L(`${n} proje`, `${n} project${n === 1 ? '' : 's'}`); $('[data-temizle]', pd).hidden = n === li.length;
      if (yaz) { const p = new URLSearchParams(Object.entries({ kat, ...v }).filter(([, d]) => d)); history.replaceState(null, '', p.size ? '?' + p : location.pathname); }
    };
    const oku = () => { const p = new URLSearchParams(location.search); kat = lj.some(d => d.dataset.kat === p.get('kat')) ? p.get('kat') : ''; f.durum.value = p.get('durum') || ''; f.durum.dispatchEvent(new Event('esle')); f.ara.value = p.get('ara') || ''; suz(false); };
    lj.forEach(d => d.addEventListener('click', () => { kat = kat === d.dataset.kat ? '' : d.dataset.kat; suz(true); }));
    f.addEventListener('input', () => suz(true)); f.addEventListener('submit', e => e.preventDefault());
    $$('[data-temizle], [data-temizle2]', pd).forEach(d => d.addEventListener('click', () => { f.reset(); kat = ''; suz(true); f.ara.focus({ preventScroll: true }); }));
    addEventListener('popstate', oku); oku();
  }
})();
