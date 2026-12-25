// Sew'neer Leather. Swinging bags, the rail on the home page, names and films.
{const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const order=t=>'https://t.me/Contact_sew?text='+encodeURIComponent(t);
// each hanging thing is a pendulum: it springs back to straight and loses a little speed every frame
const S=qa('.sw').map(el=>({el,a:0,v:0}));let run=0,prev=0;
const tick=now=>{let n=Math.min(4,Math.max(1,Math.round((now-prev)/16.7)));prev=now;let live=0;for(const s of S){if(!s.a&&!s.v)continue;for(let k=0;k<n;k++){s.v+=-.014*s.a;s.v*=.972;s.a+=s.v}if(Math.abs(s.a)+Math.abs(s.v)>.02)live=1;else{s.a=s.v=0;s.el.style.willChange=''}s.el.style.transform=s.a?`rotate(${s.a.toFixed(2)}deg)`:''}run=live?requestAnimationFrame(tick):0};
const push=(s,f)=>{if(calm||!s)return;s.el.style.willChange='transform';s.v=Math.max(-2.2,Math.min(2.2,s.v+f));if(!run){prev=performance.now();run=requestAnimationFrame(tick)}};
const R=q('.rail');
// anything that hangs outside the rail swings when the mouse passes, and once when it comes into view
const loose=S.filter(s=>!R||!R.contains(s.el));let lx=0;
loose.forEach((s,i)=>{const h=s.el.closest('.hook,.hangs');h.addEventListener('pointerenter',e=>lx=e.clientX);h.addEventListener('pointermove',e=>{push(s,-(e.clientX-lx)*.012);lx=e.clientX});new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();setTimeout(()=>push(s,i%2?.7:-.7),150+i%4*90)}},{threshold:.3}).observe(h)});
if(R){const E=[...R.children],T=E.map(e=>S.find(s=>s.el===e.firstElementChild));let cur=-1;
const pick=i=>{if(i===cur)return;cur=i;const e=E[i],d=e.dataset;E.forEach((x,k)=>{x.toggleAttribute('data-on',k===i);x.tabIndex=-1});q('.now h2').textContent=d.n+(d.am?' '+d.am:'');q('.now p').textContent=d.t;q('.now strong').textContent=d.p;q('#see').href=e.href;document.documentElement.style.setProperty('--ground',d.c)};
const at=i=>E[i].offsetLeft-(R.clientWidth-E[i].clientWidth)/2,go=i=>R.scrollTo({left:at(Math.max(0,Math.min(E.length-1,i))),behavior:calm?'auto':'smooth'});
let last=0;R.addEventListener('scroll',()=>{const x=R.scrollLeft,d=x-last;last=x;T.forEach(s=>push(s,d*.012));const m=x+R.clientWidth/2;let b=0,bd=1e9;E.forEach((e,i)=>{const k=Math.abs(e.offsetLeft+e.clientWidth/2-m);if(k<bd){bd=k;b=i}});pick(b)},{passive:true});
let px=0,down=null,skip=0;R.addEventListener('pointermove',e=>{const d=e.clientX-px;px=e.clientX;if(down&&e.pointerType==='mouse'){R.scrollLeft-=d;down.m+=Math.abs(d);return}const t=e.target.closest('.bag');if(t)push(T[+t.dataset.i],-d*.014)});
R.addEventListener('pointerdown',e=>{px=e.clientX;if(e.pointerType==='mouse'&&!e.button){down={m:0};R.classList.add('drag')}});addEventListener('pointerup',()=>{if(!down)return;const moved=down.m>6;down=null;R.classList.remove('drag');if(moved){go(cur);skip=1;setTimeout(()=>skip=0,50)}});R.addEventListener('dragstart',e=>e.preventDefault());
// the first tap brings a bag to the middle, a tap on the middle bag opens its page
R.addEventListener('click',e=>{const t=e.target.closest('.bag');if(!t||e.metaKey||e.ctrlKey)return;const i=+t.dataset.i;if(skip||i!==cur){e.preventDefault();if(!skip){push(T[i],1.3);go(i)}}});
R.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(cur+(e.key==='ArrowRight'?1:-1))}else if(e.key==='Enter')location.href=E[cur].href});
const st=qa('.step');st[0].onclick=()=>go((cur+E.length-1)%E.length);st[1].onclick=()=>go((cur+1)%E.length);
const first=innerWidth<861?1:4;R.scrollLeft=at(first);last=R.scrollLeft;pick(first);T.forEach((s,k)=>setTimeout(()=>push(s,k%2?1:-1),200+k*70));addEventListener('resize',()=>{const c=cur;R.scrollTo({left:at(c),behavior:'instant'})})}
const I=q('#inp');if(I){const O=q('#nm'),f=()=>{const t=I.value.trim()||'Name';O.textContent=t;O.style.setProperty('--fit',Math.min(1,6/t.length));q('#nbuy').href=order(`Hello Sew'neer, I want a bag with this name on it: ${t}.`)};I.oninput=f;f()}
const P=q('#pn');if(P)P.oninput=()=>{const b=q('#obuy'),t=P.value.trim();b.href=order(`Hello Sew'neer, I want to order: ${b.dataset.n}.${t?` Please put this name on it: ${t}.`:''}`)};
// films play only while they are on the screen
if(!calm){const o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.2});qa('.film').forEach(v=>o.observe(v))}}
