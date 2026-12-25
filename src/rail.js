import { $, $$, root, D, t, by, calm, clamp, money, U, unit, stretch, SHEET, CROP, face, accHTML, accSize, accBox, wide, sizes, mySize, put, drawer, fly } from './shared.js';
import { makeRoll, makeBow } from './roll.js';
const tilt = [-5, 4, -3, 6, -4, 3, -6, 4, -3, 5], touch = matchMedia('(hover: none)').matches, KZ = { tie: 1.12, bow: 1.5, belt: 1.15, bag: 1.35, chain: 1.6 };
const pg = $('.page'), zone = $('.zone'), line = $('.line'), qv = $('.qv'), qi = $('.qi'), thumb = $('.bar i'), tube = $('.tube'), num = (n) => parseFloat(getComputedStyle(root).getPropertyValue(n));
let W = 0, P = {}, target = 0, cur = 0, vel = 0, max = 0, hov = -1, drag = null, open = null, token = 0, size = 'S', busy = false, filter = 'all', kz = 1, vis = [];
const ready = Object.fromEntries(Object.entries(SHEET).map(([k, s]) => { const i = new Image(); i.src = s; return [k, i.decode().catch(() => {})]; }));
$('.h0').textContent = touch ? t.hintTouch : t.hint;

const items = D.order.map((id, i) => {
  const d = by[id], acc = !!d.hang, g = document.createElement('div'); g.className = 'g c-' + d.cat + (acc ? ' acc' : ''); g.innerHTML = `<i class="fl"></i><div class="drop"><div class="sway"><div class="lift">${acc ? accHTML(d, 'rail') : '<i class="face side"></i><i class="face front"></i>'}<span class="tag" style="rotate:${tilt[i % 10]}deg">${d.p.toLocaleString(D.L === 'ru' ? 'ru-RU' : 'en-US')}</span></div></div></div><button type="button" class="hit" aria-label="${d.n}, ${money(d.p)}"></button>`;
  line.append(g); const lift = $('.lift', g), live = d.cat === 'tie' || d.cat === 'belt' ? makeRoll(d, lift) : d.cat === 'bow' ? makeBow(d, lift) : null; return { live, g, d, acc, k: d.k, i, vi: i, x: null, tx: 0, out: 0, a: 0, av: 0, off: 0, drop: $('.drop', g), sway: $('.sway', g), side: $('.side', g), front: $('.front', g), hit: $('.hit', g), fl: $('.fl', g), tag: $('.tag', g) };
});
const railY = (x) => { const q = (x - W / 2) / (W / 2); return (P.top + P.sag * (1 - q * q)) * U.u; };
let o0 = filter, kept = filter;
const layout = () => {
  if (!unit() || !pg.clientWidth) return; const was = max ? cur / max : 0, u = U.u; W = pg.clientWidth; P = { top: num('--rail-top'), sag: num('--rail-sag'), gap: num('--gap'), gs: num('--gs'), start: num('--start') };
  const y0 = railY(0), yc = 2 * railY(W / 2) - y0, d = (o) => `M0 ${y0 + o}Q${W / 2} ${yc + o} ${W} ${y0 + o}`; tube.setAttribute('viewBox', `0 0 ${W} ${innerHeight}`); $('.ts').setAttribute('d', d(4 * u)); $('.tm').setAttribute('d', d(0)); $('.tl').setAttribute('d', d(-1.3 * u));
  kz = 1 + ((KZ[filter] || 1) - 1) * (U.phone ? .6 : 1); vis = items.filter((o) => filter === 'all' || o.d.cat === filter); const s = P.gs * u, pad = P.gap * .285 * u * (kz > 1 ? 1.7 : 1), ws = vis.map((o) => (o.acc ? wide(o.d) * s * kz : P.gap * .715 * u)); let x = P.start * u;
  vis.forEach((o, i) => { if (i) x += (ws[i - 1] + ws[i]) / 2 + pad; o.vi = i; o.tx = x; o.w = ws[i]; }); const need = x + P.start * u, mid = Math.max(0, (W - need) / 2); vis.forEach((o) => { o.tx += mid; }); if (o0 !== filter || calm) { target = 0; o0 = filter; }
  max = Math.max(0, need - W); $('.bar').classList.toggle('none', !max); target = clamp(target, 0, max); if (was && Math.abs(was - cur / (max || 1)) > .001 && kept === filter) cur = target = was * max; kept = filter;
  items.forEach((o) => {
    if (!vis.includes(o)) return; if (o.x === null || calm) o.x = o.tx; let h, w = o.w;
    if (o.acc) { const b = accSize($('.lift', o.g), o.d, s); h = b.full * s * kz; o.tag.style.left = (o.d.cat === 'bow' ? 72 : o.d.cat === 'chain' ? 34 : o.d.cat === 'bag' ? 10 : (1 - b.hx) * b.w - 14) * s + 'px'; o.tag.style.top = (o.d.cat === 'bow' ? b.top + b.h + 2 : o.d.cat === 'chain' ? b.full - 16 : o.d.cat === 'bag' ? 4 : 44) * s + 'px'; } else { face(o.side, 'side', o.k, s); face(o.front, 'front', o.k, s); h = CROP.side[o.k][1] * s; }
    o.sway.style.scale = kz; Object.assign(o.hit.style, { width: w + pad + 'px', left: -(w + pad) / 2 + 'px', height: h + 'px' }); o.hh = h; const f = o.acc ? w * 1.15 : 110 * P.gs / .48 * u; Object.assign(o.fl.style, { width: f + 'px', left: -f / 2 + 'px', top: h + (o.d.cat === 'bag' ? 11 : 6) * u + 'px' });
  });
  if (open) place();
};
const hookOf = (o) => { const x = o.x - cur + o.off; return [x, railY(x) - 3 * U.u]; };

