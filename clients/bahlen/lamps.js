// Bahlen lamps, modelled from their Telegram photos, in metres. Floor is y=0.
import * as THREE from 'three';
export { THREE };

const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const hash = n => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const noise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return hash(i) * (1 - u) + hash(i + 1) * u; };

/* ---------- the lamps ----------
   limbs: points are [x, y, z, radius]; the first limb is the trunk.
   shades: at = where it hangs from or stands on; hang > 0 hangs, stem > 0 stands. */
export const LAMPS = {
  crook: {
    wood: 0xa4532c, base: [.17, .05],
    limbs: [
      [[.02,0,0,.07],[.0,.12,0,.062],[.1,.36,.01,.052],[.09,.62,0,.05],[.03,.86,0,.055],[-.03,1.06,.0,.058],[-.09,1.2,0,.062],[-.07,1.27,0,.05]],
      [[-.1,1.22,0,.05],[.03,1.2,.02,.044],[.14,1.12,.03,.042],[.25,1.02,.03,.036],[.34,1.0,.02,.034],[.42,1.03,0,.03]],
      [[.13,1.12,.02,.036],[.135,1.2,.02,.03],[.135,1.25,.02,.032]],
      [[.06,.78,0,.03],[.12,.9,.02,.022]], [[.3,1.01,.03,.022],[.33,.94,.05,.015]], [[.32,1.02,.02,.02],[.34,1.09,.0,.014]],
    ],
    shades: [{ at: [.135,1.25,.02], stem: .1, kind: 'cone', rt: .125, rb: .24, h: .3, col: 0xf0a63a }],
  },
  snake: {
    wood: 0x9b4a22, base: [.17, .05],
    limbs: [
      [[.0,0,0,.062],[-.08,.16,0,.058],[-.18,.3,.01,.052],[-.17,.4,.02,.05],[.02,.46,.03,.047],[.2,.47,.02,.047],[.27,.54,.0,.046],[.22,.7,-.01,.044],[.12,.82,0,.045],[.1,.9,0,.044],[.2,.96,.02,.04],[.32,1.0,.02,.039],[.37,1.09,0,.037],[.34,1.2,0,.036],[.33,1.25,0,.034]],
      [[.1,.89,0,.036],[.0,.91,.01,.028],[-.06,.94,.01,.024]], [[-.17,.36,.02,.04],[-.29,.33,.03,.03],[-.36,.35,.03,.026]],
      [[.34,1.19,0,.028],[.27,1.24,.01,.024]], [[.27,.5,.02,.03],[.33,.46,.03,.02]],
    ],
    shades: [{ at: [.335,1.25,0], stem: .11, kind: 'cone', rt: .135, rb: .245, h: .29, col: 0xf29a26 }],
  },
  crane: {
    wood: 0x7a5a42, base: [.2, .045], round: true, wrap: 0xb9a382,
    limbs: [
      [[.1,0,0,.04],[.1,.2,0,.04],[.11,.45,0,.038],[.14,.62,.01,.036],[.29,.82,.01,.034],[.2,.95,0,.032],[.06,1.18,0,.03],[.03,1.38,0,.029],[.02,1.6,0,.027],[-.1,1.76,0,.022],[-.21,1.92,0,.018],[-.24,2.1,0,.013],[-.21,2.28,0,.009]],
      [[.02,1.46,0,.022],[-.1,1.52,.01,.016],[-.26,1.72,.03,.013],[-.38,1.95,.03,.01],[-.5,2.3,.02,.006]],
      [[.13,.6,.01,.024],[.1,.68,.02,.018]], [[.27,.8,.01,.02],[.33,.83,.02,.015]],
    ],
    shades: [{ at: [-.27,1.74,.03], hang: .42, tripod: true, kind: 'cone', rt: .115, rb: .165, h: .27, col: 0xd9a183 }],
  },
  petal: {
    wood: 0x8a5a33, base: [.19, .045], round: true,
    limbs: [
      [[.12,0,0,.042],[.1,.22,0,.042],[.02,.46,0,.04],[-.14,.7,0,.037],[-.25,.95,0,.034],[-.28,1.2,0,.031],[-.23,1.45,0,.028],[-.1,1.7,0,.025],[.05,1.86,0,.021],[.22,1.96,0,.017],[.38,2.0,0,.012],[.52,1.99,0,.007]],
      [[-.12,1.68,0,.016],[-.18,1.88,-.01,.011],[-.17,2.08,0,.006]], [[.06,1.87,0,.014],[.06,2.05,.01,.009],[.12,2.25,.01,.005]],
      [[.22,1.96,0,.012],[.28,2.12,-.01,.008],[.27,2.3,0,.004]], [[.38,2.0,0,.009],[.47,2.12,.02,.005]], [[-.27,1.1,0,.018],[-.35,1.2,.01,.011]],
    ],
    shades: [{ at: [.3,1.985,0], hang: .36, kind: 'petal', rt: .075, rb: .225, h: .3, col: 0xeaa84e }],
  },
  black: {
    wood: 0x2a211c, base: [.24, .06], gloss: true,
    limbs: [
      [[.0,0,0,.085],[.02,.3,0,.08],[.03,.65,0,.078],[.05,.95,0,.08],[.06,1.1,0,.075]],
      [[.05,1.0,0,.066],[-.1,1.12,.02,.05],[-.26,1.18,.03,.044],[-.4,1.25,.03,.036],[-.46,1.36,.02,.03]],
      [[.05,1.05,0,.06],[.0,1.24,.0,.046],[-.06,1.38,.02,.036],[-.07,1.5,.02,.034]],
      [[.06,1.05,0,.062],[.2,1.24,-.02,.052],[.36,1.4,-.03,.044],[.5,1.52,-.03,.036],[.54,1.62,-.02,.03]],
      [[.4,1.44,-.02,.03],[.56,1.47,.02,.026],[.7,1.58,.02,.018]], [[-.26,1.18,.03,.026],[-.38,1.15,.07,.02]], [[-.4,1.26,.03,.022],[-.52,1.36,.05,.016]],
      [[.02,1.2,0,.03],[.1,1.36,.05,.022],[.12,1.46,.06,.018]],
    ],
    shades: [
      { at: [-.46,1.36,.02], stem: .07, kind: 'cone', rt: .06, rb: .1, h: .21, col: 0x8a5a30, dark: 1 },
      { at: [-.07,1.5,.02], stem: .07, kind: 'cone', rt: .095, rb: .175, h: .28, col: 0x8a5a30, dark: 1 },
      { at: [.54,1.62,-.02], stem: .09, kind: 'cone', rt: .25, rb: .25, h: .31, col: 0x8a5a30, dark: 1 },
    ],
  },
  twin: {
    wood: 0xb08a48, base: [.24, .05], wrap: 0xc9a561,
    limbs: [
      [[.12,0,0,.07],[.12,.3,0,.066],[.13,.6,0,.062],[.13,.88,0,.066],[.1,1.02,0,.06],[-.03,1.22,0,.054],[-.12,1.44,0,.05],[-.28,1.66,0,.044],[-.42,1.84,0,.04],[-.52,1.92,0,.034],[-.76,1.94,.01,.024]],
      [[.12,.92,0,.052],[.28,1.02,.01,.04],[.44,1.1,.01,.031],[.62,1.16,.01,.024]],
      [[-.08,1.34,0,.04],[-.0,1.5,.01,.032],[.04,1.62,.02,.026]], [[-.5,1.9,0,.026],[-.5,2.02,.02,.02]], [[-.02,1.18,0,.026],[-.2,1.14,.04,.016]],
    ],
    shades: [
      { at: [-.52,1.9,0], hang: .4, kind: 'cone', rt: .185, rb: .185, h: .24, col: 0x9a5c34, dark: 1 },
      { at: [-.42,1.83,.02], hang: .82, kind: 'cone', rt: .09, rb: .09, h: .16, col: 0xb06a38, dark: 1 },
      { at: [.57,1.14,.01], hang: .28, kind: 'cone', rt: .125, rb: .125, h: .22, col: 0x9a5c34, dark: 1 },
    ],
  },
  antler: {
    wood: 0x9a4a24, base: [.17, .05],
    limbs: [
      [[.05,0,0,.066],[.05,.2,0,.06],[.09,.45,0,.054],[.13,.76,0,.054],[.0,.97,0,.052],[-.04,1.1,0,.044],[-.06,1.2,0,.036],[-.065,1.29,0,.018]],
      [[-.04,1.16,0,.04],[.13,1.17,.01,.034],[.29,1.18,.01,.032],[.41,1.13,.02,.014]],
      [[.29,1.18,.01,.033],[.33,1.3,.0,.028],[.35,1.42,0,.028],[.33,1.52,0,.02]],
      [[-.02,.98,0,.044],[-.17,.92,.02,.034],[-.33,.95,.03,.036]],
      [[.2,1.175,.01,.02],[.1,1.27,.03,.016]], [[.35,1.41,0,.022],[.46,1.46,.02,.013]], [[.34,1.33,0,.018],[.42,1.32,.02,.012]], [[.13,.74,0,.03],[.17,.85,.01,.017]],
    ],
    shades: [{ at: [.02,1.17,0], stem: .2, kind: 'cone', rt: .13, rb: .24, h: .3, col: 0xf0962e }],
  },
  pair: {
    wood: 0x7d5a38, base: [.21, .05], round: true, wrap: 0x5f452c, tray: [.27, 1.42, .06],
    limbs: [
      [[.15,0,0,.046],[.16,.4,0,.044],[.15,.8,0,.042],[.12,.99,0,.04],[-.0,1.1,0,.036],[-.06,1.2,0,.036],[-.05,1.42,0,.034],[-.08,1.75,0,.032],[-.13,2.1,0,.027],[-.14,2.38,0,.023],[-.04,2.55,0,.016],[-.01,2.7,0,.009]],
      [[-.14,2.36,0,.02],[-.24,2.5,.01,.015],[-.37,2.58,.02,.011],[-.45,2.62,.02,.006]],
      [[-.08,1.75,0,.028],[.02,2.12,-.01,.024],[.08,2.41,0,.021],[.22,2.55,.01,.015],[.4,2.66,.02,.008]],
      [[.14,.96,0,.03],[.23,1.16,.04,.018],[.27,1.41,.06,.012]], [[-.02,1.12,0,.024],[-.11,1.24,.02,.014],[-.17,1.42,.03,.007]],
      [[-.04,2.54,0,.012],[.05,2.62,.01,.006]], [[.08,2.42,0,.014],[.1,2.58,0,.007]], [[-.24,2.5,.01,.012],[-.31,2.66,.0,.006]],
    ],
    shades: [
      { at: [-.35,2.565,.02], hang: .36, kind: 'lantern', rt: .075, rb: .075, h: .33, col: 0xe6b050 },
      { at: [.33,2.62,.015], hang: .55, kind: 'wave', rt: .15, rb: .25, h: .26, col: 0xb98a55, dark: 1 },
    ],
  },
};

