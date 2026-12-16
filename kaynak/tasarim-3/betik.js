/* Tasarım 3 · Vitrin */
(() => {
  const { $, $$, kok, L, sakin, duz } = ORTAK, genis = matchMedia('(min-width: 1101px)'), fare = matchMedia('(hover: hover)'), kis = x => Math.min(1, Math.max(0, x)), govde = document.body;

  // Üst menü panelleri: fareyle üzerine gelince, klavyede adın yanındaki ok düğmesiyle
  const ust = $('[data-ust]'), pn = $('.pn', ust), dg = $$('button[data-p]', ust), bl = $$('section', pn); let acik = null, z;
  const panel = p => {
    clearTimeout(z); if (p === acik) return; acik = p;
    if (p !== null) { bl.forEach(s => s.classList.toggle('on', s.id === 'pn-' + p)); ust.style.setProperty('--h', $('.on', pn).scrollHeight + 'px'); }
    ust.classList.toggle('ac', p !== null); dg.forEach(d => d.setAttribute('aria-expanded', d.dataset.p === p));
  };
  const sonra = (p, ms) => { clearTimeout(z); z = setTimeout(() => panel(p), ms); };
  $$('nav > ul > li', ust).forEach(li => li.addEventListener('mouseenter', () => { if (fare.matches) sonra($('[data-p]', li)?.dataset.p ?? null, acik === null ? 110 : 60); }));
  $$('.lg, .ust-e', ust).forEach(x => x.addEventListener('mouseenter', () => sonra(null, 160))); pn.addEventListener('mouseenter', () => clearTimeout(z)); ust.addEventListener('mouseleave', () => sonra(null, 200));
  dg.forEach(d => d.addEventListener('click', () => { const a = d.dataset.p === acik; panel(a ? null : d.dataset.p); if (!a) setTimeout(() => $('.on a', pn).focus(), 60); }));
  ust.addEventListener('focusout', e => { if (acik !== null && e.relatedTarget && !ust.contains(e.relatedTarget)) panel(null); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && acik !== null) { const d = dg.find(x => x.dataset.p === acik); panel(null); d.focus(); } });
  document.addEventListener('pointerdown', e => { if (acik !== null && !ust.contains(e.target)) panel(null); });

  // Dar ekran menüsü
  const md = $('[data-menu-ac]'), mm = $('#mobil-menu');
  const menuyu = a => { mm.hidden = !a; md.setAttribute('aria-expanded', a); govde.classList.toggle('menu', a); kok.style.overflow = a ? 'hidden' : ''; if (a && ust.matches('.yuz')) scrollTo({ top: 0, behavior: 'instant' }); };
  md.addEventListener('click', () => menuyu(mm.hidden)); $$('a', mm).forEach(a => a.addEventListener('click', () => menuyu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && !mm.hidden) { menuyu(false); md.focus(); } });
  genis.addEventListener('change', e => { if (e.matches) menuyu(false); else panel(null); }); document.addEventListener('arama', () => { menuyu(false); panel(null); });

  // Sayfanın kendi menüsü: dar ekranda açılır liste; aynı sayfadaki bölümü izler
  const yr = $('[data-yerel]');
  if (yr) {
    const d = $(':scope > button', yr), ac = a => { d?.setAttribute('aria-expanded', a); yr.classList.toggle('ac', a); };
    d?.addEventListener('click', () => ac(!yr.classList.contains('ac'))); $$('nav a', yr).forEach(a => a.addEventListener('click', () => ac(false)));
    document.addEventListener('pointerdown', e => { if (!yr.contains(e.target)) ac(false); }); addEventListener('keydown', e => { if (e.key === 'Escape' && yr.classList.contains('ac')) { ac(false); d.focus(); } });
  }

  // Kaydırmaya bağlı sahneler: kapak, büyüyen görsel, kelime kelime aydınlanan cümle, çizimden binaya geçiş
  $$('[data-kelime]').forEach(p => { p.innerHTML = p.textContent.trim().split(/\s+/).map(k => { const s = document.createElement('span'); s.textContent = k; return s.outerHTML; }).join(' '); });
  const kay = $$('[data-kay]'), buy = $$('[data-buyuyen]'), kel = $$('[data-kelime]'), yuk = $$('[data-yukselen]'), bolum = ust.matches('.yuz') ? [] : $$('main > *, footer');
  const yil = $('[data-yillar]'), yl = yil ? $$('li', yil) : [];
  const ciz = () => {
    const H = innerHeight;
    kay.forEach(e => e.style.setProperty('--p', sakin ? 0 : kis(-e.getBoundingClientRect().top / H * 1.3).toFixed(4)));
    buy.forEach(e => { const r = e.getBoundingClientRect(); e.style.setProperty('--p', sakin ? 1 : kis(-r.top / (r.height - H || 1)).toFixed(4)); });
    kel.forEach(p => { const r = p.getBoundingClientRect(), o = kis((H * .84 - r.top) / (r.height + H * .3)), s = p.children; for (let i = 0; i < s.length; i++) s[i].classList.toggle('on', sakin || i < o * s.length); });
    yuk.forEach(e => { const r = e.firstElementChild.getBoundingClientRect(), w = sakin ? .5 : kis((-r.top / (r.height - H || 1) - .14) / .62), t = $$('.ya-o > p', e); e.style.setProperty('--w', w.toFixed(4)); e.classList.toggle('yol', w > 0 && w < 1); t[0].classList.toggle('on', w < .5 || sakin); t[1].classList.toggle('on', w >= .5 || sakin); });
    if (bolum.length) { const x = bolum.filter(e => e.getBoundingClientRect().top <= 26).pop(), k = x ? x.matches('.ko, .dk') : govde.matches('.koyu'); ust.classList.toggle('kr-k', k); ust.classList.toggle('ak', !k); }
    if (yil) { const x = yl.filter(e => e.getBoundingClientRect().top < H * .55).pop() ?? yl[0], p = $('.kt-y p', yil); if (p.textContent !== x.dataset.yil) p.textContent = x.dataset.yil; }
  };
  let bek = 0; const iste = () => { if (!bek) { bek = 1; requestAnimationFrame(() => { bek = 0; ciz(); }); } };
  addEventListener('scroll', iste, { passive: true }); addEventListener('resize', iste); addEventListener('load', ciz); ciz();

  // Hizmetler: seçilen açılır, yandaki kare değişir
  const hz = $('[data-hizmet]');
  if (hz) { const l = $$(':scope > ul > li', hz), g = $$('.hz-g .kap', hz); l.forEach((x, i) => $('button', x).addEventListener('click', () => l.forEach((y, j) => { y.classList.toggle('on', i === j); $('button', y).setAttribute('aria-expanded', i === j); g[j].classList.toggle('on', i === j); }))); }

  // Yatırım listesi: üzerine gelinen ya da odaklanan adın karesi görünür
  const ls = $$('[data-liste] li'), goster = x => ls.forEach(y => y.classList.toggle('on', y === x));
  ls.forEach(x => { x.addEventListener('mouseenter', () => goster(x)); x.addEventListener('focusin', () => goster(x)); });

  // Proje süzgeci
  const pd = $('[data-projeler]');
  if (pd) {
    const f = $('.suz', pd), li = $$('.pd-l li', pd), kat = $$('[data-kat]', pd); let k = '';
    const suz = yaz => {
      const q = duz(f.ara.value.trim()).split(/\s+/).filter(Boolean), d = f.durum.value; let n = 0;
      li.forEach(x => { const u = (!k || x.dataset.k === k) && (!d || x.dataset.d === d) && q.every(w => duz(x.dataset.a).includes(w)); x.hidden = !u; n += u; });
      const s = !!(k || d || q.length); kat.forEach(x => x.setAttribute('aria-pressed', x.dataset.kat === k));
      $('.suz-s', pd).textContent = L(`${n} proje`, `${n} project${n === 1 ? '' : 's'}`); $('[data-temizle]', pd).hidden = !s || !n; $('.bos', pd).hidden = !!n;
      if (yaz) { const a = new URLSearchParams(); if (k) a.set('kat', k); if (d) a.set('durum', d); if (q.length) a.set('ara', f.ara.value.trim()); history.replaceState(null, '', a.size ? '?' + a : location.pathname); }
    };
    const orta = x => { const s = x.parentElement; s.scrollTo({ left: x.offsetLeft - (s.clientWidth - x.offsetWidth) / 2, behavior: sakin ? 'auto' : 'smooth' }); };
    kat.forEach(x => x.addEventListener('click', () => { k = k === x.dataset.kat ? '' : x.dataset.kat; suz(1); orta(x); }));
    f.addEventListener('submit', e => e.preventDefault()); f.addEventListener('input', () => suz(1));
    $$('[data-temizle], [data-temizle2]', pd).forEach(x => x.addEventListener('click', () => { k = ''; f.reset(); suz(1); orta(kat[0]); f.ara.focus({ preventScroll: true }); }));
    const a = new URLSearchParams(location.search); if (kat.some(x => x.dataset.kat && x.dataset.kat === a.get('kat'))) k = a.get('kat'); if ([...f.durum.options].some(o => o.value === a.get('durum'))) { f.durum.value = a.get('durum'); f.durum.dispatchEvent(new Event('esle')); } f.ara.value = a.get('ara') || ''; if (a.size) { suz(); orta($('[aria-pressed=true]', pd)); }
  }
})();
