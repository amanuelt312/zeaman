const { t: T, bowls: BOWLS, menu: MENU, page: PAGE, lang: LANG } = DATA;
const $ = id => document.getElementById(id), all = s => [...document.querySelectorAll(s)];
const REST = '0948368888', CATER = '0948555574';
const put = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);
const label = a => a[LANG === 'en' ? 1 : 2];
const money = n => n.toLocaleString('en-US') + ' ' + T.birr;
const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', on(b)));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* What the visitor chose stays when they change page or language */
const KEY = 'ado-table', S = { ev: 0, g: 200, d: '', on: null, cart: {}, pl: 0 };
try { Object.assign(S, JSON.parse(sessionStorage.getItem(KEY))); } catch (e) { }
const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };

/* Ethiopian calendar and Orthodox fasting days */
const DAY = 864e5;
const eth = t => { const k = Math.floor(t / DAY) + 2440588 - 1723856, r = k % 1461, n = r % 365 + 365 * Math.floor(r / 1460); return { y: 4 * Math.floor(k / 1461) + Math.floor(r / 365) - Math.floor(r / 1460), m: Math.floor(n / 30) + 1, d: n % 30 + 1 }; };
const easter = y => { const a = y % 4, b = y % 7, c = y % 19, d = (19 * c + 15) % 30, e = (2 * a + 4 * b - d + 34) % 7, f = d + e + 114; return Date.UTC(y, Math.floor(f / 31) - 1, f % 31 + 1) + 13 * DAY; };
const fasting = t => {
  const e = eth(t), w = new Date(t).getUTCDay(), n = Math.round((t - easter(new Date(t).getUTCFullYear())) / DAY), at = (e.m - 1) * 30 + e.d;
  if (at >= 75 && at <= 118) return true;            // before Christmas
  if ((n >= -55 && n < 0) || (n >= -69 && n <= -67)) return true; // before Easter, Nineveh
  if (n >= 0 && n <= 49) return false;               // fifty days after Easter
  if (n >= 50 && at <= 304 && at > 240) return true; // Apostles
  if (e.m === 12 && e.d <= 15) return true;          // Filseta
  if ((e.m === 4 && e.d === 29) || (e.m === 5 && e.d === 11)) return false;
  return w === 3 || w === 5;
};
const MONTHS = ['መስከረም', 'ጥቅምት', 'ኅዳር', 'ታኅሣሥ', 'ጥር', 'የካቲት', 'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜን'];
const time = d => Date.parse(d + 'T00:00Z');
const nice = d => { if (!d) return ''; const e = eth(time(d)), g = new Date(time(d)).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }), a = `${MONTHS[e.m - 1]} ${e.d}, ${e.y}`; return LANG === 'en' ? `${g} (${a})` : `${a} (${g})`; };

/* The message window */
const box = $('send');
const openSend = (head, text, first, second) => {
  $('sendh').textContent = head; $('msg').textContent = text; $('copy').textContent = T.copy;
  [[$('way1'), first], [$('way2'), second]].forEach(([a, [n, h]]) => { a.textContent = n; a.href = h; });
  box.showModal();
};
$('x').onclick = () => box.close();
box.onclick = e => { if (e.target === box) box.close(); };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText($('msg').textContent); $('copy').textContent = T.copied; } catch (e) { getSelection().selectAllChildren($('msg')); $('copy').textContent = T.noCopy; } };

/* Bottom button on phones: shown until the real one is on the screen */
const watchBar = (target, go) => { const bar = $('bar'); let seen = false, on = false; const f = () => bar.hidden = !on || seen; new IntersectionObserver(r => { seen = r[0].isIntersecting || r[0].boundingClientRect.top < 0; f(); }).observe(target); bar.onclick = go; return text => { on = !!text; bar.textContent = text; f(); }; };
const glide = el => el.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });

const evPick = after => { press(all('#ev button'), b => +b.dataset.n === S.ev); $('ev').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.ev = +b.dataset.n; press(all('#ev button'), x => x === b); after(); }; };

