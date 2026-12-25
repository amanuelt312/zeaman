// One lamp page. Which lamp comes from the address: lamp.html#a-petal
import { THREE, Lamp, Room, stage, calm, clamp, lerp, step, birr } from './lamps.js';
import { v, id, wall, card, rail, pullCord } from './site.js';
import { products } from './products.js';
const $ = i => document.getElementById(i), n = Math.max(0, products.findIndex(p => p.id === id)), P = products[n];
document.title = `${P.name} lamp, Bahlen`; const put = (i, t) => $(i).textContent = t;
put('name', P.name); put('line', P.line); put('price', birr(P.birr)); put('ch', P.close[0]); put('cp', P.close[1]); put('tall', `${P.tall} metres tall`); put('oh', `Call to order ${P.name}`);
$('back').href = `home.html#${v}-${P.id}`; $('gl').setAttribute('aria-label', `${P.name} lamp in 3D. Use the left and right arrow keys to turn it.`);
$('facts').innerHTML = [['Price', birr(P.birr)], ['Height', P.tall + ' m'], ['Wood', 'Wanza'], ['Shade', P.shade || 'Kacha fibre'], ['Delivery', 'Free'], ['Ready in', 'One week, or two for some large lamps']].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('');
$('photos').innerHTML = P.photos.map((f, i) => `<li><img src="img/${f}.jpg" alt="${P.name} lamp in a customer's room, photo ${i + 1}"></li>`).join(''); rail($('photos'), innerWidth > 760 ? 1 : 0);
$('more').innerHTML = [...products.slice(n + 1), ...products.slice(0, n)].map(card).join(''); rail($('more'), innerWidth > 760 ? 1 : 0);

$('close').classList.toggle('right', !P.closeLeft);
const lamp = new Lamp(P.model, P.tall), room = new Room({ wall, wallZ: -1, curve: .2 }); room.u.power.value = v === 'b' ? 1.7 : 2.2;
const big = lamp.shades.reduce((a, b) => b.s.rb > a.s.rb ? b : a);

// a door and a measuring line, drawn in real metres beside the lamp
const x0 = lamp.left - .55, x1 = lamp.right + 1.2, HI = 2.95, px = 340, cv = document.createElement('canvas'), g = cv.getContext('2d');
cv.width = (x1 - x0) * px; cv.height = HI * px; const X = x => (x - x0) * px, Y = y => (HI - y) * px, tex = new THREE.CanvasTexture(cv); tex.anisotropy = 8;
function draw() {
  g.clearRect(0, 0, cv.width, cv.height); g.strokeStyle = g.fillStyle = '#fff'; g.lineWidth = 5; g.lineJoin = 'round';
  const d = lamp.right + .22; g.beginPath(); g.moveTo(X(d), Y(.012)); g.lineTo(X(d), Y(2.1)); g.lineTo(X(d + .9), Y(2.1)); g.lineTo(X(d + .9), Y(.012)); g.moveTo(X(d + .8), Y(1.02)); g.lineTo(X(d + .68), Y(1.02)); g.stroke();
  const r = lamp.left - .14; g.beginPath(); g.moveTo(X(r), Y(.012)); g.lineTo(X(r), Y(P.tall)); for (let i = 0; i * .1 < P.tall; i++) { g.moveTo(X(r), Y(i * .1 + .012)); g.lineTo(X(r - (i % 5 ? .04 : .09)), Y(i * .1 + .012)); } g.moveTo(X(r - .12), Y(P.tall)); g.lineTo(X(r + .1), Y(P.tall)); g.stroke();
  g.font = '600 46px Karla, sans-serif'; g.textAlign = 'center'; g.fillText(P.tall + ' m', X(r - .06), Y(P.tall + .06)); tex.needsUpdate = true;
}
draw(); document.fonts.load('600 46px Karla').then(draw);
const door = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, HI), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, color: 0xf3ead2 })); door.position.set((x0 + x1) / 2, HI / 2, 0);

