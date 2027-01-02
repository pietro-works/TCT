/* The design standard: the scroll picks the rule, the card does the rest. Below it, DESIGN.md is read and set in place. */
'use strict';
{
  const walk = $('#walk'), turns = $$('.turn'), sp = specimen($('#specimen')), steps = $('#steps'); let at = -1;
  turns.forEach((t, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = ['Start', 'Colour', 'Modes', 'Type', 'Margins', 'Depth', 'Movement'][i]; b.onclick = () => scrollTo({ top: walk.offsetTop + (walk.offsetHeight - innerHeight) * (i + .5) / turns.length, behavior: calm.matches ? 'auto' : 'smooth' }); steps.append(b); });
  const turn = (i) => { if (i === at) return; at = i; turns.forEach((t, k) => { t.classList.toggle('on', k === i); t.classList.toggle('past', k < i); }); [...steps.children].forEach((b, k) => b.setAttribute('aria-current', k === i)); sp.show(turns[i].dataset.rule); hang(turns[i].dataset.plate, turns[i].dataset.plate === 'bone' ? 'ink' : 'paper'); };
  const look = () => { const top = walk.getBoundingClientRect().top, room = walk.offsetHeight - innerHeight; if (top + walk.offsetHeight < innerHeight * .5) { at = -1; return; } turn(clamp(Math.floor(-top / room * turns.length), 0, turns.length - 1)); };
  addEventListener('scroll', look, { passive: true }); addEventListener('resize', look); look();
}
{
  const box = $('#md'), toc = $('#toc'), copy = $('#copy'), esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const line = (t) => esc(t).replace(/`([^`]+)`/g, (m, c) => (/^#[0-9a-f]{6}$/i.test(c) ? `<code><i style="background:${c}"></i>${c}</code>` : `<code>${c}</code>`)).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const set = (src) => {
    const L = src.split('\n'), out = []; let i = 0;
    while (i < L.length) {
      const l = L[i]; let m;
      if (!l.trim()) { i++; continue; }
      if ((m = l.match(/^```/))) { const c = []; i++; while (i < L.length && !L[i].startsWith('```')) c.push(L[i++]); i++; out.push(`<pre tabindex="0"><code>${esc(c.join('\n'))}</code></pre>`); continue; }
      if ((m = l.match(/^(#+) (.*)/))) { const n = m[2].replace(/^\d+\. /, ''), id = n.toLowerCase().replace(/[^a-z]+/g, '-'); if (m[1].length === 2) { out.push(`<h3 id="${id}">${line(n)}</h3>`); toc.insertAdjacentHTML('beforeend', `<li><a href="#${id}">${line(n)}</a></li>`); } i++; continue; }
      if (l.startsWith('|')) { const r = []; while (i < L.length && L[i].startsWith('|')) r.push(L[i++].slice(1, -1).split('|').map((c) => line(c.trim()))); out.push(`<div class="tbl" tabindex="0"><table><tr>${r[0].map((c) => `<th>${c}</th>`).join('')}</tr>${r.slice(2).map((q) => `<tr>${q.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table></div>`); continue; }
      if (/^(- |\d+\. )/.test(l)) { const c = [], ol = /^\d/.test(l); while (i < L.length && /^(- |\d+\. )/.test(L[i])) { const t = L[i++].replace(/^(- |\d+\. )/, ''); c.push(t.startsWith('[ ] ') ? `<li class="box"><label><input type="checkbox"><span>${line(t.slice(4))}</span></label></li>` : `<li>${line(t)}</li>`); } out.push(ol ? `<ol>${c.join('')}</ol>` : `<ul>${c.join('')}</ul>`); continue; }
      const c = []; while (i < L.length && L[i].trim() && !/^(```|#|\||- |\d+\. )/.test(L[i])) c.push(L[i++]); out.push(`<p>${line(c.join(' '))}</p>`);
    }
    box.innerHTML = out.join('');
  };
  fetch('DESIGN.md').then((r) => (r.ok ? r.text() : Promise.reject())).then((t) => { set(t); copy.onclick = async () => { try { await navigator.clipboard.writeText(t); copy.textContent = 'Copied'; } catch { copy.textContent = 'Not allowed here'; } setTimeout(() => { copy.textContent = 'Copy'; }, 1400); };
    const see = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$('a', toc).forEach((a) => a.setAttribute('aria-current', a.hash === `#${e.target.id}`)); }), { rootMargin: '-20% 0px -70% 0px' }); $$('h3', box).forEach((h) => see.observe(h)); }).catch(() => { copy.hidden = true; });
}
