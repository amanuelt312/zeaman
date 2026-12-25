// Shared by the home page and the lamp pages: colours, light cord, photo rows.
import { calm, clamp, birr } from './lamps.js';
const [, a, b] = location.hash.match(/^#([abc])(?:-([a-z0-9]+))?$/) || [];
export const v = a || 'a', id = b || '';               // #b-petal: colour b, lamp petal
document.documentElement.dataset.v = v;
export const wall = { a: 0x6f8436, b: 0x3f6480, c: 0x9c2f3b }[v];
addEventListener('hashchange', () => location.reload());
// links inside a page scroll without touching the address, which holds the colour and the lamp
document.addEventListener('click', e => { const l = e.target.closest('a[href^="#"]'); if (l) { e.preventDefault(); document.querySelector(l.getAttribute('href')).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }); } });
export const card = p => `<li><a href="lamp.html#${v}-${p.id}"><img src="img/${p.photos[0]}.jpg" alt="${p.name} lamp in a customer's room"><h3>${p.name}</h3><p>${birr(p.birr)}, ${p.tall} m tall</p></a></li>`;

// A row of photos. The one in the centre is lit; arrows, keys and swiping all end with one card centred.
export function rail(row, start = 0) {
  const cards = [...row.children], btns = document.querySelectorAll(`[data-row="${row.id}"]`); let cur = -1, moving = false, timer;
  const off = c => { const r = row.getBoundingClientRect(), q = c.getBoundingClientRect(); return q.left + q.width / 2 - r.left - r.width / 2; };
  const light = i => { if (i === cur) return; cur = i; cards.forEach((c, j) => c.classList.toggle('lit', j === i)); btns.forEach(b => b.setAttribute('aria-disabled', !cards[i + +b.dataset.d])); };
  const nearest = () => cards.reduce((m, c, i) => Math.abs(off(c)) < Math.abs(off(cards[m])) ? i : m, 0);
  const go = (i, smooth = !calm) => { i = clamp(i, 0, cards.length - 1); light(i); moving = true; clearTimeout(timer); timer = setTimeout(rest, 900); row.scrollTo({ left: row.scrollLeft + off(cards[i]), behavior: smooth ? 'smooth' : 'instant' }); };
  const rest = () => { moving = false; light(nearest()); };
  row.addEventListener('scroll', () => { if (!moving) light(nearest()); clearTimeout(timer); timer = setTimeout(rest, 140); }, { passive: true });
  for (const t of ['pointerdown', 'wheel']) row.addEventListener(t, () => moving = false, { passive: true });
  row.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); go(cur + d); } });
  btns.forEach(b => b.onclick = () => go(cur + +b.dataset.d));
  new ResizeObserver(() => go(cur < 0 ? start : cur, false)).observe(row);
}

// The cord: drag it down and let go, or press it. flip() is called each time.
export function pullCord(cord, flip) {
  let y0 = null, pull = 0, moved = 0; const setP = p => { pull = p; cord.style.setProperty('--pull', p + 'px'); };
  cord.onpointerdown = e => { y0 = e.clientY; moved = 0; cord.setPointerCapture(e.pointerId); };
  cord.onpointermove = e => { if (y0 === null) return; moved = Math.max(0, e.clientY - y0); setP(56 * (1 - Math.exp(-moved / 50))); };
  cord.onpointerup = cord.onpointercancel = e => {
    if (y0 === null) return; y0 = null; if (e.type === 'pointerup') flip(); if (moved < 5) setP(34);
    let vel = 0, p = pull; const back = () => { vel = (vel - p * .16) * .78; p += vel; setP(p); if (Math.abs(p) > .3 || Math.abs(vel) > .3) requestAnimationFrame(back); else setP(0); }; calm ? setP(0) : back();
  };
  cord.onclick = e => { if (e.detail === 0) flip(); };   // keyboard
}
// Preview only: inside the preview frame (index.html), tell it which page is open and let it open the next one.
if (parent !== self) {
  parent.postMessage({ page: document.body.classList.contains('lamp') ? 'lamp.html' : 'home.html', lamp: id }, '*');
  addEventListener('click', e => { const m = e.target.closest('a')?.getAttribute('href')?.match(/^(home|lamp)\.html#[abc]-([a-z0-9]+)$/); if (m) { e.preventDefault(); parent.postMessage({ page: m[1] + '.html', lamp: m[2], go: true }, '*'); } }, true);
}
