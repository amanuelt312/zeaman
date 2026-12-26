// Fab Beauty Lab: booking message, pedicure steps, nail colours, bridesmaids
{
const SMS='+251913630213',PHONES=['0913 630 213','0930 856 450'];
const ITEMS={
  index:['The Platinum pedicure','The Special pedicure','The Golden pedicure','The Diamond pedicure','Nails','Makeup for a wedding','Makeup for a party','Makeup for a holiday','Bridesmaids makeup'],
  pedicure:['The Special pedicure','The Golden pedicure','The Platinum pedicure','The Diamond pedicure'],
  nails:['Nails','Nails and a pedicure'],
  makeup:['Makeup for a wedding','Makeup for a party','Makeup for a holiday','Bridesmaids makeup']};
ITEMS.visit=ITEMS.index;
const STEPS=[['Steam','steam','Warm steam makes the skin soft before we begin.','50% 100%'],['Cream','cream','Cream goes on from the knee down to the foot.','50% 75%'],['Massage','massage','A slow foot massage on a warm pink towel.','50% 75%'],['Nails','lace-close','Your nails are done at the same time.','50% 45%']];
const LIGHT=['--violet','--pink','--coral','--blue'];
const COLOURS=[['red','#c8102e'],['soft pink','#ffc2d4'],['white','#fffaf5'],['violet','#6a2bd9'],['gold','#dfa02d'],['dark brown','#4a1f16']];
// nail outlines on a 60 wide finger; the finger itself is the same for all
const SHAPES=[['almond','M30 4c11 14 17 34 17 60 0 19-7 28-17 28s-17-9-17-28C13 38 19 18 30 4Z'],['square','M15 14h30c2 0 3 1 3 3v47c0 19-8 28-18 28s-18-9-18-28V17c0-2 1-3 3-3Z'],['short and round','M30 32c10 0 17 7 17 19v13c0 19-7 28-17 28s-17-9-17-28V51c0-12 7-19 17-19Z']];
const q=s=>document.querySelector(s),page=document.body.dataset.page;
let extra=()=>'';

// ---- links: pages open in place, #places scroll
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href');
  if(a.hasAttribute('data-go')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();location.href=h}
  else if(h?.startsWith('#')){e.preventDefault();q(h)?.scrollIntoView();if(a.classList.contains('skip'))q('#what').focus()}});

// ---- booking
q('.book').innerHTML=`<form><label>What would you like?<select id="what">${ITEMS[page].map(x=>`<option>${x}</option>`).join('')}</select></label><label>Which day?<input id="day" type="date"></label><p class="msg" aria-live="polite"></p><div class="go"><a class="btn" id="send">Send as SMS</a><button class="link" type="button" id="copy">Copy the message</button></div><p class="note">It opens in your messages, to ${PHONES[0]}. You can also call ${PHONES[1]}.</p></form>`;
const what=q('#what'),day=q('#day'),copy=q('#copy');
const text=()=>{let d='';if(day.value){const[y,m,n]=day.value.split('-').map(Number);d=' on '+new Date(y,m-1,n).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})}
  return `Hello Fab Beauty Lab, I would like ${what.value[0].toLowerCase()+what.value.slice(1)}${extra()}${d}. Do you have time, and what is the price?`};
const update=()=>{const t=text();q('.msg').textContent=t;q('#send').href=`sms:${SMS}?&body=${encodeURIComponent(t)}`};
const choose=v=>{what.value=v;update();what.dispatchEvent(new Event('change',{bubbles:true}))};
{const n=new Date();day.min=`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,'0')}-${String(n.getDate()).padStart(2,'0')}`}
q('.book').addEventListener('input',update);q('.book form').addEventListener('submit',e=>e.preventDefault());
copy.onclick=async()=>{try{await navigator.clipboard.writeText(text());copy.textContent='Copied'}catch{copy.textContent='Please copy it by hand'}setTimeout(()=>copy.textContent='Copy the message',2500)};

