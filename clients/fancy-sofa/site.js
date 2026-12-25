// State lives in the address: #rust or #rust-am, so links and the back button keep the colour and language.
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const page=+document.body.dataset.sofa||0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const phone=matchMedia('(max-width:860px)').matches,big=(n,k)=>`img/f${n}-${k}${phone?'-s':''}.webp`,mouse=matchMedia('(hover:hover)').matches;
let [c0,l0]=location.hash.slice(1).split('-');
let s=page||5,c=COLOURS[c0]?c0:'rust',am=l0==='am',need='one',busy;
const W=()=>am?AM:EN,i=()=>am?1:0,cn=()=>COLOURS[c][i()],hash=()=>`#${c}${am?'-am':''}`,name=n=>(am?'ፋንሲ ':'Fancy ')+n;
document.querySelectorAll('.logo').forEach(e=>e.innerHTML=LOGO);

// buttons
$$('.sof').forEach(e=>e.innerHTML=ORDER.map(n=>`<button type="button" data-n="${n}">${n}</button>`).join(''));
$$('.col').forEach(e=>e.innerHTML=Object.entries(COLOURS).map(([k,v])=>`<button type="button" data-c="${k}" style="--c:${v[2]}"></button>`).join(''));
if($('.grid'))$('.grid').innerHTML=ORDER.map(n=>`<a data-n="${n}"><div class="im"><img alt="" loading="lazy" width="900" height="854"></div><div class="cap"><b></b><span></span></div></a>`).join('');
$('.need').innerHTML=Object.keys(NEED).map(k=>`<button type="button" data-k="${k}"></button>`).join('');
$('#tel').innerHTML=PHONE.map(n=>`<a class="n" href="tel:${tel(n)}">${n}</a>`).join('');
$('.sum .tel').innerHTML='<span id="orcall" style="align-self:center"></span>'+PHONE.map(n=>`<a href="tel:${tel(n)}">${n}</a>`).join('');

// the colour spreads out from the place you touched, over the page and the photo together
const load=async src=>{const m=new Image();m.src=src;await m.decode().catch(()=>{});return m};
const spread=(el,x,y,R)=>{const b=el.getBoundingClientRect(),p=`${x-b.left}px ${y-b.top}px`;return el.animate({clipPath:[`circle(0px at ${p})`,`circle(${R}px at ${p})`]},{duration:1000,easing:'cubic-bezier(.45,.05,.25,1)'}).finished.catch(()=>{})};
const tint=()=>{const r=document.documentElement.style,[,,,bg,ink]=COLOURS[c],light=ink!=='#fff';for(const [k,v] of Object.entries({'--bg':bg,'--ink':ink,'--b2':light?'#1d1d1f':'#fff','--b2i':light?'#fff':'#1d1d1f','--logo':light?'#c4570a':'#f9a72b'}))r.setProperty(k,v);if(light){r.setProperty('--btn','#1d1d1f');r.setProperty('--btnink','#fff')}else{r.setProperty('--btn','#fff');r.setProperty('--btnink','#1d1d1f')}};
let tick=0;
async function photos(at){
 const me=++tick,boxes=$$('.photo'),src=b=>b.dataset.v?`img/v${s}-${c}.webp`:big(s,c);
 const ims=await Promise.all(boxes.map(b=>load(src(b))));if(me!==tick)return;
 const st=$('.stage'),r=st.getBoundingClientRect(),seen=r.bottom>80;
 if(!at||!seen){at=[r.left+r.width/2,r.bottom]}
 const R=Math.hypot(Math.max(at[0]-r.left,r.right-at[0]),Math.max(at[1]-r.top,r.bottom-at[1]))+20,go=!still&&seen&&boxes[0].children.length;
 let f;if(go){f=document.createElement('div');f.className='flood';f.style.background=COLOURS[c][3];st.prepend(f);$$('.flood',st).slice(1).forEach(o=>{st.style.background=o.style.background;o.remove()})}
 boxes.forEach(b=>{while(b.children.length>1)b.firstChild.remove();b.firstChild?.getAnimations().forEach(a=>a.finish())});
 const run=boxes.map((b,k)=>{const m=ims[k];m.alt=W().inC(s,cn());b.append(m);
  if(still||!b.children[1])return;return k||!seen?m.animate({opacity:[0,1]},{duration:500}).finished.catch(()=>{}):go&&spread(m,...at,R)});
 if(f)run.push(spread(f,...at,R));
 setTimeout(tint,go?260:0);
 await Promise.all(run);
 boxes.forEach((b,k)=>{while(b.contains(ims[k])&&b.firstChild!==ims[k])b.firstChild.remove()});if(f)setTimeout(()=>{if(me===tick)st.style.background='';f.remove()},700)}

