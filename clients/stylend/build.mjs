// Writes the home page and one page for each dress into public/. Run: node build.mjs, or for the live site: node build.mjs https://stylend.zeaman.dev
// After a change to style.css or site.js, raise V.
import {readFileSync,writeFileSync,copyFileSync} from 'node:fs';
const SITE=process.argv[2]||'',V=1,q=SITE&&'?v='+V;
const TEL='+251995929592',PH='0995 929 592',TG='inbox990',MAP='https://www.google.com/maps/search/?api=1&amp;query=Yod+Abyssinia+Bole+Addis+Ababa';
// id, name, card colour, one line, groups (w white, c colour, l long, s short), price in birr when Stylend showed it, 1 = only a photo (no cut-out)
const DRESSES=[
['yellow','Yellow evening dress','#f2cb4e','Long and fitted, with wide straps.','cl'],
['blue','Blue pearl dress','#8fb1d6','Long, with pearls all over and a light cape at the back.','cl'],
['w_corset','White corset dress','#ff9dc0','No straps. Fitted on top, full and long below.','wl'],
['r_sequin','Red sequin dress','#9c1620','Long and fitted. It shines all over, with a train on the floor.','cl'],
['fringe','Pink fringe dress','#ef7f86','Long, with flowers at the hip and moving fringe below.','cl'],
['lime','Lime crystal dress','#d3e07a','Long, with crystals and big soft sleeves.','cl',0,1],
['w_mini','White long-sleeve dress','#ff9dc0','Short, with long sleeves and pearls at the neck.','ws'],
['k_stripe','Black sparkle dress','#5a5462','Long, with one shoulder and silver lines.','cl'],
['gold','Gold evening dress','#c8922a','Long, off the shoulder, with a small train.','cl'],
['r_1800','Red two-tone dress','#d8202b','Short. Plain red on top, sparkling below.','cs',1800],
['w_pearl','Cream pearl dress','#ff9dc0','Long, off the shoulder, with pearls all over.','wl',0,1],
['w_rose','White rose dress','#ff9dc0','Below the knee, with a big rose at the waist.','wl'],
['pink','Light pink dress','#f0a9b8','Below the knee, closed at the neck, wide skirt.','cl'],
['r_mini','Red short dress','#d01f43','Short and wide, with full sleeves.','cs'],
['burgundy','Wine red dress','#8a2036','Below the knee, with a deep neck and a flower pattern.','cl',0,1],
['w_veil','White dress and veil','#ff9dc0','No straps. Shown with a pearl veil and one glove.','wl'],
['brown','Brown long dress','#7d5747','Long and simple, with two layers and a soft scarf.','cl'],
['w_petal','White petal dress','#ff9dc0','Short, covered with small white petals.','ws'],
['k_velvet','Black velvet dress','#5a5462','No straps, with a line of pearls and a full skirt.','cl',0,1],
['w_off','White off-shoulder dress','#ff9dc0','Fitted and simple, off the shoulder.','wl'],
['w_lace','White lace dress','#ff9dc0','No straps, fitted, all in lace.','wl',0,1],
['k_shoulder','Black and silver dress','#5a5462','Long, with silver around the shoulders.','cl',0,1],
['w_bead','White pearl dress','#ff9dc0','Thin straps, with small pearls all over.','wl'],
['w_satin','White satin dress','#ff9dc0','No straps, with a wide skirt below the knee.','wl',0,1]
].map(([id,n,c,t,g,p,ph])=>({id,n,c,t,g,p,ph,u:'dress-'+n.toLowerCase().replaceAll(' ','-')+'.html'}));
const old=readFileSync('src/old-common.js','utf8'),mark=old.match(/const DRESSMARK='([^]*?)';\n/)[1],word=old.match(/const WORD='([^]*?)';\n/)[1];
const LOGO=`<svg viewBox="50 80 1160 672" aria-hidden="true">${mark}<g transform="translate(-245 -165) scale(1.65)">${word}</g></svg>`;
writeFileSync('public/favicon.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 70 580 700">${mark}</svg>`);
const price=d=>d.p?d.p.toLocaleString('en')+' birr':'Ask the price';
const pic=(src,alt='',x='')=>`<picture><source media="(max-width:760px)" srcset="img/${src}-m.webp${q}"><img src="img/${src}.webp${q}" alt="${alt}" ${x}></picture>`;
const card=d=>`<a class="card${d.ph?' ph':''}" data-g="${d.g}" href="${d.u}" style="--k:${d.c}"><span class="b">${pic(d.ph?'room-'+d.id:d.id,'','loading="lazy"')}</span><span class="n">${d.n}</span><small>${price(d)}</small></a>`;
const arrow=(c,l,p)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg>`;
const shell=(file,title,desc,body,cls,data)=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<meta name="description" content="${desc}"><meta name="claude:search" content="${desc}">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#ffd0e0"><link rel="icon" href="favicon.svg" type="image/svg+xml">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">${SITE&&`<meta property="og:url" content="${SITE}/${file=='index.html'?'':file}"><meta property="og:image" content="${SITE}/og/${file.replace('.html','.jpg')}${q}"><meta name="twitter:card" content="summary_large_image">`}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Shrikhand&family=Noto+Sans+Ethiopic:wght@500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css${q}"></head><body class="${cls}">
${body}
<footer><div class="in"><img class="shop" src="img/shop.webp${q}" width="720" height="896" loading="lazy" alt="The mirror in the Stylend shop, with pink flowers on both sides"><div><h2>Come and try it on</h2><p>Bole Brass, Keker building (the Yod Abyssinia building), opposite White House Hotel. 3rd floor, 3-14/1.</p><ul><li><a href="https://t.me/${TG}?text=${encodeURIComponent('Hello Stylend, I want to rent a dress.')}" target="_blank" rel="noopener">Telegram @${TG}</a></li><li><a href="tel:${TEL}">Call ${PH}</a></li><li><a href="${MAP}" target="_blank" rel="noopener">Open the map</a></li><li><a href="https://www.tiktok.com/@stylend1" target="_blank" rel="noopener">TikTok @stylend1</a></li><li><a href="https://www.instagram.com/stylend_et" target="_blank" rel="noopener">Instagram @stylend_et</a></li></ul><small>This is a sample website made by Zaman.</small></div></div></footer>
<script>const PAGE=${JSON.stringify(data)}</script><script src="site.js${q}"></script></body></html>`;
const head=in_=>`<header>${in_?'<a class="logo" href="index.html" data-day aria-label="Stylend, first page">':'<div class="logo" role="img" aria-label="Stylend">'}${LOGO}${in_?'</a>':'</div>'}<a class="tel" href="tel:${TEL}">${PH}</a></header>`;
const cuts=DRESSES.filter(d=>!d.ph);
writeFileSync('public/index.html',shell('index.html','Stylend, dresses to rent','Pick your day and rent a dress in Bole, Addis Ababa. White dresses, evening dresses and short dresses.',`<div class="top">
 ${head(0)}
 <div class="stage"><div class="num" aria-hidden="true"></div><a class="dress" id="see" draggable="false"></a>
  <div class="say"><h1>Pick your day</h1><p>A dress can already be booked on your day. Choose your date and your dress, then ask us if it is free.</p></div>
  <button class="ar p" aria-label="Dress before">${arrow('p','',-1)}</button><button class="ar n" aria-label="Next dress">${arrow('n','',1)}</button></div>
 <div class="when"><div aria-live="polite"><b id="day"></b><span class="e" id="eth" lang="am"></span></div><div class="cal" role="group" aria-label="Choose a day"></div><label class="other">Another date<input type="date" id="pick" aria-label="Another date"></label></div>
 <div class="ask"><h2 id="name"></h2><p id="cost"></p><a class="go" id="go" target="_blank" rel="noopener"></a></div>
</div>
<main><section class="all" id="dresses"><div class="in"><h2>Which dress?</h2><div class="pick" role="group" aria-label="Show">${[['','All'],['w','White'],['c','Colours'],['l','Long'],['s','Short']].map(([k,l],i)=>`<button data-f="${k}" aria-pressed="${!i}">${l}</button>`).join('')}</div><div class="row">${DRESSES.map(card).join('')}</div></div></section>
<section class="bride"><div class="in"><div><h2>Are you the bride to be?</h2><p>White dresses start from 1,800 birr.</p><button class="go" id="white">See the white dresses</button></div><div class="crew">${['w_corset','w_off','w_veil','w_mini','w_rose'].map(id=>{const d=DRESSES.find(x=>x.id==id);return `<a class="c-${id}" href="${d.u}" data-day aria-label="${d.n}">${pic(id,'','loading="lazy"')}</a>`}).join('')}</div></div></section>
<section class="how"><div class="in"><h2>How to rent</h2><ul><li>Pick your day and your dress, then send us the message on Telegram. It is already written for you.</li><li>We tell you if the dress is free on that day, and the price.</li><li>Come to our shop in Bole and try it on before you take it.</li></ul></div></section></main>`,'home',{home:1,d:cuts.map(d=>({id:d.id,n:d.n,p:d.p||0,u:d.u}))}));
DRESSES.forEach((d,i)=>{const N=DRESSES.length,at=k=>DRESSES[(i+k+N)%N],same=[...DRESSES.slice(i+1),...DRESSES.slice(0,i)].filter(x=>(x.g[0]==d.g[0])).slice(0,6);
writeFileSync('public/'+d.u,shell(d.u,`${d.n}, Stylend`,`${d.n} to rent in Bole, Addis Ababa. ${d.t}`,`${head(1)}
<main><section class="one"><div class="stage"><div class="num" aria-hidden="true"></div><div class="dress">${d.ph?`<span class="now frame">${pic('room-'+d.id,d.n)}</span>`:pic(d.id,d.n).replace('<picture','<picture class="now"')}</div>
<a class="ar p" data-day href="${at(-1).u}" aria-label="Dress before: ${at(-1).n}">${arrow('','',-1)}</a><a class="ar n" data-day href="${at(1).u}" aria-label="Next dress: ${at(1).n}">${arrow('','',1)}</a></div>
<div class="side"><h1>${d.n}</h1><p class="t">${d.t}</p><p class="pr">${d.p?`<b>${price(d)}</b> to rent`:'Ask us for the price.'}</p>
<a class="go" id="go" target="_blank" rel="noopener"></a>
<div class="month"><div class="mh"><button class="mb" data-m="-1" aria-label="Month before">${arrow('','',-1)}</button><div aria-live="polite"><b id="mon"></b><span id="emon" lang="am"></span></div><button class="mb" data-m="1" aria-label="Next month">${arrow('','',1)}</button></div><div class="wd" aria-hidden="true">${['M','T','W','T','F','S','S'].map(x=>`<span>${x}</span>`).join('')}</div><div class="days" role="group" aria-label="Choose a day"></div></div></div></section>
<section class="pics"><div class="in"><h2>In our shop</h2><div class="g"><img src="img/room-${d.id}.webp${q}" loading="lazy" alt="${d.n} in the shop"><img src="img/close-${d.id}.webp${q}" loading="lazy" alt="${d.n}, close"></div></div></section>
<section class="all"><div class="in"><h2>${d.g[0]=='w'?'More white dresses':'More dresses'}</h2><div class="row">${same.map(card).join('')}</div><a class="go line" href="index.html" data-day data-at="dresses">See all dresses</a></div></section></main>`,'dressp',{n:d.n}))});
copyFileSync('src/style.css','public/style.css');copyFileSync('src/site.js','public/site.js');
console.log(DRESSES.length+1,'pages');
