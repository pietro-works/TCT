/* One card that turns into each rule in turn: colour, the two modes, type, margins, depth, movement. */
'use strict';
const RULES = ['rest', 'colour', 'modes', 'type', 'margins', 'depth', 'motion'];
const specimen = (host) => {
  const SHOT = 'stairs', WORDS = 'Every place has a memory. We photograph it before it changes.'.split(' ');
  const INKS = [['Paper', '#F4ECDC', 1.5], ['Limestone', '#E7DECC', 1.1], ['Sand', '#C9BFA6', .8], ['Oxide red', '#9E2A14', .62], ['Deep red', '#7C2113', 1], ['Ink', '#241F18', 1.5]];
  const face = `<span class="c-eye">Places in Malta</span><p class="words"></p><i class="hair"></i><img class="logo" src="${HOME}img/logo.webp" width="1427" height="607" alt=""><span class="c-sig">timecapsuletapes.com</span>`, tag = (t) => `<b class="tag">${t}</b>`;
  host.classList.add('sp'); host.innerHTML = `<div class="sp-card">
    <div class="ly l-canvas">${tag('Canvas')}</div><div class="ly l-photo"><div class="clip"><i></i></div>${tag('Photograph')}</div><div class="ly l-scrim">${tag('Scrim')}</div><div class="ly l-grain"><i></i>${tag('Grain')}</div><div class="ly l-vig">${tag('Vignette')}</div>
    <div class="ly l-words sp-face">${face}${tag('Words')}</div><div class="ly l-stone sp-face">${face}</div>
    <div class="ly l-type"></div><div class="ly l-dims"><i class="d l"><b></b></i><i class="d r"><b></b></i><i class="d t"><b></b></i><i class="d b"><b></b></i><i class="d s"><b></b></i></div>
    <div class="ly l-inks">${INKS.map(([n, h]) => `<button type="button" style="background:${h}" value="${h}"><span>${n}</span><span>${h}</span></button>`).join('')}</div>
    <div class="ly l-curve"><svg viewBox="-4 -4 108 108" preserveAspectRatio="none" aria-hidden="true"><path class="lin" d="M0 100L100 0"/><path class="cur" d="M0 100C22 35 18 0 100 0"/></svg><i class="dot"><i></i></i><div class="run"><img src="${HOME}img/logo.webp" alt=""></div><code>cubic-bezier(.22, .65, .18, 1)</code></div>
    <input class="split" type="range" min="0" max="100" value="50" aria-label="How much of the card is limestone"></div>`;
  const card = $('.sp-card', host), faces = $$('.sp-face', host), lines = $('.l-type', host), split = $('.split', host), dims = $$('.d b', host), img = load(SHOT); $('.clip', host).prepend(img); faces.forEach((f) => spell($('.words', f), WORDS));
  $$('.l-inks button', host).forEach((b, i) => { b.style.setProperty('--g', INKS[i][2]); b.style.setProperty('--i', i); if (i < 3) b.classList.add('pale'); b.onclick = async () => { try { await navigator.clipboard.writeText(b.value); b.lastChild.textContent = 'Copied'; } catch { b.lastChild.textContent = b.value; } setTimeout(() => { b.lastChild.textContent = b.value; }, 1100); }; });
  let rule = 'rest', r = 4 / 5, at = r, run = 0, last = 0, flip = 0, seen = false;
  const draw = () => {
    const W = host.clientWidth, H = host.clientHeight, w = Math.min(W, H * at), h = w / at, u = w / 1080, c = setCard(WORDS, at), P = PICS[SHOT], side = soft((at - .8) / .97);
    card.style.width = `${w}px`; card.style.height = `${h}px`; for (const [k, v] of [['--u', u], ['--px', c.px * u], ['--lh', c.lh * u]]) card.style.setProperty(k, `${v}px`);
    crop(img, w, h, { px: P.px, py: P.py, ax: mix(.6, .8, side), ay: mix(.4, .5, side), z: mix(1.04, 1.45, side) }, P.w, P.h);
    faces.forEach((f) => { [...$('.words', f).children].forEach((s, i) => { const [x, y, z] = c.words[i]; s.style.transform = `translate3d(${x * u}px,${h + y * u}px,0) scale(${z * u / 100})`; }); $('.logo', f).style.transform = `translate3d(${c.logo[0] * u}px,${h + c.logo[1] * u}px,0) scale(${c.logo[2] * u / 1427})`; });
    [c.px, c.px, c.px, c.px, c.lh].forEach((v, i) => { dims[i].textContent = Math.round(v); });
    if (rule === 'type') { const rows = {}; $$('.words span', faces[0]).forEach((s, i) => { const k = c.rows[i], [x, y, z] = c.words[i], e = x + s.offsetWidth * z / 100; (rows[k] ||= { x, y, e }).e = Math.max(rows[k].e, e); });
      lines.innerHTML = Object.values(rows).map((o, i) => `<i style="left:${o.x * u}px;top:${h + o.y * u}px;width:${(o.e - o.x) * u}px;height:${c.size * u}px;--i:${i}"></i>`).join('') + `<b class="tag a" style="top:${h + (c.words[0][1] - 30) * u}px">Chivo 700, ${Math.round(c.size)} px, line 1.02</b><b class="tag b">Chivo Mono 500, 23 px, spaced .26 em</b>`; }
  };
  const step = (t) => { const f = follow(last, t, 130); last = t; at = Math.abs(r - at) < .001 ? r : at + (r - at) * f; draw(); run = at === r ? 0 : requestAnimationFrame(step); };
  const shape = (v) => { r = v; if (calm.matches) { at = r; draw(); } else if (!run && at !== r) { last = performance.now(); run = requestAnimationFrame(step); } };
  const rock = () => { clearTimeout(flip); if (rule !== 'margins' || !seen || calm.matches) return; flip = setTimeout(() => { shape(r > 1 ? 4 / 5 : 16 / 9); rock(); }, 2600); };
  const show = (n) => { if (n === rule && host.dataset.rule) return; rule = n; host.dataset.rule = n; split.disabled = n !== 'modes'; split.value = 50; card.style.setProperty('--split', n === 'modes' ? '50%' : '0%'); $$('.l-inks button', host).forEach((b) => { b.tabIndex = n === 'colour' ? 0 : -1; }); shape(4 / 5); draw(); rock(); };
  split.addEventListener('input', () => { card.style.setProperty('--split', `${split.value}%`); card.classList.add('held'); }); split.addEventListener('change', () => card.classList.remove('held'));
  onScreen(host, (on) => { seen = on; host.classList.toggle('seen', on); rock(); }, '0px'); new ResizeObserver(() => draw()).observe(host); document.fonts.ready.then(draw); show('rest');
  return { show, shape, get rule() { return rule; } };
};

