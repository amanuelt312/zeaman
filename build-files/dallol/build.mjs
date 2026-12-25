// Builds the site into public/. Run: node build.mjs [https://the-address] [--search]
import fs from 'fs';
import {CARS,LINE,PHONES,KINDS} from './cars.mjs';
const base=process.argv.slice(2).find(a=>a.startsWith('http'))||'',search=process.argv.includes('--search'),V=Date.now().toString(36);
fs.rmSync('public',{recursive:true,force:true});fs.cpSync('src','public',{recursive:true});if(fs.existsSync('og'))fs.cpSync('og','public/og',{recursive:true});
const birr=n=>n.toLocaleString('en-US'),per=c=>c.price?birr(c.price)+' birr a day':'Ask us the price';
const lion='<svg aria-hidden="true"><use href="lion.svg#lion"/></svg>';
const arrow=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="${d}"/></svg>`;
const page=({file,title,desc,og,body})=>fs.writeFileSync('public/'+file,`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<meta name="description" content="${desc}">${file==='index.html'?`
<meta name="claude:search" content="Website of a car rental company in Addis Ababa. Cars drive in on a road, visitors choose a car, the first day and the number of days, see the total and send the request on WhatsApp. It has a page for each car and a tool to put together a line of wedding cars. Bright lime green and dark slate. Also: car hire, rent a car, booking site.">`:''}
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#b8f97f">${search?'':'\n<meta name="robots" content="noindex">'}
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website">${base?`
<meta property="og:url" content="${base}/${file==='index.html'?'':file}"><meta property="og:image" content="${base}/og/${og}.jpg"><meta name="twitter:card" content="summary_large_image"><link rel="canonical" href="${base}/${file==='index.html'?'':file}">`:''}
<link rel="icon" href="favicon.svg" type="image/svg+xml"><link rel="preload" href="fonts/shoulders.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="site.css?v=${V}"></head><body>
${body}
<footer class="dark" id="contact"><div class="wrap"><div class="r"><div><p>Call or write to us</p><div class="h">${PHONES.map(p=>`<a href="tel:+251${p.replace(/ /g,'').slice(1)}">${p}</a>`).join('')}</div></div>${lion}</div>
<div class="so"><a href="https://wa.me/251981819267" target="_blank" rel="noopener">WhatsApp</a><a href="https://www.tiktok.com/@dallolcarrental" target="_blank" rel="noopener">TikTok</a><a href="https://www.instagram.com/dallol_car_rental/" target="_blank" rel="noopener">Instagram</a><a href="https://www.facebook.com/61585058870310" target="_blank" rel="noopener">Facebook</a></div>
<small>Addis Ababa, Ethiopia. This is a sample website made by <a href="https://zeaman.dev/" target="_blank" rel="noopener">Zeaman digital</a>. The prices come from Dallol's own posts, so they can change.</small></div></footer>
<script>window.DALLOL=${JSON.stringify({CARS,LINE})}</script><script src="site.js?v=${V}"></script></body></html>
`);
// Phones get a smaller picture, so they use less memory and less data.
const pic=(n,alt,rest)=>`<picture><source media="(max-width:700px)" srcset="img/${n}-m.webp"><img src="img/${n}.webp" alt="${alt}" ${rest}></picture>`;
const top=home=>`<header class="top"><a class="brand" href="${home?'#top':'index.html'}">${lion}Dallol Car Rental</a><nav><a href="${home?'':'index.html'}#cars">All cars</a><a href="${home?'':'index.html'}#wedding">Weddings</a><a href="#contact">Contact</a></nav></header>`;
const carBox=c=>`<div class="car in" style="--dir:${c.face}">${pic(c.img,c.name,'fetchpriority="high"')}</div>`;
const book=(c,home)=>`<div class="book dark"><div class="who" aria-live="polite">${home?`<h2><a id="name" href="${c.id}.html">${c.name}</a></h2>`:''}<div class="paint" id="paint" role="group" aria-label="Color" hidden></div><p><span id="per">${per(c)}</span>${home?` <a id="see" href="${c.id}.html">See this car</a>`:''}</p></div>
<label class="date"><span class="lab">First day</span><input type="date" id="from"></label>
<div><span class="lab">How long</span><div class="step"><button type="button" id="less" aria-label="One day less">−</button><output id="days">3 days</output><button type="button" id="more" aria-label="One day more">+</button></div></div>
<div class="tot"><span class="lab">Total</span><b id="tot">${c.price?birr(c.price*3)+' birr':'Ask us'}</b></div><a class="cta" id="ask" href="https://wa.me/251981819267" target="_blank" rel="noopener">Ask on WhatsApp</a></div>`;
const card=c=>`<a href="${c.id}.html" data-kind="${c.kind}"${c.electric?' data-electric="1"':''} style="--f:${c.face}"><img src="img/${c.img}-s.webp" alt="" loading="lazy"><b>${c.name}</b>${per(c)}</a>`;
const opts=LINE.map(o=>`<button type="button"><img src="img/${o.img}-s.webp" alt="">${o.label}</button>`).join('');
const c0=CARS[0];
page({file:'index.html',og:'index',title:'Dallol Car Rental',desc:'Rent a car in Addis Ababa. Choose the car and the days, see the price, and ask on WhatsApp.',body:`
<div class="hero" id="top">${top(true)}
<div class="stage go" id="stage" style="--dir:${c0.face}"><h1>Rent a car in Addis Ababa</h1><div class="num" id="num" aria-hidden="true">${birr(c0.price)}</div><div class="road"><i></i></div>
<button type="button" class="arr l" id="prev" aria-label="Car before">${arrow('M15 4l-8 8 8 8')}</button><button type="button" class="arr r" id="next" aria-label="Next car">${arrow('M9 4l8 8-8 8')}</button>${carBox(c0)}</div>
${book(c0,true)}
<div class="pick dark" id="pick" role="group" aria-label="Choose a car">${CARS.map((c,i)=>`<button type="button" aria-label="${c.name}" aria-pressed="${i===0}"><img src="img/${c.img}-s.webp" alt=""></button>`).join('')}</div></div>
<section id="cars"><div class="wrap"><h2 class="h">All cars and prices</h2><div class="filter" id="filter" role="group" aria-label="Kind of car">${KINDS.map((k,i)=>`<button type="button" aria-pressed="${!i}">${k}</button>`).join('')}</div><div class="list" id="list">${CARS.map(card).join('')}</div><button type="button" class="cta all" id="all">Show all ${CARS.length} cars</button></div></section>
<section class="wed dark" id="wedding"><div class="wrap intro"><h2 class="h">Make your wedding line</h2><p>Choose the first car and the cars behind it. The first car gets the flowers.</p></div>
<div class="line" tabindex="0" role="group" aria-label="Your wedding cars"><div class="many" aria-hidden="true"><span id="many"></span></div><ol id="line"></ol></div>
<div class="wrap ctl"><fieldset><legend>First car</legend><div class="opts" id="lead">${opts}</div></fieldset><fieldset><legend>Cars behind it</legend><div class="opts" id="rest">${opts}</div><div class="step"><button type="button" id="nless" aria-label="One car less">−</button><output id="n">4 cars</output><button type="button" id="nmore" aria-label="One car more">+</button></div></fieldset>
<div class="end"><div class="tot" aria-live="polite"><span class="lab">All cars, one day</span><b id="wtot"></b></div><a class="cta" id="wask" href="https://wa.me/251981819267" target="_blank" rel="noopener">Ask on WhatsApp</a><p>The price of the flowers is not in this total.</p></div></div>
<div class="pair">${pic('p-wed2','White BYD wedding car with flowers and a Dallol plate','loading="lazy"')}${pic('p-wed3','A long line of wedding cars in Addis Ababa','loading="lazy"')}</div></section>
<section><div class="wrap two"><div>${pic('p-starex','Silver Hyundai Starex van','loading="lazy"')}<h2>From the airport</h2><p>Tell us your flight day and how many people are coming.</p><a class="cta" data-use="I need a car from the airport. My flight day is: . Number of people: ." href="https://wa.me/251981819267" target="_blank" rel="noopener">Ask for an airport car</a></div><div>${pic('p-hiluxr','Silver Hilux Revo from behind','loading="lazy"')}<h2>Drive it yourself</h2><p>Take the car for a day, a week or a month.</p><a class="cta" data-use="I want to rent a car and drive it myself. What do I need to bring?" href="https://wa.me/251981819267" target="_blank" rel="noopener">Ask what you need</a></div></div></section>`});
for(const c of CARS){
  const more=[...CARS.filter(x=>x!==c&&x.kind===c.kind),...CARS.filter(x=>x.kind!==c.kind&&Math.abs((x.price||9e3)-(c.price||9e3))<2500)].slice(0,4);
  page({file:c.id+'.html',og:c.id,title:`${c.name}, Dallol Car Rental`,desc:`Rent a ${c.name} in Addis Ababa. ${c.price?per(c)+'.':'Ask us the price.'} Choose the days and ask on WhatsApp.`,body:`
<div class="hero one" id="top">${top(false)}
<div class="stage go" id="stage" data-car="${c.id}" style="--dir:${c.face}"><h1>${c.name}</h1><a class="back" href="index.html#cars">All cars</a><div class="num${c.price?'':' w'}" aria-hidden="true">${c.price?birr(c.price):c.name.split(' ').pop()}</div><div class="road"><i></i></div>${carBox(c)}</div>
${book(c,false)}</div>
${c.photo?pic(c.photo,c.name+' from Dallol Car Rental','class="big" loading="lazy"'):''}
${c.price?`<section style="padding-bottom:0"><div class="wrap cost"><div><h2 class="h">What it costs</h2><p>Choose your days at the top of this page and send them to us on WhatsApp.</p></div><dl>${[['1 day',1],['3 days',3],['1 week',7],['1 month (30 days)',30]].map(([t,n])=>`<dt>${t}</dt><dd>${birr(c.price*n)} birr</dd>`).join('')}</dl></div></section>`:''}
<section><div class="wrap"><h2 class="h">Other cars</h2><div class="list more">${more.map(card).join('')}</div></div></section>`});
}
console.log(CARS.length+1,'pages');
