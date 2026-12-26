const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const sms=t=>'sms:+251972108888?&body='+encodeURIComponent(t);
$$('[data-sms]').forEach(a=>a.href=sms(a.dataset.sms));
// dates in both calendars
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const day=v=>{const[y,m,d]=(v||'').split('-').map(Number);return y>1900&&m&&d?new Date(y,m-1,d):null};
const greg=d=>d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const eth=d=>{try{return new Intl.DateTimeFormat('am-ET-u-ca-ethiopic',{month:'long',day:'numeric'}).format(d)}catch{return''}};
const both=(el,d)=>{el.replaceChildren();if(!d)return;const am=root.dataset.l==='am',b=document.createElement('b');b.textContent=am?eth(d):greg(d);el.append(b,am?greg(d):eth(d))};
const draws=[];const redraw=()=>draws.forEach(f=>f());
$('#lang').onclick=()=>{const l=root.dataset.l==='am'?'en':'am';root.dataset.l=root.lang=l;try{localStorage.kbl=l}catch{}redraw();dispatchEvent(new Event('resize'))};
const dt=$('#dt');if(dt){const n=new Date;n.setDate(n.getDate()-4);dt.value=iso(n);
draws.push(()=>{const b=day(dt.value),p=$$('.three .d');if(!b)return;const add=m=>{const y=b.getFullYear(),k=new Date(y,b.getMonth()+m,b.getDate());return k.getDate()===b.getDate()?k:new Date(y,b.getMonth()+m+1,0)};const w=new Date(b);w.setDate(w.getDate()+7);const L=[w,add(6),add(12)];p.forEach((e,i)=>both(e,L[i]));
$('#askd').href=sms(`Hello Keyborn Studio. Birth date: ${greg(b)}. I want to ask for photos in the first weeks (from ${greg(L[0])}), at six months (${greg(L[1])}) and on the first birthday (${greg(L[2])}).`)});dt.oninput=redraw}
const bd=$('#bd');if(bd){const n=new Date;bd.min=iso(n);n.setDate(n.getDate()+7);bd.value=iso(n);draws.push(()=>{const d=day(bd.value);both($('#eth'),d);const a=$('#ask');a.href=sms(`Hello Keyborn Studio. I want to ask about: ${a.dataset.n}.${d?` Is ${greg(d)} free?`:''}`)});bd.oninput=redraw}
redraw();
// one toy on a string: push it and it swings
const toy=$('.toy');if(toy&&!calm){let a=16,v=0,last=0,run=false,on=true;const step=n=>{const t=Math.min(.04,(n-last)/1000||.016);last=n;v+=(-a*13-v*.55)*t;a+=v*t;toy.style.transform=`rotate(${a.toFixed(2)}deg)`;if(on&&(Math.abs(a)>.05||Math.abs(v)>.1))requestAnimationFrame(step);else run=false};const go=()=>{if(!run){run=true;last=performance.now();requestAnimationFrame(step)}};
toy.onpointerenter=e=>{if(e.pointerType==='mouse'){v+=e.movementX<0?-38:38;go()}};toy.onclick=e=>{const r=toy.getBoundingClientRect();v+=e.clientX>r.left+r.width/2?-70:70;go()};new IntersectionObserver(q=>{on=q[0].isIntersecting;if(on)go()}).observe(toy)}