/* ---------- wood ---------- */
let barkTex;
function bark() {
  if (barkTex) return barkTex;
  const c = document.createElement('canvas'); c.width = 256; c.height = 1024;
  const g = c.getContext('2d'); g.fillStyle = '#b4b4b4'; g.fillRect(0, 0, 256, 1024);
  for (let i = 0; i < 900; i++) {                       // long grain, wrapped at the seam
    const x = hash(i) * 256, y = hash(i + .3) * 1024, l = 60 + hash(i + .6) * 380, v = hash(i + .9) > .5 ? 255 : 20;
    g.strokeStyle = `rgba(${v},${v},${v},${.05 + hash(i + .2) * .16})`; g.lineWidth = .6 + hash(i + .7) * 2.4;
    for (const dx of [-256, 0, 256]) for (const dy of [-1024, 0]) {
      g.beginPath(); g.moveTo(x + dx, y + dy);
      g.bezierCurveTo(x + dx + 9, y + dy + l * .3, x + dx - 9, y + dy + l * .6, x + dx + 3, y + dy + l); g.stroke();
    }
  }
  for (let i = 0; i < 9; i++) {                         // knots
    const x = 30 + hash(i + 50) * 196, y = 40 + hash(i + 60) * 940;
    for (let r = 13; r > 1; r -= 2.2) { g.strokeStyle = `rgba(15,15,15,${.42 - r * .022})`; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, y, r * .8, r * 1.7, 0, 0, 7); g.stroke(); }
  }
  barkTex = new THREE.CanvasTexture(c); barkTex.wrapS = barkTex.wrapT = THREE.RepeatWrapping; barkTex.anisotropy = 8;
  return barkTex;
}

