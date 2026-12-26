{const $=i=>document.getElementById(i),TG='https://t.me/Hema_plants_2',ask=t=>`${TG}?text=${encodeURIComponent(t)}`;
const NAMES=[[14,'A dark corner'],[36,'A little light'],[64,'A bright room'],[88,'Very bright'],[101,'Next to a window, in the sun']];
const room=$('room'),l=$('l'),row=$('row'),stand=$('stand');
// the light slider: on the home page plants step forward, on a plant page it says if the light is right
const draw=()=>{const v=+l.value,dark=v<27,n=NAMES.find(x=>v<x[0])[1];room.style.setProperty('--l',v/100);room.style.setProperty('--rc',dark?'var(--pale)':'var(--ink)');const src=dark?'img/logo-w.webp':'img/logo.webp';if($('logo').getAttribute('src')!==src)$('logo').src=src;l.setAttribute('aria-valuetext',n);
if(row){const P=[...row.children].map(e=>({e,n:e.dataset.name,a:+e.dataset.a,b:+e.dataset.b})),ok=p=>v>=p.a&&v<=p.b,mid=p=>Math.abs((p.a+p.b)/2-v),near=[...P].sort((a,b)=>ok(b)-ok(a)||mid(a)-mid(b)).slice(0,3),fit=P.filter(ok);
P.forEach(p=>{p.e.classList.toggle('fit',ok(p));p.e.classList.toggle('near',near.includes(p));p.e.setAttribute('aria-label',p.n+(ok(p)?', fits this light':', does not fit this light'))});
$('o').textContent=`${n}. `+(fit.length>1?`${fit.length} plants fit here.`:fit.length?`Choose the ${fit[0].n.toLowerCase()}.`:'Move the plant back from the glass a little.')}
else{const a=+room.dataset.a,b=+room.dataset.b;stand.classList.toggle('bad',v<a||v>b);$('o').textContent=`${n}: `+(v<a?'too dark for this plant.':v>b?'too much sun for this plant.':'good for this plant.')}};
if(l){l.oninput=draw;draw()}
// pot colours. On a laptop the pots and the price button sit beside the plant; on a phone they come below it.
const buy=$('buy');if(buy){const txt=document.querySelector('.txt'),mq=matchMedia('(min-width:821px)'),put=()=>mq.matches?txt.append(buy):room.after(buy);mq.addEventListener('change',put);put();
let want='';buy.onchange=e=>{const c=e.target.value,id=location.pathname.split('/').pop().replace('.html',''),k=`${id}-${c}`,old=stand.querySelector('img'),im=old.cloneNode();want=k;im.srcset=old.srcset.replace(/img\/[\w-]+?(-m)?\.webp/g,(_,m)=>`img/${k}${m||''}.webp`);im.src=`img/${k}.webp`;im.decode().catch(()=>{}).then(()=>{if(want===k)stand.replaceChildren(im)});
$('price').href=ask(`Hello Hema Plants, how much is the ${room.dataset.name} in a ${e.target.nextElementSibling.textContent.toLowerCase()} woven pot?`)}}
const f=$('f');if(f){const say=()=>{const d=new FormData(f),x=d.get('light'),m=d.get('many'),t=`Hello Hema Plants, I would like to book a visit. It is ${{Home:'a home',Office:'an office',Restaurant:'a restaurant',Garden:'a garden'}[d.get('place')]}. Light: ${x.toLowerCase()}. Plants: ${m.toLowerCase()}.`;$('msg').textContent=t;$('send').href=ask(t)};f.onchange=say;f.onsubmit=e=>e.preventDefault();say()}
const q=$('q');if(q)q.onclick=e=>{const b=e.target.closest('button');if(!b)return;[...q.children].forEach(x=>x.setAttribute('aria-pressed',x===b));$('ans').children[0].textContent=b.dataset.h;$('ans').children[1].textContent=b.dataset.p;if(innerWidth<821)$('ans').scrollIntoView({block:'nearest'})};
const m=document.querySelector('.menu');if(m){m.onclick=e=>{if(e.target.closest('nav a'))m.open=false};document.addEventListener('click',e=>{if(!m.contains(e.target))m.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape')m.open=false})}}