async function grid(){const me=c;for(const a of $$('.grid a')){const m=$('img',a),src=`img/f${a.dataset.n}-${c}-s.webp`;
 if(!m.getAttribute('src')||still){m.src=src;continue}
 if(m.getAttribute('src')===src)continue;
 const b=a.getBoundingClientRect();if(b.top>innerHeight*1.5||b.bottom<-200){m.src=src;continue}
 load(src).then(n=>{if(me!==c)return;const o=m.cloneNode();m.after(o);m.src=src;o.animate({opacity:[1,0]},{duration:600,fill:'forwards'}).finished.finally(()=>o.remove())})}}

const message=()=>W().text(s,cn(),NEED[need][i()],$('#home').value.trim());
function msg(){const t=message();$('.sum .m').textContent=t;$('#send').href=`sms:${tel(PHONE[0])}?body=${encodeURIComponent(t)}`}
function draw(){const w=W();document.documentElement.lang=am?'am':'en';
 $$('[data-t]').forEach(e=>e.textContent=w[e.dataset.t]);$('#home').placeholder=w.ph;$('#orcall').textContent=w.call;
 $$('.sof button').forEach(b=>{b.ariaPressed=b.dataset.n==s;b.ariaLabel=name(b.dataset.n)});
 $$('.col button').forEach(b=>{b.ariaPressed=b.dataset.c===c;b.ariaLabel=b.title=COLOURS[b.dataset.c][i()]});
 $$('.need button').forEach(b=>{b.ariaPressed=b.dataset.k===need;b.textContent=NEED[b.dataset.k][i()]});
 $$('.now,.bar b').forEach(e=>e.textContent=w.inC(s,cn()));$$('.allin').forEach(e=>e.textContent=w.all(cn()));
 $$('.grid a').forEach(a=>{const n=a.dataset.n;a.href=`fancy-${n}.html${hash()}`;$('b',a).textContent=name(n);$('span',a).textContent=SOFAS[n][am?'am':'en'][0];$('img',a).alt=w.inC(n,cn())});
 $$('a[data-go]').forEach(a=>a.href=a.dataset.go+hash());
 const mo=$('#more');if(mo)mo.href=`fancy-${s}.html${hash()}`;
 if(page){const d=SOFAS[page][am?'am':'en'];$('#name').textContent=name(page);$('#line').textContent=d[0];$$('.facts').forEach(e=>e.innerHTML=d[1].map(t=>`<li>${t}</li>`).join(''))
  const nx=ORDER[(ORDER.indexOf(page)+1)%ORDER.length],a=$('#next');a.href=`fancy-${nx}.html${hash()}`;$('#nextn').textContent=name(nx);$('img',a).src=`img/f${nx}-${c}-s.webp`}
 const t=$('.sum img'),src=`img/f${s}-${c}-s.webp`;if(t.getAttribute('src')!==src)t.src=src;t.alt=w.inC(s,cn());
 $$('.bands button').forEach(b=>$('span',b).textContent=COLOURS[b.dataset.b][i()]);
 msg()}
const set=(o,at)=>{const ch=('s'in o&&o.s!=s)||('c'in o&&o.c!==c);if('s'in o)s=+o.s;if('c'in o)c=o.c;if(!ch)return;try{history.replaceState(null,'',hash())}catch(e){}draw();photos(at);grid()};

