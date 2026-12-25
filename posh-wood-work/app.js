const $=i=>document.getElementById(i),clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let am=false;const L=()=>am?'am':'en',t=k=>(am?AM:EN)[k];
const store={get:k=>{try{return localStorage.getItem(k)}catch{}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch{}}};

/* A row of numbered pictures on a canvas. Scrolling or a slider moves through them. */
class Seq{
  constructor(c,o){Object.assign(this,{c,x:c.getContext('2d'),cur:0,want:0,im:[],shown:-1},o);
    this.ro=new ResizeObserver(()=>this.size());this.ro.observe(c);
    const tick=()=>{if(!c.isConnected)return this.ro.disconnect();const d=this.want-this.cur;if(Math.abs(d)>.0005){this.cur+=still?d:d*.18;this.draw()}requestAnimationFrame(tick)};requestAnimationFrame(tick)}
  load(dir){if(this.dir===dir)return;this.dir=dir;const n=this.n,im=this.im=[];this.shown=-1;
    // first and last pictures first, then the gaps, so any scroll position has something to show
    const order=[0,n-1];for(let s=8;s>=1;s>>=1)for(let i=0;i<n;i+=s)if(!order.includes(i))order.push(i);
    let at=0;const next=()=>{if(at>=order.length||this.dir!==dir)return;const i=order[at++],m=new Image();m.onload=async()=>{try{await m.decode()}catch{}im[i]=m;if(this.im===im)this.draw(true);next()};m.onerror=next;m.src=dir+String(i).padStart(2,'0')+'.webp'};
    for(let k=0;k<6;k++)next()}
  size(){const r=Math.min(devicePixelRatio||1,innerWidth<761?2:1.5),b=this.c.getBoundingClientRect();if(!b.width)return;this.c.width=Math.round(b.width*r);this.c.height=Math.round(b.height*r);this.draw(true)}
  near(i){for(let d=0;d<this.n;d++){if(this.im[i-d])return i-d;if(this.im[i+d])return i+d}return -1}
  draw(force){const W=this.c.width,H=this.c.height,i=this.near(Math.round(this.cur*(this.n-1)));const z=this.zoom?this.zoom(this.cur):1;if(i<0||!W||(i===this.shown&&z===this.z&&!force))return;this.z=z;this.shown=i;
    const m=this.im[i],a=m.naturalWidth/m.naturalHeight,w=Math.max(W,H*a)*z,h=w/a;this.x.imageSmoothingQuality='high';this.x.drawImage(m,(W-w)*(z>1?1:this.px??.5),(H-h)*(this.py??.5),w,h)}
}

/* --- the film --- */
const film=$('film'),li=[...$('steps').children],cut=[0,.18,.55,.84,1];
const seq=new Seq($('cv'),{n:48,py:.62,
  // the wide film starts a little closer, so the window does not stand behind the first words
  zoom:q=>{if(small())return 1;const k=clamp(q/.2);return 1+.125*(1-k*k*(3-2*k))}});
const small=()=>innerWidth<761||innerWidth/innerHeight<.85;
const pickSet=()=>seq.load(small()?'img/tall/':'img/wide/');
const roll=()=>{if($('home').hidden)return $('head').classList.remove('night');const r=film.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight)),q=seq.want=clamp((p-.04)/.86);
  $('hi').classList.toggle('gone',q>.02);$('done').classList.toggle('gone',q<.985);$('head').classList.toggle('night',q>.94&&r.bottom>90);$('head').classList.toggle('solid',r.bottom<=90);
  const one=innerWidth<761;li.forEach((e,i)=>{e.style.setProperty('--p',clamp((q-cut[i])/(cut[i+1]-cut[i])));e.classList.toggle('on',one?(q>=cut[i]&&(q<cut[i+1]||i==3)):q>=cut[i])})};