const frames = (c, n) => { const normals = [], binormals = []; for (let i = 0; i <= n; i++) { const t = c.getTangent(i / n), b = V(-t.y, t.x, 0).normalize(); normals.push(b); binormals.push(t.cross(b)); } return { normals, binormals }; };  // z never flips
// A limb: a tube whose radius varies and whose surface is lumpy like a debarked branch.
function limbGeo(pts, seed, rough = 1) {
  const curve = new THREE.CatmullRomCurve3(pts.map(p => V(p[0], p[1], p[2])), false, 'centripetal');
  const len = curve.getLength(), S = Math.max(14, Math.round(len * 90)), R = 18, fr = frames(curve, S);
  const pos = [], uv = [], idx = [], p = V(0, 0), n = V(0, 0);
  const rad = t => { const k = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(k)); return THREE.MathUtils.lerp(pts[i][3], pts[i + 1][3], k - i); };
  for (let i = 0; i <= S; i++) {
    const t = i / S; curve.getPoint(t, p);
    const end = Math.min(1, (1 - t) * len / (rad(1) * .7 + 1e-4)), cap = Math.sqrt(Math.max(0, 1 - (1 - end) ** 2));
    for (let j = 0; j <= R; j++) {
      const a = j / R * Math.PI * 2, L = t * len;
      const lump = 1 + rough * (.2 * (noise(L * 11 + seed) - .5) + .16 * (noise(L * 23 + 3 * Math.cos(a) + seed * 3) - .5) + .1 * (noise(4 * Math.sin(a) + 9 + L * 7 + seed) - .5) + .05 * Math.cos(a * 3 + L * 9 + seed));
      const r = rad(t) * lump * (.55 + .45 * cap) * (i === S ? .01 : 1);
      n.copy(fr.normals[i]).multiplyScalar(Math.cos(a)).addScaledVector(fr.binormals[i], Math.sin(a));
      pos.push(p.x + n.x * r, p.y + n.y * r, p.z + n.z * r); uv.push(j / R, L * .9 + seed * .37);
    }
  }
  for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  g.userData = { curve, len, S, per: R * 6, rad }; return g;
}

