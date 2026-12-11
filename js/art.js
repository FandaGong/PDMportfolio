/* Generative placeholder "plates" — one visual language per genre.
   Each returns an SVG data URI so it can be used in <img>, the lightbox and the loupe.
   Real photos in images/<genre>/NN.jpg replace these automatically (see js/main.js). */
window.Art = (() => {
  const rng = seed => { let s = (seed * 9301 + 49297) % 2147483647 || 7; return () => (s = s * 16807 % 2147483647) / 2147483647; };
  const uri = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  const wrap = (W, H, defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${defs}</defs>${body}</svg>`;
  const grain = (id, op = .18) => `<filter id="${id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 ${op} 0"/></filter>`;
  const pick = (r, a) => a[Math.floor(r() * a.length)];

  const food = (W, H, r) => {
    const woods = [['#5a3420', '#2d1a10'], ['#c9c2b6', '#8f877b'], ['#2c3a3f', '#141c1f'], ['#7a4a2b', '#3b2416']];
    const [w1, w2] = pick(r, woods);
    let b = `<rect width="${W}" height="${H}" fill="url(#t)"/>`;
    for (let i = 0; i < 14; i++) b += `<rect x="0" y="${r() * H}" width="${W}" height="${1 + r() * 3}" fill="#000" opacity=".12"/>`;
    const cx = W * (.38 + r() * .24), cy = H * (.4 + r() * .2), R = Math.min(W, H) * (.28 + r() * .06);
    b += `<ellipse cx="${cx + 14}" cy="${cy + 18}" rx="${R * 1.02}" ry="${R}" fill="#000" opacity=".35"/>`;
    b += `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#p)"/><circle cx="${cx}" cy="${cy}" r="${R * .72}" fill="#f4efe6" stroke="#d9d1c3" stroke-width="2"/>`;
    const fc = pick(r, [['#d8452b', '#f2b134', '#5f8f3a'], ['#e7c27a', '#9c5a2c', '#f6e6c4'], ['#3b1f2b', '#c23a5a', '#f1d7a8'], ['#f0a33c', '#e8e1cf', '#7aa84a']]);
    for (let i = 0; i < 26; i++) { const a = r() * 6.28, d = r() * R * .55, s = 6 + r() * R * .16; b += `<ellipse cx="${cx + Math.cos(a) * d}" cy="${cy + Math.sin(a) * d}" rx="${s}" ry="${s * (.6 + r() * .4)}" transform="rotate(${r() * 180} ${cx + Math.cos(a) * d} ${cy + Math.sin(a) * d})" fill="${pick(r, fc)}"/>`; }
    for (let i = 0; i < 9; i++) { const a = r() * 6.28, d = r() * R * .5; b += `<circle cx="${cx + Math.cos(a) * d - 2}" cy="${cy + Math.sin(a) * d - 2}" r="${2 + r() * 3}" fill="#fff" opacity=".55"/>`; }
    const fx = cx + R * 1.22; b += `<rect x="${fx}" y="${cy - R * .9}" width="${R * .09}" height="${R * 1.8}" rx="${R * .045}" fill="#cfc8bd"/><rect x="${fx + 2}" y="${cy - R * .9}" width="${R * .03}" height="${R * 1.8}" fill="#fff" opacity=".6"/>`;
    for (let i = 0; i < 30; i++) b += `<circle cx="${r() * W}" cy="${r() * H}" r="${1 + r() * 2.5}" fill="${pick(r, fc)}" opacity=".8"/>`;
    b += `<rect width="${W}" height="${H}" fill="url(#v)"/><rect width="${W}" height="${H}" filter="url(#g)"/>`;
    return wrap(W, H, `<linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${w1}"/><stop offset="1" stop-color="${w2}"/></linearGradient><radialGradient id="p" cx=".4" cy=".35"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cbc3b6"/></radialGradient><radialGradient id="v"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient>${grain('g', .12)}`, b);
  };

  const cockatoo = (W, H, r) => {
    const skies = [['#f2b27a', '#5b6f8c'], ['#c9d6df', '#6f8798'], ['#e98a5b', '#2b2c45'], ['#9fb3bf', '#d9cbb3']];
    const [s1, s2] = pick(r, skies), hz = H * (.58 + r() * .1);
    let b = `<rect width="${W}" height="${H}" fill="url(#s)"/>`;
    b += `<circle cx="${W * (.2 + r() * .6)}" cy="${hz * .55}" r="${H * .07}" fill="#fff3dc" opacity=".55"/>`;
    // sandstone cliff + sheds
    const cw = W * (.35 + r() * .2), cx = r() < .5 ? 0 : W - cw;
    b += `<path d="M${cx} ${hz} L${cx} ${hz - H * .14} L${cx + cw * .3} ${hz - H * .17} L${cx + cw} ${hz - H * .15} L${cx + cw} ${hz}Z" fill="#a4704a"/><path d="M${cx} ${hz - H * .14} L${cx + cw * .3} ${hz - H * .17} L${cx + cw} ${hz - H * .15} L${cx + cw} ${hz - H * .13} L${cx} ${hz - H * .12}Z" fill="#c99566"/>`;
    for (let i = 0; i < 5; i++) b += `<rect x="${cx}" y="${hz - H * .12 + i * H * .025}" width="${cw}" height="1.5" fill="#6d4630" opacity=".5"/>`;
    const sx = W - cx - cw * .9, sw = W * .45, sy = hz - H * .1; let saw = `M${sx} ${hz} L${sx} ${sy}`;
    for (let i = 0; i < 6; i++) { const x = sx + i * sw / 6; saw += ` L${x + sw / 6 * .8} ${sy - H * .05} L${x + sw / 6} ${sy}`; }
    b += `<path d="${saw} L${sx + sw} ${hz}Z" fill="#3a3533"/>`;
    for (let i = 0; i < 6; i++) b += `<rect x="${sx + i * sw / 6 + sw / 6 * .55}" y="${sy - H * .035}" width="${sw / 6 * .22}" height="${H * .03}" fill="#f3c98a" opacity=".55"/>`;
    // crane
    const kx = W * (.3 + r() * .4), kh = H * (.35 + r() * .12);
    b += `<g stroke="#1f1c1c" stroke-width="${W * .008}" fill="none"><path d="M${kx} ${hz} L${kx} ${hz - kh} M${kx - W * .03} ${hz} L${kx} ${hz - kh * .6} L${kx + W * .03} ${hz}"/><path d="M${kx - W * .06} ${hz - kh} L${kx + W * .32} ${hz - kh - H * .05}"/><path d="M${kx} ${hz - kh - H * .06} L${kx + W * .32} ${hz - kh - H * .05} M${kx} ${hz - kh - H * .06} L${kx - W * .06} ${hz - kh}"/><path d="M${kx + W * .26} ${hz - kh - H * .045} L${kx + W * .26} ${hz - kh * .45}" stroke-width="2"/></g>`;
    b += `<rect y="${hz}" width="${W}" height="${H - hz}" fill="url(#w)"/>`;
    for (let i = 0; i < 40; i++) b += `<rect x="${r() * W}" y="${hz + r() * (H - hz)}" width="${10 + r() * 50}" height="1.5" fill="#fff" opacity="${.08 + r() * .2}"/>`;
    b += `<rect width="${W}" height="${H}" filter="url(#g)"/>`;
    return wrap(W, H, `<linearGradient id="s" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f5566"/><stop offset="1" stop-color="#18222b"/></linearGradient>${grain('g', .14)}`, b);
  };

  const person = (W, H, x, scale, fill) => {
    const hy = H * .4, hr = W * .13 * scale;
    return `<path d="M${x - W * .34 * scale} ${H} C${x - W * .32 * scale} ${H * .72} ${x - W * .16 * scale} ${H * .66} ${x - W * .06 * scale} ${hy + hr * 1.5} L${x + W * .06 * scale} ${hy + hr * 1.5} C${x + W * .16 * scale} ${H * .66} ${x + W * .32 * scale} ${H * .72} ${x + W * .34 * scale} ${H}Z" fill="${fill}"/><rect x="${x - hr * .42}" y="${hy + hr * .6}" width="${hr * .84}" height="${hr * 1.2}" fill="${fill}"/><ellipse cx="${x}" cy="${hy}" rx="${hr * .82}" ry="${hr}" fill="${fill}"/>`;
  };

  const indoor = (W, H, r) => {
    const bgs = ['#2a2420', '#3b3530', '#1c2226', '#4a2f2a'], bg = pick(r, bgs);
    const lx = r() < .5 ? .2 : .8, x = W * (.42 + r() * .16);
    let b = `<rect width="${W}" height="${H}" fill="${bg}"/><rect width="${W}" height="${H}" fill="url(#bl)"/>`;
    b += `<rect x="${lx < .5 ? W * .04 : W * .7}" y="${H * .08}" width="${W * .26}" height="${H * .5}" fill="#fff4e0" opacity=".07"/>`;
    b += person(W, H, x, 1, '#16110e');
    b += `<g clip-path="url(#c)"><rect width="${W}" height="${H}" fill="url(#k)"/></g>`;
    b += `<rect width="${W}" height="${H}" filter="url(#g)"/>`;
    return wrap(W, H, `<radialGradient id="bl" cx="${lx}" cy=".3" r=".9"><stop offset="0" stop-color="#ffe2b8" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></radialGradient><radialGradient id="k" cx="${lx < .5 ? x / W - .12 : x / W + .12}" cy=".38" r=".3"><stop offset="0" stop-color="#f4c79a"/><stop offset=".55" stop-color="#9a6a4a"/><stop offset="1" stop-color="#1a120d" stop-opacity="0"/></radialGradient><clipPath id="c">${person(W, H, x, 1, '#000')}</clipPath>${grain('g', .16)}`, b);
  };

  const outdoor = (W, H, r) => {
    const skies = [['#ffb56b', '#f2e3c4', '#8fb6d9'], ['#ffd29a', '#f5a86b', '#6a5a7f'], ['#bfe0f2', '#e9f2f6', '#6f9fc9'], ['#f7c3a1', '#e88f7a', '#3e4a6b']];
    const [a, m, c] = pick(r, skies), sx = W * (.15 + r() * .7), sy = H * (.3 + r() * .15);
    let b = `<rect width="${W}" height="${H}" fill="url(#s)"/><circle cx="${sx}" cy="${sy}" r="${W * .09}" fill="#fff8e6" opacity=".9"/><circle cx="${sx}" cy="${sy}" r="${W * .22}" fill="url(#sun)"/>`;
    const hills = ['#7c8f6a', '#5a6e4f', '#3d4f39'];
    hills.forEach((col, i) => { const y = H * (.55 + i * .1); let d = `M0 ${H} L0 ${y}`; for (let k = 0; k <= 6; k++) d += ` Q${W * (k + .5) / 6} ${y - H * (.03 + r() * .06)} ${W * (k + 1) / 6} ${y + (r() - .5) * H * .03}`; b += `<path d="${d} L${W} ${H}Z" fill="${col}" opacity="${.55 + i * .2}"/>`; });
    for (let i = 0; i < 18; i++) b += `<circle cx="${r() * W}" cy="${r() * H * .6}" r="${8 + r() * 30}" fill="#fff6dc" opacity="${.05 + r() * .12}"/>`;
    b += person(W, H, W * (.35 + r() * .3), .9, '#2a221d');
    b += `<rect width="${W}" height="${H}" fill="url(#rim)" style="mix-blend-mode:screen"/><rect width="${W}" height="${H}" filter="url(#g)"/>`;
    return wrap(W, H, `<linearGradient id="s" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${m}"/><stop offset="1" stop-color="${c}"/></linearGradient><radialGradient id="sun"><stop offset="0" stop-color="#fff1c9" stop-opacity=".7"/><stop offset="1" stop-color="#fff1c9" stop-opacity="0"/></radialGradient><radialGradient id="rim" cx="${sx / W}" cy="${sy / H}" r=".8"><stop offset="0" stop-color="#ffb36b" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>${grain('g', .12)}`, b);
  };

  const journalism = (W, H, r) => {
    let b = `<rect width="${W}" height="${H}" fill="url(#s)"/>`;
    for (let i = 0; i < 5; i++) { const x = r() * W, w = W * (.1 + r() * .2); b += `<rect x="${x}" y="${H * (.05 + r() * .2)}" width="${w}" height="${H}" fill="#${pick(r, ['8a8a8a', '6c6c6c', '9d9d9d'])}"/>`; for (let k = 0; k < 12; k++) b += `<rect x="${x + 6 + (k % 3) * w / 3}" y="${H * .3 + Math.floor(k / 3) * H * .08}" width="${w / 5}" height="${H * .04}" fill="#555"/>`; }
    for (let row = 0; row < 3; row++) {
      const sc = .35 + row * .25, y0 = H * (.15 + row * .12), shade = ['#4a4a4a', '#2e2e2e', '#111'][row];
      for (let i = 0; i < 10 - row * 2; i++) { const x = r() * W, hr = W * .04 * sc * 2; b += `<g transform="translate(0 ${y0})"><ellipse cx="${x}" cy="${H * .5}" rx="${hr * .8}" ry="${hr}" fill="${shade}"/><path d="M${x - hr * 2.4} ${H} Q${x - hr * 2} ${H * .5 + hr * 1.4} ${x} ${H * .5 + hr * 1.2} Q${x + hr * 2} ${H * .5 + hr * 1.4} ${x + hr * 2.4} ${H}Z" fill="${shade}"/></g>`; }
      if (row === 1) { const x = W * (.2 + r() * .5); b += `<g transform="translate(0 ${y0})"><rect x="${x - 2}" y="${H * .18}" width="4" height="${H * .3}" fill="#222"/><rect x="${x - W * .11}" y="${H * .12}" width="${W * .22}" height="${H * .12}" fill="#ddd" stroke="#222" stroke-width="3"/><rect x="${x - W * .08}" y="${H * .155}" width="${W * .16}" height="${H * .02}" fill="#222"/><rect x="${x - W * .06}" y="${H * .19}" width="${W * .12}" height="${H * .015}" fill="#444"/></g>`; }
    }
    b += `<rect width="${W}" height="${H}" fill="url(#v)"/><rect width="${W}" height="${H}" filter="url(#g)"/>`;
    return wrap(W, H, `<linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8e8e8"/><stop offset="1" stop-color="#7a7a7a"/></linearGradient><radialGradient id="v"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".6"/></radialGradient>${grain('g', .3)}`, b);
  };

  const leaf = (x, y, s, a, r) => {
    let d = `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0 L0 -180" stroke="#f4f7ff" stroke-width="3" fill="none"/>`;
    for (let i = 1; i < 12; i++) { const t = -i * 15, l = 60 - i * 4; d += `<ellipse cx="${l / 2 + 3}" cy="${t}" rx="${l / 2}" ry="7" transform="rotate(-25 0 ${t})" fill="#f4f7ff"/><ellipse cx="${-l / 2 - 3}" cy="${t}" rx="${l / 2}" ry="7" transform="rotate(25 0 ${t})" fill="#f4f7ff"/>`; }
    return d + '</g>';
  };
  const cyanotype = (W, H, r, o) => {
    const photogram = o.tag ? o.tag === 'Photogram' : r() < .3;
    let b = `<rect width="${W}" height="${H}" fill="${photogram ? '#111' : '#123a8a'}"/><rect width="${W}" height="${H}" fill="url(#t)"/>`;
    const n = 2 + Math.floor(r() * 4);
    let shapes = '';
    for (let i = 0; i < n; i++) shapes += leaf(W * (.15 + r() * .7), H * (.55 + r() * .4), .6 + r() * .9, -50 + r() * 100, r);
    for (let i = 0; i < 4; i++) shapes += `<circle cx="${r() * W}" cy="${r() * H}" r="${8 + r() * 26}" fill="none" stroke="#f4f7ff" stroke-width="${2 + r() * 4}"/>`;
    b += `<g filter="url(#soft)" opacity=".92">${shapes}</g>`;
    b += `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="#f6f1e4" stroke-width="16" stroke-dasharray="40 6 18 4" opacity=".9"/>`;
    b += `<rect width="${W}" height="${H}" filter="url(#g)"/>`;
    return wrap(W, H, `<radialGradient id="t" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="${photogram ? '#333' : '#1d55b8'}" stop-opacity=".6"/><stop offset="1" stop-color="#06163d" stop-opacity=".6"/></radialGradient><filter id="soft"><feGaussianBlur stdDeviation="1.6"/></filter>${grain('g', .22)}`, b);
  };

  const modernism = (W, H, r, o) => {
    const surreal = o.tag ? o.tag === 'Surrealism' : r() < .5;
    let b;
    if (!surreal) {
      const bg = pick(r, ['#d9d2c5', '#1d1d1d', '#e9e4da']), dark = bg === '#1d1d1d';
      b = `<rect width="${W}" height="${H}" fill="${bg}"/>`;
      for (let i = 0; i < 9; i++) b += `<rect x="${-W * .2 + i * W * .16}" y="0" width="${W * .07}" height="${H * 1.6}" fill="${dark ? '#f0ece4' : '#1b1b1b'}" opacity=".85" transform="rotate(${28} ${W / 2} ${H / 2})"/>`;
      b += `<circle cx="${W * (.25 + r() * .5)}" cy="${H * (.25 + r() * .3)}" r="${W * (.12 + r() * .1)}" fill="${pick(r, ['#d63a2a', '#f0cf3a', '#2a55c9'])}"/>`;
      for (let i = 0; i < 6; i++) b += `<rect x="${W * .55 + i * W * .07}" y="${H * .6 - i * H * .06}" width="${W * .07}" height="${H}" fill="${dark ? '#444' : '#9a9387'}"/>`;
    } else {
      b = `<rect width="${W}" height="${H * .55}" fill="url(#sk)"/>`;
      const hz = H * .55; for (let row = 0; row < 8; row++) for (let c = -8; c < 9; c++) { const y1 = hz + (H - hz) * (row / 8) ** 1.6, y2 = hz + (H - hz) * ((row + 1) / 8) ** 1.6, f = p => W / 2 + c * W / 7 * (.15 + .85 * ((p - hz) / (H - hz))); const g = p => W / 2 + (c + 1) * W / 7 * (.15 + .85 * ((p - hz) / (H - hz))); b += `<path d="M${f(y1)} ${y1} L${g(y1)} ${y1} L${g(y2)} ${y2} L${f(y2)} ${y2}Z" fill="${(row + c) % 2 ? '#1a1a1a' : '#ece6d8'}"/>`; }
      const ex = W * (.3 + r() * .4), ey = H * (.22 + r() * .1), er = W * .12;
      b += `<ellipse cx="${ex}" cy="${ey}" rx="${er * 1.5}" ry="${er * .8}" fill="#f6f1e6"/><circle cx="${ex}" cy="${ey}" r="${er * .6}" fill="#2a5fae"/><circle cx="${ex}" cy="${ey}" r="${er * .28}" fill="#0b0b0b"/><circle cx="${ex - er * .15}" cy="${ey - er * .2}" r="${er * .1}" fill="#fff"/>`;
      b += `<ellipse cx="${ex}" cy="${hz + (H - hz) * .55}" rx="${er * 1.2}" ry="${er * .18}" fill="#000" opacity=".45"/>`;
      b += `<rect x="${W * .1}" y="${hz - H * .2}" width="${W * .025}" height="${H * .2}" fill="#2b2b2b"/><circle cx="${W * .1125}" cy="${hz - H * .2}" r="${W * .06}" fill="#c8402e"/>`;
    }
    b += `<rect width="${W}" height="${H}" filter="url(#g)"/>`;
    return wrap(W, H, `<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c6db4"/><stop offset="1" stop-color="#f0c98d"/></linearGradient>${grain('g', .16)}`, b);
  };

  const light = (W, H, r) => {
    let b = `<rect width="${W}" height="${H}" fill="#07060a"/>`;
    for (let i = 0; i < 60; i++) b += `<circle cx="${r() * W}" cy="${r() * H * .6}" r="${r() * 1.4}" fill="#fff" opacity="${r()}"/>`;
    b += `<path d="M0 ${H * .78} L${W} ${H * .74} L${W} ${H} L0 ${H}Z" fill="#121018"/>`;
    const cols = pick(r, [['#ff3d7f', '#ffd23d', '#3dd9ff'], ['#ff7a2f', '#ffe08a', '#ff3d3d'], ['#7c5cff', '#3dffc5', '#ff5cf0'], ['#3d9bff', '#ffffff', '#ff5c5c']]);
    let trails = '';
    const kind = Math.floor(r() * 3);
    for (let i = 0; i < 7; i++) {
      const col = pick(r, cols);
      if (kind === 0) { const y = H * (.55 + i * .03); trails += `<path d="M${-20} ${y} C${W * .3} ${y - H * .05 * r()} ${W * .6} ${y + H * .08 * r()} ${W + 20} ${y - H * .1}" stroke="${col}" stroke-width="${2 + r() * 5}" fill="none"/>`; }
      else if (kind === 1) { const cx = W / 2, cy = H * .42, R = W * (.08 + i * .04); trails += `<circle cx="${cx}" cy="${cy}" r="${R}" stroke="${col}" stroke-width="${2 + r() * 3}" fill="none" stroke-dasharray="${R * 3} ${R * .5}"/>`; }
      else { let d = `M${W * .1} ${H * (.3 + r() * .4)}`; for (let k = 0; k < 5; k++) d += ` Q${r() * W} ${r() * H * .8} ${r() * W} ${r() * H * .8}`; trails += `<path d="${d}" stroke="${col}" stroke-width="${2 + r() * 4}" fill="none" stroke-linecap="round"/>`; }
    }
    b += `<g filter="url(#glow)">${trails}</g><g opacity=".9">${trails.replace(/stroke-width="[\d.]+"/g, 'stroke-width="1.2"').replace(/stroke="#[0-9a-f]+"/gi, 'stroke="#fff"')}</g>`;
    b += `<rect width="${W}" height="${H}" filter="url(#g)"/>`;
    return wrap(W, H, `<filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>${grain('g', .1)}`, b);
  };

  const makers = { food, cockatoo, indoor, outdoor, journalism, cyanotype, modernism, light };
  return {
    svg(genre, seed, ratio = 1.33, o = {}) { const W = 900, H = Math.round(W / ratio); return (makers[genre] || food)(W, H, rng(seed + genre.length * 131), o); },
    plate(genre, seed, ratio, o) { return uri(this.svg(genre, seed, ratio, o)); }
  };
})();
