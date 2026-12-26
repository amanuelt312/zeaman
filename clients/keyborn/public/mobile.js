{const H=$('.hero'),mob=$('#mob'),its=$$('.it'),ring=$('#ring'),N=its.length,msgs=$$('.msg'),open=$('#open');
let W,HH,Rx,Ry,top0,a=-.15,va=0,goal=null,drag=null,moved=0,vis=true,running=false,last=0,rest=0,cur=-1;const sw=its.map(()=>[0,0]);
const size=()=>{const w=H.clientWidth,h=H.clientHeight;W=w;HH=h;const say=$('.say .w').offsetHeight+Math.max(18,Math.min(46,h*.045)),m=w<760;top0=m?98:86;const space=h-say-top0-14,z=Math.max(56,Math.min(m?136:236,space*.5,w*.32));Rx=m?w*.36:Math.min(w*.36,520);Ry=m?12:20;
its.forEach((e,i)=>{e.style.setProperty('--z',z+'px');e.style.setProperty('--l',Math.max(14,(space-z*1.12-Ry*2)*[.5,1,.35,.95,.7][i])+'px')});
ring.setAttribute('width',Rx*2);ring.setAttribute('height',Ry*2+top0);const y=top0,L=(X,Y)=>`M${Rx} ${y-34}L${X} ${Y}`;
ring.innerHTML=`<path d="M${Rx} 0V${y-34}${L(0,y)}${L(Rx*2,y)}${L(Rx*.6,y+Ry*.9)}${L(Rx*1.4,y+Ry*.9)}" stroke="currentColor" stroke-width="2" opacity=".6" fill="none"/><ellipse cx="${Rx}" cy="${y+3}" rx="${Rx}" ry="${Ry}" fill="none" stroke="#8a5a30" stroke-width="9"/><ellipse cx="${Rx}" cy="${y}" rx="${Rx}" ry="${Ry}" fill="none" stroke="#e0b07a" stroke-width="8"/><circle cx="${Rx}" cy="${y-34}" r="8" fill="#e0b07a"/>`;put()};
const put=()=>its.forEach((e,i)=>{const t=a+i*2*Math.PI/N,d=Math.cos(t);e.style.transform=`translate3d(${(Math.sin(t)*Rx).toFixed(1)}px,${(top0+d*Ry).toFixed(1)}px,0) rotate(${sw[i][0].toFixed(2)}deg) scale(${(.8+.2*d).toFixed(3)})`;e.style.zIndex=d>0?20+Math.round(d*9):5+Math.round(d*4)});
const step=n=>{if(!vis){running=false;return}const dt=Math.min(.04,(n-last)/1000||.016),pa=a;last=n;
if(goal!==null){va+=((goal-a)*9-va*5)*dt;if(Math.abs(goal-a)<.002&&Math.abs(va)<.004){a=goal;va=0;goal=null}}else if(drag===null)va+=((cur<0&&n>rest?.05:0)-va)*1.4*dt;
if(drag===null)a+=va*dt;const sp=(a-pa)/dt;sw.forEach((s,i)=>{const t=a+i*2*Math.PI/N,want=-Math.cos(t)*sp*5+Math.sin(n/1400+i*1.7)*.9;s[1]+=((want-s[0])*26-s[1]*2.4)*dt;s[0]=Math.max(-24,Math.min(24,s[0]+s[1]*dt))});put();requestAnimationFrame(step)};
const start=()=>{if(calm||running||!vis)return;running=true;last=performance.now();requestAnimationFrame(step)};
const pick=i=>{cur=(i+N)%N;const b=-cur*2*Math.PI/N;goal=b+Math.round((a-b)/(2*Math.PI))*2*Math.PI;if(calm){a=goal;goal=null;put()}msgs.forEach((m,k)=>m.classList.toggle('on',k===cur+1));H.classList.add('picked');open.href=its[cur].dataset.href};
$('#nx').onclick=()=>pick(cur+1);$('#pv').onclick=()=>pick(cur<0?N-1:cur-1);
// first touch brings a toy to the front, a touch on the front toy opens its page
its.forEach((e,i)=>e.onclick=()=>{if(moved>8)return;if(i===cur)location.href=e.dataset.href;else pick(i)});
mob.onpointerdown=e=>{drag=e.clientX;moved=0;goal=null;va=0};
addEventListener('pointermove',e=>{if(drag===null)return;const dx=e.clientX-drag;drag=e.clientX;moved+=Math.abs(dx);a+=dx/Rx;va=va*.7+dx/Rx*18;if(calm)put()});
for(const t of ['pointerup','pointercancel'])addEventListener(t,()=>{if(drag===null)return;drag=null;va=Math.max(-4,Math.min(4,va));rest=performance.now()+1500});
new IntersectionObserver(q=>{vis=q[0].isIntersecting;start()}).observe(H);
addEventListener('resize',()=>{if(H.clientWidth!==W||H.clientHeight!==HH||1)size()});size();document.fonts.ready.then(size);start()}
