// Writes the five pages into public/. Run: node make.mjs   (raise V after changing public/style.css or public/site.js)
import fs from 'fs';
const V=1,SITE='https://fabbeauty.zeaman.dev/';
const MARK=fs.readFileSync('mark.svg','utf8').trim();
const PAGES=[['index','Home'],['pedicure','Pedicure'],['nails','Nails'],['makeup','Makeup'],['visit','Visit']];
const pic=(n,alt,o={})=>{const m=fs.existsSync(`public/img/${n}-m.webp`),im=`<img src="img/${n}.webp" alt="${alt}"${o.first?' fetchpriority="high"':' loading="lazy"'}${o.at?` style="object-position:${o.at}"`:''}${o.cls?` class="${o.cls}"`:''}>`;return m?`<picture><source media="(max-width:760px)" srcset="img/${n}-m.webp">${im}</picture>`:im};
const card=(n,alt,h,p,o={})=>{const b=`<span class="pic">${pic(n,alt,o)}</span><h3>${h}</h3><p>${p}</p>`;return o.go?`<a href="${o.go}.html" data-go>${b}</a>`:`<div>${b}</div>`};
const hero=(h,p,btn,n,alt,at)=>`<section class="hero"><div class="tx"><h1>${h}</h1><p>${p}</p><a class="btn" href="#book">${btn}</a></div><div class="bear">${pic(n,alt,{first:1,at})}</div></section>`;
const ADDR=`<address>Megenagna 24, 40/60 condominium, block&nbsp;05<br><span lang="am">መገናኛ 24፣ 40/60 ኮንዶሚኒየም ብሎክ 05</span></address>`;
const book=(h,n,alt,addr=1)=>`<section class="visit" id="book">${pic(n,alt,{cls:'room'})}<div class="tx"><h2>${h}</h2>${addr?ADDR:''}<div class="book"></div></div></section>`;

