import { $, $$, root, D, t, calm, clamp, U, mem, mySize, stretch, crop, put, drawer, fly } from './shared.js';
const ring = $('.ring'), left = $('.left'), bodies = $$('.body').map((e, a) => ({ e, a, look: a % 6, img: $('img', e) })), wordsb = $$('.wordsb span'), ticks = $$('.ticks button'), panels = $$('.lk'), N = 12, step = Math.PI * 2 / N, mod = (a, n) => ((a % n) + n) % n;
let W = 0, H = 0, mh = 0, target = 0, cur = calm ? 0 : -1.15, vel = 0, idx = -1, play = false, engaged = false, hold = false, drag = null, seen = true, z = 0, zoom = false, px = .5, py = .3, moved = false, timer;
const measure = () => { W = ring.clientWidth; H = ring.clientHeight; mh = Math.max(200, Math.round((H - 34) / 1.06 * (W < 700 ? .88 : .9))); ring.style.setProperty('--mh', mh + 'px'); wordsb.forEach((w) => { w.style.fontSize = '100px'; const q = w.scrollWidth; w.style.fontSize = Math.min(W * .93 / q * 100, H * .36) + 'px'; }); };
const render = (still) => {
  const ph = W < 700, R = W * (ph ? .72 : .62), Pp = W * (ph ? 1.9 : 1.65), floor = H - 30, hor = H * .36;
  for (const o of bodies) {
    let f = mod((o.a - cur) * step, Math.PI * 2); if (f > Math.PI) f -= Math.PI * 2; const d = R * (1 - Math.cos(f)), p = Pp / (Pp + d), s = Math.abs(f) / step, frontal = clamp(1 - s, 0, 1), zz = z * (s < .5 ? 1 : 0); let sc = p * (1 + .06 * frontal), x = W / 2 + R * Math.sin(f) * p, y = hor + (floor - hor) * p;
    if (zz) { const k = 1 + 1.15 * zz, q = clamp(py, .04, .96); y += zz * (H * q + mh * sc * k * (1 - q) - y); x += zz * (.5 - px) * W * .35; sc *= k; }  // точка фигуры под курсором остаётся под курсором
    const op = clamp((Math.cos(f) + .55) / .3, 0, 1) * (s < .5 ? 1 : 1 - z), bl = s <= 1 ? 1.6 * s : Math.min(1.6 + (s - 1) * 1.8, 6), off = x + mh * .3 * sc < -4 || x - mh * .3 * sc > W + 4, st = o.e.style;
    st.transform = `translate3d(${x.toFixed(1)}px,${(y - H).toFixed(1)}px,0) translateX(-50%) scale(${sc.toFixed(4)})`; st.opacity = off ? 0 : op.toFixed(3); st.visibility = off || op < .01 ? 'hidden' : ''; st.zIndex = Math.round(sc * 1000); const b = bl < .06 ? '' : `blur(${bl.toFixed(1)}px)`; if (o.b !== b) { o.b = b; o.img.style.filter = b; } o.e.classList.toggle('front', s < .02 && still);
  }
  wordsb.forEach((w, i) => { let d = mod(i - cur, 6); if (d > 3) d -= 6; const v = Math.abs(d) < 1; w.style.visibility = v ? 'visible' : 'hidden'; if (v) { w.style.transform = `translateX(-50%) translateX(${(d * W * .9).toFixed(1)}px)`; w.style.opacity = (1 - Math.abs(d)) * (1 - z * .6); } });
};
let last = 0, raf = 0;
const tick = (now) => { const dt = last ? Math.min(.034, (now - last) / 1000) : 1 / 60; last = now; if (calm) { cur = target; vel = 0; z = zoom ? 1 : 0; } else { for (let i = 0; i < 3; i++) { const h = dt / 3; vel += (-95 * (cur - target) - 19.49 * vel) * h; cur += vel * h; } z += ((zoom ? 1 : 0) - z) * (1 - Math.exp(-dt * 9)); mx += (px0 - mx) * .14; my += (py0 - my) * .14; px = mx; py = my; }
  const st = Math.abs(cur - target) < .0005 && Math.abs(vel) < .0005; if (st) { cur = target; vel = 0; } render(st); stretch(vel / 1.6); const zs = Math.abs((zoom ? 1 : 0) - z) < .002 && Math.abs(px0 - mx) + Math.abs(py0 - my) < .002; if (st && zs && !drag?.on && lazy++ > 90) { raf = 0; last = 0; return; } if (!(st && zs)) lazy = 0; raf = requestAnimationFrame(tick); };
let lazy = 0, mx = .5, my = .3, px0 = .5, py0 = .3; const kick = () => { lazy = 0; if (!raf && !document.hidden) raf = requestAnimationFrame(tick); };

