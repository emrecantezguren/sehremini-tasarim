/* Tasarım 1 · Cephe */
(() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const kok = document.documentElement, tr = kok.lang === 'tr', L = (a, b) => (tr ? a : b);
  const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duz = s => s.replace(/\u00a0/g, ' ').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[̀-ͯ]/g, '');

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
    const k = $$('.kanat', c), g = $$('.cephe-g > div', c); const d = $('[data-cephe-dur]', c); let i = 0, z, dur = sakin, ust_ = false;
    const yukle = n => $$('img[data-src]', g[n]).forEach(m => { m.srcset = m.dataset.srcset || ''; m.src = m.dataset.src; m.removeAttribute('data-src'); });
    const git = n => { i = (n + k.length) % k.length; yukle(i); k.forEach((x, j) => x.classList.toggle('on', j === i)); g.forEach((x, j) => x.classList.toggle('on', j === i)); yukle((i + 1) % k.length); kur(); };
    const kur = () => { clearTimeout(z); c.classList.toggle('durdu', dur); c.classList.toggle('bekle', ust_); if (!dur && !ust_) z = setTimeout(() => git(i + 1), 7000); };
    k.forEach((x, j) => {
      x.addEventListener('mouseenter', () => { if (matchMedia('(hover: none)').matches) { dur = true; d.setAttribute('aria-pressed', true); } else ust_ = true; git(j); });
      x.addEventListener('focusin', () => { ust_ = true; git(j); });
      // Dokunmatikte ilk dokunuş kanadı açar, ikincisi şirkete gider
      x.addEventListener('click', e => { if (matchMedia('(hover: none)').matches && j !== acik) e.preventDefault(); });
      x.addEventListener('touchstart', () => { acik = i; }, { passive: true });
    });
    let acik = 0;
    c.addEventListener('mouseleave', () => { ust_ = false; kur(); });
    c.addEventListener('focusout', e => { if (!c.contains(e.relatedTarget)) { ust_ = false; kur(); } });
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
    const s = $$('[data-i]', a), g = $$('.alanlar-g > div', a);
    s.forEach((x, j) => [x.matches('summary') ? 'click' : 'mouseenter', 'focus'].forEach(o => x.addEventListener(o, () => { s.forEach((y, m) => y.classList.toggle('on', m === j)); g.forEach((y, m) => y.classList.toggle('on', m === j)); })));
  });

  // Görseller görünür olunca yukarıdan açılır; ekranda olanlara dokunulmaz
  if (!sakin && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(e => e.forEach(x => { if (x.isIntersecting) { x.target.classList.add('ac'); x.target.classList.remove('ac-bekle'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.pk-g, .gundem-o img').forEach(x => { if (!x.closest('.pl, .serit') && x.getBoundingClientRect().top > innerHeight) { x.classList.add('ac-bekle'); io.observe(x); } });
  }

  // Kilometre taşları
  const ts = $('[data-taslar]');
  if (ts) {
    const a = $$('article', ts), d = $$('.cetvel-i button', ts); let i = 0;
    // İşaretler dar: cetvelin neresine dokunulursa en yakın işaret seçilir
    $('.cetvel-i', ts).addEventListener('click', e => { if (e.target.closest('button')) return; const uzak = b => { const r = b.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - e.clientX); }; d.reduce((m, b) => uzak(b) < uzak(m) ? b : m).click(); });
    const git = n => { i = (n + a.length) % a.length; a.forEach((x, j) => x.classList.toggle('on', j === i)); d.forEach((x, j) => j === i ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current')); };
    d.forEach((x, j) => x.addEventListener('click', () => git(j)));
    $('[data-geri]', ts).addEventListener('click', () => git(i - 1)); $('[data-ileri]', ts).addEventListener('click', () => git(i + 1));
    addEventListener('keydown', e => { if (e.target.closest('dialog, input, select, textarea')) return; if (e.key === 'ArrowRight') git(i + 1); if (e.key === 'ArrowLeft') git(i - 1); });
    let x0; ts.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true }); ts.addEventListener('touchend', e => { const f = e.changedTouches[0].clientX - x0; if (Math.abs(f) > 50) git(i + (f < 0 ? 1 : -1)); });
  }

  // Yatay şeritler
  $$('[data-serit]').forEach(s => { const u = $(':scope > ul', s), g = $('[data-geri]', s), l = $('[data-ileri]', s), bak = () => { g.disabled = u.scrollLeft < 8; l.disabled = u.scrollLeft > u.scrollWidth - u.clientWidth - 8; }, k = y => u.scrollBy({ left: y * (u.children[0].offsetWidth + 16), behavior: sakin ? 'auto' : 'smooth' }); g.addEventListener('click', () => k(-1)); l.addEventListener('click', () => k(1)); u.addEventListener('scroll', bak, { passive: true }); addEventListener('resize', bak); addEventListener('load', bak); bak(); });

  // Seçim kutuları
  $$('select').forEach((s, n) => {
    const kap = document.createElement('span'), d = document.createElement('button'), l = document.createElement('ul'), o = [...s.options]; let uz = -1, yazi = '', yz;
    kap.className = 'sec'; s.before(kap); kap.append(d, l, s); s.tabIndex = -1; s.setAttribute('aria-hidden', 'true');
    const ad = kap.parentElement.querySelector('span:not(.sec)'); ad.id ||= 'sec-a-' + n;
    Object.assign(d, { type: 'button', className: 'sec-d', id: 'sec-d-' + n, innerHTML: '<span></span>' }); Object.assign(l, { className: 'sec-l', id: 'sec-l-' + n, hidden: true });
    for (const [k, v] of Object.entries({ role: 'combobox', 'aria-haspopup': 'listbox', 'aria-expanded': 'false', 'aria-controls': l.id, 'aria-labelledby': ad.id + ' ' + d.id })) d.setAttribute(k, v);
    l.setAttribute('role', 'listbox'); l.setAttribute('aria-labelledby', ad.id);
    const li = o.map((x, i) => { const e = document.createElement('li'); e.id = `sec-${n}-${i}`; e.setAttribute('role', 'option'); e.append(Object.assign(document.createElement('span'), { textContent: x.text })); if (x.dataset.say) e.append(Object.assign(document.createElement('small'), { textContent: x.dataset.say })); l.append(e); return e; });
    const esle = () => { d.firstChild.textContent = s.selectedOptions[0].text; li.forEach((e, i) => e.setAttribute('aria-selected', i === s.selectedIndex)); };
    const isaret = i => { uz = Math.max(0, Math.min(li.length - 1, i)); li.forEach((e, j) => e.classList.toggle('uzeri', j === uz)); d.setAttribute('aria-activedescendant', li[uz].id); const r = li[uz]; if (r.offsetTop < l.scrollTop) l.scrollTop = r.offsetTop; else if (r.offsetTop + r.offsetHeight > l.scrollTop + l.clientHeight) l.scrollTop = r.offsetTop + r.offsetHeight - l.clientHeight; };
    const kapa = () => { l.hidden = true; d.setAttribute('aria-expanded', 'false'); d.removeAttribute('aria-activedescendant'); };
    const ac = () => { l.hidden = false; l.classList.remove('yukari'); const r = d.getBoundingClientRect(); l.classList.toggle('yukari', innerHeight - r.bottom < l.offsetHeight + 12 && r.top - ust.offsetHeight > l.offsetHeight + 12); d.setAttribute('aria-expanded', 'true'); isaret(s.selectedIndex); };
    const sec = i => { const eski = s.selectedIndex; s.selectedIndex = i; esle(); kapa(); if (eski !== i) ['input', 'change'].forEach(t => s.dispatchEvent(new Event(t, { bubbles: true }))); };
    d.addEventListener('click', () => l.hidden ? ac() : kapa());
    l.addEventListener('mousedown', e => e.preventDefault());
    l.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); const x = e.target.closest('li'); if (x) { sec(li.indexOf(x)); d.focus(); } });
    l.addEventListener('pointermove', e => { const x = e.target.closest('li'); if (x && li.indexOf(x) !== uz) isaret(li.indexOf(x)); });
    d.addEventListener('blur', kapa);
    // Açık listeyi kapatmak için dışarı dokunan, altta kalan bağlantıya gitmesin
    addEventListener('pointerdown', e => { if (l.hidden || kap.contains(e.target)) return; kapa(); const yut = c => { c.preventDefault(); c.stopPropagation(); }; addEventListener('click', yut, { capture: true, once: true }); setTimeout(() => removeEventListener('click', yut, true), 600); }, true);
    d.addEventListener('keydown', e => {
      const acik = !l.hidden, y = { ArrowDown: 1, ArrowUp: -1, PageDown: 6, PageUp: -6 }[e.key];
      if (y) { e.preventDefault(); acik ? isaret(uz + y) : ac(); }
      else if (acik && e.key === 'Home') { e.preventDefault(); isaret(0); } else if (acik && e.key === 'End') { e.preventDefault(); isaret(li.length - 1); }
      else if (acik && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); sec(uz); }
      else if (acik && e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); kapa(); }
      else if (acik && e.key === 'Tab') sec(uz);
      else if (e.key.length === 1 && e.key !== ' ' && !e.metaKey && !e.ctrlKey) { clearTimeout(yz); yz = setTimeout(() => { yazi = ''; }, 700); yazi += duz(e.key); const i = o.findIndex(x => duz(x.text).startsWith(yazi)); if (i >= 0) { if (!acik) ac(); isaret(i); } }
    });
    s.addEventListener('esle', esle); s.form?.addEventListener('reset', () => setTimeout(esle)); esle();
  });

  // Proje dizini: süzgeç adres çubuğuyla eşleşir
  const pd = $('[data-projeler]');
  if (pd) {
    const f = $('form', pd), pl = $('.pl', pd), li = $$('li', pl), du = $('.suz-s', pd), bos = $('.bos', pd);
    li.forEach(x => { x.a = duz(x.dataset.a); });
    const suz = yaz => {
      const v = Object.fromEntries(new FormData(f)), q = duz(v.ara.trim()).split(/\s+/).filter(Boolean); let n = 0;
      li.forEach(x => { const g = (!v.durum || x.dataset.d === v.durum) && (!v.kat || x.dataset.k === v.kat) && q.every(w => x.a.includes(w)); x.hidden = !g; n += g; });
      pl.classList.toggle('suzulu', n < li.length); bos.hidden = n > 0; du.textContent = L(`${n} proje`, `${n} project${n === 1 ? '' : 's'}`);
      if (yaz) { const p = new URLSearchParams(Object.entries(v).filter(([, d]) => d)); if (pl.classList.contains('liste')) p.set('gorunum', 'liste'); history.replaceState(null, '', p.size ? '?' + p : location.pathname); }
    };
    const gor = g => { pl.classList.toggle('liste', g === 'liste'); $$('[data-gorunum]', pd).forEach(b => b.setAttribute('aria-pressed', b.dataset.gorunum === g)); };
    const oku = () => { const p = new URLSearchParams(location.search); $$('[name=durum]', f).forEach(r => { r.checked = r.value === (p.get('durum') || ''); }); f.kat.value = p.get('kat') || ''; f.kat.dispatchEvent(new Event('esle')); f.ara.value = p.get('ara') || ''; gor(p.get('gorunum') === 'liste' ? 'liste' : 'izgara'); suz(false); };
    f.addEventListener('input', () => suz(true));
    $$('[data-gorunum]', pd).forEach(b => b.addEventListener('click', () => { gor(b.dataset.gorunum); suz(true); }));
    $('[data-temizle]', pd).addEventListener('click', () => { f.reset(); suz(true); });
    addEventListener('popstate', oku); oku();
  }

  // Görsel büyütme
  $$('[data-galeri]').forEach(g => {
    const b = $$('[data-buyut]', g); if (!b.length) return;
    const ok = (y, e, a) => `<button type="button" ${e} aria-label="${a}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="${y}"/></svg></button>`;
    const d = document.createElement('dialog'); d.className = 'buyut'; d.setAttribute('aria-label', L('Görsel', 'Image'));
    d.innerHTML = ok('m5 5 14 14M19 5 5 19', 'data-kapat', L('Kapat', 'Close')) + (b.length > 1 ? ok('M20 12H4m7-7-7 7 7 7', 'data-geri', L('Önceki', 'Previous')) + ok('M4 12h16m-7-7 7 7-7 7', 'data-ileri', L('Sonraki', 'Next')) : '') + '<img alt=""><p aria-live="polite"></p>';
    document.body.append(d); let i = 0; const im = $('img', d);
    const git = n => { i = (n + b.length) % b.length; im.src = b[i].dataset.buyut; im.alt = $('img', b[i]).alt; $('p', d).textContent = b.length > 1 ? `${i + 1} / ${b.length}` : ''; };
    b.forEach((x, j) => x.addEventListener('click', () => { git(j); d.showModal(); }));
    d.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) { if (e.target !== im) d.close(); } else if ('kapat' in t.dataset) d.close(); else git(i + ('ileri' in t.dataset ? 1 : -1)); });
    d.addEventListener('keydown', e => { if (e.key === 'ArrowRight') git(i + 1); if (e.key === 'ArrowLeft') git(i - 1); });
    d.addEventListener('close', () => b[i].focus());
  });

  // Harita, sekmesi açılınca yüklenir
  $$('.il-o [role=tablist]').forEach(l => l.addEventListener('sec', () => $$('.il-p:not([hidden]) iframe[data-src]').forEach(f => { f.src = f.dataset.src; delete f.dataset.src; })));

  // Formlar: alanları denetler, e-posta uygulamasında hazır ileti açar
  $$('.form').forEach(f => {
    const durum = $('.form-d', f);
    const bak = x => {
      const h = x.validity.valid ? '' : x.validity.valueMissing ? L('Bu alanı doldurun.', 'Fill in this field.') : L('Geçerli bir e-posta adresi yazın.', 'Enter a valid e-mail address.');
      const k = x.closest('.al'); let m = $('.hata', k);
      if (h && !m) { m = document.createElement('em'); m.className = 'hata'; m.id = 'h-' + x.name; k.append(m); x.setAttribute('aria-describedby', m.id); }
      if (m) m.textContent = h; x.setAttribute('aria-invalid', !!h); return !h;
    };
    $$('input, textarea', f).forEach(x => { x.addEventListener('blur', () => x.value && bak(x)); x.addEventListener('input', () => x.getAttribute('aria-invalid') === 'true' && bak(x)); });
    f.addEventListener('submit', e => {
      e.preventDefault();
      const kotu = $$('input, textarea', f).filter(x => !bak(x));
      if (kotu.length) { durum.textContent = L('Eksik alanları tamamlayın.', 'Complete the missing fields.'); return kotu[0].focus(); }
      const b = $('[data-birim]', f), kime = b ? b.value : f.dataset.posta, konu = b ? b.selectedOptions[0].text : `${f.dataset.konu}: ${f.ad.value}`;
      const g = $$('.al', f).map(k => { const x = $('input, select, textarea', k); return x === b || !x.value ? '' : `${$('span', k).firstChild.textContent.trim()}: ${x.value}`; }).filter(Boolean).join('\n');
      location.href = `mailto:${kime}?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent(g)}`;
      durum.textContent = L(`İletiniz hazır. E-posta uygulamanız açılmadıysa ${kime} adresine yazın.`, `Your message is ready. If your e-mail app did not open, write to ${kime}.`);
    });
  });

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