/* ---------- shade: hundreds of kacha threads, lit from inside ---------- */
const shadeMat = s => new THREE.ShaderMaterial({
  side: THREE.DoubleSide, transparent: true,
  uniforms: { col: { value: new THREE.Color(s.col) }, on: { value: 0 }, day: { value: .5 }, dark: { value: s.dark ? 1 : 0 }, bulb: { value: .45 }, N: { value: Math.round(s.rb * 620) }, reveal: { value: 1 } },
  vertexShader: `varying vec2 u; varying vec3 n; varying vec3 v; void main(){u=uv;n=normalMatrix*normal;vec4 m=modelViewMatrix*vec4(position,1.);v=m.xyz;gl_Position=projectionMatrix*m;}`,
  fragmentShader: `varying vec2 u; varying vec3 n; varying vec3 v; uniform vec3 col; uniform float on,day,dark,bulb,N,reveal;
    float h(float x){return fract(sin(x*91.7)*4375.5);}
    void main(){
      if(u.x>reveal) discard;
      float k=u.x*N, i=floor(k), f=abs(fract(k)-.5)*2., w=fwidth(k);
      float thread=mix(1.-smoothstep(.72,.98,f), .8, clamp(w*1.6-.3,0.,1.));
      float tone=.78+.44*h(i);
      float seam=smoothstep(.012,.004,abs(fract(u.x*6.)-.5)/6.);
      float face=abs(normalize(n).z);
      float d=distance(vec2((u.x-.5)*0.,u.y),vec2(0.,bulb));
      float hot=exp(-d*d*5.)*(.35+.9*pow(face,2.5));
      vec3 warm=col*col*vec3(1.05,.8,.55); vec3 lit=warm*tone*(.42+1.25*hot)*mix(1.,.5,dark)+vec3(1.,.5,.14)*pow(hot,2.5)*mix(.55,.6,dark);
      vec3 off=col*tone*mix(.62,.24,dark)*(.45+.55*face)*day;
      vec3 c=mix(off,lit,on)*(1.-seam*.55);
      gl_FragColor=vec4(c,mix(.35,1.,max(thread,seam))*mix(1.,.93,dark));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});
function shadeGeo(s) {
  const g = new THREE.CylinderGeometry(s.rt, s.rb, s.h, 144, 10, true), p = g.attributes.position;
  if (s.kind === 'petal') for (let i = 0; i < p.count; i++) {       // six scallops, flaring out
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), t = .5 - y / s.h, c = Math.abs(Math.cos(a * 3));
    const f = 1 - .1 * Math.sin(t * Math.PI) + .03 * c * t; p.setXYZ(i, x * f, y - t * t * .075 * (c - .5), z * f);
  }
  if (s.kind === 'lantern') for (let i = 0; i < p.count; i++) { const f = 1 + .5 * Math.sqrt(Math.max(0, 1 - (2 * p.getY(i) / s.h) ** 4)); p.setX(i, p.getX(i) * f); p.setZ(i, p.getZ(i) * f); }
  if (s.kind === 'wave') for (let i = 0; i < p.count; i++) { const y = p.getY(i), t = .5 - y / s.h; p.setY(i, y - t * t * .05 * Math.cos(2 * Math.atan2(p.getZ(i), p.getX(i)))); }   // lower edge rises and falls
  g.computeVertexNormals(); return g;
}
let haloTex;
function halo() {
  if (haloTex) return haloTex;
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,214,150,.9)'); r.addColorStop(.12, 'rgba(255,180,90,.38)'); r.addColorStop(.4, 'rgba(255,150,60,.09)'); r.addColorStop(1, 'rgba(255,140,50,0)');
  g.fillStyle = r; g.fillRect(0, 0, 128, 128); return haloTex = new THREE.CanvasTexture(c);
}

export class Lamp {
  constructor(key, tall) {
    const L = this.spec = LAMPS[key]; this.key = key; this.group = new THREE.Group(); if (key === 'petal') this.group.scale.setScalar(.91); this.on = 0; this.shades = []; this.limbs = [];
    const mat = this.wood = new THREE.MeshStandardMaterial({ color: L.wood, map: bark(), bumpMap: bark(), bumpScale: L.gloss ? 1.2 : 2.6, roughness: L.gloss ? .38 : .6 });
    L.limbs.forEach((pts, i) => { const m = new THREE.Mesh(limbGeo(pts, i * 7.3 + key.length, L.gloss ? 1.2 : 1), mat); this.limbs.push(m); this.group.add(m); });
    // jute or bark rope wound around the trunk
    if (L.wrap) {
      const { curve, len, rad } = this.limbs[0].geometry.userData, pts = [], T = Math.round(len * 5), fr = frames(curve, 400);
      for (let i = 0; i <= 400; i++) { const t = .04 + i / 400 * .66, a = t * T * 6.283, k = Math.min(400, Math.round(t * 400)); pts.push(curve.getPoint(t).addScaledVector(fr.normals[k], Math.cos(a) * rad(t) * 1.12).addScaledVector(fr.binormals[k], Math.sin(a) * rad(t) * 1.12)); }
      this.rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 500, .005, 6), new THREE.MeshStandardMaterial({ color: L.wrap, roughness: .95 })); this.group.add(this.rope);
    }
    const [br, bh] = L.base, bg = new THREE.CylinderGeometry(br, br * 1.03, bh, 48, 1), bp = bg.attributes.position, f = L.limbs[0][0];
    if (!L.round) for (let i = 0; i < bp.count; i++) { const a = Math.atan2(bp.getZ(i), bp.getX(i)), k = 1 + .13 * Math.cos(a * 2 + 1) + .07 * Math.cos(a * 5); bp.setX(i, bp.getX(i) * k); bp.setZ(i, bp.getZ(i) * k); }
    bg.computeVertexNormals();
    this.base = new THREE.Mesh(bg, L.round ? new THREE.MeshStandardMaterial({ color: 0x17130f, roughness: .5 }) : mat); this.base.position.set(f[0], bh / 2, f[2]); this.group.add(this.base);
    const iron = new THREE.MeshStandardMaterial({ color: 0x15110e, roughness: .6 }), cord = new THREE.MeshStandardMaterial({ color: 0xa08a68, roughness: 1 });
    for (const s of L.shades) {
      const g = new THREE.Group(); g.position.set(...s.at); this.group.add(g);
      const cy = s.hang ? -s.hang : s.stem + s.h * .5, m = shadeMat(s), body = new THREE.Mesh(shadeGeo(s), m); body.position.y = cy; body.renderOrder = 2; g.add(body);
      const rod = (a, b, r, mt) => { const d = b.clone().sub(a), o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 6), mt); o.position.copy(a).addScaledVector(d, .5); o.quaternion.setFromUnitVectors(V(0, 1), d.normalize()); g.add(o); };
      const top = cy + s.h / 2, trim = new THREE.MeshStandardMaterial({ color: s.dark ? 0x120d0a : 0x8a5a2c, roughness: .9 });
      const ring = (r, y) => { const o = new THREE.Mesh(new THREE.TorusGeometry(r, .0045, 6, 90), trim); o.rotation.x = Math.PI / 2; o.position.y = y; g.add(o); };
      ring(s.rt, top); if (s.kind !== 'petal' && s.kind !== 'wave') ring(s.rb, cy - s.h / 2);
      for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5; rod(V(0, top, 0), V(Math.cos(a) * s.rt, top, Math.sin(a) * s.rt), .0025, iron); if (s.tripod) rod(V(0, 0, 0), V(Math.cos(a) * s.rt, top, Math.sin(a) * s.rt), .0025, cord); }
      const by = cy - s.h * .04;
      if (s.hang) { if (!s.tripod) rod(V(0, 0, 0), V(0, top, 0), .003, cord); rod(V(0, top, 0), V(0, by + .05, 0), .012, iron); } else rod(V(0, -.01, 0), V(0, by - .045, 0), .013, iron);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(.032, 20, 16), new THREE.MeshBasicMaterial({ color: 0xffffff })); bulb.scale.y = 1.35; bulb.position.y = by; g.add(bulb);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: halo(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); sp.position.y = by; sp.scale.setScalar(s.rb * 5.5); sp.renderOrder = 3; g.add(sp);
      const pl = new THREE.PointLight(0xffa24d, 0, 6, 2); pl.position.y = by; g.add(pl);
      this.shades.push({ s, g, m, bulb, sp, pl, by, sx: 0, sz: 0, vx: 0, vz: 0, on: 0, pos: V(0, 0), axis: V(0, 1), topY: top - by, botY: by - (cy - s.h / 2) });
    }
    if (L.tray) { const t = new THREE.Mesh(new THREE.CylinderGeometry(.095, .09, .014, 40), mat); t.position.set(...L.tray); this.group.add(t); }
    if (tall) {                                          // stretch the model to the height on the price list
      this.group.scale.setScalar(1); this.group.updateMatrixWorld(true); const b = new THREE.Box3(); for (const m of this.limbs) b.expandByObject(m); for (const h of this.shades) b.expandByObject(h.g.children[0]);
      const k = tall / b.max.y; this.group.scale.setScalar(k); this.left = b.min.x * k; this.right = b.max.x * k;
    }
  }
  push(vx, vz = 0) { for (const h of this.shades) if (h.s.hang) { h.vx += vx / (h.s.hang + .3); h.vz += vz; } }
  grow(t) {                                            // 0..1: trunk first, then each limb from its joint
    const n = this.limbs.length;
    this.limbs.forEach((m, i) => { const a = i ? .4 + .45 * (i / n) : 0, b = i ? a + .2 : .72, k = THREE.MathUtils.clamp((t - a) / (b - a), 0, 1), { S, per } = m.geometry.userData; m.geometry.setDrawRange(0, Math.floor(k * S) * per); m.visible = k > 0; });
    if (this.rope) { this.rope.geometry.setDrawRange(0, Math.floor(THREE.MathUtils.clamp((t - .6) / .4, 0, 1) * 500) * 36); }
  }
  weave(t) { for (const h of this.shades) { h.m.uniforms.reveal.value = t; h.g.visible = t > .001; h.g.scale.setScalar(THREE.MathUtils.smoothstep(t, 0, .12)); } }
  update(dt, on, day) {
    dt = Math.min(dt, .033);
    this.shades.forEach((h, i) => {
      const target = Array.isArray(on) ? on[i] ?? 0 : on; h.on += (target - h.on) * Math.min(1, dt * (target > h.on ? 7 : 11));
      if (h.s.hang) { const k = 9.8 / (h.s.hang + .15); h.vx += (-k * h.sx - .7 * h.vx) * dt; h.vz += (-k * h.sz - .7 * h.vz) * dt; h.sx += h.vx * dt; h.sz += h.vz * dt; h.g.rotation.set(h.sz, 0, h.sx); }
      const o = h.on; h.m.uniforms.on.value = o; h.m.uniforms.day.value = day; h.bulb.material.color.setRGB(.25 + o * 5, .22 + o * 3.6, .18 + o * 1.7); h.sp.material.opacity = o * (.95 - day * .45); h.pl.intensity = o * .9 * (h.s.rb / .22);
      h.g.updateWorldMatrix(true, false); h.pos.set(0, h.by, 0).applyMatrix4(h.g.matrixWorld); h.axis.set(0, 1, 0).transformDirection(h.g.matrixWorld);
    });
  }
}

/* ---------- the room: a wall and floor that receive real thread-light ----------
   For every point on the wall we look back at the bulb. Through the open top or bottom of the shade
   the light is full; through the threads it is striped, which is exactly what their photos show. */
const NL = 3, NC = 22;
export class Room {
  constructor({ wall = 0x55662f, floor = null, wallZ = -.75, logo = null, curve = .35 } = {}) {
    const zero = () => Array.from({ length: NL }, () => new THREE.Vector3()), U = this.u = {
      wall: { value: new THREE.Color(wall) }, floorC: { value: new THREE.Color(floor ?? wall) }, paint: { value: new THREE.Color(0xffffff) }, paintAmt: { value: 0 },
      amb: { value: new THREE.Color(.06, .065, .08) }, sun: { value: new THREE.Color(0, 0, 0) }, sunDir: { value: V(-.5, .6, .8).normalize() }, lampC: { value: new THREE.Color(1, .56, .24) }, power: { value: 1 },
      lp: { value: zero() }, la: { value: zero() }, ls: { value: Array.from({ length: NL }, () => new THREE.Vector4(1, 1, 1, 1)) }, lo: { value: new Float32Array(NL) }, ld: { value: new Float32Array(NL) },
      ca: { value: Array.from({ length: NC }, () => new THREE.Vector4(0, -9, 0, 0)) }, cb: { value: Array.from({ length: NC }, () => new THREE.Vector4(0, -9, 0, 0)) },
      logo: { value: logo }, logoR: { value: new THREE.Vector4(0, 1.2, 1.5, .92) }, wallZ: { value: wallZ }, time: { value: 0 },
    };
    // one swept surface: floor, curve, wall, so there is no hard corner
    const pr = [[24, 0]], z0 = wallZ; for (let i = 0; i <= 14; i++) { const a = i / 14 * Math.PI / 2; pr.push([z0 + curve - Math.sin(a) * curve, curve - Math.cos(a) * curve]); } pr.push([z0, 14]);
    const pos = [], idx = [], nor = []; pr.forEach(([z, y], i) => { const a = i === 0 ? 0 : i > 15 ? 1 : (i - 1) / 14, n = [0, Math.cos(a * Math.PI / 2), Math.sin(a * Math.PI / 2)]; for (const x of [-16, 16]) { pos.push(x, y, z); nor.push(...n); } if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k, k - 1, k + 1); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: U,
      vertexShader: `varying vec3 P,Nn; void main(){P=position;Nn=normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `precision highp float; varying vec3 P,Nn; uniform vec3 wall,floorC,paint,amb,sun,sunDir,lampC; uniform float power,paintAmt,wallZ; uniform vec3 lp[${NL}],la[${NL}]; uniform vec4 ls[${NL}]; uniform float lo[${NL}],ld[${NL}]; uniform vec4 ca[${NC}],cb[${NC}]; uniform sampler2D logo; uniform vec4 logoR;
        float h1(float x){return fract(sin(x*91.7)*4375.5);} float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(i),h1(i+1.),f);}
        float h2(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.54);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
        // soft shadow of the branch: closest approach between the light ray and each limb segment
        float cap(vec3 o,vec3 d,float L,vec4 A,vec4 B,float soft){ vec3 u=B.xyz-A.xyz,w=o-A.xyz; float b=dot(d,u),c=dot(u,u)+1e-6,e=dot(d,w),f=dot(u,w),D=c-b*b; float s=clamp((b*e*-1.+f)/max(D,1e-5),0.,1.); s=clamp(s,0.,1.); vec3 q=A.xyz+u*s-o; float t=clamp(dot(q,d),0.,L); float m=length(q-d*t); float r=mix(A.w,B.w,s); float pen=soft*t/max(L-t,.08)+.003; return smoothstep(r-pen*.6,r+pen,m); }
        void main(){
          vec3 N=normalize(Nn); float up=smoothstep(.2,.9,N.y);
          vec3 alb=mix(wall,floorC,up);
          float pl=n2(P.xy*5.+P.z*3.)*.5+n2(P.xy*17.+P.z*9.)*.3+n2(P.xy*60.)*.2; alb*=.93+.14*pl;
          if(paintAmt>0.){ vec2 q=(P.xy-logoR.xy)/logoR.zw+.5; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.&&N.y<.5){ float m=texture2D(logo,q).a; alb=mix(alb,paint*(.92+.16*pl),m*paintAmt*(.9+.1*n2(P.xy*90.))); } }
          vec3 E=amb;
          if(sun.r+sun.g+sun.b>.001){ float nl=max(dot(N,sunDir),0.),sh=1.; for(int i=0;i<${NC};i++){ if(ca[i].y>-5.) sh=min(sh,cap(P+N*.004,sunDir,4.,ca[i],cb[i],.12)); } 
            float win=1.; E+=sun*nl*mix(.32,1.,sh)*win; }
          for(int k=0;k<${NL};k++){ if(lo[k]<.004) continue;
            vec3 d=P-lp[k]; float L=length(d); d/=L; float ax=dot(d,la[k]); vec3 rv=d-la[k]*ax; float rl=length(rv)+1e-4, sl=ax/rl;
            float th=atan(rv.z,rv.x), tp=ls[k].y/ls[k].x, bt=ls[k].w/ls[k].z;
            float open=smoothstep(tp-.1,tp+.16,sl)+smoothstep(bt-.1,bt+.16,-sl);
            float fib=n1(th*26.+7.)*.4+n1(th*64.+3.)*.38+n1(th*150.)*.22; fib=smoothstep(.34,.74,fib);
            float thr=mix(.12,.03,ld[k])+fib*mix(.34,.26,ld[k]);
            float amt=max(open*.92,thr);
            float sh=1.; for(int i=0;i<${NC};i++){ if(ca[i].y>-5.) sh=min(sh,cap(P,-d,L-.05,ca[i],cb[i],.045)); }
            E+=lampC*lo[k]*power*max(dot(N,-d),0.)/(L*L+.12)*amt*mix(.22,1.,sh);
            E+=lampC*lo[k]*power*.012/(L*L*.35+.35);
          }
          vec3 c=alb*E; c+=(h2(gl_FragCoord.xy)-.5)/255.;
          gl_FragColor=vec4(c,1.);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` }));
  }
  // hand the room the bulbs and branches of one or more lamps
  track(lamps, grow = 1) {
    const U = this.u; let k = 0, c = 0; const a = this._a ||= V(0, 0), b = this._b ||= V(0, 0);
    for (const L of lamps) {
      if (!L.group.visible) continue;
      for (const h of L.shades) if (k < NL) { U.lp.value[k].copy(h.pos); U.la.value[k].copy(h.axis); U.ls.value[k].set(h.s.rt, h.topY, h.s.rb, h.botY).multiplyScalar(L.group.scale.x); U.lo.value[k] = h.g.visible ? h.on * (.55 + h.s.rb * 2.2) : 0; U.ld.value[k] = h.s.dark ? 1 : 0; k++; }
      L.group.updateWorldMatrix(true, false);
      const each = Math.floor(NC / lamps.length);
      L.limbs.slice(0, 5).forEach((m, i) => { const { curve, rad } = m.geometry.userData, n = i ? Math.min(4, m.geometry.userData.S > 40 ? 4 : 2) : Math.min(10, each), g = i ? Math.max(0, grow * 2 - 1) : Math.min(1, grow / .72);
        for (let s = 0; s < n && c < NC; s++) { const t0 = s / n * g, t1 = (s + 1) / n * g; if (g <= .001) continue; curve.getPoint(t0, a).applyMatrix4(L.group.matrixWorld); curve.getPoint(t1, b).applyMatrix4(L.group.matrixWorld); U.ca.value[c].set(a.x, a.y, a.z, rad(t0) * L.group.scale.x); U.cb.value[c].set(b.x, b.y, b.z, rad(t1) * L.group.scale.x); c++; } });
    }
    for (; k < NL; k++) U.lo.value[k] = 0; for (; c < NC; c++) U.ca.value[c].y = -9;
  }
}