const setIndex = (i) => {
  if (i === idx) return; const first = idx < 0; idx = i; setZoom(false); left.style.setProperty('--wall', D.looks[i].wall); ticks.forEach((b, j) => { b.setAttribute('aria-current', j === i); b.classList.toggle('past', j < i); }); panels.forEach((p, j) => { p.hidden = j !== i; p.classList.toggle('in', j === i && !first); });
  bodies.forEach((o) => { const on = o.look === i; o.e.setAttribute('aria-hidden', !(on && mod(Math.round(target), N) === o.a)); }); if (!first) $('#live').textContent = `${t.look} ${i + 1}: ${D.looks[i].w}`; restart();
};
const moveTo = (T) => { target = T; setIndex(mod(T, 6)); const a = mod(T, N); bodies.forEach((o) => $$('.pin', o.e).forEach((p) => { p.tabIndex = o.a === a ? 0 : -1; })); kick(); }, turn = (d) => moveTo(Math.round(target) + d), go = (i) => { let d = mod(i - idx, 6); if (d > 3) d -= 6; turn(d); };
// булавки есть у шести первых фигур; копии на второй половине круга получают свои
bodies.slice(6).forEach((o) => $$('.pin', bodies[o.look].e).forEach((p) => o.e.append(p.cloneNode(true))));

const auto = $('.auto'), restart = () => { clearTimeout(timer); ticks.forEach((b) => b.classList.remove('run')); if (!play) return; void ticks[idx]?.offsetWidth; ticks[idx]?.classList.add('run'); timer = setTimeout(() => { if (seen && !hold && !drag && !zoom && !document.hidden && !document.body.classList.contains('open')) turn(1); else restart(); }, 5000); };
const setPlay = (v) => { play = v; left.classList.toggle('playing', v); auto.setAttribute('aria-pressed', v); restart(); }, engage = () => { engaged = true; if (play) setPlay(false); };
auto.addEventListener('click', () => setPlay(!play)); $$('.ar[data-d]').forEach((b) => b.addEventListener('click', () => turn(+b.dataset.d))); ticks.forEach((b) => b.addEventListener('click', () => go(+b.dataset.i)));
const setZoom = (v) => { if (zoom === v) return; zoom = v; left.classList.toggle('zoom', v); label(); if (v) engage(); kick(); };

// перетаскивание
ring.addEventListener('pointerdown', (e) => { if (e.button || zoom || e.target.closest('.pin')) return; moved = false; drag = { x: e.clientX, y: e.clientY, t: target, on: false, id: e.pointerId, s: [[e.clientX, e.timeStamp]] }; });
addEventListener('pointermove', (e) => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (!drag.on) { if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { drag = null; return; } if (Math.abs(dx) < 8 || Math.abs(dx) < 1.2 * Math.abs(dy)) return; drag.on = moved = true; left.classList.add('drag'); label(); } drag.s = [...drag.s.slice(-5), [e.clientX, e.timeStamp]]; target = drag.t - dx / Math.max(W < 700 ? 90 : 120, W * .3); setIndex(mod(Math.round(target), 6)); kick(); });
const up = (e) => { if (!drag) return; const g = drag; drag = null; left.classList.remove('drag'); label(); if (!g.on) return; const a = g.s[0], b = g.s.at(-1), v = e.timeStamp - b[1] > 90 ? 0 : (b[0] - a[0]) / Math.max(1, b[1] - a[1]), dx = b[0] - g.x, f = Math.round(g.t); let i; if (W < 700) i = Math.abs(dx) > 30 || Math.abs(v) > .3 ? f - Math.sign(dx) : f; else { i = Math.round(target - v * 160 / (W * .3)); if (i === f && Math.abs(v) > .3) i = f - Math.sign(v); i = clamp(i, f - 2, f + 2); } moveTo(i); restart(); setTimeout(() => { moved = false; }, 60); };
addEventListener('pointerup', up); addEventListener('pointercancel', up);
ring.addEventListener('click', (e) => { if (moved) return; const pin = e.target.closest('.pin'); if (pin) { engage(); hot(+pin.dataset.n, true); return; } if (zoom) return setZoom(false); const b = e.target.closest('.body'); if (!b) return; let d = mod(+b.dataset.a - Math.round(target), N); if (d > 6) d -= 12; if (d) turn(d); else { if (e.detail) { const r = ring.getBoundingClientRect(); px0 = (e.clientX - r.left) / W; py0 = (e.clientY - r.top) / H; } setZoom(true); } });
let acc = 0, lock = 0; ring.addEventListener('wheel', (e) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); if (e.timeStamp < lock) return; acc += e.deltaX; if (Math.abs(acc) > 45) { turn(Math.sign(acc)); acc = 0; lock = e.timeStamp + 520; } }, { passive: false });
ring.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); turn(d); } else if (e.key === 'Enter' && e.target === ring) setZoom(!zoom); }); addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (zoom) setZoom(false); else if (document.body.classList.contains('open')) drawer(false); } });

