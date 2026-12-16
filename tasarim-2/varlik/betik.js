/* Tasarımların paylaştığı davranışlar */
const ORTAK = (() => {
  const $ = (s, k = document) => k.querySelector(s), $$ = (s, k = document) => [...k.querySelectorAll(s)];
  const kok = document.documentElement, tr = kok.lang === 'tr', L = (a, b) => (tr ? a : b);
  const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duz = s => s.replace(/\u00a0/g, ' ').toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  // Çizilen / yapılan karşılaştırması
  $$('[data-kiyas]').forEach(q => {
    const t = $('.kiyas-k', q), alt = +t.getAttribute('aria-valuemin'), us = +t.getAttribute('aria-valuemax');
    const koy = v => { v = Math.max(alt, Math.min(us, v)); q.style.setProperty('--x', v + '%'); t.setAttribute('aria-valuenow', Math.round(v)); };
    const yer = e => { const r = q.getBoundingClientRect(); koy((e.clientX - r.left) / r.width * 100); };
    q.addEventListener('dragstart', e => e.preventDefault()); // yoksa tarayıcı görseli sürüklemeye başlayıp hareketi keser
    t.addEventListener('pointerdown', e => { t.setPointerCapture(e.pointerId); q.classList.add('surukle'); });
    t.addEventListener('pointermove', e => { if (t.hasPointerCapture(e.pointerId)) yer(e); });
    ['pointerup', 'pointercancel'].forEach(o => t.addEventListener(o, () => q.classList.remove('surukle')));
    t.addEventListener('keydown', e => { const a = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key]; if (a) { e.preventDefault(); koy(+t.getAttribute('aria-valuenow') + a); } if (e.key === 'Home') koy(alt); if (e.key === 'End') koy(us); });
  });

  // Sekmeler
  $$('[role=tablist]').forEach(l => {
    const s = $$('[role=tab]', l);
    const sec = (n, o) => { s.forEach((x, j) => { x.setAttribute('aria-selected', j === n); x.tabIndex = j === n ? 0 : -1; $('#' + x.getAttribute('aria-controls')).hidden = j !== n; }); if (o) s[n].focus(); l.dispatchEvent(new CustomEvent('sec', { detail: n })); };
    s.forEach((x, j) => { x.addEventListener('click', () => sec(j)); x.addEventListener('keydown', e => { const a = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (a) { e.preventDefault(); sec((j + a + s.length) % s.length, true); } }); });
  });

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
    const ac = () => { l.hidden = false; l.classList.remove('yukari'); const r = d.getBoundingClientRect(); l.classList.toggle('yukari', innerHeight - r.bottom < l.offsetHeight + 12 && r.top - 70 > l.offsetHeight + 12); d.setAttribute('aria-expanded', 'true'); isaret(s.selectedIndex); };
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

  // Görsel büyütme: tekerlek, çift tık ya da düğmeyle yakınlaşır, sürükleyince kayar
  $$('[data-galeri]').forEach(g => {
    const b = $$('[data-buyut]', g); if (!b.length) return;
    const ok = (y, e, a) => `<button type="button" ${e} aria-label="${a}"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="${y}"/></svg></button>`;
    const d = document.createElement('dialog'); d.className = 'buyut'; d.setAttribute('aria-label', L('Görsel', 'Image'));
    d.innerHTML = `<div class="buyut-s"><img alt="" draggable="false"></div><div class="buyut-a"><p aria-live="polite"></p><div>` + ok('M5 12h14', 'data-uzak', L('Uzaklaştır', 'Zoom out')) + ok('M5 12h14M12 5v14', 'data-yakinlas', L('Yakınlaştır', 'Zoom in')) + (b.length > 1 ? ok('M20 12H4m7-7-7 7 7 7', 'data-geri', L('Önceki', 'Previous')) + ok('M4 12h16m-7-7 7 7-7 7', 'data-ileri', L('Sonraki', 'Next')) : '') + ok('m5 5 14 14M19 5 5 19', 'data-kapat', L('Kapat', 'Close')) + '</div></div>';
    document.body.append(d); let i = 0, o = 1, x = 0, y = 0; const im = $('img', d), sh = $('.buyut-s', d), yz = $('p', d);
    const koy = () => { const gx = Math.max(0, (im.offsetWidth * o - sh.clientWidth) / 2), gy = Math.max(0, (im.offsetHeight * o - sh.clientHeight) / 2); x = Math.max(-gx, Math.min(gx, x)); y = Math.max(-gy, Math.min(gy, y)); im.style.transform = `translate(${x}px,${y}px) scale(${o})`; sh.classList.toggle('yakin', o > 1); $('[data-uzak]', d).disabled = o <= 1; $('[data-yakinlas]', d).disabled = o >= 5; };
    const olcek = (n, px = 0, py = 0) => { n = Math.max(1, Math.min(5, n)); x = px - (px - x) * n / o; y = py - (py - y) * n / o; o = n; koy(); };
    const git = n => { i = (n + b.length) % b.length; o = 1; x = y = 0; im.src = b[i].dataset.buyut; im.alt = $('img', b[i]).alt; yz.textContent = (b.length > 1 ? `${i + 1} / ${b.length}  ` : '') + (b[i].dataset.yazi || ''); koy(); };
    const yer = e => { const r = sh.getBoundingClientRect(); return [e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2]; };
    b.forEach((q, j) => q.addEventListener('click', () => { git(j); d.showModal(); }));
    d.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) { if (e.target === sh && !kaydi) d.close(); return; } const s = t.dataset; if ('kapat' in s) d.close(); else if ('yakinlas' in s) olcek(o * 1.6); else if ('uzak' in s) olcek(o / 1.6); else git(i + ('ileri' in s ? 1 : -1)); });
    d.addEventListener('keydown', e => { if (e.key === 'ArrowRight' && b.length > 1) git(i + 1); if (e.key === 'ArrowLeft' && b.length > 1) git(i - 1); if (e.key === '+') olcek(o * 1.6); if (e.key === '-') olcek(o / 1.6); });
    sh.addEventListener('wheel', e => { e.preventDefault(); olcek(o * Math.exp(-e.deltaY / 300), ...yer(e)); }, { passive: false });
    sh.addEventListener('dblclick', e => olcek(o > 1 ? 1 : 2.6, ...yer(e)));
    const p = new Map(); let kaydi = false, ara0 = 0;
    const iki = () => { const [a, c] = [...p.values()]; return [Math.hypot(a.clientX - c.clientX, a.clientY - c.clientY), yer({ clientX: (a.clientX + c.clientX) / 2, clientY: (a.clientY + c.clientY) / 2 })]; };
    sh.addEventListener('pointerdown', e => { p.set(e.pointerId, e); kaydi = false; if (p.size === 2) ara0 = iki()[0]; });
    sh.addEventListener('pointermove', e => { const q = p.get(e.pointerId); if (!q) return; const dx = e.clientX - q.clientX, dy = e.clientY - q.clientY; p.set(e.pointerId, e); if (Math.abs(dx) + Math.abs(dy) > 1) kaydi = true; if (p.size === 2) { const [u, m] = iki(); olcek(o * u / ara0, ...m); ara0 = u; } else if (o > 1) { x += dx; y += dy; koy(); } });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => sh.addEventListener(t, e => { const q = p.get(e.pointerId); p.delete(e.pointerId); }));
    let x0 = null; sh.addEventListener('touchstart', e => { x0 = e.touches.length === 1 && o === 1 ? e.touches[0].clientX : null; }, { passive: true });
    sh.addEventListener('touchend', e => { if (x0 === null || o > 1 || b.length < 2) return; const f = e.changedTouches[0].clientX - x0; if (Math.abs(f) > 60) git(i + (f < 0 ? 1 : -1)); });
    d.addEventListener('close', () => b[i].focus());
  });

  // Harita, sekmesi açılınca yüklenir
  $$('[data-harita-sekme] [role=tablist]').forEach(l => l.addEventListener('sec', () => $$('[role=tabpanel]:not([hidden]) iframe[data-src]').forEach(f => { f.src = f.dataset.src; delete f.dataset.src; })));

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
    document.dispatchEvent(new Event('arama'));
    ara.showModal(); ak.focus();
    if (dizin) return ciz();
    const s = document.createElement('script'); s.src = kok.dataset.site + 'varlik/arama-' + kok.lang + '.js';
    s.onload = () => { dizin = window.ARAMA.map(x => ({ ...x, a: duz(x.b + ' ' + x.n + ' ' + (x.k || '')) })); ciz(); };
    document.head.append(s);
  }));
  ak.addEventListener('input', ciz);
  ara.addEventListener('click', e => { if (e.target === ara && e.offsetY > ara.offsetHeight) ara.close(); });
  return { $, $$, kok, L, sakin, duz };
})();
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