if (PAGE === 'home') {
  const on = new Set(S.on || BOWLS.map(b => b[0]).filter(i => i !== 'firfir' && i !== 'suf'));
  const buttons = all('#bowls button'), today = new Date(Date.now() + 108e5).toISOString().slice(0, 10);
  $('d').min = today; if (S.d < today) S.d = ''; $('g').value = S.g; $('d').value = S.d;
  const chosen = () => BOWLS.filter(b => on.has(b[0]));
  const bar = watchBar($('ask'), () => glide($('order')));
  const show = () => {
    S.on = [...on]; S.g = +$('g').value; S.d = $('d').value; save();
    const n = chosen().length;
    $('gn').textContent = S.g.toLocaleString('en-US');
    press(buttons, b => on.has(b.dataset.i));
    press(all('[data-f]'), b => BOWLS.every(x => on.has(x[0]) === (b.dataset.f === 'a' || x[3] === b.dataset.f)));
    const count = put(n === 1 ? T.dish : T.dishes, { n });
    $('sum').textContent = n ? put(T.sum, { e: T.evs[S.ev], g: S.g.toLocaleString('en-US'), n: count }) + (S.d ? (LANG === 'en' ? ', ' : '፣ ') + nice(S.d) : '') : T.none;
    const f = S.d && fasting(time(S.d)), meat = chosen().some(b => b[3] === 'm');
    $('fast').hidden = !f; $('fast').firstElementChild.textContent = T.isFast; $('fast').lastElementChild.hidden = !meat;
    bar(n ? `${T.ask} (${count})` : '');
  };
  const fill = k => { let w = 0; BOWLS.forEach(([i, , , kind]) => { const y = k === 'a' || kind === k, b = buttons.find(x => x.dataset.i === i); b.style.setProperty('--w', y && !on.has(i) ? w++ * .06 + 's' : '0s'); y ? on.add(i) : on.delete(i); }); show(); };
  $('bowls').onclick = e => { const b = e.target.closest('button'); if (!b) return; b.style.setProperty('--w', '0s'); const i = b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); show(); };
  all('[data-f]').forEach(b => b.onclick = () => fill(b.dataset.f));
  $('fast').lastElementChild.onclick = () => fill('f');
  $('g').oninput = $('d').oninput = show;
  $('order').onsubmit = e => e.preventDefault();
  evPick(show);
  $('ask').onclick = () => {
    const m = put(T.mEvent, { e: T.evs[S.ev], g: S.g.toLocaleString('en-US'), d: nice(S.d) || T.noDate, f: chosen().map(label).join(LANG === 'en' ? ', ' : '፣ ') || T.noFood });
    openSend(T.dEvent, m, [T.sms, `sms:${CATER}?&body=${encodeURIComponent(m)}`], [`${T.call} 0948 55 55 74`, 'tel:' + CATER]);
  };
  let w = 0; buttons.forEach(b => { if (on.has(b.dataset.i)) b.style.setProperty('--w', w++ * .06 + 's'); });
  requestAnimationFrame(() => setTimeout(show, 150));
}

if (PAGE === 'menu') {
  const by = Object.fromEntries(MENU.map(m => [m[0], m])), cart = S.cart;
  const bar = watchBar($('mine'), () => $('mine').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' }));
  const show = () => {
    save();
    const L = Object.keys(cart).filter(i => by[i]), sum = L.reduce((a, i) => a + by[i][3] * cart[i], 0);
    $('empty').hidden = $('spots').hidden = !!L.length; $('pay').hidden = !L.length; $('tot').textContent = money(sum);
    $('cart').innerHTML = L.map(i => `<li><img src="img/c${String(i).padStart(2, '0')}.webp" alt="" width="420" height="420"><b>${label(by[i])}<span>${money(by[i][3] * cart[i])}</span></b><button type="button" data-m="-1" data-c="${i}" aria-label="${T.less}${label(by[i])}">−</button><output>${cart[i]}</output><button type="button" data-m="1" data-c="${i}" aria-label="${T.more}${label(by[i])}">+</button></li>`).join('');
    all('.dish').forEach(b => { const n = cart[b.dataset.d], e = b.querySelector('em'); e.hidden = !n; e.textContent = n || ''; });
    bar(L.length ? `${T.yours}: ${money(sum)}` : '');
  };
  all('.dish').forEach(b => b.onclick = () => { const i = b.dataset.d; cart[i] = (cart[i] || 0) + 1; show(); });
  $('cart').onclick = e => { const b = e.target.closest('button'); if (!b) return; const { c, m } = b.dataset; cart[c] += +m; if (cart[c] < 1) delete cart[c]; show(); (document.querySelector(`[data-c="${c}"][data-m="${m}"]`) || $('mine').querySelector('button'))?.focus({ preventScroll: true }); };
  $('show').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.s; press(all('#show button'), x => x === b); all('.group li').forEach(l => l.hidden = k !== 'a' && l.dataset.k !== k); all('.group').forEach(g => g.hidden = !g.querySelector('li:not([hidden])')); };
  const place = () => press(all('#pl button'), b => +b.dataset.n === S.pl);
  $('pl').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.pl = +b.dataset.n; place(); save(); };
  $('ask').onclick = () => {
    const L = Object.keys(cart), m = put(T.mOrder, { f: L.map(i => `${cart[i]} × ${label(by[i])}`).join('\n'), t: money(L.reduce((a, i) => a + by[i][3] * cart[i], 0)), p: T.places[S.pl] });
    openSend(T.dOrder, m, [T.wa, `https://wa.me/251${REST.slice(1)}?text=${encodeURIComponent(m)}`], [`${T.call} 0948 36 88 88`, 'tel:' + REST]);
  };
  place(); show();
}

if (PAGE === 'events') {
  const box = $('plates'), g = $('g'); g.value = S.g;
  /* plates get smaller until all of them fit on the table */
  const draw = () => {
    const n = Math.round(S.g / 10), W = box.clientWidth, H = box.clientHeight; let c = 1;
    while (Math.ceil(n / c) * (W / c) * .9 > H) c++;
    box.style.setProperty('--c', c);
    while (box.children.length > n) box.lastChild.remove();
    while (box.children.length < n) { const i = new Image(280, 247); i.alt = ''; i.src = 'img/plate.webp'; i.style.setProperty('--r', (box.children.length * 67 % 40 - 20) + 'deg'); box.append(i); }
    $('gn').textContent = S.g.toLocaleString('en-US');
  };
  g.oninput = () => { S.g = +g.value; save(); draw(); };
  new ResizeObserver(draw).observe(box);
  evPick(save);
  all('[data-use]').forEach(a => a.onclick = () => { S.on = BOWLS.filter(b => a.dataset.use === 'a' || b[3] === a.dataset.use).map(b => b[0]); save(); });
}
