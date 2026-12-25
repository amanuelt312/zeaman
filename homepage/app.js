{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
// The four cards: stacked at the start, then the top one lifts away at each step
const st=$('#st'),P=$$('#st .p'),E=$$('#st .e'),T=$$('.t'),tour=$('#tour'),N=P.length;tour.style.setProperty('--steps',N+1);let cur=0,live=0;
const ease=x=>x*x*(3-2*x),clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function paint(){const s=cur,wide=innerWidth>820,o=ease(clamp(s,0,1)),g=wide?52+o*20:56+o*12,k=Math.round(s);
 const size=wide?Math.min(1.3,innerWidth/1180,innerHeight/640):Math.min(.8,innerWidth/560,innerHeight/1080);
 st.style.transform=`scale(${size}) rotateX(${50-o*14}deg) rotateZ(${-30+o*20}deg)`;
 P.forEach((p,i)=>{const layer=N-1-i,up=ease(clamp(s-1-layer,0,1)),off=-up*(wide?200:140),z=(i-(N-1)/2)*g+clamp(s-1,0,N-1)*g*.6+up*280,x=`translate3d(${off}px,${off}px,`;
  p.style.transform=x+z+'px)';E[i].style.transform=x+(z-10)+'px)';p.style.opacity=E[i].style.opacity=clamp(1-up*1.3,0,1)});
 T.forEach((t,i)=>t.classList.toggle('on',i===k))}
function step(){const r=tour.getBoundingClientRect(),want=clamp(-r.top/(r.height-innerHeight)*N,0,N),q=matchMedia('(prefers-reduced-motion:reduce)').matches?Math.round(want):want;cur+=(q-cur)*.16;if(Math.abs(q-cur)<.002)cur=q;paint();live=cur!==q?requestAnimationFrame(step):0}
addEventListener('scroll',()=>live||=requestAnimationFrame(step),{passive:true});addEventListener('resize',paint);step();
// Language
let am=false;const keep=(k,v)=>{try{return v===undefined?localStorage.getItem(k):localStorage.setItem(k,v)}catch{return null}};
function language(v){am=v;root.lang=v?'am':'en';$$('[data-am]').forEach(e=>{e.dataset.en??=e.textContent;e.textContent=v?e.dataset.am:e.dataset.en});const b=$('#lang');b.textContent=v?'English':'አማርኛ';b.lang=v?'en':'am';$$('.tg').forEach(e=>e.href='https://t.me/amanuelt312?text='+encodeURIComponent($('#text').textContent))}
$('#lang').onclick=()=>{language(!am);keep('lang',am?'am':'en')};if(keep('lang')==='am')language(true);
}
