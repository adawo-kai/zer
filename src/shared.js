// общее для рейла, примерочной и подиума: единица размера, знак, сумка
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;
export const D = JSON.parse($('#data').textContent), t = D.t, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, by = Object.fromEntries(D.goods.map((g) => [g.id, g]));
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), money = (n) => n.toLocaleString(D.L === 'ru' ? 'ru-RU' : 'en-US').replace(/\s/g, '\u00a0') + '\u00a0' + t.som;
export const mem = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* память закрыта */ } } };
export const U = { u: 1, phone: false };
export const unit = () => { const w = innerWidth, h = innerHeight; if (!w || !h) return false; U.phone = w <= 820; U.u = U.phone ? Math.min(w / 390, h / 780) : Math.min(w / 1440, h / 900); root.style.setProperty('--u', U.u + 'px'); return true; };
unit(); addEventListener('resize', unit);
// рукава буквы Е тянутся от скорости
const wm = $('header .wm'); let sl = 1; export const stretch = (v) => { const to = 1 + Math.min(2.2, Math.abs(v)); sl += (to - sl) * .14; if (Math.abs(to - sl) > .002 || sl > 1.002) wm.style.setProperty('--s', sl.toFixed(3)); };

// листы снимков: 8 вещей × бок, перед, спина. Верх вырезки — кончик крючка
const src = (n) => `https://images.higgs.ai/?default=1&output=webp&w=1360&q=85&url=${encodeURIComponent('https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_' + n + '.png')}`;
export const SHEET = { side: src('20261113_115504_3ab92758-5854-4a1c-85db-ff8efd929e86'), front: src('20261113_115743_54dc8c72-0be0-4858-bd0c-10ecb399c16c'), back: src('20261113_115613_7d45aea6-1bea-41ff-b878-72d7c8bcb9da') };
export const CROP = {
  side: [[44, 619, 185], [45, 860, 514], [45, 876, 834], [45, 606, 1169], [1024, 937, 177], [1024, 936, 511], [1024, 907, 825], [1024, 962, 1166]],
  front: [[79, 552, 175], [76, 900, 511], [76, 913, 848], [80, 550, 1179], [1024, 936, 177], [1024, 940, 513], [1024, 894, 851], [1024, 938, 1185]],
  back: [[76, 515, 176], [60, 890, 508], [60, 901, 845], [76, 520, 1180], [1026, 931, 175], [1026, 929, 508], [1024, 901, 845], [1024, 934, 1184]],
};
export const face = (el, v, k, s, hooked = true) => { const [y, h, x] = CROP[v][k], w = Math.min(340, 2 * Math.min(x, 1360 - x)), half = hooked ? 170 : w / 2; Object.assign(el.style, { width: half * 2 * s + 'px', height: (h + 6) * s + 'px', left: hooked ? -half * s + 'px' : '', backgroundImage: `url("${SHEET[v]}")`, backgroundSize: `${1360 * s}px auto`, backgroundPosition: `${-(x - half) * s}px ${-y * s}px` }); return el; };
export const crop = (el, img, [cx, y, w], W) => { const iw = W / w; Object.assign(el.style, { backgroundImage: `url("${img}")`, backgroundSize: `${iw}px auto`, backgroundPosition: `${-(cx - w / 2) * iw}px ${-y * iw * 16 / 9}px` }); };