// свой курсор
const cu = $('.cur'), fine = matchMedia('(hover: hover) and (pointer: fine)').matches; let cx = 0, cy = 0, tx = 0, ty = 0, cr = 0, over = '';
const label = () => { if (!fine) return; $('span', cu).textContent = zoom ? t.less : over === 'front' ? t.view : t.drag; cu.classList.toggle('dot', over === 'pin'); };
const cloop = () => { const k = calm ? 1 : .2; cx += (tx - cx) * k; cy += (ty - cy) * k; cu.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`; cr = Math.abs(tx - cx) + Math.abs(ty - cy) > .2 ? requestAnimationFrame(cloop) : 0; };
if (fine) { left.classList.add('hascur'); ring.addEventListener('pointermove', (e) => { const r = ring.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top; if (!cu.classList.contains('on')) { cx = tx; cy = ty; cu.classList.add('on'); } if (zoom) { px0 = tx / W; py0 = ty / H; kick(); } const b = e.target.closest('.body'), n = e.target.closest('.pin') ? 'pin' : b && b.classList.contains('front') ? 'front' : ''; if (n !== over) { over = n; label(); } cr ||= requestAnimationFrame(cloop); }); ring.addEventListener('pointerleave', () => cu.classList.remove('on')); label(); } else cu.remove();
if (!fine) ring.addEventListener('pointermove', (e) => { if (zoom) { const r = ring.getBoundingClientRect(); px0 = (e.clientX - r.left) / W; py0 = (e.clientY - r.top) / H; kick(); } });

// булавка и строка светятся вместе
const hot = (n, reveal) => { $$('.hot').forEach((e) => e.classList.remove('hot')); if (n < 0) return; bodies.filter((o) => o.look === idx).forEach((o) => $$('.pin', o.e)[n]?.classList.add('hot')); const li = $$('li', panels[idx])[n]; li.classList.add('hot'); if (reveal && li.getBoundingClientRect().bottom > innerHeight) li.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); };
$$('.pin').forEach((p) => { p.addEventListener('pointerenter', () => hot(+p.dataset.n)); p.addEventListener('pointerleave', () => hot(-1)); p.addEventListener('focus', () => hot(+p.dataset.n)); });
$$('.lk li').forEach((l) => { l.addEventListener('pointerenter', () => hot(+l.dataset.n)); l.addEventListener('pointerleave', () => hot(-1)); const th = $('.th', l); new ResizeObserver(() => crop(th, th.dataset.img, th.dataset.box.split(',').map(Number), th.clientWidth)).observe(th); });
$('.panel').addEventListener('pointerenter', () => { hold = true; }); $('.panel').addEventListener('pointerleave', () => { hold = false; }); $('.panel').addEventListener('click', (e) => { if (e.target.closest('button')) engage(); });

// размер один на всё, помнится
const mine = mySize.raw; $$('.mine [data-s]').forEach((g) => { const k = g.dataset.s, bs = $$('button', g), on = () => bs.forEach((b) => b.setAttribute('aria-pressed', b.textContent === mine[k])); bs.forEach((b) => b.addEventListener('click', () => { mine[k] = b.textContent; mem.set('zer-razmer', mine); on(); })); on(); });
const take = (b, wait = 0) => { const li = b.closest('li'); setTimeout(() => { fly($('.th', li), () => put(li.dataset.id, mine[b.dataset.kind]), { ms: 700 }); b.classList.add('ok'); clearTimeout(b.t); b.t = setTimeout(() => b.classList.remove('ok'), 1800); }, calm ? 0 : wait); };
$$('.plus').forEach((b) => b.addEventListener('click', () => take(b))); $$('.all').forEach((b) => b.addEventListener('click', () => { if (b.classList.contains('done')) return; $$('.plus', b.closest('.lk')).forEach((p, i) => take(p, i * 140)); b.classList.add('done'); b.textContent = t.allDone; setTimeout(() => { b.classList.remove('done'); b.textContent = t.all; }, 2600); }));

new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(ring); new ResizeObserver(() => { measure(); render(!vel); kick(); }).observe(ring); document.addEventListener('visibilitychange', () => { last = 0; if (!document.hidden) { raf = 0; kick(); } });
let began = false; const begin = () => { if (began) return; began = true; measure(); root.classList.remove('is-loading'); moveTo(0); if (!calm && !engaged) setPlay(true); };
document.fonts.ready.then(() => Promise.all([0, 1, 11].map((a) => bodies[a].img.decode().catch(() => {})))).then(begin); setTimeout(begin, 2500);
