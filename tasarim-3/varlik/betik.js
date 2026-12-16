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