// one group of buttons, one of them pressed
const group=(root,html,start,on)=>{root.insertAdjacentHTML('beforeend',html);const b=[...root.querySelectorAll('button')];const set=i=>{b.forEach((x,k)=>x.setAttribute('aria-pressed',k===i));on(i)};b.forEach((x,i)=>x.onclick=()=>set(i));set(start);return set};

// ---- home: picture, words and room light change together
if(q('.pedi')){
  q('.view .bear').innerHTML=STEPS.map((s,i)=>`<img loading="lazy" class="${i?'':'on'}" src="img/${s[1]}.webp" alt="${s[0]}, a step of the pedicure" style="object-position:${s[3]}">`).join('');
  q('.steps').innerHTML=STEPS.map((s,i)=>`<li class="${i?'':'on'}"><h3>${s[0]}</h3><p>${s[2]}</p></li>`).join('');
  const lists=[[...document.querySelectorAll('.view img')],[...document.querySelectorAll('.steps li')]],ped=q('.pedi');let raf=0,was=-2;
  const draw=()=>{raf=0;const h=innerHeight,r=ped.getBoundingClientRect(),inn=r.top<h*.5&&r.bottom>h*.5,i=Math.max(0,Math.min(3,Math.floor(-r.top/(r.height-h)*4))),now=inn?i:-1;if(now===was)return;was=now;lists.forEach(l=>l.forEach((e,k)=>e.classList.toggle('on',k===i)));document.body.style.background=inn?`var(${LIGHT[i]})`:''};
  addEventListener('scroll',()=>{raf||=requestAnimationFrame(draw)},{passive:true});draw()}

// ---- pedicure page
if(q('#pedis')){const set=group(q('#pedis'),['Special','Golden','Platinum','Diamond'].map(x=>`<button type="button">${x}</button>`).join(''),0,i=>{if(what.selectedIndex!==i){what.selectedIndex=i;update()}});
  what.addEventListener('change',()=>set(what.selectedIndex))}

// ---- nails page
if(q('.tips')){let c=0,s=0;const tone=['#8d5138','#965a3f','#8d5138','#965a3f','#8d5138'];
  const draw=()=>{q('.tips').innerHTML=tone.map(t=>`<svg viewBox="0 0 60 190"><path fill="${t}" d="M5 190V66C5 42 16 32 30 32s25 10 25 34v124Z"/><path class="n" d="${SHAPES[s][1]}"/><path fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round" d="M22 70c-1-9-1-17 1-24"/><path fill="none" stroke="#000" stroke-opacity=".22" stroke-width="2" stroke-linecap="round" d="M17 124c8 4 18 4 26 0M19 132c7 3 15 3 22 0"/></svg>`).join('')};
  const say=()=>{q('.said').textContent=`${COLOURS[c][0][0].toUpperCase()+COLOURS[c][0].slice(1)}, ${SHAPES[s][0]}.`;update()};
  extra=()=>`, ${SHAPES[s][0]}, in ${COLOURS[c][0]}`;
  group(q('#cols'),COLOURS.map(x=>`<button type="button" class="sw" style="--c:${x[1]}" aria-label="${x[0]}"></button>`).join(''),0,i=>{c=i;q('.tips').style.setProperty('--n',COLOURS[i][1]);say()});
  group(q('#shapes'),SHAPES.map(x=>`<button type="button">${x[0][0].toUpperCase()+x[0].slice(1)}</button>`).join(''),0,i=>{s=i;draw();say()})}

// ---- makeup page
if(q('#looks')){let n=4;const show=()=>{q('#count').textContent=n;q('#less').disabled=n<2;update()};
  extra=()=>what.value==='Bridesmaids makeup'?` for ${n} ${n>1?'people':'person'}`:'';
  q('#looks').addEventListener('click',e=>{const a=e.target.closest('[data-item]');if(a)choose(a.dataset.item)});
  q('#less').onclick=()=>{n=Math.max(1,n-1);show()};q('#moreb').onclick=()=>{n=Math.min(20,n+1);show()};q('#maids').addEventListener('click',()=>choose('Bridesmaids makeup'));show()}
update();
}
