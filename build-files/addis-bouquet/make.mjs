// node make.mjs ../site [https://live-address]   writes index.html and one page for each bouquet
import {writeFileSync,copyFileSync} from 'node:fs';
import {B,O,PHONES,TG,MAP,ADDRESS} from './flowers.mjs';
const out=process.argv[2]||'../site',live=process.argv[3]||'',V=1;
const tg=m=>`https://t.me/${TG}?text=${encodeURIComponent(m)}`;
const ask=k=>tg(`Hello Addis Bouquet, I want to order this bouquet: ${B[k].n}.`),any=tg('Hello Addis Bouquet, I want to order flowers.');
const pic=(k,sizes,x='')=>`<img src="img/${k}-m.webp" srcset="img/${k}-m.webp 640w, img/${k}.webp 1176w" sizes="${sizes}" alt="${B[k].t}" ${x}>`;
const page=(title,desc,body,js='',cls='')=>`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>${title}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${desc}"><meta name="robots" content="noindex"><meta name="theme-color" content="#27403a"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">${live?`<meta property="og:image" content="${live}/og.jpg"><meta name="twitter:card" content="summary_large_image">`:''}<link rel="icon" href="lotus.svg"><link rel="stylesheet" href="style.css?v=${V}"></head><body class="${cls}">
<header class="top"><div class="in"><a class="home" href="index.html"><img src="logo-light.svg" alt="Addis Bouquet, home"></a><nav aria-label="Main"><a href="index.html#card">Write a card</a><a href="index.html#all">Bouquets</a><a href="#shop">Shop</a></nav></div></header>
<main>${body}
<section id="shop" class="shop"><div class="in">${pic('red','(max-width:700px) 92vw, 560px','loading="lazy"')}<div><h2>Come to the shop</h2><p class="a">${ADDRESS}</p><div class="nums">${PHONES.map(p=>`<a href="tel:${p[0]}">${p[1]}</a>`).join('')}</div><div class="do"><a class="btn" href="${MAP}">Open the map</a><a class="btn b2" href="${any}">Write on Telegram</a></div></div></div></section></main>
<footer><div class="in"><img src="logo-light.svg" alt="Addis Bouquet"><nav aria-label="Contact"><a href="https://www.instagram.com/addis_bouquet/">Instagram</a><a href="https://www.tiktok.com/@addisbouquet_">TikTok</a><a href="https://t.me/${TG}">Telegram</a></nav><small>Sample website by zeaman digital. All photos are from Addis Bouquet’s own pages.</small></div></footer>${js}</body></html>`;
const tile=k=>`<li><a href="${k}.html">${pic(k,'(max-width:700px) 46vw, 300px','loading="lazy"')}<b>${B[k].n}</b></a><a class="put" href="index.html?flowers=${k}#card" data-k="${k}">Write a card for it</a></li>`;

writeFileSync(`${out}/index.html`,page('Addis Bouquet: big bouquets in Addis Ababa','Choose a bouquet, write the card and send your order on Telegram.',`
<section id="fly"><div class="stage"><canvas aria-label="A very big purple bouquet" role="img"></canvas>
<div class="disc"><img src="logo-light.svg" alt="Addis Bouquet"><h1>Big bouquets in Addis Ababa</h1><p>We make them at our shop in Bole Brass.</p><a class="btn" href="${any}">Order on Telegram</a></div>
<div class="end"><h2>${B.purple.n}</h2><p>${B.purple.t}</p><a class="btn" href="${ask('purple')}">Order this one</a></div></div></section>
<section id="card"><div class="in"><div class="lead"><h2>Write the card. We add the flowers.</h2><p class="say">Write on the card, then send your order on Telegram.</p><div class="chips" role="group" aria-label="Occasion">${O.map((o,i)=>`<button type="button" aria-pressed="${!i}">${o[0]}</button>`).join('')}</div><div class="send"><a class="btn" id="go" href="${any}">Send this order on Telegram</a><p class="hint">Telegram opens with your card already written. You press send.</p></div></div>
<div class="right"><div class="scene"><img src="img/cut-magenta-m.webp" alt="${B.magenta.t}"><div class="paper"><label>To <input id="to" maxlength="24" placeholder="name" autocomplete="off"></label><textarea id="msg" maxlength="90" aria-label="Your words">${O[0][2]}</textarea><label>From <input id="from" maxlength="24" placeholder="your name" autocomplete="off"></label></div></div>
<div class="swap" role="group" aria-label="Change the flowers">${Object.keys(B).map(k=>`<button type="button" data-k="${k}" aria-label="${B[k].n}" aria-pressed="${k==='magenta'}"><img src="img/d-${k}.webp" alt="" width="56" height="56" loading="lazy"></button>`).join('')}</div></div></div></section>
<section id="all"><div class="in"><h2>All bouquets</h2><ul class="grid">${Object.keys(B).map(tile).join('')}</ul></div></section>`,
`<script>const B=${JSON.stringify(Object.fromEntries(Object.entries(B).map(([k,b])=>[k,[b.n,b.t,b.cut||0]])))},O=${JSON.stringify(O)},TG="${TG}"</script><script src="site.js?v=${V}"></script>`,'front'));

const K=Object.keys(B);
for(const [i,k] of K.entries()){const o=O.filter(o=>o[1]===k).map(o=>o[0]);
writeFileSync(`${out}/${k}.html`,page(`${B[k].n}, Addis Bouquet`,B[k].t,`
<section class="one"><div class="in">${pic(k,'(max-width:700px) 100vw, 620px','fetchpriority="high"')}<div><h1>${B[k].n}</h1><p class="a">${B[k].t}</p><div class="do"><a class="btn" href="${ask(k)}">Order on Telegram</a><a class="btn b2" href="index.html?flowers=${k}#card">Write a card for it</a></div><p class="tel">Or call <a href="tel:${PHONES[0][0]}">${PHONES[0][1]}</a></p></div></div></section>
<section id="all"><div class="in"><h2>More bouquets</h2><ul class="grid">${[1,2,3,4].map(d=>tile(K[(i+d)%K.length])).join('')}</ul><p class="back"><a href="index.html#all">See all ${K.length} bouquets</a></p></div></section>`).replace(/(id="shop".*?)(<img .*?>)/,(m,a,i)=>k==='red'?a+pic('garden','(max-width:700px) 92vw, 560px','loading="lazy"'):m))}
for(const f of ['style.css','site.js'])copyFileSync(f,`${out}/${f}`);
