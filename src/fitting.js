// Две примерочные, мужская и женская: одежда, то, что на шею, ремень и сумка висят на одном рейле
import { $, $$, root, D, t, by, calm, clamp, money, mem, U, unit, stretch, SHEET, CROP, face, accHTML, accSize, accBox, wide, sizes, mySize, put, drawer, fly } from './shared.js';
import { makeRoll } from './roll.js';
const stand = $('.stand'), hooks = $('.hooks'), tube = $('.tube'), KEY = ['top', 'neck', 'belt', 'bag'], kind = (c) => ({ tie: 'neck', bow: 'neck', chain: 'neck', belt: 'belt', bag: 'bag' }[c] || 'top');
const fits = (m, id) => { const k = kind(by[id].cat), L = D.rooms[m][k]; return L.includes(k === 'neck' ? by[id].cat : id); }, now = { top: '', neck: '', belt: '', bag: '' };
let mode = '', list = {}, roll = null;
let W = 0, H = 0, L = {}, turn = 0, raf = 0, last = 0;

// вырез: куда уходит галстук под лацканы. Точки в единицах листа, 0 по x — крючок
const V = {
  0: [[-28.5, 95.5], [-20, 90], [-10, 84.5], [2.5, 81.5], [15, 84.5], [25, 90.5], [32.5, 95.5], [32, 112.5], [29, 132], [24, 152.5], [20, 175], [15, 205], [10, 235], [4.5, 262], [-1, 247], [-6, 220], [-12.5, 187], [-19, 157], [-22.5, 140], [-26, 126], [-29, 112]],
  1: [[-28.5, 93], [-20, 85], [-10, 80.5], [1, 79], [12.5, 81], [24, 86], [32, 93], [31, 105], [27.5, 122], [20, 142], [11, 162], [4, 180.5], [-1, 170], [-10, 150], [-19, 131], [-25, 115], [-28, 104]],
  3: [[-30.5, 97], [-20, 87.5], [-10, 81.5], [1, 79], [12.5, 81.5], [22.5, 87.5], [31.5, 96.5], [31, 110], [29, 127.5], [24, 150], [20, 180], [14, 215], [7.5, 240], [1, 266], [-1, 250], [-7.5, 220], [-15, 187], [-21, 160], [-26, 132], [-30, 112]],
  6: [[-34, 98], [-24, 87.5], [-14, 82], [-1, 79.5], [11, 82], [21, 88], [29.5, 98], [29, 112], [26, 130], [20, 157], [12.5, 185], [5, 210], [-1, 226], [-5, 212], [-11, 187], [-19, 162], [-26, 137], [-32, 120], [-35, 107]],
};
const arm = (x) => (x < 30 ? 70 + (x - 20) * 1.2 : x < 40 ? 82 + (x - 30) * .9 : 91 + (x - 40) * .55);
const collar = (g, k, n = 'c') => {
  if (g.cat === 'chain') {
    const q = g.h / g.w, open = !V[k], w = Math.min(open ? 86 : 72, 104 / q), h = w * q, c0 = { 2: 1.5, 4: -1, 5: -4, 7: -2, 6: -2.5 }[k] ?? 1.5, y = open ? arm(w / 2) : 80, im = `<g class="nk"><image href="/p/${g.id}.webp" x="${c0 - w / 2}" y="${y}" width="${w}" height="${h}"/></g>`;
    return `<svg class="neck chain" viewBox="-70 60 140 220">${open ? im : `<defs><clipPath id="${n}"><path d="M${V[k].map((z) => z.join(' ')).join('L')}Z"/></clipPath></defs><g clip-path="url(#${n})">${im}</g>`}</svg>`;
  }
  if (!V[k]) return ''; // у платья нет лацканов: галстук снимается раньше, чем приезжает украшение
  const p = 'M' + V[k].map((q) => q.join(' ')).join('L') + 'Z', cx = k === 6 ? -2.5 : 1.5, href = `/p/${g.id}.webp`;
  if (g.cat === 'bow') { const w = 148, h = w * g.h / g.w, y = 99 - h / 2, l = cx - w / 2 + w * .172, r = w * .645; return `<svg class="neck" viewBox="-70 60 140 220"><defs><clipPath id="${n}"><path d="M${l} 0h${r}v300h${-r}z"/></clipPath></defs><g class="nk"><path d="M${l + 5} ${y + h * .58}h${r - 10}" stroke="rgba(10,6,4,.45)" stroke-width="${h * .7}" style="filter:blur(3px)"/><image href="${href}" x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" clip-path="url(#${n})"/></g></svg>`; }
  const w = 64, h = w * g.h / g.w; return `<svg class="neck" viewBox="-70 60 140 220"><defs><clipPath id="${n}"><path d="${p}"/></clipPath></defs><g clip-path="url(#${n})"><g class="nk"><image href="${href}" x="${cx - w * .605}" y="74" width="${w}" height="${h}"/></g><path d="${p}" fill="none" stroke="rgba(8,5,3,.62)" stroke-width="7" style="filter:blur(2.6px)"/></g></svg>`;
};