document.addEventListener('click',e=>{const j=e.target.closest('a[data-in]');if(j){e.preventDefault();const o=$(j.getAttribute('href'));o.scrollIntoView();o.tabIndex=-1;o.focus({preventScroll:true});return}
 const b=e.target.closest('button');if(!b)return;const r=b.getBoundingClientRect(),at=[r.left+r.width/2,r.top+r.height/2];
 clearTimeout(busy);
 if(b.dataset.c)set({c:b.dataset.c},at);
 else if(b.dataset.n){if(page&&!b.closest('.order'))location.href=`fancy-${b.dataset.n}.html${hash()}`;else set({s:b.dataset.n},at)}
 else if(b.dataset.k){need=b.dataset.k;draw()}
 else if(b.id==='lang'){am=!am;try{history.replaceState(null,'',hash())}catch(e){}draw()}
 else if(b.id==='copy'){const t=message(),done=()=>{b.textContent=W().copied;setTimeout(()=>b.textContent=W().copy,1800)};
  const old=()=>{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();if(ok)done();else{const g=getSelection();g.selectAllChildren($('.sum .m'))}};
  navigator.clipboard?navigator.clipboard.writeText(t).then(done,old):old()}});
if(mouse)document.addEventListener('pointerover',e=>{const b=e.target.closest('[data-c]');if(b)new Image().src=big(s,b.dataset.c)});
$('#home').addEventListener('input',msg);

// one photo, six colours: the band under your finger opens
const bands=$('.bands');if(bands){const ks=Object.keys(COLOURS),n=bands.dataset.n;
 bands.innerHTML=ks.map(k=>`<img src="${big(n,k)}" alt="" loading="lazy">`).join('')+'<div>'+ks.map(k=>`<button type="button" data-b="${k}"><span></span></button>`).join('')+'</div>';
 const open=k=>{let x=0;ks.forEach((q,j)=>{const w=k?(q===k?50:10):100/6,m=$$('img',bands)[j],b=$$('button',bands)[j];m.style.setProperty('--l',`${x}%`);x+=w;m.style.setProperty('--r',`${Math.max(0,100-x)}%`);m.style.transitionDelay='0s';b.style.setProperty('--w',`${w}%`);b.className=q===k?'big':''})};
 const rest=()=>open(phone?c:0);rest();$$('img',bands).forEach((m,j)=>m.style.transitionDelay=`${j*.13}s`);
 const ev=e=>{const b=e.target.closest('button');if(b)open(b.dataset.b)};
 if(mouse)bands.addEventListener('pointerover',ev);bands.addEventListener('focusin',ev);bands.addEventListener('click',e=>{ev(e);const b=e.target.closest('button');if(b)set({c:b.dataset.b})});bands.addEventListener('pointerleave',e=>e.pointerType==='mouse'&&rest());
 if(!still){bands.classList.add('wait');new IntersectionObserver((x,o)=>{if(x[0].isIntersecting){bands.classList.remove('wait');o.disconnect()}},{threshold:.35}).observe(bands)}}

// colour bar: after the first screen, until the order form
const bar=$('.bar'),vis={};const io=new IntersectionObserver(x=>{x.forEach(e=>vis[e.target.className]=e.isIntersecting);bar.classList.toggle('on',!Object.values(vis).some(Boolean))},{rootMargin:'0px 0px -20% 0px'});
$$('.stage,.order,.visit').forEach(e=>io.observe(e));
addEventListener('hashchange',()=>{const [a,b]=location.hash.slice(1).split('-');if(!COLOURS[a])return;const l=b==='am';if(l!==am){am=l;draw()}set({c:a})});

// first visit: the sofa starts in cream, then the colour runs in from the swatch
if(!COLOURS[c0]&&!still){const to=c;c='cream';tint();draw();photos().then(()=>{load(big(s,to));busy=setTimeout(()=>{const b=$(`.ctl .col [data-c=${to}]`).getBoundingClientRect();set({c:to},[b.left+b.width/2,b.top+b.height/2])},1100)});grid()}
else{tint();draw();photos();grid()}
