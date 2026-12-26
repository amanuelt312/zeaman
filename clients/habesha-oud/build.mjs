// Writes the site into public/. Run: node build.mjs   (raise V after changing style.css or site.js)
import {writeFileSync,copyFileSync} from 'node:fs';
const V=2,URL=(process.argv[2]||'').replace(/\/$/,''); // node build.mjs https://address  adds the link picture tags for the live site
const TEL='0911 494 063',TEL2='0913 537 913',SMS='+251911494063',TIKTOK='https://www.tiktok.com/@houseeofscent',INSTA='https://www.instagram.com/housee_of_scent/';
// "word" is what the smoke writes. Names are as printed on the packs.
const S=[
 {id:'tizita',name:'Tizita',word:'ትዝታ',line:'A fragrance that brings memories to life.',jar:'Black glass jar with a carved gold lid.',hero:'tizita',card:'tizbox',pics:[['tizbox','The closed box of Tizita bukhoor'],['step2','The Tizita jar in a hand'],['step3','One round piece lifted out of the jar']]},
 {id:'enat',name:'Enat',word:'እናት',line:'A scent that feels like home.',jar:'Black glass jar with a gold lid.',hero:'enat',card:'enatbox',pics:[['enatbox','A box of Enat bukhoor held in two hands'],['enatset','Enat jar beside a smoking burner']]},
 {id:'selam-essence',name:'Selam Essence',word:'ሰላም',line:'Selam means peace.',jar:'Round black jar with a tall gold lid.',hero:'selam',card:'selam',pics:[['jars','Open bukhoor boxes on a lit shelf'],['wall','The bukhoor wall in our shop']]},
 {id:'tsedey',name:'Tsedey',word:'Tsedey',line:'Bukhoor in a square gold jar.',jar:'Square jar with a carved gold lid.',hero:'tsedey',card:'tsedey',pics:[['tsedeybox','An open box of Tsedey on the shelf'],['wall','The bukhoor wall in our shop']]},
 {id:'fekat',name:'Fekat',word:'Fekat',line:'Bukhoor in a round gold jar.',jar:'Round gold jar with a gold and black lid.',hero:'fekat',card:'fekat',pics:[['fekatbox','An open box of Fekat with two perfume oils'],['jars','Open bukhoor boxes on a lit shelf']]}];