// один цикл: инерция, соседи, качание
let last = 0; const spread = [0, 50, 24, 9, 0];
const frame = (now) => {
  const dt = Math.min(3, (now - last) / 16.667 || 1); last = now; const p = cur; cur = calm ? target : cur + (target - cur) * (1 - (1 - .085) ** dt); vel = (cur - p) / dt; stretch(vel / 16);
  for (const o of items) {
    o.x += (o.tx - o.x) * (calm ? 1 : 1 - .87 ** dt); const d = hov < 0 ? 0 : o.vi - items[hov].vi, to = !d ? 0 : Math.sign(d) * spread[Math.min(4, Math.abs(d))] * P.gs / .48 * U.u; o.off += (to - o.off) * (calm ? 1 : 1 - .84 ** dt); const [x, y] = hookOf(o); o.g.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`; o.g.style.visibility = x < -260 * U.u || x > W + 260 * U.u || (o.out && now - o.out > 460) ? 'hidden' : '';
    if (!calm) { const ta = clamp(-vel * .22, -7, 7); o.av += (ta - o.a) * .05 * dt; o.av *= .88 ** dt; o.a += o.av * dt; o.sway.style.transform = `rotate(${o.a.toFixed(3)}deg)`; }
  }
  for (const o of items) o.live?.step(dt); qr?.step(dt);
  thumb.style.left = (max ? cur / max * 42 : 0) + '%'; requestAnimationFrame(frame);
};

const hover = (i) => { if (i === hov) return; const w = items[hov]; if (w) { w.g.classList.remove('hov'); if (w.live) { w.live.close(); w.hit.style.height = w.hh + 'px'; } } hov = i; const o = items[i]; document.body.classList.toggle('named', !!o); if (o) { o.g.classList.add('hov'); if (o.live) { const room = (innerHeight - (U.phone ? 150 : 112) * U.u - hookOf(o)[1]) / kz, L = o.live.open(P.gs * U.u, room, Math.min(2.5, devicePixelRatio * kz)); if (L) o.hit.style.height = L * kz + 'px'; } $('.hint b').textContent = o.d.n; $('.hint span').textContent = money(o.d.p); } };
const go = (v) => { target = clamp(v, 0, max); };
items.forEach((o) => {
  o.hit.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !drag?.on && !open) hover(o.i); }); o.hit.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hover(-1); });
  o.hit.addEventListener('focus', () => { if (!o.hit.matches(':focus-visible')) return; hover(o.i); const x = o.tx; if (x - target < 120 * U.u || x - target > W - 160 * U.u) go(x - W / 2); }); o.hit.addEventListener('blur', () => { if (!open) hover(-1); });
  o.hit.addEventListener('click', (e) => { if (moved) return; if (touch && e.detail && hov !== o.i) return hover(o.i); show(o); });
});
addEventListener('wheel', (e) => { if (open || e.target.closest('.drawer') || e.ctrlKey) return; e.preventDefault(); go(target + (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode ? 30 : 1) * .9); }, { passive: false });
let moved = false;
zone.addEventListener('pointerdown', (e) => { if (e.button) return; moved = false; drag = { x: e.clientX, s: target, on: false, v: 0, lx: e.clientX, lt: e.timeStamp, id: e.pointerId }; });
addEventListener('pointermove', (e) => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; if (!drag.on && Math.abs(dx) > 6) { drag.on = moved = true; hover(-1); document.body.classList.add('drag'); } if (drag.on) { go(drag.s - dx * 1.15); const q = e.timeStamp - drag.lt; if (q > 0) drag.v = drag.v * .5 + (e.clientX - drag.lx) / q * .5; drag.lx = e.clientX; drag.lt = e.timeStamp; } });
const up = (e) => { if (!drag) return; if (drag.on && e.timeStamp - drag.lt < 90) go(target - drag.v * 260); drag = null; document.body.classList.remove('drag'); setTimeout(() => { moved = false; }, 0); }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (open) hide(); else if (document.body.classList.contains('open')) drawer(false); return; } const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d || document.body.classList.contains('open')) return; if (open) step(d); else go(target + d * P.gap * U.u); });

// показать на рейле только один вид: лишнее уходит вверх, остальное съезжается
const setFilter = (f) => { if (f === filter) return; filter = f; hover(-1); const now = performance.now(); layout(); items.forEach((o) => { const on = vis.includes(o); if (on && o.out) o.x = o.tx + (o.vi % 2 ? 60 : -60) * U.u; o.out = on ? 0 : o.out || now; o.g.classList.toggle('off', !on); o.hit.tabIndex = on ? 0 : -1; if (on) o.av += o.vi % 2 ? -1.3 : 1.3; }); $$('.fil button').forEach((b) => { const on = b.dataset.f === f; b.setAttribute('aria-pressed', on); if (on) b.parentNode.scrollTo({ left: b.offsetLeft - b.parentNode.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); }); };
$$('.fil button').forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.f)));

// вещь во весь экран
let qs = 1, qx = 0, qy = 0;
const place = () => { const u = U.u, k = open.k, A = open.acc, h = A ? accBox(open.d).full : Math.max(CROP.front[k][1], CROP.back[k][1]); if (U.phone) { qx = innerWidth / 2; qy = 64 * u; qs = Math.min(.62 * u, (innerHeight - $('.info').offsetHeight - 24 * u - qy - 18 * u) / h); } else { qx = 460 * u; qy = 58 * u; qs = Math.min(1.22 * u, (innerHeight - qy - 14 * u) / h); } qi.style.left = qx + 'px'; qi.style.top = qy + 'px'; $('.rod').style.cssText = `left:${qx}px;height:${qy + 3 * u}px`; if (A) { qs = Math.min(qs * (U.phone ? 2.1 : 1.75), (innerHeight - qy - (U.phone ? $('.info').offsetHeight + 24 * u : 60 * u)) / h, (U.phone ? 300 : 640) * u / wide(open.d)); if (qr) { const F = $('.far', qi), z = open.d.shape, B = accBox(open.d), room = innerHeight - qy - (U.phone ? $('.info').offsetHeight + 20 * u : 30 * u), len = z.T ? z.T * B.w / open.d.w : z.a[1] * (open.d.id === 'remen-kosa' ? .44 * B.h : .56 * B.w) / 200; qf = Math.min(room / (len + B.top + 8), 1.5 * u); accSize($('.near', qi), open.d, qs); accSize(F, open.d, qf); if (qi.dataset.v === 'front') qr.open(qf, room, Math.min(2.5, devicePixelRatio * 1.3)); } else accSize(qi, open.d, qs); } else { $$('.face', qi).forEach((f) => face(f, f.dataset.v, k, qs)); crisp(); } };
const fill = (o) => { const g = o.d; open = o; $('.cnt').textContent = `${o.vi + 1} ${t.of} ${vis.length}`; chips(g); const T = { tie: [t.whole, t.near], belt: [t.whole, t.near], bag: g.id === 'portfel' ? [t.shutB, t.openB] : g.id === 'sumka-uzel' ? [t.tied, t.loose] : [t.front, t.side] }[g.cat]; $('.tabs').hidden = o.acc && !T; $$('.tabs button').forEach((b, i) => { b.textContent = o.acc ? T?.[i] || '' : [t.front, t.back][i]; }); qr = null; $('.tryon').href = $('.tryon').href.split('#')[0] + '#' + g.id; $('#qn').textContent = g.n; $('.cost').textContent = money(g.p); $('.info .tx').textContent = g.t; if (o.acc) { const ro = g.cat === 'tie' || g.cat === 'belt'; qi.dataset.v = 'front'; qi.innerHTML = ro ? `<div class="near">${accHTML(g)}</div><div class="far">${accHTML(g)}</div>` : accHTML(g, true); if (g.cat === 'bag') { $('.front', qi).dataset.v = 'front'; $('.b2', qi).dataset.v = 'back'; } if (ro) qr = makeRoll(g, $('.far', qi)); place(); return view('front'); } qi.innerHTML = '<i class="face" data-v="front"></i><i class="face" data-v="back"></i>'; view('front'); place(); };
let qr = null, qf = 1; const view = (v) => { if (open.acc) { $$('.tabs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); qi.dataset.v = v; $$('.face[data-v]', qi).forEach((f) => f.classList.toggle('on', f.dataset.v === v)); if (qr) { qi.classList.toggle('full', v === 'front'); if (v === 'front') place(); else qr.close(); } return; } $$('.tabs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); qi.dataset.v = v; const me = open; ready[v].then(() => { if (open === me && qi.dataset.v === v) $$('.face', qi).forEach((f) => f.classList.toggle('on', f.dataset.v === v)); }); };
// в полный экран подменяем лист на вдвое более чёткий, как только он догрузится
const sharp = {}; const crisp = () => $$('.face', qi).forEach((f) => { const v = f.dataset.v, s = SHEET[v].replace('w=1360', 'w=2720'); sharp[v] ||= (() => { const i = new Image(); i.src = s; return i.decode(); })(); sharp[v].then(() => { f.style.backgroundImage = `url("${s}")`; }, () => {}); });
const from = (o) => { const [x, y] = hookOf(o), s = P.gs * U.u * kz * (hov === o.i && !qr ? 1.2 : 1) / (qr && qi.dataset.v === 'front' ? qf : qs); return `translate(${x - qx}px,${y - qy}px) scale(${s})`; };
const show = (o) => { token++; busy = false; fill(o); const f = from(o); items.forEach((x) => x.g.classList.toggle('gone', x === o)); document.body.classList.add('qv-open'); qv.inert = false; qi.getAnimations().forEach((a) => a.cancel()); if (!calm) qi.animate([{ transform: f, opacity: .6 }, { transform: 'none', opacity: 1 }], { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)' }); $('.shut').focus({ preventScroll: true }); };
const hide = (instant) => { const o = open, me = ++token; if (!o) return; const f = from(o); open = null; document.body.classList.remove('qv-open'); qv.inert = true; hover(-1); const end = () => { if (me !== token) return; qi.innerHTML = ''; qr = null; o.g.classList.remove('gone'); }; qi.getAnimations().forEach((a) => a.cancel()); o.hit.focus({ preventScroll: true }); hover(-1); if (instant || calm) return end(); qi.animate([{ transform: 'none', opacity: 1 }, { transform: f, opacity: .2 }], { duration: 520, easing: 'cubic-bezier(.55,0,.2,1)', fill: 'forwards' }).finished.then((a) => { end(); a.cancel(); }, () => {}); };
const step = (d) => { if (busy) return; const o = vis[(open.vi + d + vis.length) % vis.length]; open.g.classList.remove('gone'); hover(-1); $$('.hov').forEach((x) => x.classList.remove('hov')); fill(o); o.g.classList.add('gone'); go(o.tx - W / 2); if (!calm) { qi.getAnimations().forEach((a) => a.cancel()); qi.animate([{ transform: `translateX(${d * 90 * U.u}px) rotate(${-d * 5}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.2,1.2,.4,1)' }); } };
$('.shut').addEventListener('click', () => hide()); $$('.tabs button').forEach((b) => b.addEventListener('click', () => view(b.dataset.v))); $$('.step button').forEach((b) => b.addEventListener('click', () => step(+b.dataset.d)));
const pick = (b) => { size = b.textContent; $$('.sz button').forEach((x) => x.setAttribute('aria-pressed', x === b)); }, chips = (g) => { const L = sizes(g), my = mySize.get(g); $('.sz').innerHTML = L.map((s) => `<button type="button">${s}</button>`).join(''); $('.sz').classList.toggle('one', L.length < 2); pick($$('.sz button')[Math.max(0, L.indexOf(my))]); };
$('.sz').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; pick(b); const c = open.d.cat; if (!open.acc) mySize.set('c', size); else if (c === 'belt') mySize.set('belt', size.split(' ')[0]); });
const add = $('.add'); add.addEventListener('click', () => {
  if (busy || !open) return; const o = open, id = o.d.id, s = size, me = token; busy = true; add.classList.add('busy'); $('span', add).textContent = t.adding;
  setTimeout(() => { add.classList.remove('busy'); $('span', add).textContent = t.add; busy = false; if (me !== token || open !== o) return put(id, s); const f = $('.face.on', qi) || $('.face', qi); fly(f, () => put(id, s), { cls: 'face on' }); hide(true); if (!calm) { o.drop.animate([{ transform: `translateY(${-24 * U.u}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: 260, fill: 'backwards', easing: 'cubic-bezier(.2,.9,.3,1)' }); setTimeout(() => { o.av += 1.4; }, 400); } }, calm ? 0 : 650);
});

// появление: вещи падают на крючки одна за другой, заголовок проступает из размытия
new ResizeObserver(layout).observe(pg); addEventListener('resize', layout); layout(); requestAnimationFrame(frame);
let began = false; const begin = () => {
  if (began) return; began = true; layout(); root.classList.remove('is-loading'); if (calm) return; const u = U.u;
  items.forEach((o, i) => { o.drop.animate([{ transform: `translateY(${-42 * u}px)`, opacity: 0, filter: 'blur(6px)' }, { transform: 'none', opacity: 1, filter: 'blur(0)' }], { duration: 620, delay: Math.min(i, 14) * 60, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' }); setTimeout(() => { o.av += i % 2 ? -1.6 : 1.6; }, Math.min(i, 14) * 60 + 420); });
  $$('.stage h1 span').forEach((w, j) => w.animate([{ filter: 'blur(12px)', opacity: 0, transform: `translateY(${6 * u}px)` }, { filter: 'blur(0)', opacity: 1, transform: 'none' }], { duration: 820, delay: 60 + j * 110, easing: 'cubic-bezier(.25,.8,.3,1)', fill: 'backwards' }));
  $$('.stage footer>*').forEach((e, j) => e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 600 + j * 80, fill: 'backwards' }));
};
Promise.all([document.fonts.ready, ready.side, ready.front]).then(begin); setTimeout(begin, 2500);
