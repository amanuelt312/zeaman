(function(){
  var root=document.documentElement,$=function(s,e){return(e||document).querySelector(s)},$$=function(s,e){return[].slice.call((e||document).querySelectorAll(s))};
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches,S=window.STAGES,am=false,relayout=function(){};

  /* English and Amharic: every text keeps its Amharic in data-am */
  $$('[data-am]').forEach(function(e){e.dataset.en=e.textContent});
  function speak(on){
    am=on;root.lang=on?'am':'en';
    $$('[data-am]').forEach(function(e){e.textContent=on?e.dataset.am:e.dataset.en});
    var b=$('.lang');b.textContent=on?'English':'አማርኛ';b.lang=on?'en':'am';
    write();show(at);relayout();
    try{localStorage.setItem('gold-lang',on?'am':'en')}catch(e){}
  }
  $('.lang').addEventListener('click',function(){speak(!am)});

  /* the date form writes the message */
  var form=$('.ask'),f=form.elements,out=$('.msg',form),send=$('.send',form),eth=$('.eth',form),chosen=$('.chosen',form),stage=null;
  var now=new Date();f.date.min=now.getFullYear()+'-'+('0'+(now.getMonth()+1)).slice(-2)+'-'+('0'+now.getDate()).slice(-2);
  function ethiopian(d,l){return d.toLocaleDateString(l+'-u-ca-ethiopic',{day:'numeric',month:'long',year:'numeric'}).replace(/ (AM|ERA\d|ዓ\/ም)$/,'')}
  function write(){
    var d=f.date.value?new Date(f.date.value+'T12:00'):null,ev=f.event.selectedOptions[0],g=f.guests.value,s=stage===null?null:S[stage].name,text;
    var west=d?d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'}):'';
    if(am)text='ሰላም Gold Addis። '+(d?ethiopian(d,'am-ET')+' ('+west+')':'(ቀንዎ)')+' ለ'+ev.dataset.am+' ክፍት ነው? '+(g==='300+'?'ከ300 በላይ':g)+' እንግዶች አሉን።'+(s?' የምንፈልገው መድረክ፦ '+s[1]+'።':'');
    else text='Hello Gold Addis. Is '+(d?west+' ('+ethiopian(d,'en-GB')+')':'(your date)')+' free for a '+ev.value.toLowerCase()+' with '+(g==='300+'?'more than 300':g)+' guests?'+(s?' I like the "'+s[0]+'" stage.':'');
    out.textContent=text;send.href='sms:+251922848619?body='+encodeURIComponent(text);
    eth.hidden=!d;if(d)eth.textContent=(am?'በኢትዮጵያ ቀን አቆጣጠር፦ ':'Ethiopian calendar: ')+ethiopian(d,am?'am-ET':'en-GB');
    chosen.hidden=!s;if(s){$('img',chosen).src='img/'+S[stage].img+'-s.webp';$('p',chosen).textContent=s[am?1:0]}
  }
  form.addEventListener('input',write);
  form.addEventListener('submit',function(e){e.preventDefault()});
  $('button',chosen).addEventListener('click',function(){stage=null;write()});
  var copy=$('.copy span',form);
  $('.copy',form).addEventListener('click',function(){
    function done(){var k=am;copy.textContent=am?'ተቀድቷል':'Copied';setTimeout(function(){copy.textContent=am?copy.dataset.am:copy.dataset.en},1800)}
    function pick(){var r=document.createRange();r.selectNodeContents(out);var s=getSelection();s.removeAllRanges();s.addRange(r)}
    if(navigator.clipboard)navigator.clipboard.writeText(out.textContent).then(done,pick);else pick();
  });
  function toForm(){$('#ask').scrollIntoView({behavior:still?'auto':'smooth'})}
  $$('[data-event]').forEach(function(b){b.addEventListener('click',function(){f.event.value=b.dataset.event;write();toForm()})});

  /* big photo of a stage */
  var box=$('.viewer'),at=0;
  function show(i){at=(i+S.length)%S.length;var s=S[at],im=$('figure img',box);if(box.open||im.src)im.src='img/'+s.img+'.webp';im.alt=s.alt;$('h2',box).textContent=s.name[am?1:0];$('p',box).textContent=s.text[am?1:0]}
  function open(i){box.showModal();show(i)}
  $$('[data-open]').forEach(function(b){b.addEventListener('click',function(){open(+b.dataset.open)})});
  $$('[data-step]').forEach(function(b){b.addEventListener('click',function(){show(at+ +b.dataset.step)})});
  box.addEventListener('keydown',function(e){if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
  var x0=null;box.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  box.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>50)show(at+(d<0?1:-1))});
  $('.shut',box).addEventListener('click',function(){box.close()});
  $('.want',box).addEventListener('click',function(){stage=at;write();box.close();toForm()});

  var rail=$('.rail');
  $$('[data-go]').forEach(function(b){b.addEventListener('click',function(){rail.scrollBy({left:b.dataset.go*(rail.children[0].offsetWidth+18),behavior:still?'auto':'smooth'})})});
  var menu=$('.menu');$$('a',menu).forEach(function(a){a.addEventListener('click',function(){menu.open=false})});
  document.addEventListener('click',function(e){if(menu.open&&!menu.contains(e.target))menu.open=false});

  /* the photo in the arch follows the text */
  var parts=$$('.tour li'),arch=$$('.arch img');
  if(arch.length&&'IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var i=Math.min(parts.indexOf(e.target),arch.length-1);arch.forEach(function(m,k){m.classList.toggle('on',k===i)})})},{rootMargin:'-48% 0px -48% 0px'});parts.forEach(function(p){io.observe(p)})}
  if(!still&&'IntersectionObserver'in window){var seen=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('wait');seen.unobserve(e.target)}})},{rootMargin:'0px 0px -18% 0px'});$$('.seat').forEach(function(s){s.classList.add('wait');seen.observe(s)})}

  /* bars */
  var bar=$('.bar'),thumb=$('.thumb'),walk=$('#walk'),pay=$('#ask');
  function bars(){
    var y=scrollY,h=innerHeight,r=pay.getBoundingClientRect(),end=walk?walk.offsetTop+walk.offsetHeight-90:0;
    if(walk){bar.classList.toggle('over',y<end);bar.classList.toggle('away',!still&&y>h*.12&&y<end)}
    thumb.classList.toggle('off',y<(walk&&!still?end:h*.5)||(r.top<h*.7&&r.bottom>h*.4));
  }

  if(still||!walk){if(walk)root.classList.remove('js');addEventListener('scroll',bars,{passive:true});bars()}
  else (function(){
    var hall=$('.hall'),slot=$('.slot'),view=$('.view'),far=$('.far'),mid=$('.mid'),near=$('.near'),h1=$('h1',walk),say=$('.say'),lines=$$('.line-say');
    var aisle=$('.aisle'),cloth=$('.cloth'),roll=$('.roll'),Z,base=1,last=-1;
    function size(){var t=[h1.style.transform];var w=hall.clientWidth,h=hall.clientHeight,H=hall.getBoundingClientRect(),r=slot.getBoundingClientRect();Z={w:w,h:h,l:r.left-H.left,t:r.top-H.top,sw:r.width,sh:r.height};
      /* lay the photos out at screen size: a bigger box costs a phone hundreds of MB of memory */
      base=Math.max(w,h*9/16)*(w>h?1.15:1);[far,mid,near].forEach(function(i){i.style.width=base+'px';i.style.height=base*16/9+'px'});draw()}
    function on(e,yes){yes=yes?'block':'none';if(e.style.display!==yes)e.style.display=yes}
    function ease(x){x=x<0?0:x>1?1:x;return x*x*(3-2*x)}
    function mix(a,b,t){return a+(b-a)*t}
    /* place a 9:16 photo so that its point (px,py) sits at (x,y) */
    function place(img,width,px,py,x,y){img.style.transform='translate3d('+(x-width*px)+'px,'+(y-width*16/9*py)+'px,0) scale('+width/base+')'}
    /* fill the screen with a photo, with its point (px,py) in the middle */
    function layer(img,show,zoom,px,py){
      var w=Math.max(Z.w,Z.h*9/16)*zoom,h=w*16/9;on(img,show>0);if(!show)return;img.style.opacity=show;
      place(img,w,px,py,Math.max(Math.min(Z.w*.5,w*px),Z.w-w*(1-px)),Math.max(Math.min(Z.h*.5,h*py),Z.h-h*(1-py)));
    }
    function draw(){
      var y=scrollY,p=Math.max(0,Math.min(1,(y-walk.offsetTop)/(walk.offsetHeight-Z.h)));
      var near0=p>=.72,mid0=p>=.4;
      on(view,y<walk.offsetTop+walk.offsetHeight);
      if(y<walk.offsetTop+walk.offsetHeight){
        var o=ease(p/.3),z=ease(p/.44);
        var L=mix(Z.l,0,o),T=mix(Z.t,0,o),R=mix(Z.w-Z.l-Z.sw,0,o),B=mix(Z.h-Z.t-Z.sh,0,o),rad=mix(Z.sw/2,0,o);
        view.style.clipPath=o===1?'none':'inset('+T+'px '+R+'px '+B+'px '+L+'px round '+rad+'px '+rad+'px 0 0)';
        var cover=Math.max(Z.sw,Z.sh*9/16),full=Math.max(Z.w*1.04,Z.h*9/16),w=mix(cover,full,o)*(1+z*.22),fx=.595,fy=.425;
        var cx=mix(Z.l+Z.sw/2+cover*(fx-.5),Z.w*.5,ease(p/.4)),cy=mix(Z.t+Z.sh/2+cover*16/9*(fy-.5),Z.h*.42,ease(p/.4));
        /* never show an empty edge */
        cx=Math.max(Math.min(cx,L+w*fx),Z.w-R-w*(1-fx));cy=Math.max(Math.min(cy,T+w*16/9*fy),Z.h-B-w*16/9*(1-fy));
        on(far,!mid0);place(far,w,fx,fy,cx,cy);
        /* each photo stays near its own size, so it is never blown up: the walk is three photos, not one big zoom */
        /* a photo that is fully covered is switched off, so at most two are in memory */
        layer(mid,near0?0:ease((p-.3)/.1),1+.1*ease((p-.3)/.4),.45,.5);
        var wide=Z.w>Z.h;layer(near,ease((p-.62)/.1),1+.08*ease((p-.62)/.38),wide?.42:.56,wide?.425:.5);
        var k=1-ease(p/.16);h1.style.opacity=say.style.opacity=k;say.style.visibility=k<.05?'hidden':'visible';slot.style.opacity=p>.02?0:1;
        var push=ease(p/.3)*Z.w*.12;if(Z.w>820){h1.style.transform='translateX('+-push+'px)';say.style.transform='translateX('+push+'px)'}else h1.style.transform=say.style.transform='none';
        lines.forEach(function(e){var a=+e.dataset.from,b=+e.dataset.to,v=ease((p-a)/.07)*(1-ease((p-b)/.05));e.style.opacity=v;e.style.transform='translateY('+(1-v)*24+'px)'});
        view.style.setProperty('--dim',ease((p-.3)/.08));
      }
      var b=aisle.getBoundingClientRect(),d=Math.max(0,Math.min(b.height,Z.h*.78-b.top));
      if(d!==last){last=d;cloth.style.height=d+'px';roll.style.transform='translateY('+d+'px) scaleY('+(1-.55*d/b.height)+')'}
      bars();
    }
    var q=0;addEventListener('scroll',function(){if(!q)q=requestAnimationFrame(function(){q=0;draw()})},{passive:true});
    relayout=size;addEventListener('resize',size);size();if(document.fonts)document.fonts.ready.then(size);
  })();

  var saved='';try{saved=localStorage.getItem('gold-lang')}catch(e){}
  if(saved==='am')speak(true);else write();
})();