// аксессуар: крюк, снимок, у бабочки карточка. s — тот же масштаб, что у одежды
const HOOK = { belt: 'M-5.500 3C-5.500-5.500 5.500-5.500 5.500 3 5.500 10 0 9 0 16V', bag: 'M-5.500 3C-5.500-5.500 5.500-5.500 5.500 3 5.500 10 0 9 0 16V', bow: '' };
// портфель и узел на рейле висят закрытыми и раскрываются под курсором, остальные сумки поворачиваются боком → лицом
const shut = ['portfel', 'sumka-uzel'];
export const accHTML = (g, turn) => (g.cat === 'bow' || g.cat === 'chain' ? '<i class="card"></i>' : '') + (turn && g.cat === 'bag' ? (turn === 'rail' && shut.includes(g.id) ? '<i class="face side on"></i><i class="face front b2"></i>' : '<i class="face side b2"></i><i class="face front on"></i>') : '<i class="face main on"></i>') + (g.cat === 'tie' ? '' : `<svg class="wire w-${g.cat}" viewBox="-80 -12 160 100"><path d="${g.cat === 'bow' || g.cat === 'chain' ? `M-4 0-46 ${g.hang[2] + 8}M4 0 46 ${g.hang[2] + 8}` : HOOK[g.cat] + (g.hang[2] + 5)}"/></svg>`);
export const accBox = (g) => { const [h, hx, top] = g.hang; if (g.cat === 'chain') { const r = g.h / g.w, w = Math.min(124, 172 / r); return { w, h: w * r, hx: .5, top, full: top + 206 }; } if (g.cat !== 'bow') return { w: h * g.w / g.h, h, hx, top, full: h + top }; const w = 206; return { w, h: w * g.h / g.w, hx, top: top + 71 - w * g.h / g.w / 2, full: top + 142 }; };
export const accSize = (el, g, s) => { const b = accBox(g), px = b.h * s * devicePixelRatio; Object.assign($('.face:not(.b2)', el).style, { width: b.w * s + 'px', height: b.h * s + 'px', left: -b.hx * b.w * s + 'px', top: b.top * s + 'px', backgroundImage: `url("/p/${g.id}${Math.max(px, b.w * s * devicePixelRatio) > 440 ? '' : '-s'}.webp")`, backgroundSize: '100% 100%' }); const b2 = $('.b2', el), z = g.shape; if (b2) { const H = b.h * z.h / g.h, W = H * z.w / z.h; Object.assign(b2.style, { width: W * s + 'px', height: H * s + 'px', left: -z.hx * W * s + 'px', top: b.top * s + 'px', backgroundImage: `url("/p/${g.id}-2.webp")`, backgroundSize: '100% 100%' }); } const c = $('.card', el), w = $('.wire', el), cw = g.cat === 'chain' ? 164 : 252; if (c) Object.assign(c.style, { width: cw * s + 'px', height: (g.cat === 'chain' ? 206 : 142) * s + 'px', left: -cw / 2 * s + 'px', top: g.hang[2] * s + 'px' }); if (w) Object.assign(w.style, { width: 160 * s + 'px', height: 100 * s + 'px', left: -80 * s + 'px', top: -12 * s + 'px' }); return b; };
export const wide = (g) => (g.cat === 'bow' ? 252 : g.cat === 'chain' ? 164 : accBox(g).w);
export const sizes = (g) => (g.cat === 'belt' ? ['85', '95', '105'].map((n) => n + ' ' + t.cm) : ['tie', 'bow', 'bag', 'chain'].includes(g.cat) ? [t.one] : ['S', 'M', 'L', 'XL']);
const mine = mem.get('zer-razmer', { c: 'M', s: '42', belt: '95' }); export const mySize = { get: (g) => (g.cat === 'belt' ? (mine.belt || '95') + ' ' + t.cm : ['tie', 'bow', 'bag', 'chain'].includes(g.cat) ? t.one : mine.c), raw: mine, set(k, v) { mine[k] = v; mem.set('zer-razmer', mine); } };

// сумка
let bag = mem.get('zer-sumka', []).filter((r) => by[r.id]); const btn = $('.bag'), badge = $('.bag b'), dr = $('.drawer'), rows = $('.rows'), say = $('#say');
const total = () => { const sum = bag.reduce((a, r) => a + by[r.id].p * r.q, 0); let off = 0; const left = Object.fromEntries(bag.map((r) => [r.id, 0])); bag.forEach((r) => { left[r.id] += r.q; }); D.sets.forEach((s) => { const n = Math.min(...s.map((i) => left[i] || 0)); if (n > 0) { off += n * Math.round(s.reduce((a, i) => a + by[i].p, 0) * .1); s.forEach((i) => { left[i] -= n; }); } });
  // вещь с рейла и хотя бы два разных аксессуара: −10% на всё вместе
  const pool = (f) => Object.entries(left).filter(([i]) => by[i].cat && f(by[i].cat)).flatMap(([i, q]) => Array(q).fill(by[i].p)).sort((a, b) => b - a), tops = pool((c) => ['jacket', 'coat', 'dress'].includes(c)), ac = [pool((c) => c === 'tie' || c === 'bow' || c === 'chain'), pool((c) => c === 'belt'), pool((c) => c === 'bag')];
  for (const p of tops) { const with_ = ac.map((l) => l[0] || 0).filter(Boolean); if (with_.length < 2) break; ac.forEach((l) => l.shift()); off += Math.round((p + with_.reduce((a, b) => a + b, 0)) * .1); }
  return { sum: sum - off, off }; };
