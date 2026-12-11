/* Shared behaviour for every page: header, footer, prev/next genre, custom cursor,
   aperture page transition, scroll progress, gallery (filters, density, real-photo swap),
   lightbox (keys, swipe, zoom, thumbnails) and an optional magnifying loupe. */
{
  const SITE = {
    name: 'Fanda Gong',
    pages: [
      { id: 'home', href: 'index.html', label: 'Home' },
      { id: 'about', href: 'about.html', label: 'Artist bio' },
      { id: 'food', href: 'food.html', label: 'Food' },
      { id: 'cockatoo', href: 'cockatoo-island.html', label: 'Cockatoo Island' },
      { id: 'indoor', href: 'indoor-portraits.html', label: 'Indoor portraits' },
      { id: 'outdoor', href: 'outdoor-portraits.html', label: 'Outdoor portraits' },
      { id: 'journalism', href: 'photojournalism.html', label: 'Photojournalism' },
      { id: 'cyanotype', href: 'photograms-cyanotypes.html', label: 'Photograms & cyanotypes' },
      { id: 'modernism', href: 'modernism-surrealism.html', label: 'Modernism & surrealism' },
      { id: 'light', href: 'light-photography.html', label: 'Light photography' }
    ]
  };
  window.SITE = SITE;
  const body = document.body, here = body.dataset.page || 'home';
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* header */
  const top = document.createElement('header');
  top.className = 'top';
  top.innerHTML = `<a class="brand" href="index.html"><i></i>${esc(SITE.name)}</a>
    <button class="menu" aria-expanded="false" aria-controls="sitenav">Menu</button>
    <nav id="sitenav" aria-label="Portfolio sections">${SITE.pages.map(p => `<a href="${p.href}"${p.id === here ? ' aria-current="page"' : ''}>${esc(p.label)}</a>`).join('')}</nav>`;
  body.prepend(top);
  const menu = top.querySelector('.menu');
  menu.addEventListener('click', () => { const o = top.classList.toggle('open'); menu.setAttribute('aria-expanded', o); menu.textContent = o ? 'Close' : 'Menu'; });
  const prog = document.createElement('div'); prog.className = 'progress'; body.prepend(prog);
  addEventListener('scroll', () => { const h = document.documentElement.scrollHeight - innerHeight; prog.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%'; }, { passive: true });

  /* prev / next genre + footer */
  const idx = SITE.pages.findIndex(p => p.id === here);
  if (idx > 0) {
    const prev = SITE.pages[idx - 1], next = SITE.pages[(idx + 1) % SITE.pages.length];
    const nx = document.createElement('nav'); nx.className = 'next'; nx.setAttribute('aria-label', 'Previous and next section');
    nx.innerHTML = `<a href="${prev.href}"><small>Previous</small><span>← ${esc(prev.label)}</span></a><a href="${next.href}"><small>Next</small><span>${esc(next.label)} →</span></a>`;
    body.append(nx);
  }
  const ft = document.createElement('footer'); ft.className = 'site band';
  ft.innerHTML = `<a class="brand" href="index.html"><i></i>${esc(SITE.name)}</a><span>Photography portfolio · © ${new Date().getFullYear()} ${esc(SITE.name)}. All images by the artist.</span><a href="#top" class="chip" style="display:inline-grid;place-items:center;text-decoration:none">Back to top ↑</a>`;
  body.append(ft);
  body.id = 'top';

  /* aperture transition */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const iris = document.createElement('div'); iris.className = 'iris'; iris.setAttribute('aria-hidden', 'true');
  iris.innerHTML = `<svg viewBox="0 0 1000 1000">${Array.from({ length: 8 }, (_, i) => `<path class="blade" style="--r:${i * 45}deg" transform="rotate(${i * 45} 500 500)" d="M500 500 L1200 120 L1300 900 Z"/>`).join('')}</svg>`;
  iris.querySelectorAll('.blade').forEach((b, i) => { b.removeAttribute('transform'); b.style.transform = `rotate(${i * 45}deg)`; });
  body.append(iris);
  const openIris = () => { iris.querySelectorAll('.blade').forEach((b, i) => b.style.transform = `rotate(${i * 45 + 25}deg) translate(720px,0)`); setTimeout(() => iris.classList.add('done'), 600); };
  if (reduce) iris.classList.add('done'); else requestAnimationFrame(() => requestAnimationFrame(openIris));
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || reduce || e.metaKey || e.ctrlKey || e.shiftKey || a.target) return;
    const href = a.getAttribute('href');
    if (!/^[\w-]+\.html$/.test(href)) return;
    e.preventDefault();
    iris.classList.remove('done');
    requestAnimationFrame(() => { iris.querySelectorAll('.blade').forEach((b, i) => b.style.transform = `rotate(${i * 45}deg)`); });
    setTimeout(() => { location.href = href; }, 520);
  });
  addEventListener('pageshow', e => { if (e.persisted && !reduce) { iris.classList.remove('done'); openIris(); } });

  /* custom cursor */
  if (matchMedia('(pointer:fine)').matches) {
    const cur = document.createElement('div'); cur.className = 'cur'; cur.innerHTML = '<em>View</em>'; body.append(cur);
    let x = 0, y = 0, cx = 0, cy = 0;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; const t = e.target.closest?.('[data-cursor]'); cur.classList.toggle('big', !!t); if (t) cur.querySelector('em').textContent = t.dataset.cursor; });
    const loop = () => { cx += (x - cx) * .22; cy += (y - cy) * .22; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); };
    loop();
  }

  /* gallery */
  const plate = (p, i) => window.Art.plate(body.dataset.genre || 'food', p.seed ?? i + 1, p.r || 1.33, { tag: p.tag });
  const fileFor = (p, i) => p.src || `images/${body.dataset.genre}/${String(i + 1).padStart(2, '0')}.jpg`;
  const PH = (window.PHOTOS || []).map((p, i) => ({ ...p, img: plate(p, i), real: false }));
  window.PHOTOS_READY = PH;
  const swapReal = (cb) => PH.forEach((p, i) => { const im = new Image(); im.onload = () => { p.img = im.src; p.real = true; cb(i); }; im.src = fileFor(p, i); });

  const gal = document.querySelector('.gal');
  let order = PH.map((_, i) => i);
  if (gal) {
    gal.innerHTML = PH.map((p, i) => `<figure class="ph" tabindex="0" data-i="${i}" data-tag="${esc(p.tag)}" data-cursor="View" role="button" aria-label="Open ${esc(p.t)}">
      <img src="${p.img}" alt="${esc(p.t)}${p.c ? ' — ' + esc(p.c) : ''}" loading="lazy" style="aspect-ratio:${p.r || 1.33}">
      ${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ''}
      <figcaption><span>${esc(p.t)}</span><small>${esc(p.y || '')}</small></figcaption></figure>`).join('');
    swapReal(i => { const im = gal.querySelector(`[data-i="${i}"] img`); if (im) { im.src = PH[i].img; im.style.aspectRatio = 'auto'; } });
    const visible = () => { order = [...gal.querySelectorAll('.ph:not(.hide)')].map(el => +el.dataset.i); };
    gal.addEventListener('click', e => { const f = e.target.closest('.ph'); if (f) { visible(); openLB(+f.dataset.i); } });
    gal.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.ph')) { e.preventDefault(); visible(); openLB(+e.target.dataset.i); } });

    const bar = document.querySelector('.bar');
    if (bar) {
      const tags = [...new Set(PH.map(p => p.tag).filter(Boolean))];
      const chips = tags.length > 1 ? `<button class="chip" aria-pressed="true" data-f="">All <span class="note">${PH.length}</span></button>` + tags.map(t => `<button class="chip" aria-pressed="false" data-f="${esc(t)}">${esc(t)} <span class="note">${PH.filter(p => p.tag === t).length}</span></button>`).join('') : '';
      bar.innerHTML = `${chips}<span class="sp"></span><div class="dens" role="group" aria-label="Columns">${[2, 3, 4].map(n => `<button aria-pressed="${n === 3}" data-c="${n}" aria-label="${n} columns">${n}</button>`).join('')}</div>`;
      bar.addEventListener('click', e => {
        const c = e.target.closest('[data-f]');
        if (c) {
          bar.querySelectorAll('[data-f]').forEach(b => b.setAttribute('aria-pressed', b === c));
          const f = c.dataset.f;
          gal.querySelectorAll('.ph').forEach(el => el.classList.toggle('hide', !!f && el.dataset.tag !== f));
          order = PH.map((_, i) => i).filter(i => !f || PH[i].tag === f);
        }
        const d = e.target.closest('[data-c]');
        if (d) { bar.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b === d)); gal.style.setProperty('--cols', d.dataset.c); try { localStorage.setItem('fg-cols', d.dataset.c); } catch (_) {} }
      });
      try { const s = localStorage.getItem('fg-cols'); if (s) bar.querySelector(`[data-c="${s}"]`)?.click(); } catch (_) {}
    }
  }

  /* lightbox */
  let lb, cur = 0, lastFocus;
  const buildLB = () => {
    lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML = `<header><span class="n"></span><span class="sp"></span><button class="ibtn" data-a="zoom">Zoom</button><button class="ibtn" data-a="close" aria-label="Close viewer">Close ✕</button></header>
      <div class="stage"><img alt=""></div>
      <footer><div><h3></h3><p></p></div><div class="nav"><button class="ibtn" data-a="prev" aria-label="Previous photo">←</button><button class="ibtn" data-a="next" aria-label="Next photo">→</button></div><div class="thumbs"></div></footer>`;
    body.append(lb);
    lb.addEventListener('click', e => {
      const a = e.target.closest('[data-a]')?.dataset.a;
      if (a === 'close' || e.target === lb.querySelector('.stage')) closeLB();
      if (a === 'prev') step(-1);
      if (a === 'next') step(1);
      if (a === 'zoom' || e.target.matches('.stage img')) lb.querySelector('.stage img').classList.toggle('z');
      const t = e.target.closest('[data-t]'); if (t) show(+t.dataset.t);
    });
    lb.querySelector('.stage').addEventListener('pointermove', e => {
      const im = lb.querySelector('.stage img.z'); if (!im) return;
      const r = im.parentElement.getBoundingClientRect();
      im.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
    });
    let sx = null;
    lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
    lb.addEventListener('touchend', e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); sx = null; });
  };
  const show = i => {
    cur = i; const p = PH[i], im = lb.querySelector('.stage img');
    im.classList.remove('z'); im.style.opacity = 0;
    setTimeout(() => { im.src = p.img; im.alt = p.t; im.style.opacity = 1; }, 120);
    lb.querySelector('.n').textContent = `${order.indexOf(i) + 1} / ${order.length}`;
    lb.querySelector('h3').textContent = p.t;
    lb.querySelector('p').textContent = [p.c, p.y, p.real ? '' : 'Placeholder plate'].filter(Boolean).join(' · ');
    lb.querySelector('.thumbs').innerHTML = order.map(k => `<button data-t="${k}" aria-label="${esc(PH[k].t)}"${k === i ? ' aria-current="true"' : ''}><img src="${PH[k].img}" alt=""></button>`).join('');
    lb.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  };
  const step = d => { const k = order.indexOf(cur); show(order[(k + d + order.length) % order.length]); };
  const openLB = i => { if (!lb) buildLB(); lastFocus = document.activeElement; show(i); lb.classList.add('on'); body.style.overflow = 'hidden'; lb.querySelector('[data-a=close]').focus(); };
  const closeLB = () => { lb.classList.remove('on'); body.style.overflow = ''; lastFocus?.focus(); };
  window.openLB = (i, list) => { if (list) order = list; openLB(i); };
  addEventListener('keydown', e => {
    if (!lb?.classList.contains('on')) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'z') lb.querySelector('.stage img').classList.toggle('z');
  });

  /* loupe: magnify gallery images on hover (pages with data-loupe) */
  if (body.hasAttribute('data-loupe') && matchMedia('(pointer:fine)').matches && gal) {
    const lp = document.createElement('div'); lp.className = 'loupe'; body.append(lp);
    const Z = 2.6;
    gal.addEventListener('pointermove', e => {
      const im = e.target.closest('.ph')?.querySelector('img'); if (!im) { lp.classList.remove('on'); return; }
      const r = im.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      lp.classList.add('on');
      lp.style.left = e.clientX + 'px'; lp.style.top = e.clientY + 'px';
      lp.style.backgroundImage = `url("${im.src}")`;
      lp.style.backgroundSize = `${r.width * Z}px ${r.height * Z}px`;
      lp.style.backgroundPosition = `${-x * Z + 95}px ${-y * Z + 95}px`;
    });
    gal.addEventListener('pointerleave', () => lp.classList.remove('on'));
  }
}
