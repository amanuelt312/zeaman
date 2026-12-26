// The chosen day is kept in the address (#2027-01-02), so it stays the same from page to page.
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const EM=['መስከረም','ጥቅምት','ኅዳር','ታኅሣሥ','ጥር','የካቲት','መጋቢት','ሚያዝያ','ግንቦት','ሰኔ','ሐምሌ','ነሐሴ','ጳጉሜን'];
const eth=d=>{const j=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)+2440588,r=(j-1723856)%1461,n=r%365+365*Math.floor(r/1460);return[EM[Math.floor(n/30)],n%30+1]};
const ethS=d=>eth(d).join(' '),longDate=d=>`${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,small=()=>innerWidth<=760;
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,0)}-${String(d.getDate()).padStart(2,0)}`,from=s=>{const[y,m,d]=s.split('-');return new Date(y,m-1,d,12)};
const today=new Date();today.setHours(12,0,0,0);const plus=n=>{const d=new Date(today);d.setDate(d.getDate()+n);return d};
let date,dress=PAGE.home?null:PAGE;
const swap=(box,e,s)=>{const o=box.querySelector('.now');e.classList.add('now');
 if(o){box.querySelectorAll('.out').forEach(x=>x.remove());o.classList.remove('now','in');o.classList.add('out');o.addEventListener('animationend',()=>o.remove());if(still)o.remove();e.classList.add('in')}box.style.setProperty('--s',s||1);box.append(e)};
const saved=()=>{const h=location.hash.slice(1);if(/^\d{4}-\d\d-\d\d$/.test(h)&&h>=iso(today))return h;try{const s=sessionStorage.getItem('day');if(s>=iso(today))return s}catch(e){}return iso(plus((6-today.getDay()+7)%7||7))};
function setDay(d,first){if(!date||+d!=+date){const e=document.createElement('span');e.innerHTML=[...''+d.getDate()].map(x=>`<b>${x}</b>`).join('');if(d.getDate()>9)e.className='two';swap($('.num'),e,date&&d<date?-1:1)}
 date=d;const s=iso(d);try{sessionStorage.setItem('day',s)}catch(e){}
 if(!first)try{history.replaceState(null,'','#'+s)}catch(e){}
 $$('a[data-day],a.card').forEach(a=>a.href=a.getAttribute('href').split('#')[0]+'#'+s);paint();text()}
function text(){if(!dress)return;const g=$('#go'),on=`${date.getDate()} ${MONTHS[date.getMonth()]}`;
 g.textContent=PAGE.home&&small()?`${dress.n}: free on ${date.getDate()} ${MONTHS[date.getMonth()].slice(0,3)}?`:`Is it free on ${on}?`;
 g.href=`https://t.me/inbox990?text=${encodeURIComponent(`Hello Stylend, is the ${dress.n.toLowerCase()} free on ${longDate(date)} (${ethS(date)})? How much is it to rent?`)}`}
let paint;
if(PAGE.home){
 const L=PAGE.d,cal=$('.cal'),pick=$('#pick');let k=0;pick.min=iso(today);
 for(let i=0;i<35;i++){const d=plus(i),b=document.createElement('button');b.dataset.d=iso(d);b.innerHTML=`${i&&d.getDate()>1?DAYS[d.getDay()].slice(0,3):MONTHS[d.getMonth()].slice(0,3)}<br><b>${d.getDate()}</b>`;b.setAttribute('aria-label',longDate(d));b.onclick=()=>setDay(d);cal.append(b)}
 let n=0;paint=()=>{pick.value=iso(date);$('#day').textContent=longDate(date);$('#eth').textContent=ethS(date);
  cal.querySelectorAll('button').forEach(b=>{const on=b.dataset.d==iso(date);b.setAttribute('aria-pressed',on);if(on)cal.scrollTo({left:b.offsetLeft-cal.offsetLeft-cal.clientWidth/2+28,behavior:still||!n?'auto':'smooth'})});n++;if(dress)$('#see').href=dress.u+'#'+iso(date)};
 const src=d=>`img/${d.id}${small()?'-m':''}.webp`;
 const show=(i,s)=>{k=(i+L.length)%L.length;dress=L[k];const p=document.createElement('img');p.src=src(dress);p.alt=dress.n+', open its page';p.draggable=false;swap($('.dress'),p,s);$('#see').href=dress.u+'#'+iso(date);$('#name').textContent=dress.n;$('#cost').textContent=dress.p?dress.p.toLocaleString('en')+' birr to rent':'Ask us for the price';text();new Image().src=src(L[(k+1)%L.length])};
 setDay(from(saved()),1);show(0);
 pick.onchange=()=>{if(pick.value>=iso(today))setDay(from(pick.value))};
 $('.ar.p').onclick=()=>show(k-1,-1);$('.ar.n').onclick=()=>show(k+1,1);
 let x0,moved;const st=$('.stage');st.addEventListener('pointerdown',e=>{x0=e.clientX;moved=0});st.addEventListener('pointerup',e=>{const x=e.clientX-x0;if(Math.abs(x)>40){moved=1;show(k+(x<0?1:-1),x<0?1:-1)}});
 $('#see').addEventListener('click',e=>{if(moved)e.preventDefault()});
 addEventListener('keydown',e=>{if(e.target.tagName=='INPUT')return;if(e.key=='ArrowRight')show(k+1,1);if(e.key=='ArrowLeft')show(k-1,-1)});
 const filter=f=>{$$('.pick button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f==f));$$('.row .card').forEach(c=>c.hidden=!!f&&!c.dataset.g.includes(f))};
 $('.pick').onclick=e=>{const b=e.target.closest('button');if(b)filter(b.dataset.f)};
 $('#white').onclick=()=>{filter('w');$('#dresses').scrollIntoView({behavior:still?'auto':'smooth'})};
 try{if(sessionStorage.getItem('at')){sessionStorage.removeItem('at');$('#dresses').scrollIntoView()}}catch(e){}
}else{
 let y,m;const days=$('.days');
 const draw=()=>{const f=new Date(y,m,1,12),pad=(f.getDay()+6)%7,len=new Date(y,m+1,0).getDate(),a=eth(f)[0],b=eth(new Date(y,m,len,12))[0];
  $('#mon').textContent=`${MONTHS[m]} ${y}`;$('#emon').textContent=a==b?a:`${a} / ${b}`;$('[data-m="-1"]').disabled=y==today.getFullYear()&&m==today.getMonth();
  days.innerHTML='<i></i>'.repeat(pad)+Array.from({length:len},(_,i)=>{const d=new Date(y,m,i+1,12),s=iso(d);return `<button data-d="${s}" aria-label="${longDate(d)}" aria-pressed="${s==iso(date)}" ${s<iso(today)?'disabled':''}>${i+1}<small>${eth(d)[1]}</small></button>`}).join('')};
 paint=()=>{y=date.getFullYear();m=date.getMonth();draw()};
 $$('.mb').forEach(b=>b.onclick=()=>{const d=new Date(y,m+ +b.dataset.m,1);y=d.getFullYear();m=d.getMonth();draw()});
 days.onclick=e=>{const b=e.target.closest('button');if(b){const s=b.dataset.d;setDay(from(s));days.querySelector(`[data-d="${s}"]`).focus()}};
 setDay(from(saved()),1);
 $$('[data-at]').forEach(a=>a.onclick=()=>{try{sessionStorage.setItem('at',1)}catch(e){}});
}
addEventListener('resize',text);
addEventListener('pageshow',e=>{if(e.persisted){const s=saved();if(s!=iso(date))setDay(from(s))}});
