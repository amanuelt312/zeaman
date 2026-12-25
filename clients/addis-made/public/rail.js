// Opens the dresses on a rail: hover with a mouse, first touch on a phone, Tab on a keyboard.
// A click (or a second touch) follows the link to the dress page.
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Phones can send made-up mouse moves after a scroll; without a real mouse they are ignored.
const mouse=e=>e.pointerType==='mouse'&&matchMedia('(any-hover:hover)').matches;
document.querySelectorAll('.rail').forEach(rail=>{
  const all=[...rail.querySelectorAll('.d')];
  let wait,touch=false;
  const open=d=>{
    all.forEach(k=>k.classList.toggle('on',k===d));
    rail.querySelectorAll('.row').forEach(r=>r.classList.toggle('open',!!d&&r.contains(d)));
    if(d&&rail.id==='rail')document.documentElement.style.setProperty('--c',d.style.getPropertyValue('--b'));
  };
  const soon=(d,ms)=>{clearTimeout(wait);wait=setTimeout(()=>open(d),ms)};

  // On first load, open three dresses one by one, then show them all again.
  let show=[];
  const stop=()=>{show.forEach(clearTimeout);show=[]};
  if(rail.id==='rail'&&!still){
    const three=[2,7,12].map(i=>all[i]);
    Promise.all(three.map(d=>d.querySelector('img').decode().catch(()=>{}))).then(()=>{
      if(touch===null)return;
      three.forEach((d,n)=>show.push(setTimeout(()=>open(d),1300+n*1700)));
      show.push(setTimeout(()=>{open(null);show=[]},1300+3*1700));
    });
  }
  const mine=()=>{stop();if(touch===false)touch=null};

  all.forEach(d=>{
    d.addEventListener('pointermove',e=>{if(mouse(e)&&rail.dataset.at!==d.dataset.n){rail.dataset.at=d.dataset.n;mine();soon(d,60)}});
    d.addEventListener('pointerdown',e=>{rail.dataset.by=e.pointerType});
    d.addEventListener('focus',()=>{if(d.matches(':focus-visible')){mine();soon(d,0)}});
    d.addEventListener('click',e=>{
      const finger=rail.dataset.by&&rail.dataset.by!=='mouse';
      if(finger&&(show.length||!d.classList.contains('on'))){e.preventDefault();mine();soon(d,0)}
    });
  });
  rail.addEventListener('pointerleave',e=>{if(mouse(e)){delete rail.dataset.at;if(!show.length)soon(null,200)}});
  rail.addEventListener('keydown',e=>{const s={ArrowRight:1,ArrowLeft:-1}[e.key],i=all.indexOf(document.activeElement);if(s&&i>=0){e.preventDefault();all[(i+s+all.length)%all.length].focus()}});
});
