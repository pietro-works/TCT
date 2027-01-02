'use strict';
/* ── the stage ── */
{
  const LINE = 'A documentary archive of culture, craft & community across Malta', words = LINE.split(' ');
  const FORMS = [[4 / 5, '4 × 5', 'Feed, 1080 × 1350'], [1, '1 × 1', 'Square, 1080 × 1080'], [16 / 9, '16 × 9', 'Wide, 1080 × 608'], [9 / 16, '9 × 16', 'Story, 1080 × 1920'], [3 / 4, '3 × 4', 'Grid, 1080 × 1440']];
  const WHEN = [10.3, 10.95, 11.6, 12.25], LAST = 14.4;  // when each next format starts, and where the scroll ends
  const WALL = 'p10 p16 05 p20 p09 p34 p12 p01 07 p29 p23 p18 p19 22 p14 p31 p04 p17 27 p39 p25 10 08 p30 p28 34 02'.split(' ');
  const stage = $('#stage'), fix = $('#fix'), world = $('#world'), shot = $('#shot'), pic = $('img', shot), site = $('#site'), hooks = $('#hooks'), cface = $('#cface'), logo = $('#logo'), ring = $('#ring'), file = $('#file'), olds = $$('.old'), wall = $('#wall'), host = $('#words'), caps = $$('.cap'), parts = $$('#parts li'), form = $('#form'), role = $('#role'), press1 = $('#press');
  const shades = ['.s-open', '.s-site', '.s-card'].map((s) => $(s, shot)), spans = spell(host, words), tw = (T, a, b) => soft((T - a) / (b - a));
  const tiles = WALL.map((n) => Object.assign(new Image(), { alt: '', decoding: 'async' })); wall.append(...tiles);
  let W, H, P, E, R, L, hung = '';

  const plan = () => {
    W = fix.clientWidth; H = fix.clientHeight; P = W <= 820 || W / H < 1.05; E = parseFloat(getComputedStyle($('.say')).marginLeft) || 20;
    const room = W - 2 * E, sw0 = P ? 0 : Math.min(W * .61, H * 1.28, room - caps[0].offsetWidth - 64);  // the picture never comes closer than 64 to the words
    const box = (cx, cy, w, h) => ({ x: cx - w / 2, y: cy - h / 2, w, h }); R = { full: { x: 0, y: 0, w: W, h: H } };
    const cx = P ? W / 2 : W - E - sw0 / 2, cy = P ? H * .66 : H / 2, dw = P ? 430 : 1440; L = { cx, cy, dw };
    if (P) { const h = Math.min(H * .56, (W - 2 * E) * 1.25); R.site = box(cx, H - h / 2 - 28, h / 1.25, h); } else R.site = box(cx, cy, sw0, sw0 / 1.6);
    R.blow = P ? box(cx, H * .68, W * .54, W * .43) : box(cx, cy, R.site.w * .68, R.site.h * .68); L.bw = P ? 720 : dw;
    const fh = P ? H * .52 : H * .76, fw = fh * 640 / 900; R.file = box(P ? W / 2 - 14 : E + room * .697, P ? H * .71 : H * .53, fw, fh); L.fu = fw / 640;
    L.cards = FORMS.map(([r]) => { const bw = P ? room : room * .52, bh = P ? H * .5 : H * .82, w = Math.min(bw, bh * r); return box(P ? W / 2 : E + room * .707, P ? H * .71 : H / 2, w, w / r); });
    const cw = Math.max(W * .17, H * .25); L.cw = cw; L.gap = cw * .07; R.slot = box(W / 2, H * .47, cw, cw * 1.25);
    const lw = P ? W - 2 * E : Math.min(W * .58, H * 1.15, 1100); L.logo = [E, H - (P ? 86 : Math.max(24, Math.min(46, W * .034))) - lw / PAD, lw];
    /* the line, measured in its three homes */
    const sw = P ? 380 : 540, fs = P ? 42 : 56, at = broke(words, { size: fs, lead: .94, width: sw, wrap: 'wrap' }), sx = P ? 24 : 60, sy = P ? 250 : 360; L.inSite = at.at.map(([x, y]) => [sx + x, sy + y, fs]); L.siteRows = at.rows;
    Object.assign($('.h-line').style, { left: `calc(${sx}*var(--u))`, top: `calc(${sy}*var(--u))`, width: `calc(${at.w}*var(--u))`, height: `calc(${at.h}*var(--u))` });
    L.onSite = P ? [24, 26, 112] : [60, 29, 116]; Object.assign($('.h-logo').style, { left: `calc(${L.onSite[0]}*var(--u))`, top: `calc(${L.onSite[1]}*var(--u))`, width: `calc(${L.onSite[2]}*var(--u))`, height: `calc(${L.onSite[2] / PAD}*var(--u))` });
    const g = document.createElement('canvas').getContext('2d'); g.font = "400 21px 'Chivo Mono'"; const ch = g.measureText('0').width, rows = [['"A DOCUMENTARY ARCHIVE OF CULTURE,', 6, 13], ['CRAFT & COMMUNITY ACROSS MALTA"', 7, 14]];
    L.inFile = []; L.fileRows = []; rows.forEach(([t, col, row], n) => t.split(' ').forEach((w, i, all) => L.inFile.push([30 + (col + all.slice(0, i).join(' ').length + (i ? 1 : 0) + (w[0] === '"' ? 1 : 0)) * ch, 58 + 20 + row * 34.02 + 7.5, 18]) && L.fileRows.push(n)));
    L.set = FORMS.map(([r]) => setCard(words, r));
    tiles.forEach((t) => { t.style.width = `${cw}px`; t.style.height = `${cw * 1.25}px`; }); pic.style.width = '1200px'; pic.style.height = '960px';
    stage.dataset.far = '';
  };
  const between = (a, b, k) => ({ x: mix(a.x, b.x, k), y: mix(a.y, b.y, k), w: mix(a.w, b.w, k), h: mix(a.h, b.h, k) });
  const CROP = { open: { px: .6, py: .5, ax: .6, ay: .5, z: 1 }, edit: { px: .6, py: .5, ax: .7, ay: .46, z: 1.3 }, thumb: { px: .59, py: .5, ax: .5, ay: .5, z: 1.15 }, card: { px: .598, py: .5, ax: .6, ay: .42, z: 1.42 } };
  const mixCrop = (a, b, k) => ({ px: mix(a.px, b.px, k), py: mix(a.py, b.py, k), ax: mix(a.ax, b.ax, k), ay: mix(a.ay, b.ay, k), z: mix(a.z, b.z, k) });

  const draw = (T) => {
    const k1 = tw(T, .35, 1.5), kB = tw(T, 3.75, 4.55), kF = tw(T, 7.1, 8), kC = tw(T, 8.95, 9.95), kL = tw(T, 8.95, 9.5), kW = tw(T, 12.85, 13.75);
    let f = 0, kf = 0; WHEN.forEach((w, i) => { if (T > w) { f = i; kf = tw(T, w, w + .42); } }); const g = T > WHEN[0] ? f + 1 : 0;
    /* where the photograph is, and how it is framed */
    let r = between(R.full, R.site, k1); r = between(r, R.blow, kB); const u0 = L.fu, th = { x: R.file.x + 402 * u0, y: R.file.y + 290 * u0, w: 208 * u0, h: 150 * u0 }; r = between(r, th, kF);
    const cr = T > WHEN[0] ? between(L.cards[f], L.cards[g], kf) : L.cards[0]; r = between(r, cr, kC); r = between(r, R.slot, kW);
    let c = mixCrop(CROP.open, CROP.edit, tw(T, 3.15, 3.7)); c = mixCrop(c, CROP.thumb, kF); c = mixCrop(c, CROP.card, kC); crop(pic, r.w, r.h, c, 1200, 960);
    /* the page tips back and its layers part */
    const tip = kB * (1 - kF), lay = R.blow, flat = (lay.h * .83 + lay.w * .56) * .588, G = Math.max(40, (H * (P ? .54 : .84) - flat) / 4 / .81) * tip, sep = [0, 1, 2, 3].map((i) => tw(T, 4.25 + i * .5, 4.95 + i * .5)), sum = sep.reduce((a, b) => a + b, 0), z = [0, 1, 2, 3, 4].map((i) => G * (sep.slice(i).reduce((a, b) => a + b, 0) - sum / 2));
    const now = T < 4.3 || (T > 6.95 && !P) ? -1 : Math.min(4, Math.floor((T - 4.3) / .5)); z.forEach((v, i) => { z[i] = v + (4 - i) * .5; });
    world.style.transformOrigin = `${mix(mix(L.cx, W / 2, kW), W / 2, kW)}px ${mix(P ? H * .68 : L.cy, H / 2, kW)}px`;
    world.style.transform = `rotateX(${(54 * tip + 16 * kW).toFixed(3)}deg) rotateZ(${(-34 * tip - 7 * kW).toFixed(3)}deg) translate3d(0,${(-H * .05 * tw(T, 13.5, LAST)).toFixed(1)}px,0)`;
    put(shot, r.x, r.y, r.w, r.h, z[2]); shot.style.setProperty('--drop', (k1 * (.5 - .2 * kF)).toFixed(3));
    shades[0].style.opacity = 1 - k1; shades[1].style.opacity = tw(T, 2.75, 3.3) * (1 - kF); shades[2].style.opacity = kC * .92;
    /* the site around it */
    const page = between(between(R.full, R.site, k1), R.blow, kB), su = page.w / L.dw, out = 1 - tw(T, 7.1, 7.45);
    put(site, page.x, page.y, page.w, page.h, z[1]); site.style.setProperty('--u', `${su}px`); site.style.setProperty('--deck', 1 - tw(T, 2.75, 3.05)); site.style.opacity = tw(T, .95, 1.5) * out;
    put(hooks, page.x, page.y, page.w, page.h, z[0]); hooks.style.setProperty('--u', `${su}px`); hooks.style.opacity = tw(T, 2.72, 2.95) * out; hooks.style.setProperty('--rise', `${200 * (1 - tw(T, 2.75, 3.15))}%`); hooks.style.setProperty('--tags', tw(T, 4.1, 4.5)); hooks.style.setProperty('--pick', 1);
    const press = T > 1.95 && T < 2.72, n = 3 - Math.floor(clamp((T - 2) / .24, 0, 2.99)); ring.style.opacity = press ? tw(T, 1.95, 2.05) * (1 - tw(T, 2.66, 2.72)) : 0; if (press) { ring.firstChild.textContent = n; ring.style.setProperty('--u', `${su * (P ? 1.1 : 1.35)}px`); ring.style.transform = `translate3d(${page.x + (L.onSite[0] + L.onSite[2] / 2) * su}px,${page.y + (L.onSite[1] + L.onSite[2] / PAD / 2) * su}px,1px) translate(-50%,-50%)`; }
    /* the file and the copies behind it */
    const fr = between(page, R.file, kF), gone = tw(T, 8.95, 9.5), fu = fr.w / mix(900, 640, kF), seen = T > 3.75 && T < 9.6; $('.sheets').style.visibility = seen ? '' : 'hidden';
    if (seen) {
      put(file, fr.x, fr.y + gone * H * .25, fr.w, fr.h, z[3]); file.style.setProperty('--u', `${fu}px`); file.style.opacity = 1 - gone; file.style.setProperty('--lit', (.18 * tw(T, 7.8, 8.1)).toFixed(3));
      olds.forEach((o, i) => { const d = 4 - i, s = kF * tw(T, 7.5 + d * .08, 8.3 + d * .08); put(o, fr.x + d * 15 * L.fu * s, fr.y + gone * H * (.25 + d * .04) - d * 34 * L.fu * s, fr.w, fr.h, z[4] - d * (9 * tip + .4)); o.style.setProperty('--u', `${L.fu}px`); o.style.opacity = 1 - gone; });
    }
    /* the line flies from the page to the file to the card */
    const A = L.set[f], B = L.set[g], cu = r.w / 1080, quiet = tw(T, 7.75, 8) * (1 - tw(T, 8.95, 9.15));
    /* each flight carries the line as a block, and rebreaks it on the way */
    const block = (from, to, k, rowsA, rowsB, i) => {  // from, to: [x, y, scale, places]
      const turn = soft((k - .34) / .34), size = mix(from[2] * from[3][i][2], to[2] * to[3][i][2], k), rel = (p) => { const [w0] = p[3]; return [(p[3][i][0] - w0[0]) / w0[2], (p[3][i][1] - w0[1]) / w0[2]]; }, ra = rel(from), rb = rel(to), moved = rowsA[i] !== rowsB[i], e = bend([...ra, 1], [...rb, 1], turn, moved), at = e[4] || e;
      return [mix(from[0] + from[3][0][0] * from[2], to[0] + to[3][0][0] * to[2], k) + at[0] * size, mix(from[1] + from[3][0][1] * from[2], to[1] + to[3][0][1] * to[2], k) + at[1] * size, size, e[3]];
    };
    const onPage = [page.x, page.y, su, L.inSite], onFile = [R.file.x, R.file.y, L.fu, L.inFile];
    spans.forEach((s, i) => {
      const up = tw(T, 2.85 + i * .035, 3.2 + i * .035); let q;
      if (kC <= 0) q = block(onPage, onFile, kF, L.siteRows, L.fileRows, i);
      else if (kL < 1) q = block(onFile, [r.x, r.y + r.h, cu, A.words], kL, L.fileRows, A.rows, i);  // on the logo's clock, so the two never cross
      else { const [x, y, z, o, at] = bend(A.words[i], B.words[i], kf, A.rows[i] !== B.rows[i]), p = at || [x, y]; q = [r.x + p[0] * cu, r.y + r.h + p[1] * cu, z * cu, o]; }
      s.style.transform = `translate3d(${q[0].toFixed(2)}px,${(q[1] + 26 * (1 - up) * su).toFixed(2)}px,0) scale(${(q[2] / 100).toFixed(4)})`; s.style.opacity = up * (1 - quiet) * q[3];
    });
    host.style.transform = `translateZ(${z[1] + 1}px)`; $('#line-in-file').style.opacity = T < 8.5 ? tw(T, 7.75, 8) : 1 - tw(T, 8.95, 9.1) * .75;
    /* the logo signs everything */
    const o = L.logo, s1 = [page.x + L.onSite[0] * su, page.y + L.onSite[1] * su, L.onSite[2] * su], inFile = [R.file.x + 440 * L.fu, R.file.y + 812 * L.fu, 150 * L.fu], onCard = [0, 1, 2].map((j) => mix(A.logo[j], B.logo[j], kf) * cu + (j === 0 ? r.x : j === 1 ? r.y + r.h : 0)), lg = [0, 1, 2].map((j) => mix(mix(mix(o[j], s1[j], k1), inFile[j], kF), onCard[j], kL)), dip = 1 - .05 * (press ? tw(T, 1.95, 2.1) * (1 - tw(T, 2.6, 2.72)) : 0);
    logo.style.opacity = press ? 1 - .84 * tw(T, 1.95, 2.05) * (1 - tw(T, 2.62, 2.72)) : 1;
    logo.style.transform = `translate3d(${lg[0]}px,${lg[1]}px,${z[1] + 1}px) scale(${lg[2] / 1427 * dip})`;
    press1.style.visibility = T > 1.3 && T < 3.1 ? 'visible' : 'hidden'; { const a = 14, w = s1[2], h = w / PAD; put(press1, s1[0] - a, s1[1] - a, w + 2 * a, Math.max(44, h + 2 * a)); }
    /* card furniture */
    put(cface, r.x, r.y, r.w, r.h, 1.3); cface.style.setProperty('--u', `${cu}px`); cface.style.setProperty('--px', `${mix(A.px, B.px, kf) * cu}px`); cface.style.setProperty('--lh', `${mix(A.lh, B.lh, kf) * cu}px`); cface.style.opacity = tw(T, 9.6, 10);
    /* the wall */
    wall.style.visibility = T > 12.8 ? 'visible' : 'hidden';
    if (T > 12.4 && !wall.dataset.on) { wall.dataset.on = 1; tiles.forEach((t, i) => { t.src = `show/img/card-${WALL[i]}-${L.cw * devicePixelRatio > 420 ? 760 : 380}.avif`; }); }
    if (T > 12.8) tiles.forEach((t, i) => { const j = i < 10 ? i : i + 1, col = j % 7 - 3, row = Math.floor(j / 7) - 1, d = Math.hypot(col, row * 1.2), k = tw(T, 12.85 + d * .05, 13.6 + d * .05), far = mix(1.9, 1, k); t.style.transform = `translate3d(${R.slot.x + col * (L.cw + L.gap) * far}px,${R.slot.y + (row * (L.cw * 1.25 + L.gap) + (Math.abs(col) % 2 ? L.cw * .3 : 0)) * far}px,${-400 * (1 - k)}px)`; t.style.opacity = k; });
    /* words beside the stage */
    caps.forEach((e) => { const a = +e.dataset.in, b = +e.dataset.out, v = tw(T, a, a + .4) * (1 - tw(T, b - .35, b)); e.style.opacity = v; e.classList.toggle('off', v <= .01); });
    parts.forEach((e, i) => e.classList.toggle('hot', i === now)); parts[0].parentNode.classList.toggle('rest', now < 0); role.style.opacity = 1 - tw(T, .3, .7); role.style.visibility = T > .75 ? 'hidden' : '';
    const w = FORMS[kf > .5 ? g : f]; if (form.dataset.f !== w[1]) { form.dataset.f = w[1]; form.children[0].textContent = w[1]; form.children[1].textContent = w[2]; }
    const plate = T < 3.95 ? 'canvas' : T < 7.15 ? 'amber' : T < 8.98 ? 'bone' : T < 12.95 ? 'red' : 'none'; if (onStage && hung !== plate) { hung = plate; hang(plate, 'paper'); } if (!onStage) hung = '';
  };

  const STOPS = [0, 1.9, 3.72, 7, 8.6, 10.1, 11, 11.65, 12.3, LAST]; let at = 0, live = false, last = 0, done = NaN;
  const aim = () => { const r = stage.getBoundingClientRect(), t = clamp(-r.top / (r.height - H)) * LAST; return calm.matches ? STOPS.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a)) : t; };
  const step = (now) => { if (!live) return; const t = aim(); at += (t - at) * (calm.matches ? 1 : follow(last, now, 120)); last = now; if (Math.abs(t - at) < .0006) at = t; if (at !== done) { draw(at); done = at; } requestAnimationFrame(step); };
  const again = () => { plan(); done = NaN; draw(at); };
  again(); document.fonts.load("700 40px Chivo").then(() => document.fonts.ready).then(again);
  let soon = 0; new ResizeObserver(() => { clearTimeout(soon); soon = setTimeout(again, 60); }).observe(fix);
  onScreen(stage, (on) => { if (on && !live) { live = true; last = performance.now(); at = aim(); step(last); } live = on; });
  /* hold the logo here and the scene plays: the countdown runs while you press, and the editor opens */
  {
    let raf = 0, t0 = 0, from = 0, down = false; const reach = (T) => scrollTo({ top: stage.getBoundingClientRect().top + scrollY + T / LAST * (stage.offsetHeight - H), behavior: 'instant' });
    const run = (now) => { const t = (now - t0) / 1000; let T; if (t < .25) T = mix(from, 1.97, soft(t / .25)); else if (t < 1.95) T = mix(1.97, 2.72, (t - .25) / 1.7); else T = mix(2.72, 3.66, soft((t - 1.95) / 1.1)); if (!down && t < 1.95) { raf = 0; reach(1.9); return; } reach(T); raf = t < 3.05 ? requestAnimationFrame(run) : 0; };
    const begin = () => { if (raf) return; if (calm.matches) { reach(3.72); return; } down = true; from = Math.min(at, 1.97); t0 = performance.now(); raf = requestAnimationFrame(run); }, end = () => { down = false; };
    press1.addEventListener('pointerdown', (e) => { if (e.button) return; press1.setPointerCapture(e.pointerId); begin(); }); ['pointerup', 'pointercancel'].forEach((n) => press1.addEventListener(n, end)); press1.addEventListener('contextmenu', (e) => e.preventDefault());
    press1.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); begin(); } });
  }
  window.stageAt = (T) => { live = false; at = T; draw(T); };  // one frame, for stills and films
  window.stageEnd = LAST;
}

