{const R=document.documentElement,B=document.body,$=i=>document.getElementById(i),f=x=>x.toLocaleString('en-US');
document.querySelectorAll('[data-until]').forEach(e=>{if(new Date()>=new Date(e.dataset.until+'T00:00')){e.hidden=true;e.nextElementSibling.hidden=false}});
const A=document.querySelector('.ask');let n=2;const count=()=>{if(!A)return;const s=f(n*A.dataset.price);$('n').textContent=n;$('tot').innerHTML=`<span class="e">${s} birr</span><span class="a" lang="am">${s} ብር</span>`;
$('ask').href='sms:+251948003812?&body='+encodeURIComponent(`Hello Heavenly Hiking. I want ${n} ${n>1?'places':'place'} on the ${A.dataset.name} trip. When is the next one?`);A.querySelector('[data-d="-1"]').disabled=n<2;A.querySelector('[data-d="1"]').disabled=n>29};
if(A){A.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{n=Math.max(1,Math.min(30,n+ +b.dataset.d));count()});count()}
const alt=$('alt');let P=[],q=0;const Z=[...document.querySelectorAll('.z')];
const meas=()=>{P=Z.map(e=>{const r=e.getBoundingClientRect();return{t:r.top+scrollY,c:r.top+scrollY+r.height/2,m:+e.dataset.m,s:getComputedStyle(e)}});run()};
const run=()=>{q=0;const y=scrollY;let k=-1;P.forEach((p,i)=>{if(p.t<=y+70)k=i});if(B.classList.contains('home')||k>=0){R.style.setProperty('--bar',k<0?'':P[k].s.getPropertyValue('--z'));R.style.setProperty('--baron',k<0?'':P[k].s.getPropertyValue('--on'))}else{R.style.removeProperty('--bar');R.style.removeProperty('--baron')}
if(k<0&&B.classList.contains('trip')){B.style.removeProperty('--bar');B.style.removeProperty('--baron')}else if(B.classList.contains('trip')){B.style.setProperty('--bar',P[k].s.getPropertyValue('--z'));B.style.setProperty('--baron',P[k].s.getPropertyValue('--on'))}
if(alt){B.classList.toggle('on',y>innerHeight*.5);const v=y+innerHeight/2;let i=0;while(i<P.length-1&&v>P[i+1].c)i++;const a=P[i],b=P[i+1]||a,g=b.c>a.c?Math.max(0,Math.min(1,(v-a.c)/(b.c-a.c))):0;alt.textContent=f(Math.round(a.m+(b.m-a.m)*g))+' m'}};
addEventListener('scroll',()=>{q||(q=requestAnimationFrame(run))},{passive:true});addEventListener('resize',meas);addEventListener('load',meas);new ResizeObserver(meas).observe(B);
$('lang').onclick=()=>{const l=R.dataset.lang==='am'?'en':'am';R.dataset.lang=R.lang=l;try{localStorage.hhLang=l}catch(e){}meas()}}