addEventListener('scroll',roll,{passive:true});addEventListener('resize',()=>{pickSet();roll()});
let run=0;for(const e of['wheel','touchstart','keydown','pointerdown'])addEventListener(e,()=>{run=0},{passive:true});
$('go').onclick=()=>{const a=scrollY,b=film.offsetTop+film.offsetHeight-innerHeight;if(still)return scrollTo(0,b);const t0=performance.now(),me=run=t0;
  const f=now=>{if(run!==me)return;const k=clamp((now-t0)/11000);scrollTo({top:a+(b-a)*k,behavior:'instant'});k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};

/* --- before and after --- */
const seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){seen.unobserve(e.target);e.target.go()}}),{threshold:.45});
const compare=(box,r)=>{const n=r[L()][0];box.innerHTML=`<img src="img/room/${r.img}.webp" width="1600" height="1200" alt="${n}: ${t('ready')}"><img class="e" src="img/room/${r.img}-0.webp" width="1600" height="1200" alt=""><i class="bar"></i><span class="tag l">${t('empty')}</span><span class="tag r">${t('ready')}</span><input type="range" min="0" max="100" step="any" value="100" aria-label="${t('drag')}">`;
  const i=box.querySelector('input'),set=v=>{box.style.setProperty('--x',v);i.value=v;box.dataset.at=v<14?'r':v>86?'l':''};set(96);let free=true;i.oninput=()=>{free=false;set(+i.value)};
  const pic=[...box.querySelectorAll('img')];
  box.go=async()=>{await Promise.all(pic.map(p=>p.decode().catch(()=>{})));const end=22;if(still)return set(end);const t0=performance.now();const f=now=>{if(!free||!i.isConnected)return;const k=clamp((now-t0)/1500),e=1-(1-k)**4;set(96+(end-96)*e);k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};seen.observe(box)};
let at=0;const names=()=>{$('names').innerHTML=ROOMS.map((r,i)=>`<button type="button" aria-pressed="${i==at}">${r[L()][0]}</button>`).join('');[...$('names').children].forEach((b,i)=>b.onclick=()=>{at=i;[...$('names').children].forEach((c,j)=>c.setAttribute('aria-pressed',i==j));b.scrollIntoView({block:'nearest',inline:'center',behavior:still?'auto':'smooth'});room()})};
const room=()=>{const r=ROOMS[at];$('what').textContent=r[L()][1];$('more').href='#'+r.id;compare($('cmp'),r)};

/* --- one page for each product --- */
const pick={door:'wanza',top:'light',glass:'smoke'},need=new Set(['kitchens']);let mine=false;
const opt=(k,v)=>KIT[k].o.find(o=>o[0]==v)[am?2:1];
const kitchen=()=>{const el=$('tool');el.className='kit';el.innerHTML=`<div class="pic"></div><form>${Object.keys(KIT).map(k=>`<fieldset><legend>${KIT[k][L()]}<b></b></legend><div class="opts">${KIT[k].o.map(o=>`<label><input type="radio" name="${k}" value="${o[0]}" ${pick[k]==o[0]?'checked':''}>${k=='door'?`<span class="sw" style="background-image:url(img/k/sw-${o[0]}.webp)"></span><span class="vh">${o[am?2:1]}</span>`:`<span class="chip">${o[am?2:1]}</span>`}</label>`).join('')}</div></fieldset>`).join('')}<button class="btn" type="button">${t('mine')}</button></form>`;
  const pic=el.querySelector('.pic'),pool={},layer=(k,s)=>pool[k]||(pool[k]=pic.appendChild(Object.assign(new Image(),{src:s,alt:''})));let turn=0;
  const show=async()=>{const me=++turn;el.querySelector('legend b').textContent=opt('door',pick.door);const k=pick.door+'-'+pick.top,a=layer(k,`img/k/${k}.webp`),g=pick.glass=='smoke'?null:layer('g-'+pick.glass,`img/k/glass-${pick.glass}.webp`);
    a.alt=`${opt('door',pick.door)}, ${opt('top',pick.top)}, ${opt('glass',pick.glass)}`;try{await Promise.all([a.decode(),g&&g.decode()])}catch{}if(me!=turn)return;
    for(const q in pool){pool[q].style.zIndex=q.startsWith('g-')?2:1;pool[q].classList.toggle('on',pool[q]==a||pool[q]==g)}};
  el.querySelector('form').onchange=e=>{pick[e.target.name]=e.target.value;mine=true;show();write()};el.querySelector('button').onclick=()=>{mine=true;order('kitchens')};show()};
const closet=()=>{const el=$('tool');el.className='clo';el.innerHTML=`<canvas role="img" aria-label="${ROOMS[1][L()][1]}"></canvas><button class="btn" type="button">${t('open')}</button>`;
  const s=new Seq(el.querySelector('canvas'),{n:28,py:.6});s.load('img/c/');const b=el.querySelector('button');let open=false,go=0;
  const flip=()=>{open=!open;b.textContent=t(open?'close':'open');const from=s.want,to=open?1:0,t0=performance.now(),me=++go;const f=now=>{if(me!=go||!b.isConnected)return;const k=still?1:clamp((now-t0)/1700);s.want=from+(to-from)*k;k<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};b.onclick=flip;el.querySelector('canvas').onclick=flip;setTimeout(()=>{if(b.isConnected&&!open&&!go)flip()},1100)};
const page=i=>{const r=ROOMS[i],d=r[L()],nx=ROOMS[(i+1)%ROOMS.length];$('page').innerHTML=`<div class="wrap ph"><h1>${d[0]}</h1><p>${d[1]}</p></div><div class="wrap"><div id="tool"></div></div>
 <div class="wrap get"><h2>${t('get')}</h2><ul>${d[2].map(x=>`<li>${x}</li>`).join('')}</ul></div>
 <div class="wrap nx"><button class="btn" type="button" id="ask">${t('ask')}</button><a href="#${nx.id}">${t('next')}: <b>${nx[L()][0]}</b></a></div>`;
 if(i==0)kitchen();else if(i==1)closet();else{$('tool').className='cmp';compare($('tool'),r)}$('ask').onclick=()=>order(r.id)};
const order=id=>{need.clear();need.add(id);chips();write();$('order').scrollIntoView({behavior:still?'auto':'smooth'})};

/* --- the message --- */
const chips=()=>{$('need').innerHTML=ROOMS.map(r=>`<label><input type="checkbox" value="${r.id}" ${need.has(r.id)?'checked':''}><span class="chip">${r[L()][0]}</span></label>`).join('')};
const write=()=>{const f=$('form'),v=ROOMS.filter(r=>need.has(r.id)).map(r=>am?r.am[0]:r.one),w=f.where.value.trim(),m=f.wide.value.trim();
  const list=v.length>1?v.slice(0,-1).join(', ')+t('and')+v.at(-1):v[0];const low=x=>am?x:x.toLowerCase();
  const s=[t('m0'),list&&t('m1')(list),mine&&need.has('kitchens')&&t('mk')(am?opt('door',pick.door):pick.door=='wanza'?'Wanza wood':low(opt('door',pick.door)),low(opt('top',pick.top)),low(opt('glass',pick.glass))),w&&t('m2')(w),m&&t('m3')(m),t('m4')].filter(Boolean).join(' ');
  $('msg').textContent=s;$('sms').href='sms:+251916414141?body='+encodeURIComponent(s);return s};
$('need').onchange=e=>{e.target.checked?need.add(e.target.value):need.delete(e.target.value);write()};$('form').oninput=write;$('form').onsubmit=e=>e.preventDefault();
$('copy').onclick=async()=>{const s=write();let ok=false;try{await navigator.clipboard.writeText(s);ok=true}catch{const r=document.createRange();r.selectNodeContents($('msg'));const g=getSelection();g.removeAllRanges();g.addRange(r);try{ok=document.execCommand('copy')}catch{}}
  if(ok){$('copy').textContent=t('copied');setTimeout(()=>$('copy').textContent=am?AM.copy:base.copy,1800)}};

/* --- language --- */
const base={},each=(a,f)=>document.querySelectorAll(`[data-${a}]`).forEach(e=>f(e,e.getAttribute('data-'+a)));
each('t',(e,k)=>base[k]=e.innerHTML);each('ta',(e,k)=>base['a:'+k]=e.getAttribute('aria-label'));each('tp',(e,k)=>base[k]=e.placeholder);
const lang=v=>{am=v;document.documentElement.lang=am?'am':'en';each('t',(e,k)=>e.innerHTML=am?AM[k]:base[k]);each('ta',(e,k)=>e.setAttribute('aria-label',am?AM[k]:base['a:'+k]));each('tp',(e,k)=>e.placeholder=am?AM[k]:base[k]);
  $('lang').textContent=am?'English':'አማርኛ';$('lang').lang=am?'en':'am';store.set('lang',L());names();room();chips();write();if(now>=0)page(now)};
$('lang').onclick=()=>lang(!am);

/* --- moving between pages --- */
let now=-1,keep=0;const route=first=>{const h=location.hash.slice(1),i=ROOMS.findIndex(r=>r.id==h),was=now;
  if(i>=0){if(was<0&&!first)keep=last;now=i;$('home').hidden=true;$('page').hidden=false;page(i);scrollTo({top:0,behavior:'instant'})}
  else if(was>=0&&(h==='order'||h==='visit')){/* these two are on every page */}
  else{now=-1;$('page').hidden=true;$('page').innerHTML='';$('home').hidden=false;if(was>=0||first){const e=h&&h!=='home'&&$(h);e?e.scrollIntoView({behavior:'instant'}):scrollTo({top:was>=0&&!h?keep:0,behavior:'instant'})}}
  document.title=i>=0?`${ROOMS[i][L()][0]} | Posh Wood Work`:'Posh Wood Work: from empty room to finished kitchen';$('head').classList.toggle('sub',now>=0);roll()};
let last=0;addEventListener('scroll',()=>{if(now<0)last=scrollY},{passive:true});
addEventListener('hashchange',()=>route());
document.querySelector('.mark').addEventListener('click',e=>{if(now<0){e.preventDefault();scrollTo({top:0,behavior:still?'auto':'smooth'})}});
pickSet();lang(store.get('lang')==='am');route(true);