const draw = (fresh) => {
  const n = bag.reduce((a, r) => a + r.q, 0), T = total(); badge.textContent = n; badge.hidden = !n; $('.chip').textContent = n; $('.empty').hidden = n > 0; $('.df').hidden = !n; btn.setAttribute('aria-label', `${t.bag}: ${n}`);
  rows.innerHTML = bag.map((r, i) => `<div class="rw${fresh && !i ? ' new' : ''}"><span class="th"></span><div><b>${by[r.id].n}</b><p>${r.s} · ${money(by[r.id].p)}</p><div class="qt"><button type="button" data-i="${i}" data-q="-1" aria-label="${t.less1}">−</button><span>${r.q}</span><button type="button" data-i="${i}" data-q="1" aria-label="${t.more1}">+</button><button type="button" class="dl" data-i="${i}" data-q="0">${t.del}</button></div></div><strong>${money(by[r.id].p * r.q)}</strong></div>`).join('');
  $$('.rows .th').forEach((e, i) => { const g = by[bag[i].id]; if (g.img) return crop(e, g.img, g.box, 76); if (g.hang) { const p = document.createElement('i'); p.className = 'pic'; p.style.backgroundImage = `url("/p/${g.id}-s.webp")`; return e.append(p); } const h = CROP.front[g.k][1], d = document.createElement('i'); face(d, 'front', g.k, 90 / h, false); e.append(d); });
  $('.offl').hidden = !T.off; $('.offl b').textContent = '−' + money(T.off); $('.tot b').textContent = money(T.sum);
  $('#order').href = 'https://wa.me/?text=' + encodeURIComponent([t.hello, ...bag.map((r) => `${by[r.id].n}, ${r.s}, ${r.q} × ${money(by[r.id].p)}`), `${t.total}: ${money(T.sum)}`].join('\n').replace(/\u00a0/g, ' ')); mem.set('zer-sumka', bag);
};
export const put = (id, s) => { const i = bag.findIndex((r) => r.id === id && r.s === s), r = i < 0 ? { id, s, q: 0 } : bag.splice(i, 1)[0]; r.q++; bag.unshift(r); draw(true); say.textContent = `${t.saved}: ${by[id].n}, ${s}`; if (!calm) { badge.animate([{ scale: 1 }, { scale: 1.45 }, { scale: 1 }], { duration: 500, easing: 'cubic-bezier(.3,1.6,.5,1)' }); $('.bag svg').animate([{ transform: 'none' }, { transform: 'scale(1.22) rotate(-6deg)' }, { transform: 'scale(.94)' }, { transform: 'none' }], { duration: 520, easing: 'ease-out' }); } };
rows.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (!b) return; const r = bag[b.dataset.i], q = +b.dataset.q; r.q = q ? r.q + q : 0; if (r.q < 1) bag.splice(b.dataset.i, 1); draw(); (rows.querySelector(`[data-i="${b.dataset.i}"][data-q="${q}"]`) || $('[data-shut]')).focus(); });
export const drawer = (on) => { document.body.classList.toggle('open', on); dr.inert = !on; btn.setAttribute('aria-expanded', on); (on ? $('[data-shut]') : btn).focus({ preventScroll: true }); };
btn.addEventListener('click', () => drawer(!document.body.classList.contains('open'))); $('[data-shut]').addEventListener('click', () => drawer(false));
addEventListener('pageshow', () => { bag = mem.get('zer-sumka', bag).filter((r) => by[r.id]); draw(); }); draw();
// копия вещи летит по дуге в сумку
export const fly = (el, done, shape = {}) => {
  if (calm) return done(); const r = el.getBoundingClientRect(), b = $('.bag svg').getBoundingClientRect(), c = el.cloneNode(true); c.className = 'fly ' + (shape.cls || ''); c.removeAttribute('data-n');
  Object.assign(c.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', margin: 0, transform: 'none', transition: 'none' });
  if (shape.scale) { c.style.backgroundSize = shape.scale.size; c.style.backgroundPosition = shape.scale.pos; }
  document.body.append(c); const dx = b.left + b.width / 2 - (r.left + r.width / 2), dy = b.top + b.height / 2 - (r.top + r.height * .42), end = Math.max(.04, b.height * 1.6 / r.height);
  c.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * .45}px,${dy * .45 - 90 * U.u}px) scale(${(1 + end) * .42})`, opacity: 1, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(${end})`, opacity: .35 }], { duration: shape.ms || 820, easing: 'cubic-bezier(.55,.05,.35,1)', fill: 'forwards' }).finished.finally(() => { c.remove(); done(); });
};
