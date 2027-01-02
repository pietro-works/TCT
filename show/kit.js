/* What every page here shares: small helpers, the colour plates, the pictures, and the way a card is set. */
'use strict';
const HOME = new URL('.', document.currentScript.src).href;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)'), wait = (ms) => new Promise((r) => setTimeout(r, ms));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, soft = (u) => { u = clamp(u); return u * u * u * (u * (u * 6 - 15) + 10); };
const follow = (last, now, ms) => 1 - Math.exp(-clamp(now - last, 0, 50) / ms);  // closes the same share of the gap per second on every screen
const onScreen = (el, fn, margin = '80px') => new IntersectionObserver(([e]) => fn(e.isIntersecting), { rootMargin: margin }).observe(el);
const PAD = 1427 / 607;  // the logo's proportion

/* the colour plate behind each room */
const plates = $$('#plates i'), hang = (name, ink) => { plates.forEach((p) => p.classList.toggle('on', p.dataset.p === name)); document.body.dataset.ink = ink; };
let onStage = !!$('#stage');
{
  const see = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { onStage = e.target.id === 'stage'; if (!onStage) hang(e.target.dataset.plate, e.target.dataset.ink); } }), { rootMargin: '-50% 0px -50% 0px' });
  $$('[data-plate]').forEach((s) => see.observe(s));
}

/* ── setting type on a card ──
   The same rules the studio uses: a 1080 canvas, fixed margins, and a headline that steps down three points at a time until it fits. */
const meter = document.body.appendChild(Object.assign(document.createElement('p'), { className: 'meter', ariaHidden: 'true' }));
const broke = (words, css) => {  // how the browser breaks these words, and where each one lands
  meter.style.cssText = `font:700 ${css.size}px/${css.lead} var(--sans);letter-spacing:-.012em;text-transform:uppercase;text-align:${css.align || 'left'};width:${css.width}px;text-wrap:${css.wrap || 'balance'}`;
  const inner = document.createElement('span'); inner.style.cssText = `display:inline-block;text-align:inherit;max-width:${css.ch ? `${css.ch}ch` : '100%'}`;
  words.forEach((w, i) => { if (i) inner.append(' '); const s = document.createElement('span'); s.style.display = 'inline-block'; s.textContent = w; inner.append(s); });
  meter.replaceChildren(inner); const spans = [...inner.children];
  return { h: inner.offsetHeight, w: Math.max(...spans.map((s) => s.offsetLeft + s.offsetWidth)), at: spans.map((s) => [s.offsetLeft, s.offsetTop + css.size * (css.lead - 1) / 2]), rows: spans.map((s) => Math.round(s.offsetTop / (css.size * css.lead))) };
};
const SIZE = { editorial: 78, centered: 78, statement: 95, document: 72 }, CH = { editorial: 17, centered: 18, statement: 15, document: 18 };
const setCard = (words, r, lay = 'editorial') => {
  const wide = soft((r - 1) / (16 / 9 - 1)), H = 1080 / r, px = mix(96, 64, wide), lh = mix(98, 75, wide), top = px + 28 + mix(48, 20, wide), foot = H - px - lh - mix(30, 18, wide) - mix(48, 20, wide);
  const align = lay === 'centered' ? 'center' : 'left', ch = CH[lay] + (wide > .5 ? 7 : 0); let size = SIZE[lay] + 6 * wide, b;
  for (;;) { b = broke(words, { size, lead: 1.02, width: 1080 - 2 * px, ch, align }); if (size <= 24 || (b.h <= foot - top && b.w <= 1081 - 2 * px)) break; size -= 3; }
  const y = lay === 'editorial' ? foot - b.h : lay === 'document' ? top : top + (foot - top - b.h) / 2;
  return { r, px, lh, size, lines: Math.max(...b.rows) + 1, rows: b.rows, tight: size <= 24, words: b.at.map(([x, t]) => [px + x, y + t - H, size]), logo: [lay === 'centered' ? 540 - (lh * PAD + 338) / 2 : px, -px - lh, lh * PAD], sig: lay === 'centered' ? 540 - (lh * PAD + 338) / 2 : px };  // heights count up from the bottom edge, so nothing slips while the format changes
};
const crop = (img, w, h, c, iw, ih) => {  // c: the point of the picture to hold on to, where in the frame it should sit, and the zoom
  const s = Math.max(w / iw, h / ih) * c.z, x = clamp(w * c.ax - c.px * iw * s, w - iw * s, 0), y = clamp(h * c.ay - c.py * ih * s, h - ih * s, 0);
  img.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
};
const put = (el, x, y, w, h, z = 0) => { el.style.width = `${w}px`; el.style.height = `${h}px`; el.style.transform = `translate3d(${x}px,${y}px,${z}px)`; };
const bend = (a, b, k, moved) => {  // one word on its way from a to b. A word that changes rows, or jumps along its own, fades across. The rest slide
  moved = moved || Math.abs(a[0] - b[0]) > 2.4 * Math.max(a[2], b[2]);
  const o = moved ? Math.abs(1 - 2 * k) ** .7 : 1; return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k), moved && k > 0 && k < 1 ? clamp(o * 1.6 - .6) : 1, moved ? (k < .5 ? a : b) : null];
};
const spell = (host, words) => { while (host.children.length > words.length) host.lastChild.remove(); words.forEach((w, i) => { const s = host.children[i] || host.appendChild(document.createElement('span')); if (s.textContent !== w) s.textContent = w; }); return [...host.children]; };

/* pictures the demos can use: where the person stands, so a crop can follow them */
const PICS = { stairs: { w: 2400, h: 1920, px: .598, py: .5, file: '1794236000785-3cities-18.webp', alt: 'the stairs', big: 2400 }, cloak: { w: 1800, h: 2400, px: .5, py: .24, file: '1794218627593-LAURA.webp', alt: 'the cloak', big: 1800 }, dusk: { w: 1920, h: 2400, px: .48, py: .5, file: '1794234393202-Rita.webp', alt: 'dusk', big: 1900 }, street: { w: 1800, h: 2400, px: .58, py: .5, file: '1794234305739-Sinjurina.webp', alt: 'the lit street', big: 1800 }, door: { w: 1600, h: 2133, px: .53, py: .42, file: '1782998395809-Nicole-Palazzo_result.webp', alt: 'the doorway', big: 1600 } };
const load = (n) => { const i = new Image(), p = PICS[n]; i.alt = ''; i.width = p.w; i.height = p.h; i.draggable = false; i.sizes = '(max-width:820px) 180vw, 1400px'; i.srcset = `${HOME}img/${n}-900.avif 900w, ${HOME}img/${n}-${n === 'stairs' ? 1600 : p.big}.avif ${n === 'stairs' ? 1600 : p.big}w`; i.src = `${HOME}img/${n}.webp`; i.style.width = `${p.w}px`; i.style.height = `${p.h}px`; return i; };

