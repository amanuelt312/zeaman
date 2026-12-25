document.documentElement.classList.add('js');
{
  const $ = s => document.querySelector(s);
  const sms = what => 'sms:+251999202122?body=' + encodeURIComponent('Hello Kebir, I like ' + what + ' on your website. Do you have my size?');

  // file, name, name inside the message, photo position (sideways, up and down, up and down on phones), what is in the photo
  const SUITS = [
    ['sand', 'Sand evening suit, bow tie', 'the sand evening suit with the bow tie', '2%', '6%', '30%', ['White shirt', 'Sand bow tie', 'White flower']],
    ['navy', 'Navy jacket, ivory trousers', 'the navy jacket with the ivory trousers', '3%', '3%', '29%', ['White shirt', 'Light green tie with blue dots', 'Gold deer pin']],
    ['grey', 'Grey stripe suit, blue shirt', 'the grey stripe suit with the blue shirt', '-8%', '8%', '35%', ['Blue shirt', 'Blue tie with orange lines', 'Dark pocket square']],
    ['black', 'Black suit, rust shirt', 'the black suit with the rust shirt', '9%', '20%', '36%', ['Rust shirt', 'Black tie with grey flowers', 'Silver tie clip, gold deer pin']],
    ['ivory', 'Ivory jacket, navy trousers', 'the ivory jacket with the navy trousers', '3%', '2%', '29%', ['Blue shirt', 'Navy tie with flowers', 'Pocket square to match the tie']],
    ['brown', 'Brown suit, black shirt', 'the brown suit with the black shirt', '-6%', '4%', '30%', ['Black shirt', 'Black tie with gold lines', 'Black and grey pocket square']],
    ['stone', 'Stone suit, pale blue shirt', 'the stone suit with the pale blue shirt', '15%', '20%', '38%', ['Pale blue shirt', 'Brown tie with silver dots', 'Brown pocket square']],
    ['stripe', 'Navy suit, striped shirt', 'the navy suit with the striped shirt', '-16%', '8%', '36%', ['Black and white striped shirt', 'Black tie with triangles', 'Black pocket square with dots']]
  ];
  const SHOES = [
    ['suede', 'Navy suede loafer'], ['ring', 'Black loafer with a ring'], ['penny', 'Dark brown leather loafer'],
    ['lace', 'Black shoe with laces'], ['tassel', 'Black loafer with a fringe'], ['slip', 'Plain black slip-on']
  ];

  // Big photo view, shared by the suits and the shoes.
  const view = $('#view'), photo = view.querySelector('.photo'), vimg = photo.appendChild(new Image());
  let list = [], at = 0;
  const suits = SUITS.map(([f, name, what, , , , parts]) => ({ src: `img/${f}.webp`, w: 1080, h: 1920, name, what, parts }));
  const shoes = SHOES.map(([f, name]) => ({ src: `img/shoe-${f}.webp`, w: 858, h: 870, name, what: 'the ' + name[0].toLowerCase() + name.slice(1), parts: [] }));
  const show = i => {
    at = (i + list.length) % list.length;
    const p = list[at];
    vimg.width = p.w; vimg.height = p.h; vimg.src = p.src; vimg.alt = p.name;
    $('#vname').textContent = p.name;
    $('#vlist').replaceChildren(...p.parts.map(t => Object.assign(document.createElement('li'), { textContent: t })));
    $('#vask').href = sms(p.what);
    photo.scrollTop = 0;
  };
  const enlarge = (from, i) => { list = from; show(i); view.showModal(); document.documentElement.style.overflow = 'hidden'; };
  $('#close').onclick = () => view.close();
  $('#next').onclick = () => show(at + 1);
  view.addEventListener('close', () => { document.documentElement.style.overflow = ''; if (list === suits) open(at); });
  view.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });

  // The shelf. Slices start with a small photo and change to the full HD one when it has loaded.
  const shelf = $('#shelf');
  let now = -1;
  const sharpen = i => {
    const pic = shelf.children[i].firstChild, full = `img/${SUITS[i][0]}.webp`;
    if (pic.dataset.full) return;
    pic.dataset.full = 1;
    const big = new Image(); big.src = full; big.decode().then(() => { pic.src = full; }, () => {});
  };
  function open(i) {
    if (i === now) return;
    now = i;
    [...shelf.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    $('#now').textContent = SUITS[i][1];
    $('#ask').href = sms(SUITS[i][2]);
    sharpen(i);
  }
  SUITS.forEach(([f, name, , x, y, my], i) => {
    const b = document.createElement('button'), pic = new Image(1080, 1920);
    b.type = 'button'; b.setAttribute('aria-label', name); b.style.cssText = `--i:${i};--x:${x};--y:${y};--my:${my}`;
    pic.src = `img/${f}-s.webp`; pic.alt = ''; b.append(pic);
    b.onclick = () => i === now && b.dataset.ready ? enlarge(suits, i) : (open(i), b.dataset.ready = 1);
    b.onpointerenter = e => { if (e.pointerType === 'mouse') { open(i); b.dataset.ready = 1; } };
    shelf.append(b);
  });
  open(1); shelf.children[1].dataset.ready = 1;
  $('#big').onclick = () => enlarge(suits, now);
  addEventListener('load', () => setTimeout(() => SUITS.forEach((_, i) => sharpen(i)), 1200));

  SHOES.forEach(([f, name], i) => {
    const b = document.createElement('button'), wrap = document.createElement('span'), pic = new Image(858, 870), t = document.createElement('b');
    b.type = 'button'; pic.loading = 'lazy'; pic.src = `img/shoe-${f}.webp`; pic.alt = ''; t.textContent = name;
    wrap.append(pic); b.append(wrap, t); b.onclick = () => enlarge(shoes, i); $('#cubby').append(b);
  });

  // The round glass over the tie: follows the mouse, otherwise moves down the tie while the page scrolls.
  const box = $('#lens'), glass = box.querySelector('span'), pic = box.querySelector('img'), ZOOM = 2;
  let held = false;
  const look = (x, y) => {
    const r = glass.offsetWidth / 2, w = pic.clientWidth, h = pic.clientHeight;
    glass.style.translate = `${x - r}px ${y - r}px`;
    glass.style.backgroundSize = `${w * ZOOM}px ${h * ZOOM}px`;
    glass.style.backgroundPosition = `${r - 3 - x * ZOOM}px ${r - 3 - y * ZOOM}px`;
  };
  const drift = () => {
    if (held) return;
    const b = box.getBoundingClientRect(), t = Math.min(1, Math.max(0, (innerHeight * .75 - b.top) / (b.height + innerHeight * .2)));
    look(b.width * .48, b.height * (.2 + t * .6));
  };
  box.onpointermove = e => { const b = box.getBoundingClientRect(); held = true; look(e.clientX - b.left, e.clientY - b.top); };
  box.onpointerleave = () => { held = false; };
  addEventListener('scroll', drift, { passive: true }); addEventListener('resize', drift); pic.addEventListener('load', drift); drift();

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.querySelector('.rise').classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.swap img,.pin img,.wedding img,.words img,.rack img,.cubby span').forEach(el => { el.classList.add('rise'); io.observe(el.parentElement); });
}