// места на рейле
const railY = (x) => { const q = (x - W / 2) / (W / 2); return L.y + L.sag * (1 - q * q); };
const slots = Object.fromEntries(KEY.map((k) => { const e = document.createElement('div'); e.className = 'slot s-' + k; e.dataset.s = k; e.innerHTML = '<div class="swing"></div>'; hooks.append(e); return [k, { k, e, in: $('.swing', e), a: 0, av: 0, dx: 0, x: 0 }]; }));
const measure = () => {
  if (!unit()) return; W = stand.clientWidth; H = stand.clientHeight; const ph = U.phone; L = { y: ph ? 72 : Math.max(84, H * .115), sag: ph ? 14 : 34 * U.u };
  const d = (o) => `M0 ${L.y + o}Q${W / 2} ${L.y + 2 * L.sag + o} ${W} ${L.y + o}`; tube.setAttribute('viewBox', `0 0 ${W} ${H}`); $('.ts').setAttribute('d', d(4 * U.u)); $('.tm').setAttribute('d', d(0)); $('.tl').setAttribute('d', d(-1.3 * U.u)); KEY.forEach(size);
};
const X = () => ({ belt: .15, neck: .47, top: .47, bag: .835 });
const size = (k) => {
  const s = slots[k], g = by[now[k]], base = Math.min(H / 900, W / 1000) * (U.phone ? 1.02 : 1.05); s.x = X()[k] * W; if (!g) return;
  $$('.pc', s.in).forEach((p) => {
    if (k === 'top') { const h = CROP.front[g.k][1], m = Math.min((H - L.y - L.sag - (U.phone ? 14 : 62)) / h, W * .47 / 340, 1.3); face($('.face', p), 'front', g.k, m); s.h = h * m; const n = $('.neck', p); if (n) Object.assign(n.style, { width: 140 * m + 'px', height: 220 * m + 'px', left: -70 * m + 'px', top: 60 * m + 'px' }); }
    else { const m = Math.min(base * (k === 'bag' ? 1.12 : 1), W * (k === 'bag' ? .285 : g.cat === 'bow' ? .17 : .16) / wide(g)); accSize(p, g, m); s.h = accBox(g).full * m; }
  });
};
const build = (k) => { const g = by[now[k]]; if (!g) return ''; return k === 'top' ? `<div class="pc"><i class="face on"></i>${now.neck ? collar(by[now.neck], g.k) : ''}</div>` : `<div class="pc">${accHTML(g, true)}</div>`; };

