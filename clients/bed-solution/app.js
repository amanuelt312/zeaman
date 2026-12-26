(()=>{
if(!document.querySelector('#room'))return;
const $=s=>document.querySelector(s),room=$('#room'),t=$('#t'),o=$('#o'),orb=$('.orb'),lays=[...document.querySelectorAll('.lay')];
const ease=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const words=[$('#w1'),$('#w2')].filter(Boolean);let word=0,cur='green';
// Ethiopian clock: 10 at night is 4 o'clock of the evening
const part=h=>h<24?'ከምሽቱ':h<30?'ከሌሊቱ':'ከጠዋቱ';
function paint(){
 const m=+t.value,x=m/480,q=Math.round(m/30)*30,h=22+Math.floor(q/60),mm=String(q%60).padStart(2,'0');
 const h12=(h+11)%12+1,e12=(h%12+5)%12+1,mer=h<28?'at night':'in the morning';
 room.style.setProperty('--t',x);room.style.setProperty('--e',1-ease(.12,.42,x));const d=ease(.62,.96,x);room.style.setProperty('--d',d);
 room.classList.toggle('day',d>.5);
 const s=`${h12}:${mm} <i lang="am">${part(h)} ${e12}${q%60?':'+mm:''} ሰዓት</i>`;if(o.innerHTML!==s)o.innerHTML=s;
 t.setAttribute('aria-valuetext',`${h12}:${mm} ${mer}`);
 const w=x<.3?0:x<.8?1:2;
 if(w!==word){word=w;words.forEach(g=>[...g.children].forEach((c,i)=>{c.classList.toggle('on',i===w);c.toggleAttribute('aria-hidden',i!==w);if(i!==w)c.setAttribute('aria-hidden','true')}))}
}
t.addEventListener('input',()=>{orb.classList.remove('hint');paint()});paint();
// choose a bed: load the light you are looking at first, then the others
const kinds=['deep','eve','day'];
document.querySelectorAll('.pick button').forEach(b=>b.addEventListener('click',()=>{
 const k=b.dataset.k;if(k===cur)return;cur=k;
 document.querySelectorAll('.pick button').forEach(c=>c.setAttribute('aria-pressed',c===b));$('#pk').textContent=b.title;
 lays.forEach((l,i)=>{const img=l.querySelector('img'),so=l.querySelector('source');l.classList.add('wait');
  setTimeout(()=>{if(cur!==k)return;const done=()=>cur===k&&l.classList.remove('wait');img.onload=done;img.onerror=done;
   so.srcset=`img/${k}-${kinds[i]}-p.webp`;img.src=`img/${k}-${kinds[i]}-l.webp`;if(i===1)img.alt=b.title;if(img.complete&&img.naturalWidth)requestAnimationFrame(done)},260)});
}));
})();
(()=>{
// each lamp goes on when its bed is in front of you
const io='IntersectionObserver'in window&&new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('lit',e.isIntersecting)),{rootMargin:'-28% 0px -28% 0px'});
document.querySelectorAll('.bed').forEach(b=>io?io.observe(b):b.classList.add('lit'));
})();

// will it fit: the bed drawn in your own room, to scale
(()=>{
const f=document.querySelector('.fit');if(!f)return;const $=s=>f.querySelector(s);
const M=100,CX=250,T=16,q=n=>n.toFixed(2),cm=n=>Math.round(n*100)+' cm';let w=3.6,l=4,b=1.8;const BL=2;
const set=(e,o)=>{for(const k in o)e.setAttribute(k,o[k])};
const bed=()=>{const r=$('[name=bed]:checked');return r?[r.dataset.n,r.dataset.c]:[f.dataset.n,f.dataset.c]};
function draw(){
 const x=CX-w*M/2,W=w*M,H=l*M,bx=CX-b*M/2,s=(w-b)/2,ft=l-BL,[n,c]=bed();
 set($('#wall'),{x,y:T,width:W,height:H});set($('#clip rect'),{x,y:T,width:W,height:H});set($('#grab'),{transform:`translate(${x+W} ${T+H})`});
 set($('#bed'),{transform:`translate(${bx} ${T})`});set($('#fr'),{width:b*M,fill:c});set($('#mt'),{width:b*M-14});set($('#cv'),{width:b*M-14});
 set($('#hd'),{width:b*M+16,fill:c});const pw=(b*M-34)/2;set($('#p1'),{width:pw});set($('#p2'),{width:pw,x:20+pw+(b*M-34-2*pw)});
 set($('#g1'),{cx:bx-16});set($('#g2'),{cx:bx+b*M+16});
 const tx=(id,x,y,t)=>{const e=$(id);set(e,{x,y});e.textContent=t};
 const big=s<0||ft<0;
 tx('#t1',(x+bx)/2,T+130,s>=.55?cm(s):'');tx('#t2',(x+W+bx+b*M)/2,T+130,s>=.55?cm(s):'');tx('#t3',CX,T+BL*M+ft*M/2+9,ft>=.35?cm(ft):'');
 $('#ow').textContent=q(w)+' m';$('#ol').textContent=q(l)+' m';
 $('.verdict').textContent=big?'Too big for this room. Try a smaller bed.':s>=.6?(ft>=.6?`It fits well. You have ${cm(s)} on each side.`:`It fits, but there is only ${cm(ft)} at your feet.`):s*2>=.6?`It fits if one side is at the wall. The other side has ${cm(s*2)}.`:'It fits, but it is hard to walk around it.';
 $('#send').href=`sms:+251987666662?body=${encodeURIComponent(`Hello Bed Solution. I like ${n}, ${q(b)} m wide. My room is ${q(w)} x ${q(l)} m. How much is it?`)}`;
}
const lim=(v,a,z)=>Math.min(z,Math.max(a,Math.round(v*20)/20));
f.querySelectorAll('.step button').forEach(e=>e.onclick=()=>{const d=+e.dataset.d;e.dataset.k==='w'?w=lim(w+d,2,5):l=lim(l+d,2.2,5);draw()});
f.querySelectorAll('input').forEach(e=>e.oninput=()=>{if(e.name==='size')b=+e.value;draw()});
const g=$('#grab'),svg=$('svg');let on=0;
g.onpointerdown=e=>{on=1;g.setPointerCapture(e.pointerId);e.preventDefault()};
g.onpointermove=e=>{if(!on)return;const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());w=lim((p.x-CX)*2/M,2,5);l=lim((p.y-T)/M,2.2,5);draw()};
g.onpointerup=g.onpointercancel=()=>on=0;draw();
})();
// tell us when you come
(()=>{
const f=document.querySelector('#tell');if(!f)return;
const go=()=>{const v=n=>f.querySelector(`[name=${n}]:checked`).value;f.querySelector('.ask').href=`sms:+251987666662?body=${encodeURIComponent(`Hello Bed Solution. I want to come and see your beds ${v('day')}, ${v('time')}. Is that good?`)}`};
f.oninput=go;go();
})();