/* ── open it yourself: hold, type, move the picture, save, go back ── */
{
  const cms = $('#cms'), page = $('#page'), view = $('#view'), hold = $('#hold'), ring = $('.ring', hold), line = $('#line'), zoom = $('#zoom input'), bgs = $('#bgs'), json = $('#json'), past = $('#past'), toast = $('#toast'), bar = { older: $('#older'), newer: $('#newer'), save: $('#save'), leave: $('#leave'), when: $('#when') };
  const clock = (d) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  let now = { line: 'A documentary archive of culture, craft & community across Malta', pic: 'stairs', px: .6, py: .5, z: 1.15 }, live = { ...now }, copies = [], idx = 0, when = new Date(), dirty = false, draft = null, open = false, shown = '', wide = 0, high = 0, hush = 0;
  const say = (t, stay) => { toast.textContent = t; toast.classList.add('on'); clearTimeout(hush); hush = stay ? 0 : setTimeout(() => toast.classList.remove('on'), 1900); }, quiet = () => { if (!hush) toast.classList.remove('on'); };
  const frame = () => { const img = view.lastChild, p = PICS[now.pic]; if (img && wide) crop(img, wide, high, { px: now.px, py: now.py, ax: wide > high ? .68 : .6, ay: .5, z: now.z }, p.w, p.h); };
  const paint = (type = true) => {
    if (shown !== now.pic) { shown = now.pic; const i = load(now.pic); i.style.opacity = view.children.length ? 0 : 1; view.append(i); i.decode().catch(() => 0).then(() => { i.style.opacity = 1; setTimeout(() => { while (view.children.length > 1 && view.lastChild === i) view.firstChild.remove(); }, 950); }); $$('button', bgs).forEach((b) => b.setAttribute('aria-pressed', b.value === now.pic)); }
    frame(); if (type && line.textContent !== now.line) line.textContent = now.line; zoom.value = now.z; write();
  };
  const keep = {}, write = () => {
    line.style.setProperty('--fit', Math.min(1, Math.sqrt(72 / Math.max(1, now.line.length))).toFixed(3));  // the same shape the real file has
    const esc = (t) => JSON.stringify(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'), n = (v) => Math.round(v * 100), bits = { line: esc(now.line.toUpperCase()), src: esc(`photos/uploaded/${PICS[now.pic].file}`), x: n(now.px), y: n(now.py), z: now.z.toFixed(2) }, v = (k) => { const same = keep[k] === undefined || keep[k] === bits[k]; keep[k] = bits[k]; return same ? bits[k] : `<mark>${bits[k]}</mark>`; };
    json.innerHTML = `{\n  <u>"updated"</u>: "${(idx ? copies[copies.length - idx].when : when).toISOString().slice(0, 19)}Z",\n  <u>"texts"</u>: {\n    <u>"home:home-h1"</u>: ${v('line')}\n  },\n  <u>"backgrounds"</u>: {\n    <u>"home:home"</u>: {\n      <u>"src"</u>: ${v('src')},\n      <u>"posX"</u>: ${v('x')}, <u>"posY"</u>: ${v('y')},\n      <u>"scale"</u>: ${v('z')}\n    }\n  }\n}`;
    $('#kb').textContent = `${new Blob([json.textContent]).size} bytes`; cms.classList.toggle('dirty', dirty);
    bar.when.innerHTML = `<b>${idx ? 'Earlier' : dirty ? 'Not saved' : 'Live'}</b>${clock(idx ? copies[copies.length - idx].when : when)}`; bar.older.disabled = idx >= copies.length; bar.newer.disabled = !idx; bar.save.disabled = !dirty && !idx;
  };
  const list = () => { past.replaceChildren(...[...copies.map((c, i) => [clock(c.when), copies.length - i]).reverse()].reduce((a, [t, i]) => { const li = document.createElement('li'), b = document.createElement('button'); b.innerHTML = `<span>${t}</span><span>${i === idx ? 'on screen' : 'look'}</span>`; b.setAttribute('aria-current', i === idx); b.onclick = () => go(i); li.append(b); a.push(li); return a; }, [])); if (!copies.length) past.innerHTML = '<li><button disabled>Empty until you save</button></li>'; };
  const go = (i) => { if (dirty) draft = { ...now }; idx = clamp(i, 0, copies.length); now = { ...(idx ? copies[copies.length - idx].state : draft || live) }; dirty = !idx && !!draft; quiet(); paint(); list(); };  // looking back never costs you what you typed
  const touch = () => { dirty = true; draft = null; if (idx) { idx = 0; list(); } quiet(); write(); };
  const save = () => { if (!dirty && !idx) return; copies.push({ when, state: live }); live = { ...now }; when = new Date(); dirty = false; draft = null; idx = 0; write(); list(); say('Saved. The version before it went to history.'); };
  const edit = (on, hand) => { open = on; cms.classList.toggle('open', on); line.contentEditable = on ? 'plaintext-only' : 'false'; if (on && line.contentEditable !== 'plaintext-only') line.contentEditable = 'true'; if (on) { if (draft) { now = { ...draft }; dirty = true; paint(); } say(draft ? 'Your unsaved change is still here.' : 'You’re in. Type, drag the picture, save.', !draft); list(); if (hand) line.focus({ preventScroll: true }); } else { if (dirty) draft = { ...now }; quiet(); if (dirty || idx) { idx = 0; dirty = false; now = { ...live }; paint(); list(); } } };
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { edit(false); hold.focus({ preventScroll: true }); } });
  /* hold: three, two, one */
  let t0 = 0, raf = 0; const LONG = 1700, stop = () => { if (raf && performance.now() - t0 < LONG && performance.now() - t0 > 30) say('Keep holding'); cancelAnimationFrame(raf); raf = 0; ring.classList.remove('on'); };
  const tick = () => { const u = (performance.now() - t0) / LONG; if (u >= 1) { raf = 0; ring.classList.remove('on'); edit(!open); return; } ring.firstChild.textContent = 3 - Math.floor(u * 3); raf = requestAnimationFrame(tick); };
  hold.addEventListener('pointerdown', (e) => { if (e.button) return; hold.setPointerCapture(e.pointerId); t0 = performance.now(); ring.classList.add('on'); tick(); }); ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((n) => hold.addEventListener(n, stop)); hold.addEventListener('contextmenu', (e) => e.preventDefault());
  hold.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); edit(!open, true); } });
  line.addEventListener('beforeinput', (e) => { if (/^insert/.test(e.inputType) && line.textContent.length + (e.data || '').length - String(getSelection()).length > 140) { e.preventDefault(); say('140 characters is the limit here.'); } });
  line.addEventListener('input', () => { now.line = line.textContent.replace(/\s+/g, ' ').slice(0, 140); touch(); }); line.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); line.blur(); } });
  line.addEventListener('paste', (e) => { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text/plain').replace(/\s+/g, ' ').slice(0, Math.max(0, 140 - line.textContent.length + String(getSelection()).length))); });
  zoom.addEventListener('input', () => { now.z = +zoom.value; frame(); touch(); });
  Object.keys(PICS).slice(0, 4).forEach((n) => { const b = document.createElement('button'); b.value = n; b.setAttribute('aria-label', `Use ${PICS[n].alt}`); b.style.backgroundImage = `url(show/img/${n}-900.avif)`; b.style.backgroundPosition = `${PICS[n].px * 100}% ${PICS[n].py * 100}%`; b.onclick = () => { Object.assign(now, { pic: n, px: PICS[n].px, py: PICS[n].py, z: 1.05 }); touch(); paint(); }; $('#zoom').before(b); });
  let grab = null; view.addEventListener('pointerdown', (e) => { if (!open || e.button) return; grab = [e.clientX, e.clientY, now.px, now.py]; view.setPointerCapture(e.pointerId); });
  line.addEventListener('pointermove', (e) => { if (!open || e.pointerType !== 'touch' || document.activeElement === line || grab) return; grab = [e.clientX, e.clientY, now.px, now.py]; line.releasePointerCapture(e.pointerId); view.setPointerCapture(e.pointerId); });  // a finger that slides over the words still moves the picture
  view.addEventListener('pointermove', (e) => { if (!grab) return; const p = PICS[now.pic], s = Math.max(wide / p.w, high / p.h) * now.z; now.px = clamp(grab[2] - (e.clientX - grab[0]) / (p.w * s)); now.py = clamp(grab[3] - (e.clientY - grab[1]) / (p.h * s)); frame(); touch(); }); ['pointerup', 'pointercancel'].forEach((n) => view.addEventListener(n, () => { grab = null; }));
  bar.save.onclick = save; bar.leave.onclick = () => { edit(false); hold.focus({ preventScroll: true }); }; bar.older.onclick = () => go(idx + 1); bar.newer.onclick = () => go(idx - 1);
  new ResizeObserver(([e]) => { wide = e.contentRect.width; high = e.contentRect.height; frame(); }).observe(page); write(); list();
  new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { o.disconnect(); paint(); } }, { rootMargin: '60% 0px' }).observe(page);
}