/* on the showcase: the same card, with its rules as a list. It walks through them until somebody picks one. */
{
  const book = $('#rulebook');
  if (book) {
    const SAY = { colour: ['Colour', 'Words are paper or ink, never pure white or black. Press a colour to copy it.'], modes: ['Two modes', 'Paper on photographs, ink on limestone. Drag the edge.'], type: ['Type', 'Chivo speaks in capitals. Chivo Mono labels things.'], margins: ['Margins', '96 on a 1080 card, 64 when it goes wide.'], depth: ['Depth', 'Six layers and no hard shadow. The grain does most of it.'], motion: ['Movement', 'Everything slows into place along one curve.'] };
    const list = document.createElement('div'), host = document.createElement('div'); list.className = 'picks'; book.append(list, host); const sp = specimen(host), names = Object.keys(SAY); let timer = 0, hands = false, seen = false;
    const set = (n) => { sp.show(n); $$('button', list).forEach((b) => b.setAttribute('aria-pressed', b.value === n)); };
    const walk = () => { clearTimeout(timer); if (!hands && seen && !calm.matches) timer = setTimeout(() => { set(names[(names.indexOf(sp.rule) + 1) % names.length]); walk(); }, sp.rule === 'margins' ? 5600 : 4200); };
    names.forEach((n) => { const b = document.createElement('button'); b.type = 'button'; b.value = n; b.innerHTML = `<b>${SAY[n][0]}</b><span>${SAY[n][1]}</span>`; b.onclick = () => { hands = true; clearTimeout(timer); set(n); }; list.append(b); });
    ['pointerdown', 'focusin'].forEach((e) => host.addEventListener(e, () => { hands = true; clearTimeout(timer); })); set(names[0]); onScreen(host, (on) => { seen = on; walk(); }, '-20% 0px');
  }
}
