const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const {CARS,LINE}=window.DALLOL;
const birr=n=>n.toLocaleString('en-US'),dayWord=n=>n+(n===1?' day':' days'),carWord=n=>n+(n===1?' car':' cars');
const shortDate=d=>d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const plus=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const wa=t=>'https://wa.me/251981819267?text='+encodeURIComponent(t);
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const big=n=>`img/${n}${innerWidth<=700?'-m':''}.webp`; // smaller pictures on phones
const press=(list,fn)=>list.forEach((b,i)=>b.setAttribute('aria-pressed',fn(b,i)));

// The chosen days stay the same when the customer opens another page.
let from=iso(plus(new Date(),7)),days=3;
try{const s=JSON.parse(sessionStorage.getItem('days'));if(s){days=s.days;if(s.from>=iso(new Date()))from=s.from}}catch(e){}
const keep=()=>{try{sessionStorage.setItem('days',JSON.stringify({from,days}))}catch(e){}};
const when=()=>{const f=new Date(from+'T00:00');return days===1?'on '+shortDate(f):'from '+shortDate(f)+' to '+shortDate(plus(f,days-1))};

// First screen: one car on the road, and the days.
if($('stage')){
  const st=$('stage'),pick=$('pick'),only=st.dataset.car,buttons=pick?$$('button',pick):[];
  let cur=only?CARS.findIndex(c=>c.id===only):0,paint=0,el=st.querySelector('.car');
  const now=()=>{const c=CARS[cur],k=c.colors&&c.colors[paint];return{c,img:k?k[0]:c.img,face:k?k[2]:c.face,color:k?k[1]:''}};
  const text=()=>{const {c,color}=now();
    if(!only){$('name').textContent=c.name;$('num').textContent=c.price?birr(c.price):c.name.split(' ').pop();$('num').classList.toggle('w',!c.price);$('see').href=$('name').href=c.id+'.html'}
    $('per').textContent=c.price?birr(c.price)+' birr a day':'Ask us the price';
    $('days').textContent=dayWord(days);$('from').value=from;$('from').min=iso(new Date());
    $('tot').textContent=c.price?birr(c.price*days)+' birr':'Ask us';
    $('ask').href=wa(`Hello Dallol, I want to rent the ${c.name}${color?' ('+color.toLowerCase()+')':''} for ${dayWord(days)}, ${when()}.${c.price?` The website shows ${birr(c.price*days)} birr.`:''} Is it free?`)};
  const paints=()=>{const c=CARS[cur],p=$('paint');p.hidden=!c.colors;p.innerHTML=(c.colors||[]).map((k,i)=>`<button type="button" style="--c:${k[1]==='White'?'#fff':'#111'}" aria-label="${k[1]}" title="${k[1]}" aria-pressed="${i===paint}"></button>`).join('')};
  const drive=()=>{const {c,img,face}=now();
    if(el){const o=el;o.classList.remove('in');o.classList.add('out');setTimeout(()=>o.remove(),calm?0:620)}
    el=document.createElement('div');el.className='car in';el.style.setProperty('--dir',face);const im=new Image();im.src=big(img);im.alt=c.name;el.append(im);st.append(el);
    st.style.setProperty('--dir',face);st.classList.remove('go');void st.offsetWidth;st.classList.add('go')};
  const show=i=>{i=(i+CARS.length)%CARS.length;if(i===cur)return;cur=i;paint=0;drive();paints();text();
    press(buttons,(b,k)=>k===i);const b=buttons[i];pick.scrollTo({left:b.offsetLeft-pick.clientWidth/2+b.clientWidth/2,behavior:calm?'auto':'smooth'});
    new Image().src=big(CARS[(i+1)%CARS.length].img)};
  $('paint').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=$$('button',$('paint')).indexOf(b);if(i!==paint){paint=i;press($$('button',$('paint')),(_,k)=>k===i);drive();text()}};
  $('more').onclick=()=>{days=Math.min(90,days+1);keep();text()};$('less').onclick=()=>{days=Math.max(1,days-1);keep();text()};
  $('from').onchange=e=>{if(e.target.value&&e.target.value>=iso(new Date()))from=e.target.value;keep();text()};
  if(!only){
    $('next').onclick=()=>show(cur+1);$('prev').onclick=()=>show(cur-1);pick.onclick=e=>{const b=e.target.closest('button');b&&show(buttons.indexOf(b))};
    addEventListener('keydown',e=>{if(e.target.matches('input')||scrollY>innerHeight/2)return;if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
    let x0=null;st.addEventListener('pointerdown',e=>{x0=e.target.closest('button')?null:e.clientX});st.addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;if(Math.abs(d)>50)show(cur+(d<0?1:-1));x0=null});
  }
  paints();text();
}

