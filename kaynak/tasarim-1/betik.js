/* Tasarım 1 · Cephe */
(() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const kok = document.documentElement, tr = kok.lang === 'tr', L = (a, b) => (tr ? a : b);
  const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duz = s => s.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, '');

  // Üst bölüm: koyu kapağın üstünde saydam, kaydırınca dolu
  const ust = $('[data-ust]');
  if (ust.classList.contains('ust-acik')) {
    const bak = () => ust.classList.toggle('dolu', scrollY > 40 || ust.matches(':has(.acilir:hover, .acilir .panel :focus-visible)') || !$('#mobil-menu').hidden);
    addEventListener('scroll', bak, { passive: true });
    ['mouseover', 'mouseleave', 'focusin', 'focusout'].forEach(o => ust.addEventListener(o, () => requestAnimationFrame(bak)));
    document.addEventListener('menu', bak);
    bak();
  }
  $$('.acilir').forEach(li => {
    const img = $('.panel-gorsel img', li);
    const yukle = () => { if (img.dataset.src) { img.src = img.dataset.src; delete img.dataset.src; } };
    li.addEventListener('mouseenter', () => { ust.classList.remove('kapali'); yukle(); });
    li.addEventListener('focusin', () => { ust.classList.remove('kapali'); yukle(); });
    $$('[data-g]', li).forEach(a => ['mouseenter', 'focus'].forEach(o => a.addEventListener(o, () => { delete img.dataset.src; img.src = a.dataset.g; })));
  });
  ust.addEventListener('keydown', e => { if (e.key === 'Escape') ust.classList.add('kapali'); });

  // Mobil menü
  const md = $('[data-menu-ac]'), mm = $('#mobil-menu');
  const menuyu = ac => { mm.hidden = !ac; md.setAttribute('aria-expanded', ac); document.body.style.overflow = ac ? 'hidden' : ''; document.dispatchEvent(new Event('menu')); };
  md.addEventListener('click', () => menuyu(mm.hidden));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mm.hidden) { menuyu(false); md.focus(); } });
  matchMedia('(min-width: 1240px)').addEventListener('change', e => e.matches && menuyu(false));

  // Ana sayfa cephesi
  const c = $('[data-cephe]');
  if (c) {
    const k = $$('.kanat', c), g = $$('.cephe-g > div', c); let i = 0, z, dur = sakin, ust_ = false;
    const yukle = n => $$('img[data-src]', g[n]).forEach(m => { m.srcset = m.dataset.srcset || ''; m.src = m.dataset.src; m.removeAttribute('data-src'); });
    const git = n => { i = (n + k.length) % k.length; yukle(i); k.forEach((x, j) => x.classList.toggle('on', j === i)); g.forEach((x, j) => x.classList.toggle('on', j === i)); yukle((i + 1) % k.length); kur(); };
    const kur = () => { clearTimeout(z); c.classList.toggle('durdu', dur || ust_); if (!dur && !ust_) z = setTimeout(() => git(i + 1), 7000); };
    k.forEach((x, j) => {
      x.addEventListener('mouseenter', () => { ust_ = true; git(j); });
      x.addEventListener('focusin', () => { ust_ = true; git(j); });
      // Dokunmatikte ilk dokunuş kanadı açar, ikincisi şirkete gider
      x.addEventListener('click', e => { if (matchMedia('(hover: none)').matches && j !== acik) e.preventDefault(); });
      x.addEventListener('touchstart', () => { acik = i; }, { passive: true });
    });
    let acik = 0;
    c.addEventListener('mouseleave', () => { ust_ = false; kur(); });
    c.addEventListener('focusout', e => { if (!c.contains(e.relatedTarget)) { ust_ = false; kur(); } });
    const d = $('[data-cephe-dur]', c);
    d.addEventListener('click', () => { dur = !dur; ust_ = false; d.setAttribute('aria-pressed', dur); kur(); });
    document.addEventListener('visibilitychange', () => document.hidden ? clearTimeout(z) : kur());
    addEventListener('load', () => yukle(1)); kur();
  }

  // Çizilen / yapılan karşılaştırması
  $$('[data-kiyas]').forEach(q => {
    const t = $('.kiyas-k', q);
    const koy = v => { v = Math.max(15, Math.min(85, v)); q.style.setProperty('--x', v + '%'); t.setAttribute('aria-valuenow', Math.round(v)); };
    const yer = e => { const r = q.getBoundingClientRect(); koy((e.clientX - r.left) / r.width * 100); };
    t.addEventListener('pointerdown', e => { t.setPointerCapture(e.pointerId); q.classList.add('surukle'); });
    t.addEventListener('pointermove', e => { if (t.hasPointerCapture(e.pointerId)) yer(e); });
    ['pointerup', 'pointercancel'].forEach(o => t.addEventListener(o, () => q.classList.remove('surukle')));
    t.addEventListener('keydown', e => { const a = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key]; if (a) { e.preventDefault(); koy(+t.getAttribute('aria-valuenow') + a); } if (e.key === 'Home') koy(15); if (e.key === 'End') koy(85); });
  });

  // Sekmeler
  $$('[role=tablist]').forEach(l => {
    const s = $$('[role=tab]', l);
    const sec = (n, o) => { s.forEach((x, j) => { x.setAttribute('aria-selected', j === n); x.tabIndex = j === n ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = j !== n; }); if (o) s[n].focus(); l.dispatchEvent(new CustomEvent('sec', { detail: n })); };
    s.forEach((x, j) => { x.addEventListener('click', () => sec(j)); x.addEventListener('keydown', e => { const a = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (a) { e.preventDefault(); sec((j + a + s.length) % s.length, true); } }); });
  });

  // Yatırım alanları: satır ile görsel eşleşir
  $$('[data-alanlar]').forEach(a => {
    const s = $$('a[data-i]', a), g = $$('.alanlar-g > div', a);
    s.forEach((x, j) => ['mouseenter', 'focus'].forEach(o => x.addEventListener(o, () => { s.forEach((y, m) => y.classList.toggle('on', m === j)); g.forEach((y, m) => y.classList.toggle('on', m === j)); })));
  });

  // Görseller görünür olunca yukarıdan açılır; ekranda olanlara dokunulmaz
  if (!sakin && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('ac'); x.target.classList.remove('ac-bekle'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.pk-g, .gundem-o img, [data-ac]').forEach(x => { if (x.getBoundingClientRect().top > innerHeight) { x.classList.add('ac-bekle'); io.observe(x.parentElement.matches('.pk, a') ? x : x); } });
  }

  // Site içi arama
  const ara = $('[data-ara]'), ak = $('input', ara), as = $('.ara-sonuc', ara), ad = $('.ara-durum', ara); let dizin;
  const ciz = () => {
    const q = duz(ak.value.trim()).split(/\s+/).filter(Boolean);
    if (!dizin) return;
    const r = q.length ? dizin.filter(x => q.every(w => x.a.includes(w))).sort((a, b) => duz(b.b).startsWith(q[0]) - duz(a.b).startsWith(q[0])) : dizin.filter(x => x.one);
    ad.textContent = q.length ? (r.length ? L(`${r.length} sonuç`, `${r.length} result${r.length > 1 ? 's' : ''}`) : L('Sonuç yok. Şehir, proje ya da şirket adıyla deneyin.', 'No results. Try a city, project or company name.')) : L('Sık bakılanlar', 'Often visited');
    as.innerHTML = r.slice(0, 24).map(x => `<li><a href="${kok.dataset.site + x.h}"><img src="${kok.dataset.kok}ortak/gorsel/${x.g}-k.webp" alt="" loading="lazy"><span><strong>${x.b}</strong><small>${x.n}</small></span></a></li>`).join('');
  };
  $$('[data-ara-ac]').forEach(d => d.addEventListener('click', () => {
    if (!mm.hidden) menuyu(false);
    ara.showModal(); ak.focus();
    if (dizin) return ciz();
    const s = document.createElement('script'); s.src = kok.dataset.site + 'varlik/arama-' + kok.lang + '.js';
    s.onload = () => { dizin = window.ARAMA.map(x => ({ ...x, a: duz(x.b + ' ' + x.n + ' ' + (x.k || '')) })); ciz(); };
    document.head.append(s);
  }));
  ak.addEventListener('input', ciz);
  ara.addEventListener('click', e => { if (e.target === ara && e.offsetY > ara.offsetHeight) ara.close(); });
})();