/* ---------- stage: renderer, loop, scroll, pointer ---------- */
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp, step = THREE.MathUtils.smoothstep;
export function stage(canvas, frame) {
  let r; try { r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); } catch { document.documentElement.classList.add('no-gl'); return null; }
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .05, 30), st = { r, scene, cam, w: 1, h: 1, mx: 0, my: 0, px: 0, py: 0, t: 0, scroll: 0, narrow: false, visible: true };
  let ratio = Math.min(devicePixelRatio, 1.6);
  const size = () => { st.w = canvas.clientWidth; st.h = canvas.clientHeight; st.narrow = st.w / st.h < .85; r.setPixelRatio(ratio); r.setSize(st.w, st.h, false); cam.aspect = st.w / st.h; cam.updateProjectionMatrix(); };
  new ResizeObserver(size).observe(canvas); size();
  addEventListener('pointermove', e => { st.mx = e.clientX / innerWidth * 2 - 1; st.my = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  let last = performance.now(), slow = 0, n = 0, busy = false;
  const loop = now => {
    const raw = (now - last) / 1000; last = now; if (document.hidden || !st.visible) return;
    const dt = Math.min(raw, .05); st.t += dt; st.px += ((calm ? 0 : st.mx) - st.px) * Math.min(1, dt * 3); st.py += ((calm ? 0 : st.my) - st.py) * Math.min(1, dt * 3);
    if (++n > 30 && raw < .2) { slow = slow * .95 + raw * .05; if (slow > .03 && ratio > .7) { ratio *= .82; slow = .016; n = 0; size(); } }   // slow machine: draw fewer pixels
    frame(st, dt); if (!st.hide) r.render(scene, cam);
  };
  r.setAnimationLoop(loop); window.__stage = st; return st;
}
export const prog = (el, a = 0, b = 1) => { const q = el.getBoundingClientRect(), t = -q.top / Math.max(1, q.height - innerHeight); return clamp((t - a) / (b - a), 0, 1); };
export const logoTex = () => { const t = new THREE.TextureLoader().load('img/logo.png'); t.anisotropy = 8; return t; };
export const birr = n => n.toLocaleString('en-US') + ' birr';