// смена вещи: старая уезжает по рейлу, новая приезжает и качается
const paint = (k, dir) => {
  if (k === 'belt') roll = null; const s = slots[k], old = $('.pc', s.in), html = build(k); s.e.classList.toggle('empty', !html); s.e.style.zIndex = k === 'top' ? 1 : 2;
  if (old && dir && !calm) { old.className = 'gone'; old.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-dir * W * .16}px) rotate(${dir * 7}deg)`, opacity: 0 }], { duration: 300, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' }).finished.finally(() => old.remove()); } else old?.remove();
  if (!html) return; s.in.insertAdjacentHTML('beforeend', html); size(k); const p = $('.pc', s.in); if (k === 'belt') roll = makeRoll(by[now.belt], p); if (dir && !calm) { p.animate([{ transform: `translateX(${dir * W * .16}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560, delay: 90, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }); s.av -= dir * 1.5; s.dx = 0; kick(); }
};
const set = (k, id, dir = 1) => {
  if (now[k] === id) return; const had = by[now.top]; now[k] = id;
  if (k === 'top') paint('top', had ? dir : 0);
  else if (k === 'neck') { const p = $('.s-top .pc', hooks); if (p) $('.neck', p)?.remove(); if (id && p) { p.insertAdjacentHTML('beforeend', collar(by[id], by[now.top].k)); size('top'); if (!calm) $('.nk', p).animate([{ transform: 'translateY(-34px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.16,1,.3,1)' }); } }
  else paint(k, dir);
  info(); kick();
};
const wear = (look, dir = 1) => { const [top, ...rest] = look, q = [['top', top], ...['neck', 'belt', 'bag'].map((k, i) => [k, rest[i] || ''])]; q.forEach(([k, id], i) => (calm || !now.top ? set(k, id, 0) : setTimeout(() => set(k, id, dir), i * 110))); };

// подписи, цена, ссылка
const look = () => KEY.map((k) => now[k]), code = () => [mode, ...look().filter(Boolean)].join('.');
const parse = (c) => { const ids = c.split('.').filter((i) => by[i]?.cat), g = Object.fromEntries(ids.map((i) => [kind(by[i].cat), i])), m = /^[mw](\.|$)/.test(c) ? c[0] : ids.some((i) => !fits('m', i)) ? 'w' : ids.some((i) => !fits('w', i)) ? 'm' : ''; return { ids, g, m }; };
const last_ = mem.get('zer-obraz', {}), room = (m) => {
  mode = m; $('.fit').dataset.w = m; $$('.who button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.w === m)); mem.set('zer-komnata', m);
  $$('.strip').forEach((s) => { const k = s.dataset.s; list[k] = []; $$('button', s).forEach((b) => { const on = !b.dataset.id || fits(m, b.dataset.id); b.hidden = !on; }); const o = D.rooms[m][k]; if (k !== 'neck') o.forEach((id) => s.append($(`[data-id="${id}"]`, s))); $$('button', s).forEach((b) => { if (!b.hidden) list[k].push(b.dataset.id); }); });
  $('[data-n="neck"]').previousElementSibling.textContent = m === 'm' ? t.neck : t.jewel;
};
const enter = (m, dir) => { if (m === mode) return; const was = mode; room(m); const c = last_[m] && parse(last_[m]); wear(c && c.g.top && c.ids.every((i) => fits(m, i)) ? KEY.map((k) => c.g[k] || '') : first(m), dir || (was === 'm' ? 1 : -1)); };
const first = (m) => { const t0 = D.rooms[m].top[0]; return [t0, ...D.pairs[m][t0][0]]; };
const info = () => {
  KEY.forEach((k) => { const g = by[now[k]]; $(`[data-n="${k}"]`).innerHTML = g ? `<span>${g.n}</span><b>${g.p.toLocaleString(D.L === 'ru' ? 'ru-RU' : 'en-US')}</b>` : ''; $$(`.strip[data-s="${k}"] button`).forEach((b) => { const on = b.dataset.id === now[k]; if (on && b.getAttribute('aria-pressed') !== 'true') { const s = b.parentNode; s.scrollTo({ left: b.offsetLeft - s.clientWidth / 2 + b.offsetWidth / 2, behavior: calm ? 'auto' : 'smooth' }); } b.setAttribute('aria-pressed', on); }); });
  const it = look().filter(Boolean).map((i) => by[i]), sum = it.reduce((a, g) => a + g.p, 0), deal = it.length > 2; $('.buy').classList.toggle('deal', deal); $('.buy s').textContent = deal ? money(sum) : ''; $('.buy p b').textContent = money(deal ? sum - Math.round(sum * .1) : sum); history.replaceState(null, '', '#' + code()); last_[mode] = code(); mem.set('zer-obraz', last_); $('.keep').setAttribute('aria-pressed', kept.includes(code()));
};
const read = () => {
  const { ids, g, m } = parse(location.hash.slice(1)), M = m || mem.get('zer-komnata', 'm'); if (M !== mode) room(M === 'w' ? 'w' : 'm'); const P = D.pairs[mode], ok = ids.filter((i) => fits(mode, i)), id = ok[0];
  if (ok.length > 1 && ok.includes(g.top)) return KEY.map((k) => (ok.includes(g[k]) ? g[k] : '')); if (!id) return first(mode); if (g.top === id) return [id, ...P[id][0]];
  for (const [top, L] of Object.entries(P)) for (const p of L) if (p.includes(id)) return [top, ...p]; const r = first(mode); r[KEY.indexOf(kind(by[id].cat))] = id; return r;
};
const toast = (s) => { const e = $('.toast'); e.textContent = s; e.classList.add('on'); clearTimeout(e.t); e.t = setTimeout(() => e.classList.remove('on'), 2200); };

// миниатюры и размеры
$$('.strip button').forEach((b) => { const g = by[b.dataset.id], i = $('i', b); if (!g) return; if (g.hang) i.style.backgroundImage = `url("/p/${g.id}-s.webp")`; else face(i, 'front', g.k, 80 / CROP.front[g.k][1], false); });
$$('.strip').forEach((s) => s.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const k = s.dataset.s, L = list[k]; set(k, b.dataset.id, L.indexOf(b.dataset.id) < L.indexOf(now[k]) ? -1 : 1); }));
$$('.mini').forEach((m) => { const k = m.dataset.z === 'belt' ? 'belt' : 'c', on = () => $$('button', m).forEach((b) => b.setAttribute('aria-pressed', b.textContent === mySize.raw[k])); mySize.raw.belt ||= '95'; m.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { mySize.set(k, b.textContent); on(); } }); on(); });

