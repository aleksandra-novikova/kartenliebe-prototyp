(() => {
  const P = window.PRODUCT;
  const $ = (sel) => document.querySelector(sel);
  const eur = (n) => n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  const monthLabel = (ym) => {
    const [y, m] = ym.split('-').map(Number);
    return new Date(y, m - 1, 1).toLocaleDateString('de-DE', { month: 'long', year: 'numeric' });
  };

  // Ausgangszustand wie im Figma-Design (ergibt 2 × 25,95 € = 51,90 €)
  const state = {
    type: 'wandkalender', format: 'a4-hoch', paper: 'standard-fotopapier',
    refinement: 'gold', mounting: 'spirale', start: '2027-01', qty: 2,
  };

  const typeOf = () => P.types.find((t) => t.id === state.type);
  const paperOf = () => P.papers.find((p) => p.id === state.paper);
  const papersAllowed = () => P.papers.filter((p) => !(P.papersExcluded[state.mounting] || []).includes(p.id));

  // Abhängigkeiten auflösen, wenn eine Auswahl nicht mehr passt
  function normalize() {
    const t = typeOf();
    if (!t.formats.includes(state.format)) state.format = t.formats[0];
    if (!t.mountings.includes(state.mounting)) state.mounting = t.mountings[0];
    if (!papersAllowed().some((p) => p.id === state.paper)) state.paper = papersAllowed()[0].id;
    if (!paperOf().refinable) state.refinement = '';
  }

  function unitPrice() {
    let price = P.prices[state.type][state.format];
    price += paperOf().surcharge;
    if (state.refinement) price += P.refinementSurcharge(state.format);
    price += P.mountings[state.mounting].surcharge;
    return price;
  }

  /* ---------- Konfigurator ---------- */

  function card({ active, disabled, media, label, cls = '' }, onClick) {
    const b = document.createElement('button');
    b.className = `card ${cls}` + (active ? ' is-active' : '');
    b.disabled = !!disabled;
    b.setAttribute('aria-pressed', String(!!active));
    b.innerHTML = `${media}<span class="card__label">${label}</span>`;
    b.addEventListener('click', onClick);
    return b;
  }

  function formatMedia(f) {
    if (f.img) return `<span class="card__media"><img class="format-img" src="${f.img}" alt="" style="--iw:${f.imgW}"></span>`;
    const scale = 52 / Math.max(f.w, f.h);
    return `<span class="card__media"><span class="format-box" style="width:${Math.round(f.w * scale)}px;height:${Math.round(f.h * scale)}px">${f.short}</span></span>`;
  }

  function set(key, value) {
    state[key] = value;
    normalize();
    render();
  }

  function render() {
    const fmt = P.formats[state.format];
    const mount = P.mountings[state.mounting];
    const refinement = P.refinements.find((r) => r.id === state.refinement);
    const surcharge = (n) => (n ? ` <small>(+ ${eur(n)})</small>` : '');

    // Werte in den Kopfzeilen
    const values = {
      type: typeOf().label,
      format: fmt.label,
      paper: paperOf().label + surcharge(paperOf().surcharge),
      refinement: !paperOf().refinable ? 'Für dieses Papier nicht möglich'
        : refinement.id ? refinement.label + surcharge(P.refinementSurcharge(state.format)) : 'Ohne',
      mounting: mount.label + surcharge(mount.surcharge),
      start: monthLabel(state.start),
    };
    for (const [k, v] of Object.entries(values)) document.querySelector(`[data-opt="${k}"] .opt__value`).innerHTML = v;

    $('#typeCards').replaceChildren(...P.types.map((t) => card({
      active: t.id === state.type,
      media: `<span class="card__media"><img src="${t.img}" alt=""></span>`,
      label: t.label,
    }, () => set('type', t.id))));

    $('#formatCards').replaceChildren(...typeOf().formats.map((id) => card({
      active: id === state.format, media: formatMedia(P.formats[id]), label: P.formats[id].label,
    }, () => set('format', id))));

    const allowed = papersAllowed().map((p) => p.id);
    $('#paperCards').replaceChildren(...P.papers.map((p) => card({
      cls: 'card--paper',
      active: p.id === state.paper,
      disabled: !allowed.includes(p.id),
      media: `<img src="${p.img}" alt="">`,
      label: `${p.lines[0]}<br>${p.lines[1] || '&nbsp;'}${p.refinable ? '<img class="veredelbar" src="assets/figma/veredelbar.svg" alt="veredelbar">' : ''}`,
    }, () => set('paper', p.id))));

    // Ohne veredelbares Papier ist die ganze Zeile inaktiv und zugeklappt
    const refinable = paperOf().refinable;
    const refOpt = document.querySelector('[data-opt="refinement"]');
    const refHead = refOpt.querySelector('.opt__head');
    refOpt.classList.toggle('is-disabled', !refinable);
    refHead.disabled = !refinable;
    if (!refinable) { refOpt.classList.remove('is-open'); refHead.setAttribute('aria-expanded', 'false'); }
    $('#swatches').replaceChildren(...P.refinements.map((r) => {
      const b = document.createElement('button');
      b.className = 'swatch' + (r.id ? '' : ' swatch--none') + (r.id === state.refinement ? ' is-active' : '');
      if (r.css) { b.style.background = r.css; b.style.borderColor = r.border; }
      b.title = r.id ? `${r.label} (+ ${eur(P.refinementSurcharge(state.format))})` : r.label;
      b.setAttribute('aria-label', b.title);
      b.setAttribute('aria-pressed', String(r.id === state.refinement));
      b.addEventListener('click', () => set('refinement', r.id));
      return b;
    }));

    $('#mountCards').replaceChildren(...typeOf().mountings.map((id) => {
      const m = P.mountings[id];
      return card({
        active: id === state.mounting,
        media: m.img ? `<span class="card__media"><img src="${m.img}" alt=""></span>` : '<span class="card__media"></span>',
        label: m.label + (m.surcharge ? `<small>(+ ${eur(m.surcharge)})</small>` : ''),
      }, () => set('mounting', id));
    }));

    $('#monthPills').replaceChildren(...P.startMonths.map((ym) => {
      const b = document.createElement('button');
      b.className = 'pill' + (ym === state.start ? ' is-active' : '');
      b.textContent = monthLabel(ym);
      b.setAttribute('aria-pressed', String(ym === state.start));
      b.addEventListener('click', () => set('start', ym));
      return b;
    }));

    // Preis
    const unit = unitPrice();
    const bulkUnit = unit - P.bulk.discount;
    const each = state.qty >= P.bulk.from ? bulkUnit : unit;
    $('#qty').value = state.qty;
    $('#qtyMinus').disabled = state.qty <= 1;
    $('#bulkText').textContent = `Ab ${P.bulk.from} Stück: ${eur(bulkUnit)} pro Stück`;
    $('#total').textContent = eur(each * state.qty);

    document.querySelectorAll('.scroller__inner').forEach(updateScroller);
  }

  // Auf- und Zuklappen der Optionen
  document.querySelectorAll('.opt__head').forEach((head) => {
    head.addEventListener('click', () => {
      const opt = head.closest('.opt');
      const open = opt.classList.toggle('is-open');
      head.setAttribute('aria-expanded', String(open));
      opt.querySelectorAll('.scroller__inner').forEach(updateScroller);
    });
  });

  // Pfeile links/rechts an den horizontalen Listen
  function updateScroller(inner) {
    const atEnd = inner.scrollLeft + inner.clientWidth >= inner.scrollWidth - 4;
    inner.parentElement.classList.toggle('at-end', atEnd);
    inner.parentElement.classList.toggle('at-start', inner.scrollLeft <= 4);
  }
  document.querySelectorAll('.scroller').forEach((s) => {
    const inner = s.querySelector('.scroller__inner');
    inner.addEventListener('scroll', () => updateScroller(inner), { passive: true });
    s.querySelector('.scroller__more').addEventListener('click', () => inner.scrollBy({ left: inner.clientWidth * 0.7 }));
    s.querySelector('.scroller__less').addEventListener('click', () => inner.scrollBy({ left: -inner.clientWidth * 0.7 }));
  });
  window.addEventListener('resize', () => document.querySelectorAll('.scroller__inner').forEach(updateScroller));

  // Menge
  const setQty = (n) => { state.qty = Math.max(1, Math.min(999, n || 1)); render(); };
  $('#qtyMinus').addEventListener('click', () => setQty(state.qty - 1));
  $('#qtyPlus').addEventListener('click', () => setQty(state.qty + 1));
  $('#qty').addEventListener('change', (e) => setQty(parseInt(e.target.value, 10)));

  // Versandinfo
  $('#shipBtn').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    btn.nextElementSibling.hidden = !open;
  });

  /* ---------- Kleine Rückmeldungen ---------- */
  let toastTimer;
  function toast(text) {
    const t = $('#toast');
    t.textContent = text;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2200);
  }
  $('#ctaBtn').addEventListener('click', () => toast('Weiter zum Design-Tool – nicht Teil dieses Prototyps'));
  $('#shareBtn').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); toast('Link kopiert'); } catch { toast(location.href); }
  });
  function toggleWish(btn) {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    btn.setAttribute('aria-pressed', String(on));
    toast(on ? 'Zum Merkzettel hinzugefügt' : 'Vom Merkzettel entfernt');
  }
  $('#wishBtn').addEventListener('click', (e) => toggleWish(e.currentTarget));

  /* ---------- Galerie ---------- */
  const track = $('#track');
  let current = 0;

  P.photos.forEach((p, i) => {
    const slide = document.createElement('div');
    slide.className = 'gallery__slide';
    slide.innerHTML = `<img src="${p.src}" alt="${p.alt}">`;
    slide.addEventListener('click', () => openLightbox(i));
    track.append(slide);

    const th = document.createElement('button');
    th.className = 'thumb';
    th.setAttribute('aria-label', `Bild ${i + 1} anzeigen`);
    th.innerHTML = `<img src="${p.src}" alt="">`;
    th.addEventListener('click', () => goTo(i));
    $('#thumbs').append(th);

    const dot = document.createElement('button');
    dot.setAttribute('aria-label', `Bild ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    $('#dots').append(dot);
  });

  function markActive(i) {
    current = i;
    [...$('#thumbs').children].forEach((el, j) => el.classList.toggle('is-active', j === i));
    [...$('#dots').children].forEach((el, j) => el.classList.toggle('is-active', j === i));
  }
  function goTo(i) {
    const n = P.photos.length;
    i = (i + n) % n;
    track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
    markActive(i);
  }
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i !== current) markActive(i);
  }, { passive: true });
  $('#prevBtn').addEventListener('click', () => goTo(current - 1));
  $('#nextBtn').addEventListener('click', () => goTo(current + 1));
  markActive(0);

  // Mobil: Bild klebt oben und schrumpft bis MIN_H, bis der Produktbereich (inkl. CTA) vorbei ist
  const MIN_H = 220;
  const mobile = window.matchMedia('(max-width: 820px)');
  const gallery = $('.gallery'), stage = $('#stage'), view = $('#view');
  function shrink() {
    if (!mobile.matches) {
      gallery.style.top = view.style.top = view.style.height = track.style.height = track.style.transform = '';
      return;
    }
    const H = stage.offsetHeight;
    gallery.style.top = `${MIN_H - H}px`;
    const d = Math.min(Math.max(-gallery.getBoundingClientRect().top, 0), H - MIN_H);
    view.style.top = `${d}px`;
    view.style.height = `${H - d}px`;
    track.style.height = `${H}px`;
    track.style.transform = `scale(${(H - d) / H})`;
  }
  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; shrink(); }); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  shrink();

  /* ---------- Lightbox ---------- */
  let lbIndex = 0;
  function showLb(i) {
    const n = P.photos.length;
    lbIndex = (i + n) % n;
    $('#lbImg').src = P.photos[lbIndex].src;
    $('#lbImg').alt = P.photos[lbIndex].alt;
  }
  function openLightbox(i) { showLb(i); $('#lightbox').hidden = false; document.body.style.overflow = 'hidden'; $('#lbClose').focus(); }
  function closeLightbox() { $('#lightbox').hidden = true; document.body.style.overflow = ''; goTo(lbIndex); }
  $('#lbClose').addEventListener('click', closeLightbox);
  $('#lbPrev').addEventListener('click', () => showLb(lbIndex - 1));
  $('#lbNext').addEventListener('click', () => showLb(lbIndex + 1));
  $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLightbox(); });

  /* ---------- Empfehlungen ---------- */
  // Bilder aus Figma; alle anderen Designs zeigen einen Platzhalter
  const IMAGES = {
    'Colorful Life': 'assets/figma/design-colorful-life.jpg',
    'Golden Brush': 'assets/figma/design-golden-brush.png',
    'Momente': 'assets/figma/design-momente.png',
  };
  const PINNED = ['Colorful Life', 'Golden Brush', 'Momente'];
  const TYPES = ['Wandkalender', 'Tischkalender', 'Terminkalender', 'Familienplaner', 'Küchenkalender'];
  const FORMATS = { hoch: 'Hochformat', quer: 'Querformat', quadratisch: 'Quadratisch' };
  const SORTS = { empfehlung: 'Empfehlung', highlight: 'Highlight', neuheit: 'Neuheit' };
  const PAGE = 6;

  const all = window.DESIGNS.filter((d) => d.name !== P.name);
  const filters = { types: ['Wandkalender'], formats: [], sort: 'empfehlung' };
  let shown = 3;

  function results(f) {
    let list = all.filter((d) =>
      (f.types.length === 0 || f.types.some((t) => t.toLowerCase() === d.type)) &&
      (f.formats.length === 0 || f.formats.some((o) => d.orient.includes(o))));
    const by = {
      empfehlung: (a, b) => a.sort - b.sort,
      highlight: (a, b) => b.popularity - a.popularity,
      neuheit: (a, b) => b.created.localeCompare(a.created),
    }[f.sort];
    if (by) list = [...list].sort(by);
    if (f.sort === 'empfehlung') {
      // Die drei Designs aus dem Figma-Entwurf stehen vorn
      list = [...PINNED.map((n) => list.find((d) => d.name === n)).filter(Boolean), ...list.filter((d) => !PINNED.includes(d.name))];
    }
    return list;
  }

  function renderRecs() {
    const list = results(filters);
    const visible = list.slice(0, shown);
    $('#grid').replaceChildren(...visible.map((d) => {
      const el = document.createElement('article');
      el.className = 'rec';
      const img = IMAGES[d.name];
      el.innerHTML = `
        <div class="rec__media">${img ? `<img src="${img}" alt="Wandkalender ${d.name}" loading="lazy">` : `<span class="rec__placeholder">${d.name}</span>`}</div>
        <button class="round-btn" aria-pressed="false" aria-label="${d.name} merken"><span class="icon icon--heart"></span></button>
        <h3 class="rec__name">${d.name}</h3>`;
      el.querySelector('.round-btn').addEventListener('click', (e) => toggleWish(e.currentTarget));
      return el;
    }));
    $('#emptyText').hidden = list.length > 0;
    $('#countText').textContent = `${visible.length} von ${list.length} Designs`;
    $('#progress').style.width = list.length ? `${(visible.length / list.length) * 100}%` : '0';
    $('#moreBtn').disabled = visible.length >= list.length;

    const chips = [
      ...filters.types.map((t) => ({ label: t, remove: () => { filters.types = filters.types.filter((x) => x !== t); } })),
      ...filters.formats.map((o) => ({ label: FORMATS[o], remove: () => { filters.formats = filters.formats.filter((x) => x !== o); } })),
      ...(filters.sort ? [{ label: SORTS[filters.sort], remove: () => { filters.sort = null; } }] : []),
    ];
    $('#filterCount').textContent = chips.length;
    $('#filterCount').hidden = chips.length === 0;
    $('#chips').replaceChildren(...chips.map((c) => {
      const b = document.createElement('button');
      b.className = 'chip';
      b.textContent = c.label;
      b.setAttribute('aria-label', `Filter ${c.label} entfernen`);
      b.addEventListener('click', () => { c.remove(); shown = 3; renderRecs(); });
      return b;
    }));
  }
  $('#moreBtn').addEventListener('click', () => { shown += PAGE; renderRecs(); });

  /* ---------- Filter-Panel ---------- */
  let draft;
  function renderDrawer() {
    const chipBtn = (label, on, toggle) => {
      const b = document.createElement('button');
      b.className = 'fchip';
      b.textContent = label;
      b.setAttribute('aria-pressed', String(on));
      b.addEventListener('click', () => { toggle(); renderDrawer(); });
      return b;
    };
    const flip = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
    $('#fType').replaceChildren(...TYPES.map((t) => chipBtn(t, draft.types.includes(t), () => { draft.types = flip(draft.types, t); })));
    $('#fFormat').replaceChildren(...Object.entries(FORMATS).map(([k, l]) => chipBtn(l, draft.formats.includes(k), () => { draft.formats = flip(draft.formats, k); })));
    $('#fSort').replaceChildren(...Object.entries(SORTS).map(([k, l]) => {
      const lab = document.createElement('label');
      lab.innerHTML = `<input type="radio" name="sort" value="${k}" ${draft.sort === k ? 'checked' : ''}> ${l}`;
      lab.querySelector('input').addEventListener('change', () => { draft.sort = k; renderDrawer(); });
      return lab;
    }));
    $('#applyBtn').textContent = `${results(draft).length} Designs zeigen`;
  }
  function openDrawer() {
    draft = { types: [...filters.types], formats: [...filters.formats], sort: filters.sort };
    renderDrawer();
    $('#drawer').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() { $('#drawer').hidden = true; document.body.style.overflow = ''; }
  $('#filterBtn').addEventListener('click', openDrawer);
  $('#drawer').addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeDrawer(); });
  $('#resetBtn').addEventListener('click', () => { draft = { types: [], formats: [], sort: 'empfehlung' }; renderDrawer(); });
  $('#applyBtn').addEventListener('click', () => { Object.assign(filters, draft); shown = 3; renderRecs(); closeDrawer(); });

  document.addEventListener('keydown', (e) => {
    if (!$('#lightbox').hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
      if (e.key === 'ArrowRight') showLb(lbIndex + 1);
    } else if (!$('#drawer').hidden && e.key === 'Escape') closeDrawer();
  });

  render();
  renderRecs();
})();
