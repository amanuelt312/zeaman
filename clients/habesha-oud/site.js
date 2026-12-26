{
const $=i=>document.getElementById(i),R=document.documentElement,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* Order form: the choices become one message. */
const form=$('form'),list=a=>a.length>1?a.slice(0,-1).join(', ')+' and '+a.at(-1):a[0];
const write=()=>{const a=[...form.querySelectorAll('input:checked')].filter(e=>e.id!=='gift').map(e=>e.value),t='Hello Habesha Oud, I would like to order'+(a.length?' '+list(a):'')+'.'+($('gift').checked?' It is a gift.':'');
$('msg').textContent=t;$('sms').href=$('sms').href.split('?')[0]+'?body='+encodeURIComponent(t)};
form.addEventListener('change',write);form.addEventListener('submit',e=>e.preventDefault());write();

/* Smoke: soft puffs leave the lit coal and gather into the word.
   RISE is how long one puff flies, SPREAD is how long new puffs keep leaving (seconds). */
const RISE=1.35,SPREAD=1.05;
const cv=$('c'),x=cv.getContext('2d'),coals=$('coals'),pic=$('pic'),hero=cv.parentNode,sp=document.createElement('canvas');sp.width=sp.height=64;
{const g=sp.getContext('2d'),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(236,226,208,.55)');q.addColorStop(.4,'rgba(236,226,208,.2)');q.addColorStop(1,'rgba(236,226,208,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}
let W,H,k,P=[],t0=0,on=true,raf=0,last=0,word=cv.dataset.word||coals.children[0].dataset.word,ready=false;
const lay=()=>{const b=cv.getBoundingClientRect(),h=hero.getBoundingClientRect();k=Math.min(1.5,devicePixelRatio);W=Math.round(b.width);H=Math.round(b.height);cv.width=W*k;cv.height=H*k;
const m=document.createElement('canvas');m.width=W;m.height=H;const g=m.getContext('2d',{willReadFrequently:true}),phone=W<=760,say=hero.querySelector('.say').getBoundingClientRect().top-h.top,
tx=phone?W/2:Math.max(W*.04,16)+W*.265,ty=phone?Math.max(150,H*.255):Math.min(H*.36,(say+80)/2),lim=phone?W-50:W*.5;let fs=phone?W*.34:Math.min(W*.185,(say-90)*.82);
const face=/[a-z]/i.test(word)?'400 %px Marcellus,serif':'600 %px "Noto Serif Ethiopic",serif',set=()=>g.font=face.replace('%',fs);
g.textAlign='center';g.textBaseline='middle';set();const mw=g.measureText(word).width;if(mw>lim){fs*=lim/mw;set()}g.fillText(word,tx,ty);
const d=g.getImageData(0,0,W,H).data,pts=[],st=phone?3:5;for(let y=0;y<H;y+=st)for(let q=0;q<W;q+=st)if(d[(y*W+q)*4+3]>128)pts.push([q,y]);
const e=(coals?coals.querySelector('[aria-pressed=true] i'):$('coal')).getBoundingClientRect(),ox=e.left-h.left+e.width/2,oy=e.top-h.top+12,N=phone?1300:2600;
P=Array.from({length:pts.length?N:0},(_,i)=>{const p=pts[Math.random()*pts.length|0];return{x:p[0]+Math.random()*st,y:p[1]+Math.random()*st,ox,oy,d:i%9?Math.random()**1.4*SPREAD:Math.random()*5,s:Math.random()*6.28,r:(phone?6:10)+Math.random()*(phone?8:13),free:i%9===0}})};
const draw=n=>{const t=calm?99:(n-t0)/1000;x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,W,H);
for(const p of P){let u=(t-p.d)/RISE,X,Y,a,r;if(u<=0)continue;
if(p.free){const v=((t-p.d)/5)%1;Y=p.oy-(p.oy-p.y+90)*v;X=p.ox+(p.x-p.ox)*v*v+Math.sin(v*7+p.s+t*.4)*34*v;a=Math.sin(v*3.14)*.42;r=p.r*(1+v*3)}
else{u=Math.min(1,u);const e=1-(1-u)**3,c=(1-u)*u*4;Y=p.oy+(p.y-p.oy)*e+Math.sin(t*.8+p.s)*1.4;X=p.ox+(p.x-p.ox)*e*e+Math.sin(u*6+p.s*.5)*46*c+Math.sin(t*.6+p.y*.02)*2.2;a=.15+.4*u;r=p.r*(1+2.2*(1-u))}
x.globalAlpha=a;x.drawImage(sp,X-r,Y-r,r*2,r*2)}};
const go=n=>{raf=0;if(n-last>30){last=n;draw(n)}if(on&&!calm&&!document.hidden)raf=requestAnimationFrame(go)},wake=()=>{if(ready&&!raf)raf=requestAnimationFrame(go)};
const light=()=>{if(!ready)return;lay();t0=performance.now();last=0;wake()};
if(coals)coals.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=[...coals.children].indexOf(b);word=b.dataset.word;R.dataset.s=b.dataset.s;
[...coals.children].forEach((c,j)=>c.setAttribute('aria-pressed',j===i));[...pic.children].forEach((c,j)=>c.classList.toggle('on',j===i));
const s=document.createElement('b');s.textContent=b.dataset.name+' bukhoor.';$('line').replaceChildren(s,` ${b.dataset.line} Touch a coal to light another one.`);light()};
new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on)wake()}).observe(cv);document.addEventListener('visibilitychange',wake);
let ow=innerWidth;addEventListener('resize',()=>{if(innerWidth!==ow&&ready){ow=innerWidth;lay();wake()}});
/* Start once the letters are loaded, but never wait more than 1.2 seconds. */
const start=()=>{ready=true;light()},fonts=Promise.all([document.fonts.load('600 80px "Noto Serif Ethiopic"','ትዝታእናሰላም'),document.fonts.load('400 80px Marcellus')]).catch(()=>{});
let late=false;Promise.race([fonts.then(()=>1),new Promise(r=>setTimeout(r,1200))]).then(v=>{late=!v;start();if(late)fonts.then(()=>{lay();wake()})});
}
