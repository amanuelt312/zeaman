// Menu, the opening film on the home page, the slider on each kind, and the window tool on the visit page.
{const $=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion:reduce)').matches,bar=document.querySelector('.bar'),menu=document.querySelector('.menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',bar.classList.toggle('on'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('on')){menu.click();menu.focus()}});
if($('c')){const c=$('c'),x=c.getContext('2d'),N=34,small=matchMedia('(max-width:760px)');let set='',I=[],on=0,rest=0,shown=-1;
// l = wide frames, p = narrow frames for phones. Every third frame is a real one; the two between are made on the computer.
const load=()=>{const k=small.matches?'p':'l';if(k===set)return;set=k;shown=-1;c.width=k==='p'?508:1080;c.height=k==='p'?840:960;const L=[];I=L;
const get=(i,u)=>{const m=new Image;m.onload=()=>{m.ok=1;if(I===L)draw()};m.src=u;L[i]=m};get(0,`img/first-${k}.webp`);
const t=document.createElement('script');t.src=`film-${k}.js`;t.onload=()=>{if(I===L&&FILM.k===k)FILM.f.forEach((u,i)=>{if(i)get(i,u)})};document.body.append(t)};
const show=i=>{let b=-1;for(let j=0;j<N;j++)if(I[j]&&I[j].ok&&(b<0||Math.abs(j-i)<Math.abs(b-i)))b=j;if(b>=0&&b!==shown){shown=b;x.drawImage(I[b],0,0,c.width,c.height)}};
const draw=()=>{on=0;const p=still?1:Math.min(1,Math.max(0,scrollY/(($('open').offsetHeight-innerHeight)*.86||1)));show(Math.round(p*(N-1)));$('dark').style.opacity=.62*(1-p)**1.4;clearTimeout(rest);rest=setTimeout(()=>show(Math.round(p*(N-1)/3)*3),160)};
const ask=()=>{if(!on)on=requestAnimationFrame(draw)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',()=>{load();ask()});load();draw()}
if($('stage')){const s=$('stage'),r=$('pull');let id=0;const set=v=>{r.value=v*100;s.style.setProperty('--o',v)};
const to=(b,ms=1300)=>{cancelAnimationFrame(id);const a=r.value/100,t0=performance.now(),f=t=>{const p=still?1:Math.min(1,Math.max(0,(t-t0)/ms));set(a+(b-a)*p*p*(3-2*p));if(p<1)id=requestAnimationFrame(f)};id=requestAnimationFrame(f)};
r.oninput=()=>{cancelAnimationFrame(id);s.style.setProperty('--o',r.value/100)};s.onclick=()=>to(r.value>50?0:1);setTimeout(()=>{if(+r.value===0)to(.55,1800)},700)}
if($('pane')){const C=[['Curtain','cloth',1],['Sheer curtain','sheer',1],['Zebra blind','zebra'],['Slat blind','slat']];let c=Math.max(0,C.findIndex(k=>k[1]===location.hash.slice(1)));
$('cl').innerHTML=C.map(([n,f],i)=>`<button type="button" data-i="${i}"><span style="background-image:url(img/c-${f}.webp)"></span>${n}</button>`).join('');
const draw=()=>{const w=+$('w').value,h=+$('h').value,b=$('wall'),z=getComputedStyle(b),W=b.clientWidth-parseFloat(z.paddingLeft)-parseFloat(z.paddingRight)-14,H=b.clientHeight-parseFloat(z.paddingTop)-parseFloat(z.paddingBottom),s=Math.min(Math.min(W/500,H/350)*1.4,W/w,H/h),p=$('pane'),[n,f,two]=C[c];p.style.width=w*s+'px';p.style.height=h*s+'px';
const [a,d]=p.querySelectorAll('i');a.className=two?'h':'';d.hidden=!two;for(const e of [a,d]){e.style.backgroundImage=`url(img/c-${f}.webp)`;e.style.backgroundSize=two?'100% 100%':`100% ${(f==='zebra'?200:220)*s}px`}
$('ow').textContent=$('tx').textContent=w+' cm';$('oh').textContent=$('ty').textContent=h+' cm';for(const x of $('cl').children)x.setAttribute('aria-pressed',+x.dataset.i===c);
const at=$('at').value.trim();$('go').href=sms(`Hello Semir Curtain. I want a ${n.toLowerCase()}. My window is ${w} cm wide and ${h} cm high.${at?` I am in ${at}.`:''} Can you come and see it?`)};
$('w').oninput=$('h').oninput=$('at').oninput=draw;$('cl').onclick=e=>{const b=e.target.closest('button');if(b){c=+b.dataset.i;draw()}};addEventListener('resize',draw);draw()}}