let on = calm ? 1 : 0, off = false; setTimeout(() => on = off ? 0 : 1, 600);
let turn = 0, spin = 0, grab = null, lift = 0, fill;
const top = el => el.getBoundingClientRect().top / innerHeight, shelves = document.querySelectorAll('.shelf');
const st = stage($('gl'), (s, dt) => {
  s.hide = [...shelves].some(e => { const r = e.getBoundingClientRect(); return r.top <= 0 && r.bottom >= innerHeight; }); if (s.hide) return;
  const near = 1 - clamp(Math.abs(top($('close'))), 0, 1), meas = 1 - clamp(Math.abs(top($('size'))) * 1.6, 0, 1), past = clamp(1 - top($('size')), 0, 1), end = top($('order')) < 1 ? 1 : 0;
  if (grab === null) { turn += spin; spin *= Math.exp(-dt * 3); }
  const m = step(meas, 0, .7); lamp.group.rotation.y = (turn + near * .5) * (1 - m); if (m > .98) turn = spin = 0;
  lamp.update(dt, on, .12); room.track([lamp]);
  // where the camera stands: [x, y, distance]. A view is .536 metres high for each metre of distance.
  const H = P.tall, w = s.w / s.h, mid = (lamp.left + lamp.right) / 2, L = big.pos, nar = s.narrow;
  const fit = (h, wide, share, floor, cx, shift) => { const d = Math.max(h / (share * .536), wide / (.536 * w * (nar ? .82 : .42))); return [cx - shift * d * .268 * w, d * (.268 - floor * .536), d]; };
  const hero = nar ? fit(H, lamp.right - lamp.left, .5, .41, mid, 0) : fit(H, 0, .78, .1, mid, .36);
  const span = nar ? fit(2.3, x1 - x0 - .2, .5, .4, (x0 + x1) / 2, 0) : fit(Math.max(H, 2.1), x1 - x0, .78, .1, (x0 + x1) / 2, -.5);
  const close = nar ? [L.x, L.y - .36, 2.6] : [L.x + (P.closeLeft ? -.46 : .46), L.y - .02, 2.05];
  const a = end ? (nar ? fit(H, lamp.right - lamp.left, .32, .41, mid, 0) : hero) : past > 0 ? close.map((c, j) => lerp(c, span[j], step(past, .1, .9))) : hero.map((c, j) => lerp(c, close[j], step(near, .1, .9)));
  s.c = s.c ? s.c.map((c, j) => lerp(c, a[j], calm ? 1 : 1 - Math.exp(-dt * 7))) : a.slice();
  const [x, y, d] = s.c; s.cam.position.set(x + s.px * .1, y - s.py * .05, d); s.cam.lookAt(x, y, 0);
  lift = lerp(lift, end && nar ? .21 : 0, calm ? 1 : 1 - Math.exp(-dt * 7)); s.cam.setViewOffset(s.w, s.h, 0, lift * s.h, s.w, s.h);   // on phones, raise the lamp above the order details
  door.material.opacity = end ? 0 : step(past, .55, .95); door.visible = door.material.opacity > 0;
  const o = big.on; room.u.amb.value.setRGB(.085 + .03 * o, .095 + .03 * o, .14 - .02 * o); fill.intensity = .4 + .75 * o;
});
if (st) {
  fill = new THREE.DirectionalLight(0xffd9ae, .8); fill.position.set(-1.5, 2, 4);
  st.scene.add(lamp.group, room.mesh, door, new THREE.HemisphereLight(0xc9d6ff, 0x40301f, .55), fill);
}
const gl = $('gl');
gl.onpointerdown = e => { grab = e.clientX; spin = 0; gl.setPointerCapture(e.pointerId); };
gl.onpointermove = e => { if (grab === null) return; const d = (e.clientX - grab) * .009; grab = e.clientX; turn += d; spin = calm ? 0 : d * .6; lamp.push(d * .5); };
gl.onpointerup = gl.onpointercancel = () => grab = null;
gl.onkeydown = e => { const d = { ArrowLeft: -.3, ArrowRight: .3 }[e.key]; if (d) { e.preventDefault(); turn += d; } };
pullCord($('cord'), () => { off = !off; on = off ? 0 : 1; $('cord').setAttribute('aria-pressed', !off); lamp.push(.9, .25); });