/* ── now write a card: type, drag the corner, change the ground and the layout ── */
{
  const well = $('#well'), frame = $('#frame'), view = $('.view', frame), face = $('.face', frame), logo = $('.logo', frame), host = $('.words', frame), grip = $('#grip'), text = $('#text'), gauge = $('#gauge'), shade = $('.shade', frame);
  const FORMS = [[4 / 5, '4:5', 'Feed'], [1, '1:1', 'Square'], [3 / 4, '3:4', 'Grid'], [9 / 16, '9:16', 'Story'], [16 / 9, '16:9', 'Wide']], LAYS = ['editorial', 'centered', 'statement', 'document'];
  const GROUNDS = { dusk: 0, cloak: 0, street: 0, stairs: 0, ember: 'linear-gradient(150deg,#C9BFA6 0%,#B85A39 46%,#8A2414 100%)', deep: 'radial-gradient(120% 120% at 50% 30%,#9E2A14 0%,#7C2113 48%,#5C1608 100%)', oxblood: 'linear-gradient(160deg,#5C1608 0%,#3F0E04 100%)', limestone: 'radial-gradient(120% 120% at 50% 24%,#F2EAD8 0%,#E7DECC 55%,#D8CCB2 100%)', sand: 'linear-gradient(155deg,#D8CDB0 0%,#C9BFA6 52%,#B7A988 100%)' };
  let form = 0, r = FORMS[0][0], at = r, lay = LAYS[0], ground = 'dusk', words = [], spans = [], spots = [], want = null, img = null, run = 0, last = 0, drag = false;
  const say = (t) => t.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const size = () => { const W = well.clientWidth - 44, H = well.clientHeight - 30, w = Math.min(W, H * at); return [w, w / at]; };
  const aim = () => { want = setCard(words.length ? words : ['…'], at, lay); gauge.textContent = want.tight ? 'Too long. Cut a word.' : `${Math.round(want.size)} px on a 1080 canvas, ${want.lines} ${want.lines === 1 ? 'line' : 'lines'}${text.value.length > 99 ? `. ${text.value.length} of 120 characters` : ''}`; };
  const draw = (jump, f = 1) => {
    const [w, h] = size(), u = w / 1080; frame.style.width = `${w}px`; frame.style.height = `${h}px`; face.style.setProperty('--u', `${u}px`); face.style.setProperty('--px', `${want.px * u}px`); face.style.setProperty('--lh', `${want.lh * u}px`); face.style.setProperty('--sr', `${want.sig * u}px`); face.classList.toggle('mid', lay === 'centered');
    if (img) { const p = PICS[ground]; crop(img, w, h, { px: p.px, py: p.py, ax: .5, ay: lay === 'editorial' ? .36 : .5, z: 1.04 }, p.w, p.h); }
    let far = 0; spans.forEach((s, i) => { const t = [...want.words[i], 1]; if (!spots[i]) { spots[i] = [...t]; spots[i][3] = 0; } const c = spots[i]; t.forEach((v, k) => { const d = v - c[k]; c[k] += d * (jump ? 1 : f); far = Math.max(far, Math.abs(d) * (k === 3 ? 20 : 1)); }); s.style.transform = `translate3d(${c[0] * u}px,${h + c[1] * u}px,0) scale(${c[2] * u / 100})`; s.style.opacity = c[3]; });
    const g = spots.mark || (spots.mark = [...want.logo]); want.logo.forEach((v, k) => { const d = v - g[k]; g[k] += d * (jump ? 1 : f); far = Math.max(far, Math.abs(d)); }); logo.style.transform = `translate3d(${g[0] * u}px,${h + g[1] * u}px,0) scale(${g[2] * u / 1427})`; return far;
  };
  const step = (now) => { const f = follow(last, now, 105); last = now; const d = r - at; at = Math.abs(d) < .0006 ? r : at + d * (drag ? 1 - (1 - f) ** 2 : f); if (d) aim(); run = draw(false, f) > .4 || at !== r ? requestAnimationFrame(step) : 0; if (!run) draw(true); };
  const go = () => { aim(); if (calm.matches) { at = r; aim(); draw(true); return; } if (!run) { last = performance.now(); run = requestAnimationFrame(step); } };
  const type = () => { const before = spans.length; words = say(text.value); spans = spell(host, words.length ? words : ['…']); spots.length = Math.min(before, spans.length, spots.length); go(); };
  const wear = (n) => { ground = n; const photo = !GROUNDS[n]; let el; if (photo) { img = el = load(n); el.style.transition = 'none'; const box = document.createElement('div'); box.append(el); el = box; } else { img = null; el = document.createElement('div'); el.style.background = GROUNDS[n]; } el.className = 'fill'; view.append(el); setTimeout(() => { while (view.children.length > 1 && view.lastChild === el) view.firstChild.remove(); }, 900); shade.classList.toggle('on', photo); frame.classList.toggle('dark', n === 'limestone' || n === 'sand'); go(); };
  const shape = (i) => { form = i; [r] = FORMS[i]; const c = $$('.forms input')[i]; if (c) c.checked = true; grip.setAttribute('aria-label', `${FORMS[i][1]}, ${FORMS[i][2]}. Drag to change the format, or use the arrow keys`); go(); };
  const opts = (sel, name, items, make, pick) => { const box = document.createElement('div'); box.className = 'opts'; items.forEach((v, i) => { const l = document.createElement('label'), c = document.createElement('input'); c.type = 'radio'; c.name = name; c.checked = !i; c.addEventListener('change', () => pick(v, i)); l.append(c); make(l, v, c); box.append(l); }); $(sel).append(box); };
  opts('.forms', 'form', FORMS, (l, [q, n, t]) => { const b = document.createElement('i'), k = 34 / Math.sqrt(q); b.style.cssText = `width:${Math.round(k * q)}px;height:${Math.round(k)}px`; l.append(b, n); l.title = t; }, (v, i) => shape(i));
  opts('.grounds', 'ground', Object.keys(GROUNDS), (l, n, c) => { l.style.backgroundImage = GROUNDS[n] || `url(show/img/${n}-900.avif)`; if (!GROUNDS[n]) l.style.backgroundPosition = `${PICS[n].px * 100}% ${PICS[n].py * 100}%`; c.setAttribute('aria-label', GROUNDS[n] ? n : `Photograph, ${PICS[n].alt}`); }, (n) => wear(n));
  opts('.lays', 'lay', LAYS, (l, n) => l.append(n[0].toUpperCase() + n.slice(1)), (n) => { lay = n; go(); });
  text.addEventListener('input', type); text.addEventListener('keydown', (e) => { if (e.key === 'Enter') e.preventDefault(); });
  grip.addEventListener('pointerdown', (e) => { if (e.button) return; grip.setPointerCapture(e.pointerId); drag = true; e.preventDefault(); grip.focus({ preventScroll: true }); });
  grip.addEventListener('pointermove', (e) => { if (!drag) return; const b = well.getBoundingClientRect(); r = clamp(Math.abs(e.clientX - b.left - b.width / 2) / Math.max(20, Math.abs(e.clientY - b.top - b.height / 2)), 9 / 16, 16 / 9); go(); });
  ['pointerup', 'pointercancel'].forEach((n) => grip.addEventListener(n, () => { if (!drag) return; drag = false; shape(FORMS.reduce((a, [q], i) => (Math.abs(Math.log(q / r)) < Math.abs(Math.log(FORMS[a][0] / r)) ? i : a), 0)); }));
  grip.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); shape((form + d + FORMS.length) % FORMS.length); } });
  const start = () => { type(); aim(); draw(true); }; words = say(text.value); start(); document.fonts.ready.then(() => { start(); new ResizeObserver(() => { aim(); draw(true); }).observe(well); });
  new IntersectionObserver((es, o) => { if (es.some((e) => e.isIntersecting)) { o.disconnect(); wear('dusk'); } }, { rootMargin: '60% 0px' }).observe(well);
}

/* ── the two films: they play while they are on screen, and the button stops them ── */
$$('.film').forEach((host) => {
  const n = host.dataset.film, name = host.dataset.name, v = document.createElement('video'), b = document.createElement('button'); let held = calm.matches, near = false;
  Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none', poster: `show/img/film-${n}.webp` }); v.width = 1920; v.height = 1200; v.setAttribute('aria-label', host.dataset.says);
  [['-av1', 'video/mp4; codecs="av01.0.09M.10"'], ['-hevc', 'video/mp4; codecs="hvc1.1.6.L123.B0"'], ['', 'video/mp4']].forEach(([x, type]) => v.append(Object.assign(document.createElement('source'), { src: `show/video/${n}${x}.mp4`, type })));
  b.type = 'button'; b.className = 'pause'; const sync = () => { b.classList.toggle('held', held); b.setAttribute('aria-label', `${held ? 'Play' : 'Pause'} the ${name} film`); if (!held && near) v.play().catch(() => { held = true; sync(); }); else v.pause(); };
  b.onclick = () => { held = !held; sync(); }; host.append(v, b); sync(); onScreen(host, (on) => { near = on; sync(); }, '0px');
});