const BODY={
index:['home','Fab Beauty Lab: pedicure, nails and makeup in Megenagna','Pedicure, nails and makeup in the pink room at Megenagna, Addis Ababa.',
hero('Put your feet up.','Sit in the bear chair. We take care of your feet, your nails and your makeup.','Book your chair','laugh','A customer laughing in a pink bear chair during a pedicure','50% 25%')+
`<section class="pedi" id="steps"><div class="view"><h2>What happens in the Platinum pedicure</h2><div class="bear"></div><ol class="steps"></ol></div></section>
<section class="sec"><h2>What do you need today?</h2><div class="row">${card('mahi-hands','A smiling woman with gold eye makeup','Makeup','For a wedding, a holiday or a party.',{go:'makeup'})}${card('lace-nails','Pink nails with white lines','Nails','Choose a colour and a shape.',{go:'nails'})}${card('massage','A foot massage on a pink towel','Pedicure','Special, Golden, Platinum or Diamond.',{go:'pedicure'})}</div></section>`+
book('Come to the pink room','pink-room','The pink room, with bear chairs and staff in pink shirts')],

pedicure:['pedicure','Pedicure at Fab Beauty Lab','Special, Golden, Platinum and Diamond pedicure in Megenagna, Addis Ababa.',
hero('Give us your feet.','Warm water, steam, cream and a slow massage. You only sit.','Book a pedicure','steam','Feet in a tub of warm pink water with steam','50% 90%')+
`<section class="sec big"><h2>Which pedicure would you like?</h2><p>Touch one. We put it in your message, and we tell you what is in it and the price.</p><div style="margin-top:32px"><div class="pick" id="pedis" role="group" aria-label="Pedicure"></div><a class="btn" href="#book">Ask about this one</a></div></section>
<section class="sec" style="padding-top:0"><h2>Inside the Platinum pedicure</h2><div class="row four">${card('steam','Steam on the legs','Steam','It makes the skin soft before we begin.',{at:'50% 100%'})}${card('cream','Cream on the legs','Cream','It goes on from the knee down to the foot.',{at:'50% 75%'})}${card('massage','A foot massage','Massage','Slow, on a warm pink towel.',{at:'50% 75%'})}${card('lace-close','Finished nails','Nails','We do your nails at the same time.',{at:'50% 45%'})}</div></section>`+
book('Book your bear chair','salon-room','Bear chairs in a row in the pink room')],

nails:['nails-page','Nails at Fab Beauty Lab','Nails in Megenagna, Addis Ababa. Choose a colour and a shape.',
hero('Show us your hands.','One colour, or white lines drawn by hand.','Book your nails','lace-close','Pink nails with white lines drawn by hand','50% 45%')+
`<section class="sec maker"><div class="tips" aria-hidden="true"></div><div class="opts"><h2>Try a colour</h2><fieldset class="pick" id="cols"><legend>Colour</legend></fieldset><fieldset class="pick" id="shapes"><legend>Shape</legend></fieldset><p class="said" aria-live="polite"></p><a class="btn" href="#book" style="margin:0;justify-self:start">Ask for these nails</a></div></section>
<section class="band" style="--band:#ffd23f;--bandink:#3d0528">${pic('nails-red','Long red nails in front of red roses')}<div class="tx"><h2>Red, with roses</h2><p>Have a photo of nails you like? Send it to us on TikTok or Instagram and ask if we can do the same.</p><a class="btn" href="https://www.instagram.com/fab__beauty__lab/" target="_blank" rel="noopener">Open our Instagram</a></div></section>`+
book('Book your nails','pink-room','The pink room, with bear chairs and staff in pink shirts')],

makeup:['makeup','Makeup at Fab Beauty Lab','Makeup for weddings, bridesmaids, holidays and parties in Megenagna, Addis Ababa.',
hero('Close your eyes.','Sit still for a while. Then look in the mirror.','Book your makeup','mahi-closed','A woman with closed eyes and gold eye makeup','50% 30%')+
`<section class="sec"><h2>Looks we have done</h2><p>Touch a look to ask for the same one.</p><div class="row" id="looks">
<a href="#book" data-item="Makeup for a party"><span class="pic">${pic('mahi-hands','Gold eye makeup and brown lips')}</span><h3>Gold</h3><p>Gold on the eyes, soft brown lips and glowing skin.</p></a>
<a href="#book" data-item="Makeup for a holiday"><span class="pic">${pic('irr-smile','A bright smile with beads for Irreecha',{at:'88% 50%'})}</span><h3>Irreecha</h3><p>A bright, clean face for the beads.</p></a>
<a href="#book" data-item="Bridesmaids makeup"><span class="pic">${pic('maid-eyes','Copper eye makeup and dark lips with a blue scarf',{at:'50% 30%'})}</span><h3>Bridesmaid</h3><p>Copper eyes and dark lips with a blue dress.</p></a></div></section>
<section class="band" style="--band:#1f2f6b;--bandink:#fff">${pic('maid-smile','A smiling bridesmaid in a dark blue dress',{at:'50% 35%'})}<div class="tx"><h2>How many bridesmaids?</h2><div class="many"><button type="button" id="less" aria-label="One less">−</button><output id="count" aria-live="polite">4</output><button type="button" id="moreb" aria-label="One more">+</button></div><p>Tell us the number and the wedding day early, so that we can keep the time for all of you.</p><a class="btn" href="#book" id="maids">Ask for all of you</a></div></section>`+
book('Ask for your day','salon-room','Bear chairs in a row in the pink room')],

visit:['visit-page','Visit Fab Beauty Lab','Fab Beauty Lab is at Megenagna 24, 40/60 condominium, block 05, Addis Ababa.',
hero('Look for the bears.','We are in Megenagna 24, in the 40/60 condominium, block&nbsp;05.','Book your chair','teddy','A customer holding a big teddy bear, and a staff member in a pink shirt','50% 40%')+
`<section class="sec"><h2>Find us and call us</h2><div class="facts"><div><h3>Address</h3>${ADDR}</div><div><h3>Phone</h3><p><a href="tel:+251913630213">0913 630 213</a><br><a href="tel:+251930856450">0930 856 450</a></p></div><div><h3>See our work</h3><p><a href="https://www.tiktok.com/@fabbeautylab8" target="_blank" rel="noopener">TikTok, @fabbeautylab8</a><br><a href="https://www.instagram.com/fab__beauty__lab/" target="_blank" rel="noopener">Instagram, @fab__beauty__lab</a></p></div></div></section>`+
book('Tell us when you come','pink-room','The pink room, with bear chairs and staff in pink shirts',0)]};

for(const[k]of PAGES){const[cls,title,desc,body]=BODY[k];
fs.writeFileSync(`public/${k}.html`,`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${desc}"><meta name="robots" content="noindex"><meta name="theme-color" content="${{index:'#ff9fd0',visit:'#ff9fd0',pedicure:'#c58bff',nails:'#9cc4e4',makeup:'#ff8a80'}[k]}">
<link rel="canonical" href="${SITE}${k==='index'?'':k}"><meta property="og:type" content="website"><meta property="og:url" content="${SITE}${k==='index'?'':k}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="${SITE}og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icon.svg"><link rel="preload" href="fonts/unbounded-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="style.css?v=${V}"></head>
<body class="${cls}" data-page="${k}"><a class="skip" href="#book">Go to booking</a>
<header><a class="logo" href="index.html" data-go>${MARK}Fab Beauty Lab</a><nav aria-label="Pages">${PAGES.slice(1).map(([p,n])=>`<a href="${p}.html" data-go${p===k?' aria-current="page"':''}>${n}</a>`).join('')}</nav><a class="btn" href="#book">Book</a></header>
<main>${body}</main>
<footer><a class="logo" href="index.html" data-go>${MARK}Fab Beauty Lab</a><span>By Falmi</span><a href="https://www.tiktok.com/@fabbeautylab8" target="_blank" rel="noopener">TikTok</a><a href="https://www.instagram.com/fab__beauty__lab/" target="_blank" rel="noopener">Instagram</a><small>Sample website by zeaman digital</small></footer>
<script src="site.js?v=${V}"></script></body></html>
`)}
