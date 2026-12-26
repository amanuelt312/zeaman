const q=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=matchMedia('(max-width:700px)').matches;
{ // the start: one screen-size canvas, a close photo first, then the whole bouquet
const st=q('.stage'),cv=q('canvas'),x=cv.getContext('2d'),disc=q('.disc'),end=q('.end'),nav=q('.top'),sec=q('#fly'),M=new Image,C=new Image;let W,H,D,r=0;
const cl=v=>Math.min(1,Math.max(0,v)),ez=v=>v*v*(3-2*v);
const draw=()=>{let p=cl(-sec.getBoundingClientRect().top/(sec.offsetHeight-H));if(still)p=p>.5?1:0;
const t=ez(cl(p/.78)),s0=Math.max(W/600,H/440),ph=W<=700,s1=ph?Math.min(W*.96/929,H*.6/1079):Math.min(W*.5/929,H*.86/1079);
const s=s0*Math.pow(s1/s0,t),k=(s0-s)/(s0-s1),fx=505+(464-505)*k,fy=355+(540-355)*k,px=W/2+((ph?.5:.7)*W-W/2)*k,py=H/2+((ph?.36:.52)*H-H/2)*k;
x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);x.translate(px,py);x.scale(s,s);x.translate(-fx,-fy);
if(C.naturalWidth)x.drawImage(C,0,0,929,1079);const a=cl((s-s0*.86)/(s0*.14));if(M.naturalWidth&&a>0){x.globalAlpha=a;x.drawImage(M,152,90,706,529);x.globalAlpha=1}
const d=cl(p/.3);disc.style.transform=`scale(${1-.35*d})`;disc.style.opacity=1-cl((p-.1)/.2);disc.style.visibility=p>.3?'hidden':'visible';
const e=cl((p-.72)/.12);end.style.opacity=e;end.style.visibility=e?'visible':'hidden'};
const size=()=>{D=Math.min(devicePixelRatio||1,2);W=st.clientWidth;H=st.clientHeight;cv.width=W*D;cv.height=H*D;draw()};
addEventListener('scroll',()=>{r||(r=requestAnimationFrame(()=>{r=0;draw()}))},{passive:true});addEventListener('resize',()=>{if(st.clientWidth!==W||Math.abs(st.clientHeight-H)>90)size()});
M.onload=C.onload=draw;C.src='img/cut-purple.webp';M.src='img/macro.webp';size()}
{ // write the card
const ch=q('.chips'),sw=q('.swap'),sc=q('.scene'),im=sc.querySelector('img'),to=q('#to'),msg=q('#msg'),fr=q('#from');let k='magenta',occ=0,own=false;
const link=()=>{q('#go').href=`https://t.me/${TG}?text=`+encodeURIComponent(`Hello Addis Bouquet, I want to order this bouquet: ${B[k][0]}.\nOccasion: ${O[occ][0]}\n\nPlease write this on the card:\nTo ${to.value||'...'}\n${msg.value}\nFrom ${fr.value||'...'}`)};
const flower=n=>{k=n;const c=B[k][2];sc.classList.toggle('ph',!c);im.src=`img/${c?'cut-':''}${k}${small?'-m':''}.webp`;im.alt=B[k][1];for(const b of sw.children){const on=b.dataset.k===k;b.setAttribute('aria-pressed',on);if(on)sw.scrollTo({left:b.offsetLeft-sw.offsetLeft-sw.clientWidth/2+28,behavior:still?'auto':'smooth'})}link()};
const pick=i=>{occ=i;[...ch.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));if(!own||!msg.value){msg.value=O[i][2];own=false}flower(O[i][1])};
ch.onclick=e=>{const b=e.target.closest('button');if(b)pick([...ch.children].indexOf(b))};
sw.onclick=e=>{const b=e.target.closest('button');if(b)flower(b.dataset.k)};
q('.grid').onclick=e=>{const a=e.target.closest('.put');if(a&&!e.ctrlKey&&!e.metaKey){e.preventDefault();flower(a.dataset.k);q('#card').scrollIntoView({behavior:still?'auto':'smooth'})}};
msg.oninput=()=>{own=true;link()};to.oninput=fr.oninput=link;
const f=new URLSearchParams(location.search).get('flowers');if(Object.hasOwn(B,f))flower(f);else flower(k)}