// All cars: show one kind at a time.
if($('filter')){const bs=$$('button',$('filter')),as=$$('#list a');
  $('filter').onclick=e=>{const b=e.target.closest('button');if(!b)return;press(bs,x=>x===b);$('list').classList.add('open');const k=b.textContent;as.forEach(a=>{a.hidden=!(k==='All cars'||a.dataset.kind===k||(k==='Electric'&&a.dataset.electric))})}}

if($('all'))$('all').onclick=()=>$('list').classList.add('open');

// Wedding line: the first car with flowers, and the cars behind it.
if($('line')){
  const ol=$('line'),price=o=>CARS.find(c=>c.id===o.car).price;let a=0,b=1,n=4,shown=0;
  const li=(o,first,fresh)=>`<li${fresh?' class="new"':''} style="--s:${o.s}"><img src="${big(o.img)}" alt="${o.label}">${first?`<img class="fl" src="img/bouquet.webp" alt="Flowers" style="--x:${o.f[0]};--y:${o.f[1]}">`:''}</li>`;
  const size=()=>{const w=ol.parentElement.clientWidth,all=LINE[a].s+n*LINE[b].s;ol.style.setProperty('--w',Math.max(innerWidth<700?175:120,Math.min(innerWidth<700?230:440,(w*.92-n*18)/all))+'px')};
  const draw=(all)=>{const items=[LINE[a],...Array(n).fill(LINE[b])];ol.innerHTML=items.map((o,i)=>li(o,i===0,all||i>shown)).join('');shown=n;size();
    press($$('button',$('lead')),(_,i)=>i===a);press($$('button',$('rest')),(_,i)=>i===b);
    $('n').textContent=carWord(n);$('many').textContent=carWord(n+1);const pa=price(LINE[a]),pb=price(LINE[b]),ok=pa&&(pb||!n);$('wtot').textContent=ok?birr(pa+n*(pb||0))+' birr':'Ask us';
    $('wask').href=wa(`Hello Dallol, I want cars for a wedding. First car with flowers: ${LINE[a].label}.${n?` Cars behind it: ${n} ${LINE[b].label}.`:''}${ok?` The website shows ${birr(pa+n*(pb||0))} birr for one day.`:''} Are they free?`)};
  $('lead').onclick=e=>{const x=e.target.closest('button');if(x){a=$$('button',$('lead')).indexOf(x);draw()}};
  $('rest').onclick=e=>{const x=e.target.closest('button');if(x){b=$$('button',$('rest')).indexOf(x);shown=0;draw()}};
  $('nmore').onclick=()=>{n=Math.min(10,n+1);draw()};$('nless').onclick=()=>{n=Math.max(0,n-1);draw()};
  addEventListener('resize',size);draw();
  new IntersectionObserver((es,ob)=>{if(es[0].isIntersecting){ob.disconnect();shown=-1;draw()}},{threshold:.35}).observe(ol.parentElement);
}
$$('[data-use]').forEach(a=>a.href=wa('Hello Dallol, '+a.dataset.use));

// If the phone restarts the page, go back to where the customer was.
try{
  const spot='spot:'+location.pathname;let t;
  addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>sessionStorage.setItem(spot,Math.round(scrollY)),200)},{passive:true});
  const y=+sessionStorage.getItem(spot),nav=performance.getEntriesByType('navigation')[0];
  if(nav&&nav.type==='reload'&&y>0)addEventListener('load',()=>{if(scrollY<10)scrollTo({top:y,behavior:'instant'})});
}catch(e){}