// «подобрать»: сначала все сочетания к этой вещи, потом следующая вещь
$('.pickme').addEventListener('click', () => { const L = D.pairs[mode][now.top], cur = L.findIndex((p) => p.every((x, i) => (x || '') === now[KEY[i + 1]])); if (cur + 1 < L.length) return wear([now.top, ...L[cur + 1]]); const T = list.top, n = T[(T.indexOf(now.top) + 1) % T.length]; wear([n, ...D.pairs[mode][n][0]]); });
$$('.who button').forEach((b) => b.addEventListener('click', () => enter(b.dataset.w)));

// отложенные образы
let kept = mem.get('zer-obrazy', []).filter((c) => typeof c === 'string' && /^[mw]\./.test(c) && c.slice(2).split('.').every((i) => by[i]?.cat));
const shelf = () => { $('.kept').hidden = !kept.length; $('.kl').innerHTML = kept.map((c, n) => { const it = c.slice(2).split('.').map((i) => by[i]); return `<div class="ck"><button type="button" class="on1" data-c="${c}" aria-label="${t.open}: ${it.map((g) => g.n).join(', ')}">${it.map((g) => `<i data-id="${g.id}" class="m-${kind(g.cat)}"></i>`).join('')}</button><button type="button" class="rm" data-r="${n}" aria-label="${t.drop}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`; }).join(''); $$('.kl i').forEach((i) => { const g = by[i.dataset.id]; if (g.hang) i.style.backgroundImage = `url("/p/${g.id}-s.webp")`; else face(i, 'front', g.k, 92 / CROP.front[g.k][1], false); }); mem.set('zer-obrazy', kept); };
$('.keep').addEventListener('click', () => { const c = code(), i = kept.indexOf(c); if (i < 0) { kept = [c, ...kept].slice(0, 8); toast(t.keptOk); } else kept.splice(i, 1); shelf(); info(); const p = $('.panel'); if (i < 0 && !U.phone) p.scrollTo({ top: p.scrollHeight, behavior: calm ? 'auto' : 'smooth' }); });
$('.kl').addEventListener('click', (e) => { const o = e.target.closest('[data-c]'), r = e.target.closest('[data-r]'); if (o) { const { g, m } = parse(o.dataset.c); if (m !== mode) room(m); wear(KEY.map((k) => g[k] || '')); } if (r) { kept.splice(+r.dataset.r, 1); shelf(); info(); $('.keep').focus({ preventScroll: true }); } });
$('.share').addEventListener('click', async () => { const url = location.href; if (matchMedia('(hover: none)').matches && navigator.share) { try { await navigator.share({ title: document.title, url }); } catch { /* закрыли окно */ } return; } try { await navigator.clipboard.writeText(url); toast(t.shared); } catch { toast(url); } });
let taking = false; $('.takeall').addEventListener('click', () => { if (taking) return; taking = true; const ids = look().filter(Boolean); ids.forEach((id, i) => { const g = by[id], k = kind(g.cat), el = $('.s-' + k + ' .pc .face.on', hooks) || $(`.strip button[data-id="${id}"] i`); setTimeout(() => fly(el, () => put(id, mySize.get(g)), { cls: 'face on', ms: 760 }), calm ? 0 : i * 150); }); $('.takeall').textContent = t.took; setTimeout(() => { taking = false; $('.takeall').textContent = t.takeAll; }, 2400); });

