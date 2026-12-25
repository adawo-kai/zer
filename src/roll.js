// Аксессуары оживают под курсором: галстук раскатывается шёлком, ремень падает пряжкой вниз и катится рулоном, бабочка летает
import { accBox, calm } from './shared.js';
const pics = {}, pic = (n) => (pics[n] ||= (() => { const i = new Image(); i.src = `/p/${n}.webp`; i.ok = i.decode().catch(() => {}); return i; })());
const smooth = (x) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
export const makeRoll = (g, host) => {
  const tie = g.cat === 'tie', face = host.querySelector('.face'), c = document.createElement('canvas'), x = c.getContext('2d'), sh = g.shape, b = accBox(g), names = tie ? ['', '-l', '-t'] : ['-a', '-b'];
  let p = 0, v = 0, q = 0, e = 0, a = 0, av = 0, on = false, t = 0, G = null, I = null, ready = false; c.className = 'roll'; host.prepend(c);
  const load = () => { if (I) return; I = names.map((n) => pic(g.id + n)); Promise.all(I.map((i) => i.ok)).then(() => { ready = true; }); };
  const setup = (s, room, dpr) => { const top = b.top * s, k = b.w * s / g.w, sw = (g.id === 'remen-kosa' ? .44 * b.h : .56 * b.w) * s, full = tie ? sh.T * k : sh.a[1] * sw / 200, L = Math.max(b.h * s, Math.min(full, room - top)); const R = (tie ? b.w * 1.5 : 0) * s + (tie ? 0 : sw * 2.6), H = L * 1.05 + 24 * s; G = { s, top, k, sw, L, R, H, rest: b.h * s, dpr }; c.width = Math.ceil(2 * R * dpr); c.height = Math.ceil(H * dpr); Object.assign(c.style, { width: 2 * R + 'px', height: H + 'px', left: -R + 'px', top: top + 'px' }); };
  const strip = (img, sx, sy, sw, sh_, dx, dy, dw, dh) => { if (sh_ > 0 && dh > 0) x.drawImage(img, sx, Math.max(0, sy), sw, Math.min(sh_, img.naturalHeight - Math.max(0, sy)), dx, dy, dw, dh); };
  // полотно ткани: рисуем полосками, чтобы по нему шла волна
  const cloth = (img, len, wpx, cx, amp, ph, dim) => { const f = img.naturalWidth / wpx, n = Math.max(1, Math.ceil(len / 3)), h = len / n, sy0 = img.naturalHeight - len * f; for (let i = 0; i < n; i++) { const y = i * h, d = y / Math.max(len, 1), w = e * d ** 1.15, off = amp * w * Math.sin(y / (G.L * .15) - t * 6.4 + ph), tw = 1 - .3 * w * (.5 + .5 * Math.sin(y / (G.L * .19) - t * 5.2 + ph)), W = wpx * tw; strip(img, 0, sy0 + y * f, img.naturalWidth, h * f + 1, cx - W / 2 + off, y, W, h + .7); const sd = dim + .3 * w * Math.max(0, Math.cos(y / (G.L * .15) - t * 6.4 + ph)); if (sd > .01) { x.globalCompositeOperation = 'source-atop'; x.fillStyle = `rgba(12,8,10,${sd.toFixed(3)})`; x.fillRect(cx - W / 2 + off - 1, y, W + 2, h + .7); x.globalCompositeOperation = 'source-over'; } } };
  const bend = (cx, w, h) => { const l = x.createLinearGradient(0, 0, 0, h); l.addColorStop(0, 'rgba(8,6,5,.5)'); l.addColorStop(1, 'rgba(8,6,5,0)'); x.globalCompositeOperation = 'source-atop'; x.fillStyle = l; x.fillRect(cx - w / 2, 0, w, h); x.globalCompositeOperation = 'source-over'; };
  // верх ремня скруглён: полотно перегибается через крюк
  const over = () => { const w = G.sw / 2, r = G.sw * .2; x.beginPath(); x.moveTo(-w, r); x.quadraticCurveTo(-w, 0, -w + r * 1.3, 0); x.lineTo(w - r * 1.3, 0); x.quadraticCurveTo(w, 0, w, r); x.lineTo(w * 2.4, r); x.lineTo(w * 2.4, G.H); x.lineTo(-w * 2.4, G.H); x.lineTo(-w * 2.4, r); x.closePath(); x.clip(); };
  const draw = () => {
    x.setTransform(G.dpr, 0, 0, G.dpr, 0, 0); x.clearRect(0, 0, 2 * G.R, G.H); x.translate(G.R, 0);
    if (tie) {
      const w = b.w * G.s, left = -b.hx * w, len = G.rest + (G.L - G.rest) * p, mid = left + w * .61, tl = Math.min(sh.TT * G.k, G.L * .82) * smooth((p - .1) / .8);
      if (tl > 2) cloth(I[2], tl, sh.tw * G.k, mid + w * .32 * smooth(p * 2), w * .2, 1.7, .1);
      const r = 1 - smooth(p * 1.7); if (r > .01) { const o = I[0], nw = o.naturalWidth, nh = o.naturalHeight; x.drawImage(o, 0, 0, nw * .3, nh * .23, left + w * .25 * (1 - r), 0, w * .3 * r + .5, G.rest * .23 * (.75 + .25 * r)); }
      cloth(I[1], len, (g.w + 80) * G.k, left + w / 2, w * .16, 0, 0);
    } else {
      const f = G.sw / 200, k = I[0].naturalWidth / sh.a[0], LA = G.L, LB = LA * sh.b[1] / sh.a[1], kb = I[1].naturalWidth / sh.b[0];
      if (q > .01) { const l = LB * q, cx = G.sw * .62, d = -cx * .55 * (1 - smooth(q * 3)); x.save(); x.rotate(a * .6); x.translate(cx + d, 0); over(); const bw = sh.b[0] * f, bx = -sh.b[2] * f, full = sh.b[1] * f, skip = full - LB; strip(I[1], 0, skip / f * kb, I[1].naturalWidth, l / f * kb, bx, 0, bw, l);
        if (q < .985) { const r = G.sw * (.09 + .4 * Math.sqrt(1 - q)), z = l; x.save(); x.beginPath(); x.roundRect(-G.sw * .52, z - r, G.sw * 1.04, 2 * r, Math.min(r * .5, G.sw * .12)); x.clip(); strip(I[1], 0, ((skip + l) / f + 40) * kb % (I[1].naturalHeight * .7), I[1].naturalWidth, 2 * r / f * kb, bx, z - r, bw, 2 * r); const m = x.createLinearGradient(0, z - r, 0, z + r); m.addColorStop(0, 'rgba(8,6,5,.55)'); m.addColorStop(.38, 'rgba(255,240,220,.16)'); m.addColorStop(1, 'rgba(8,6,5,.68)'); x.fillStyle = m; x.fillRect(-G.sw, z - r, G.sw * 2, 2 * r); x.restore(); } else x.globalAlpha = 1;
        bend(0, G.sw * 1.2, G.sw * .5); x.globalCompositeOperation = 'source-atop'; x.fillStyle = 'rgba(8,6,5,.14)'; x.fillRect(-G.sw, 0, G.sw * 2, l); x.restore(); x.globalCompositeOperation = 'source-over'; }
      const len = G.rest + (LA - G.rest) * p; x.save(); x.rotate(a); const s0 = g.id === 'remen-kosa' ? 0 : (.28 - b.hx) * b.w * G.s; x.translate(s0 + (-G.sw * .3 - s0) * smooth(p * 1.4), 0); over(); x.globalAlpha = smooth(p * 14); strip(I[0], 0, (sh.a[1] - len / f) * k, I[0].naturalWidth, len / f * k, -sh.a[2] * f, 0, sh.a[0] * f, len); x.globalAlpha = 1; x.restore();
    }
  };
  return {
    open(s, room, dpr) { load(); if (p < .01 || !G) setup(s, room, dpr); on = true; if (p < .3) { e = calm ? 0 : 1; v = 0; } return G.top + G.L; }, close() { on = false; }, get p() { return p; },
    step(dt) {
      if (!G || (!on && p === 0)) return false; if (!ready) return on; /* снимок ещё грузится: ждём, цикл не гасим */ const h = Math.min(dt, 3) / 60; t += h;
      if (calm) { p = q = on ? 1 : 0; e = a = 0; } else if (on) {
        if (tie) { v += (30 * (1 - p) - 7.6 * v) * h; p += v * h; e *= .982 ** dt; if (e < .012) e = 0; }
        else { v += 9 * h; p += v * h; if (p > 1) { p = 1; if (v > .5) av += .13 * v; v *= -.3; if (Math.abs(v) < .25) v = 0; } if (p > .35 || q > 0) q = Math.min(1, q + h * (1.2 + q * 1.1)); av += (-46 * a - 3.4 * av) * h; a += av * h; a = Math.max(-.05, Math.min(.05, a)); }
      } else { const r = Math.exp(-(tie ? 8 : 9) * h); p *= r; q *= Math.exp(-11 * h); a *= r; e = Math.max(e * r, Math.min(.35, p)); v = 0; if (p < .012) { p = q = a = av = e = 0; } }
      const live = p > 0; host.classList.toggle('rolling', live && (tie || p > .06)); if (live) draw(); else x.clearRect(-9999, 0, 19999, 9999); c.style.visibility = live ? 'visible' : 'hidden'; return live;
    },
  };
};
// бабочка: две половины снимка машут, как крылья, и делают круги у карточки
export const makeBow = (g, host) => {
  const face = host.querySelector('.face'), f = document.createElement('div'), [l, r] = ['l', 'r'].map((k) => { const i = document.createElement('i'); i.className = 'wg ' + k; f.append(i); return i; }); f.className = 'bf'; face.after(f); let p = 0, on = false, t = 0, s = 1;
  return { open(k) { s = k; on = !calm; f.style.cssText = `left:${face.style.left};top:${face.style.top};width:${face.style.width};height:${face.style.height}`; l.style.backgroundImage = r.style.backgroundImage = face.style.backgroundImage; if (p < .02) t = 0; return 0; }, close() { on = false; }, get p() { return p; },
    step(dt) { if (!on && !p) return false; const h = Math.min(dt, 3) / 60; t += h; p += ((on ? 1 : 0) - p) * (1 - Math.exp(-(on ? 4 : 6) * h)); if (!on && p < .008) p = 0; host.classList.toggle('flying', p > 0); const w = p * (4 + 70 * (.5 + .5 * Math.sin(t * 15))), y = -34 - 26 * Math.sin(t * 2.7) - 5 * Math.sin(t * 15), X = 74 * Math.sin(t * 1.35); f.style.transform = `translate(${(p * X * s).toFixed(1)}px,${(p * y * s).toFixed(1)}px) rotate(${(p * 13 * Math.cos(t * 1.35)).toFixed(2)}deg) scale(${1 - .12 * p})`; l.style.transform = `perspective(${420 * s}px) rotateY(${w.toFixed(1)}deg)`; r.style.transform = `perspective(${420 * s}px) rotateY(${(-w).toFixed(1)}deg)`; return p > 0; } };
};