const img=(n,alt,sizes='(max-width:760px) 100vw, 40vw',extra='loading="lazy"')=>/^step/.test(n)?`<img src="img/${n}.webp" alt="${alt}" width="376" height="668" ${extra}>`:`<img src="img/${n}-m.webp" srcset="img/${n}-m.webp 480w, img/${n}.webp 819w" sizes="${sizes}" alt="${alt}" width="819" height="1456" ${extra}>`;
const smsTo=t=>`sms:${SMS}?body=${encodeURIComponent(t)}`;
const page=(file,title,desc,s,body)=>writeFileSync('public/'+file,`<!DOCTYPE html>
<html lang="en"${s?` data-s="${s}"`:''}><head><meta charset="utf-8"><title>${title}</title>
${URL?`<link rel="canonical" href="${URL}/${file==='index.html'?'':file.replace('.html','')}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:image" content="${URL}/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">`:`<meta name="claude:search" content="Sample website for a bukhoor and perfume shop. ${desc} Dark page with gold, real photos, and smoke that writes the name of each scent.">`}
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${desc}"><meta name="robots" content="noindex">
<link rel="icon" href="img/logo.webp"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600&family=Marcellus&family=Noto+Serif+Ethiopic:wght@600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css?v=${V}"></head><body>
<header><a href="index.html" aria-label="Habesha Oud, first page"><img src="img/logo.webp" alt="Habesha Oud" width="510" height="350"></a><nav><a href="index.html#scents">Bukhoor</a><a class="wide" href="index.html#more">Perfumes</a><a class="wide" href="index.html#shop">Our shop</a><a href="#order">Order</a></nav></header>
<main>
${body}
</main>
<div class="band"></div><footer><p>House of Scent, home of Habesha Oud. Addis Ababa.</p><p><a href="${TIKTOK}">TikTok</a> <a href="${INSTA}">Instagram</a></p><p>This is a sample website.</p></footer>
<script src="site.js?v=${V}"></script></body></html>
`);
const card=(s,sizes)=>`<a href="${s.id}.html">${img(s.card,s.name+' bukhoor',sizes)}<h3>${s.name}</h3><p>${s.line}</p><span>See ${s.name}</span></a>`;
const steps=`<section class="wrap" id="burn"><h2>How to burn it</h2><ol class="steps">
${[['Open the box','The jar sits inside.'],['Take out the jar','Turn the gold lid to open it.'],['Take one piece','One small round piece at a time.'],['Put it on your burner','The smoke fills the room with scent.']].map(([h,p],i)=>`<li>${img('step'+(i+1),'')}<h3>${h}</h3><p>${p}</p></li>`).join('\n')}</ol></section>`;
const chip=(v,l,on)=>`<label><input type="checkbox" id="o-${v.replace(/\W+/g,'-').toLowerCase()}" value="${v}"${on?' checked':''}><span>${l}</span></label>`;
const order=on=>`<section class="order" id="order"><div class="wrap"><div><h2>Order</h2><p>Choose what you want. We write the message for you.</p>
<form id="form"><fieldset><legend>Bukhoor</legend>${S.map(s=>chip(s.name+' bukhoor',s.name,s.id===on)).join('')}</fieldset>
<fieldset><legend>Other things</legend>${chip('a perfume oil','Perfume oil')}${chip('a body lotion','Body lotion')}${chip('a European perfume','European perfume')}</fieldset>
<fieldset><legend>Is it a gift?</legend><label><input type="checkbox" id="gift"><span>Yes, it is a gift</span></label></fieldset></form></div>
<div class="note"><p id="msg" aria-live="polite"></p><a class="btn" id="sms" href="${smsTo('Hello Habesha Oud, I would like to order.')}">Send this message</a><p>Or call us. Ask for the price and delivery. We send all over the world.</p><a class="tel" href="tel:${SMS}">${TEL}</a><a class="tel two" href="tel:+251913537913">${TEL2}</a></div></div></section>`;
page('index.html','Habesha Oud bukhoor','Bukhoor, perfume oils, body lotion and European perfumes from House of Scent in Addis Ababa.','tizita',`<section class="hero"><div class="pic" id="pic">${S.slice(0,3).map((s,i)=>img(s.hero,s.name+' bukhoor','(max-width:760px) 100vw, 44vw',i?'loading="lazy"':'class="on" fetchpriority="high"')).join('')}</div><canvas id="c" aria-hidden="true"></canvas>
<div class="say"><h1>Smell the luxury</h1><p id="line" aria-live="polite"><b>Tizita bukhoor.</b> ${S[0].line} Touch a coal to light another one.</p><div class="coals" id="coals" role="group" aria-label="Choose a bukhoor to light">${S.slice(0,3).map((s,i)=>`<button type="button" data-s="${s.id}" data-word="${s.word}" data-name="${s.name}" data-line="${s.line}" aria-pressed="${!i}"><i></i>${s.name}</button>`).join('')}</div></div></section>
<div class="band"></div>
<section class="wrap" id="scents"><h2>Choose your bukhoor</h2><div class="trio">${S.slice(0,3).map(s=>card(s)).join('')}</div><div class="duo">${S.slice(3).map(s=>card(s,'(max-width:760px) 100vw, 50vw')).join('')}</div></section>
<div class="band"></div>
${steps}
<section class="also" id="more"><div class="wrap"><h2>More for you and your home</h2><div class="three">${[['oil','Perfume oils','Small glass bottles with a gold neck.'],['lotion','Body lotion','Perfumed, for every day.'],['european','European perfumes','Original perfumes.']].map(([n,h,p])=>`<div>${img(n,h,'(max-width:760px) 60vw, 30vw')}<h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>
<section class="shop" id="shop">${img('hall','Inside the House of Scent shop','100vw')}<div><h2>Come in and smell them all</h2><p>House of Scent, Addis Ababa. Call us and we tell you the way.</p></div></section>
${order('tizita')}`);
S.forEach((s,i)=>page(s.id+'.html',`${s.name} bukhoor`,`${s.name} bukhoor from Habesha Oud. ${s.line}`,s.id,`<section class="hero one"><div class="pic">${img(s.hero,s.name+' bukhoor','(max-width:760px) 100vw, 44vw','class="on" fetchpriority="high"')}</div><canvas id="c" aria-hidden="true" data-word="${s.word}"></canvas>
<div class="say"><h1>${s.name}</h1><p>${s.line}</p><div class="act"><i class="coal" id="coal"></i><a class="btn" href="#order">Order ${s.name}</a></div></div></section>
<div class="band"></div>
<section class="wrap look"><div><h2>Look closer</h2><p>${s.jar} It comes in a black box with a woven gold band.</p></div><div class="pics n${s.pics.length}">${s.pics.map(([n,a])=>img(n,a,'(max-width:760px) 100vw, 34vw')).join('')}</div></section>
${s.id==='tizita'?steps:''}
${order(s.id)}
<section class="wrap others"><h2>Light another one</h2><div class="row">${S.filter(o=>o!==s).map(o=>`<a href="${o.id}.html">${img(o.card,'','(max-width:760px) 45vw, 22vw')}<h3>${o.name}</h3></a>`).join('')}</div></section>`));
for(const f of ['style.css','site.js'])copyFileSync(f,'public/'+f);
console.log('built',S.length+1,'pages');