// тянуть вещь в сторону
let drag = null; const shift = (k, d) => { const L = list[k], i = L.indexOf(now[k]); set(k, L[(i + d + L.length) % L.length], d); };
hooks.addEventListener('pointerdown', (e) => { const s = e.target.closest('.neck') ? slots.neck : slots[e.target.closest('.slot')?.dataset.s]; if (!s || e.button) return; drag = { s, x: e.clientX, y: e.clientY, on: false, id: e.pointerId }; });
addEventListener('pointermove', (e) => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x; if (!drag.on) { if (Math.abs(e.clientY - drag.y) > 10 && Math.abs(e.clientY - drag.y) > Math.abs(dx)) { drag = null; return; } if (Math.abs(dx) < 7) return; drag.on = true; stand.classList.add('drag'); } const p = drag.s.dx; drag.s.dx = clamp(dx, -W * .2, W * .2); drag.s.av -= (drag.s.dx - p) * .03; drag.d = dx; kick(); });
const up = () => { if (!drag) return; const g = drag; drag = null; stand.classList.remove('drag'); if (!g.on) return; if (Math.abs(g.d) > 44) { shift(g.s.k, g.d < 0 ? 1 : -1); $('.fh').classList.add('done'); } else kick(); if (g.s.k === 'neck') g.s.dx = 0; }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('open')) return drawer(false); const b = e.target.closest?.('.strip button'), d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!b || !d) return; const B = $$('button', b.parentNode).filter((x) => !x.hidden), n = B[B.indexOf(b) + d]; if (n) { e.preventDefault(); n.focus(); n.click(); } });

const wake = (on) => { if (!roll || drag?.on) return; if (on) { const g = by[now.belt], m = parseFloat($('.s-belt .face', hooks).style.height) / accBox(g).h; roll.open(m, H - railY(slots.belt.x) - (U.phone ? 16 : 72), Math.min(2.5, devicePixelRatio)); } else roll.close(); kick(); };
slots.belt.e.addEventListener('pointerenter', () => wake(true)); slots.belt.e.addEventListener('pointerleave', () => wake(false));
const tick = (ts) => {
  const dt = Math.min(3, (ts - last) / 16.667 || 1); last = ts; let live = false, v = 0;
  for (const k of KEY) { const s = slots[k]; if (!(drag?.s === s && drag.on)) s.dx += (0 - s.dx) * (calm ? 1 : 1 - .82 ** dt); if (calm) s.a = 0; else { s.av += (0 - s.a) * .05 * dt; s.av *= .9 ** dt; s.a += s.av * dt; } if (Math.abs(s.a) + Math.abs(s.av) * 4 + Math.abs(s.dx) > .03) live = true; v = Math.max(v, Math.abs(s.av)); const goal = s.x; s.cx = s.cx === undefined || calm ? goal : s.cx + (goal - s.cx) * (1 - .84 ** dt); if (Math.abs(goal - s.cx) > .2) live = true; const x = s.cx + s.dx; s.e.style.transform = `translate3d(${x.toFixed(2)}px,${(railY(x) - 2 * U.u).toFixed(2)}px,0)`; s.in.style.transform = `rotate(${s.a.toFixed(3)}deg)`; }
  if (roll?.step(dt)) live = true; stretch(v / 1.4); raf = live || drag ? requestAnimationFrame(tick) : 0; if (!raf) last = 0;
}, kick = () => { raf ||= requestAnimationFrame(tick); };

new ResizeObserver(() => { measure(); kick(); }).observe(stand); measure(); shelf(); wear(read()); addEventListener('hashchange', () => { if (location.hash.slice(1) !== code()) wear(read()); });
let began = false; const begin = () => { if (began) return; began = true; measure(); root.classList.remove('is-loading'); kick(); if (calm) return; KEY.forEach((k, i) => { const s = slots[k]; s.in.animate([{ translate: `0 ${-50 * U.u}px`, opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 700, delay: 100 + i * 110, easing: 'cubic-bezier(.2,.9,.3,1)', fill: 'backwards' }); setTimeout(() => { s.av += i % 2 ? -1.5 : 1.5; kick(); }, 420 + i * 110); }); };
const im = new Image(); im.src = SHEET.front; Promise.all([document.fonts.ready, im.decode().catch(() => {})]).then(begin); setTimeout(begin, 2500);
