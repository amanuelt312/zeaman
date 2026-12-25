// Writes index.html and one page for each sofa. Run: node make.mjs
import fs from 'fs';
const V=2,EN=new Function(fs.readFileSync('shop.js','utf8')+';return {EN,SOFAS,ORDER}')(),w=EN.EN,t=k=>`data-t="${k}">${w[k]}`;
const head=(title,desc,n)=>`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${desc}"><meta name="robots" content="noindex">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:image" content="https://fancysofa.zeaman.dev/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%238c3f22'/%3E%3Cpath d='M6 14h3v5h14v-5h3v10H6zM10 9h12v8H10z' fill='%23fff'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;600;800&family=Rethink+Sans:wght@400;600;800&display=swap"><link rel="stylesheet" href="style.css?v=${V}"></head>
<body${n?` data-sofa="${n}"`:''}><a class="skip" href="#order" data-in ${t('n2')}</a>
<main>`;
const nav=n=>`<div class="top"><a class="logo" ${n?'data-go="index.html" href="index.html"':'href="#"'} aria-label="Fancy Sofa"></a><nav>${n?`<a data-go="index.html" href="index.html" ${t('home')}</a>`:`<a href="#sofas" data-in ${t('n1')}</a>`}<a href="#order" data-in ${t('n2')}</a><button type="button" id="lang" ${t('lang')}</button></nav></div>`;
const ctl=n=>`<div class="ctl">${n?'':`<fieldset><legend ${t('cs')}</legend><div class="sof"></div></fieldset>`}<fieldset><legend ${t('cc')}</legend><div class="col"></div></fieldset><p class="now" aria-live="polite"></p><div class="acts"><a class="btn" href="#order" data-in ${t('ask')}</a>${n?'':`<a class="more" id="more" href="fancy-5.html" ${t('look')}</a>`}</div></div>`;
const tail=`<section class="order" id="order"><div class="wrap"><div class="headrow" style="padding-bottom:0"><h2 ${t('oh')}</h2><p ${t('op')}</p></div><div class="form"><div>
<fieldset><legend ${t('o1')}</legend><div class="sof"></div></fieldset><fieldset><legend ${t('o2')}</legend><div class="col"></div></fieldset><fieldset><legend ${t('o3')}</legend><div class="need"></div></fieldset>
<label><span ${t('o4')}</span><input id="home" autocomplete="off" maxlength="60"></label></div>
<div class="sum"><img alt="" loading="lazy" width="900" height="854"><div><h3 ${t('msg')}</h3><p class="m" aria-live="polite"></p><a class="btn" id="send" href="sms:+251974444555" ${t('send')}</a><button type="button" class="btn line" id="copy" ${t('copy')}</button><div class="tel"></div></div></div></div></div></section>
<section class="visit"><img src="img/w12.webp" alt="A cream sofa set in the Fancy Sofa showroom" loading="lazy" width="784" height="1395"><div><h2 ${t('vh')}</h2><dl><dt ${t('v1')}</dt><dd ${t('v1p')}</dd><dt ${t('v2')}</dt><dd ${t('v2p')}</dd></dl><div id="tel"></div><a class="btn" href="https://www.tiktok.com/@fancysofa1" target="_blank" rel="noopener" ${t('tik')}</a></div></section></main>
<footer><div class="wrap" ${t('foot')}</div></footer>
<div class="bar"><b></b><div class="col"></div><a class="btn" href="#order" data-in ${t('ask')}</a></div>
<script src="logo.js?v=${V}"></script><script src="shop.js?v=${V}"></script><script src="site.js?v=${V}"></script></body></html>`;
const chairs=`<section class="match sec"><div class="wrap"><h2 ${t('mh')}</h2><div class="pics">
${[['w12b','m1','Two round cream armchairs on a light rug'],['w11','m2','Two grey high back armchairs'],['wchair','m3','Two cream armchairs with wood legs'],['table','m4','A small round wood table in front of a sofa']].map(([f,k,a])=>`<figure><img src="img/${f}.webp" alt="${a}" loading="lazy"><figcaption ${t(k)}</figcaption></figure>`).join('\n')}</div></div></section>`;
const grid=`<section class="sec" id="sofas"><div class="wrap"><div class="headrow"><h2 class="allin">All seven sofas</h2></div></div><div class="grid"></div></section>`;
const bands=n=>`<section class="sec"><div class="wrap"><div class="headrow"><h2 ${t('bh')}</h2><p ${t('bp')}</p></div></div><div class="bands" data-n="${n}"></div></section>`;
fs.writeFileSync('index.html',head('Fancy Sofa: see your sofa in your colour','Choose a sofa and a colour. Fancy Sofa makes it in Addis Ababa.')+`<section class="stage"><div class="panel">${nav()}<div class="mid"><h1 ${t('h1')}</h1><p class="lead" ${t('h1p')}</p></div>${ctl()}</div><div class="photo"></div></section>
${grid}
${bands(12)}
${chairs}
${tail}`);
for(const n of EN.ORDER)fs.writeFileSync(`fancy-${n}.html`,head(`Fancy ${n}: ${EN.SOFAS[n].en[0].toLowerCase()} | Fancy Sofa`,`Fancy ${n}. ${EN.SOFAS[n].en[1].join('. ')}. See it in six colours.`,n)+`<section class="stage"><div class="panel">${nav(n)}<div class="mid"><h1 id="name">Fancy ${n}</h1><p class="lead" id="line" style="font-size:1.25rem">${EN.SOFAS[n].en[0]}</p></div>${ctl(n)}</div><div class="photo"></div></section>
<section class="closer"><div class="photo" data-v="v"></div><div><h2 ${t('close')}</h2><ul class="facts"></ul></div></section>
${bands(n)}
${chairs}
<section class="wrap" style="padding-bottom:var(--gap)"><a id="next" href="#"><div><span ${t('next')}</span><h2 id="nextn"></h2></div><img alt="" loading="lazy" width="900" height="854"></a></section>
${tail}`);
