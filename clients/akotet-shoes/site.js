{
  const $ = q => document.querySelector(q), $$ = q => [...document.querySelectorAll(q)];
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // What the visitor picked, kept while the tab is open so the size follows them to the shoe page.
  let picked = {};
  try { picked = JSON.parse(sessionStorage.picked || '{}'); } catch {}
  const keep = () => { try { sessionStorage.picked = JSON.stringify(picked); } catch {} };

  // The shoe you press grows into the next page, in browsers that can do it.
  document.addEventListener('click', e => {
    const img = e.target.closest('a[href$=".html"]')?.querySelector('img');
    if (img && !img.src.endsWith('.jpg')) { $$('[style*=view-transition]').forEach(x => x.style.viewTransitionName = ''); img.style.viewTransitionName = 'shoe'; }
  });
  addEventListener('pageshow', e => { if (e.persisted) $$('.track img,.grid img').forEach(i => i.style.viewTransitionName = ''); });

  const track = $('.track');
  if (track) {
    const items = [...track.children], hero = $('.hero');
    let now = 0, frame = 0;
    const see = () => {
      const x = track.scrollLeft / track.clientWidth, k = Math.max(0, Math.min(items.length - 1, Math.round(x)));
      if (!still) items.forEach((li, i) => { const d = i - x; if (Math.abs(d) < 1.4) li.querySelector('img').style.transform = `translateX(${d * -14}%) rotate(${d * 9}deg) scale(${1 - Math.abs(d) * .18})`; });
      if (k === now) return;
      now = k; const d = items[k].dataset;
      hero.style.setProperty('--back', d.back);
      $('.info h2').textContent = d.name; $('.info p').textContent = d.line; $('.arr span').textContent = `${k + 1} of ${items.length}`;
      $('.info .go').href = items[k].firstElementChild.getAttribute('href');
    };
    track.addEventListener('scroll', () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(see); }, { passive: true });
    new ResizeObserver(see).observe(track);
    const to = k => track.scrollTo({ left: ((k + items.length) % items.length) * track.clientWidth, behavior: still ? 'auto' : 'smooth' });
    const [before, next] = $$('.arr button');
    before.onclick = () => to(now - 1); next.onclick = () => to(now + 1);
    track.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); to(now + d); } };
  }

  const filters = $('.filters');
  if (filters) {
    const cards = $$('.grid li'), more = $('.more'), clear = $('.count button'), STEP = 24;
    let shown = picked.shown || STEP;
    const paint = () => {
      const fit = cards.filter(c => (!picked.kind || c.dataset.kind === picked.kind) && (!picked.colour || c.dataset.colour === picked.colour) && (!picked.size || c.dataset.sizes.split(' ').includes(picked.size)));
      const show = new Set(fit.slice(0, shown));
      cards.forEach(c => c.hidden = !show.has(c));
      filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', picked[b.parentNode.dataset.by] === b.value));
      const any = picked.kind || picked.colour || picked.size;
      $('.count span').textContent = !fit.length ? 'We have no shoe like this. Try another size or colour.' : any ? `${fit.length} ${fit.length === 1 ? 'shoe' : 'shoes'} for you` : 'Choose a kind, a colour or your size.';
      clear.hidden = !any; more.hidden = fit.length <= shown;
      picked.shown = shown; keep();
    };
    filters.onclick = e => { const b = e.target.closest('button'); if (!b) return; const by = b.parentNode.dataset.by; picked[by] = picked[by] === b.value ? null : b.value; shown = STEP; paint(); };
    clear.onclick = () => { picked = {}; shown = STEP; paint(); filters.querySelector('button').focus(); };
    more.onclick = () => { const first = cards.filter(c => !c.hidden).length; shown += STEP; paint(); cards.filter(c => !c.hidden)[first]?.querySelector('a').focus({ preventScroll: true }); };
    $$('[data-pick]').forEach(a => a.addEventListener('click', () => { picked.kind = a.dataset.pick; picked.colour = picked.size = null; shown = STEP; paint(); }));
    paint();
  }

  const sizes = $('.zs');
  if (sizes) {
    const code = document.body.dataset.code, buttons = [...sizes.children];
    let size = buttons.some(b => b.value === picked.size) ? picked.size : null;
    const paint = () => {
      buttons.forEach(b => b.setAttribute('aria-pressed', b.value === size));
      $$('[data-order]').forEach(a => {
        a.href = 'https://t.me/AkotetContact?text=' + encodeURIComponent(`Hello Akotet Shoes. I want code ${code}${size ? ', size ' + size : ''}.`);
        a.textContent = size ? `Order size ${size} on Telegram` : 'Order on Telegram';
      });
    };
    sizes.onclick = e => { const b = e.target.closest('button'); if (b) { size = size === b.value ? null : b.value; picked.size = size; keep(); paint(); } };
    paint();

    const zoom = $('.zoom'), img = zoom.firstElementChild;
    const at = e => { const r = zoom.getBoundingClientRect(); img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; };
    zoom.onclick = e => { const on = zoom.getAttribute('aria-pressed') !== 'true'; if (on && e.detail) at(e); zoom.setAttribute('aria-pressed', on); };
    addEventListener('keydown', e => { if (e.key === 'Escape') zoom.setAttribute('aria-pressed', false); });
    zoom.onpointermove = e => { if (zoom.getAttribute('aria-pressed') === 'true') at(e); };

    // The bar at the bottom of a phone shows only when the big order button is out of view.
    new IntersectionObserver(([x]) => $('.bar').classList.toggle('on', !x.isIntersecting && x.boundingClientRect.top < 0)).observe($('.buy .go'));
  }
}
