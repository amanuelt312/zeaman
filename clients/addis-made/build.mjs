// Writes the home page and one page for each dress into public/. Run: node build.mjs, or for the live site: node build.mjs https://addismade.zeaman.dev
// After a change to style.css or rail.js, raise V. Then run node src/og.mjs if a dress picture or name changed.
const SITE=process.argv[2]||'',V=2;
import {writeFileSync} from 'node:fs';
const TEL='+251912190859',TEL2='+251973474949',P='0912 190 859',P2='0973 474 949';
const MAP='https://www.google.com/maps/search/?api=1&amp;query=Mati+Mall+Lebu+Addis+Ababa';
const KIND={wide:'Wide dress. Long sleeves. Loose and easy.',frill:'Short sleeves. Full at the bottom.',plain:'Short sleeves. Long and simple.',two:'One colour on top, one at the bottom. Short sleeves.',white:'White dress. Short sleeves. Colour at the bottom.'};
// picture, name, band colour, where the pattern is in the picture (%), kind
const DRESSES=[['red','Red and gold','#8e0b10',48,'plain'],['r_orange','Orange','#9c3206',53,'frill'],['mango','Mango','#6d2a10',49,'plain'],['r_peach','Peach','#b35a40',55,'frill'],['r_brown','Light brown','#7a4312',49,'frill'],['k_mustard','Mustard','#80500a',52,'wide'],['k_lime','Light green','#66752a',54,'wide'],['xmas','Green and red','#3a4720',49,'two'],['k_green','Dark green','#0f3227',56,'wide'],['k_teal','Blue green','#17454f',55,'wide'],['r_navy','Navy blue','#152446',56,'frill'],['r_lilac','Lilac','#6d5a94',52,'frill'],['purple','Purple','#5a1f56',56,'wide'],['r_pink','Pink','#a8305a',58,'frill'],['k_brown','Dark brown','#3a1c17',50,'wide']];
const WHITE=[['hem_blue','White and blue','#1b2a94',57],['hem_orange','White and orange','#b84a08',52],['hem_pink','White and pink','#9c1458',45],['hem_lime','White and light green','#4c8222',45],['hem_gold','White and gold','#8a6a10',48],['hem_red','White and red','#8c1530',50],['hem_green','White and dark green','#33491f',44]].map(d=>[...d,'white']);
const page=d=>'dress-'+d[1].toLowerCase().replaceAll(' ','-')+'.html';
const order=n=>`sms:${TEL}?body=${encodeURIComponent('Hello Addis Made, I want to order: the '+n+' dress. What is the price?')}`;
// LOGO is redrawn from their videos
const LOGO='<svg viewBox="0 0 92 92" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M67 17c-6-8-5-13 3-13 9 0 16 8 16 14 0 7-4 10-9 8-7-2-13-6-20-5-7 1-10 5-9 11 2 13 12 30 25 34"/><path d="M50 55c4-6 13-13 18-12 2 2-7 10-18 12z"/></g><path fill="currentColor" d="M51 54 2 87l50-30z"/></svg>';
writeFileSync('public/favicon.svg',LOGO.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" color="#8e0b10" '));
const band=(d,i,eager)=>`<a class="d" data-n="${i}" href="${page(d)}" aria-label="${d[1]} dress" style="--b:${d[2]};--x:${d[3]};--i:${i}"><picture><source media="(max-width:600px)" srcset="img/small-${d[0]}.webp${SITE&&"?v="+V}"><img src="img/cut-${d[0]}.webp${SITE&&"?v="+V}" alt=""${eager?'':' loading="lazy"'}></picture><span class="txt"><span class="nm">${d[1]}</span><span class="go">See this dress</span></span></a>`;
const rail=(list,per,id='')=>{let h='';for(let i=0;i<list.length;i+=per)h+=`<div class="row"><div class="bar"></div><div class="set">${list.slice(i,i+per).map((d,j)=>band(d,i+j,id)).join('')}</div></div>`;return `<div class="stage"><div class="bar"></div><div class="rail"${id&&` id="${id}"`}>${h}</div></div>`};
const shell=(file,title,desc,body,cls='',c='#8e0b10')=>`<!DOCTYPE html>
<html lang="en" style="--c:${c}"><head><meta charset="utf-8"><title>${title}</title>
<meta name="description" content="${desc}"><meta name="claude:search" content="${desc}">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#ffffff"><link rel="icon" href="favicon.svg" type="image/svg+xml">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">${SITE&&`<meta property="og:url" content="${SITE}/${file==='index.html'?'':file}"><meta property="og:image" content="${SITE}/og/${file.replace('.html','.jpg')}"><meta name="twitter:card" content="summary_large_image">`}
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@800&family=Sofia+Sans:wght@400;700&family=Noto+Sans+Ethiopic:wght@400&display=swap">
<link rel="stylesheet" href="style.css${SITE&&'?v='+V}"></head><body class="${cls}">
<header><a class="logo" href="index.html" aria-label="Addis Made, first page">${LOGO}<span>ADDIS_MADE</span></a>${cls?'':'<h1 class="t">Simple habesha dresses</h1>'}<a href="tel:${TEL}"${cls?' style="margin-left:auto"':''}>${P}</a></header>
${body}
<section class="shop" id="shop"><img src="img/rail-b.webp" width="720" height="600" loading="lazy" alt="Dresses on a wooden rail in the shop"><div><h2>Our shop</h2><p>Mati Mall, 1st floor, Lebu<br><span lang="am">ለቡ አሹ ስጋ ቤት ጎን ማቲ ሞል 1ኛ ፎቅ</span></p><a class="go" href="${MAP}">Open the map</a></div></section>
<footer>Addis Made, Addis Ababa. This is a sample website made by Zaman.</footer>
<script src="rail.js${SITE&&'?v='+V}"></script></body></html>`;
const kind=(b,n,t,img,alt)=>`<figure style="--b:${b}"><figcaption><span class="nm">${n}</span>${t}</figcaption><img src="img/cut-${img}.webp" loading="lazy" alt="${alt}"></figure>`;
writeFileSync('public/index.html',shell('index.html','Addis Made','Simple habesha dresses in many colours, from a shop in Lebu, Addis Ababa.',`<main>${rail(DRESSES,5,'rail')}
<section class="white"><div class="w"><h2>One white dress.<br>Seven colours.</h2><p>The same white dress, with a different colour at the bottom. Pick the one you like.</p></div>${rail(WHITE,4)}</section>
<section class="kinds"><div class="w"><h2>Three kinds of dress</h2><div class="g">${kind('#1d5560','Wide','Long sleeves. Loose and easy.','k_teal','Wide blue green dress with long sleeves')}${kind('#c9476f','Frill','Short sleeves. Full at the bottom.','r_pink','Pink dress with a frill at the bottom')}${kind('#4c5a2c','Two colours','One colour on top, one at the bottom.','xmas','Green dress with a red bottom')}</div></div></section>
<section class="how" id="how"><div class="w"><h2>How to order</h2><ol><li><b>Pick</b>Choose a dress on this page.</li><li><b>Call or text</b>Tell us the dress and your size. We tell you the price.</li><li><b>Try it on</b>Come to our shop in Lebu.</li></ol><a class="go" href="tel:${TEL}">Call ${P}</a><a class="go line" href="tel:${TEL2}">Call ${P2}</a></div></section></main>`));
const every=[DRESSES,WHITE];
for(const list of every)list.forEach((d,i)=>{const n=list.length,at=k=>list[(i+k+n)%n],side=k=>`<a class="d" href="${page(at(k))}" aria-label="${k<0?'Dress before':'Next dress'}: ${at(k)[1]}" style="--b:${at(k)[2]};--x:${at(k)[3]};--i:0"><img src="img/cut-${at(k)[0]}.webp" alt=""></a>`;
 const more=[2,3,4,5,6,7,8].map(at).filter((x,j,a)=>x!==d&&a.indexOf(x)===j).slice(0,n>10?7:4);
 writeFileSync('public/'+page(d),shell(page(d),`${d[1]} dress, Addis Made`,`${d[1]} habesha dress from Addis Made. ${KIND[d[4]]}`,`<main><div class="bar"></div><section class="one">${side(-1)}<div class="me" style="--b:${d[2]}"><img src="img/cut-${d[0]}.webp" alt="${d[1]} dress"><div><h1>${d[1]}</h1><p>${KIND[d[4]]}</p><a class="go" href="tel:${TEL}">Call to order</a><a class="go line" href="${order(d[1])}">Send a text</a></div></div>${side(1)}</section>
<section class="w pics"><img src="img/ph-${d[0]}.webp" loading="lazy" alt="${d[1]} dress in the shop"><img src="img/close-${d[0]}.webp" loading="lazy" alt="${d[1]} dress, close"></section>
<section class="more"><div class="w"><h2>More dresses</h2></div>${rail(more,4)}</section></main>`,'in',d[2]))});
