// Writes the six pages into public/: node build.mjs
const SITE = 'https://adokitchen.zeaman.dev/';
import { writeFileSync } from 'node:fs';
import { en, am, MENU, BOWLS, HOME_DISHES, V } from './words.mjs';

const pic = i => `img/c${String(i).padStart(2, '0')}.webp`;
const FILE = { en: { home: 'index.html', menu: 'menu.html', events: 'events.html' }, am: { home: 'am.html', menu: 'am-menu.html', events: 'am-events.html' } };

const page = (lang, key, title, body) => {
  const t = lang === 'en' ? en : am, F = FILE[lang], o = lang === 'en' ? 'am' : 'en';
  const here = k => (k === key ? ' aria-current="page"' : '');
  const data = { t, bowls: BOWLS, menu: MENU, home: F.home, page: key, lang };
  return `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><title>${title}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${t.desc}"><meta name="robots" content="noindex"><meta name="theme-color" content="#44561d">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${t.desc}"><meta property="og:url" content="${SITE}${key === 'home' && lang === 'en' ? '' : F[key]}"><meta property="og:image" content="${SITE}og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/logo.webp"><link rel="stylesheet" href="site.css?v=${V}"></head>
<body class="${key}">
<header class="top"><a class="logo" href="${F.home}"><img src="img/logo.webp" width="188" height="188" alt=""><span>${t.name}</span></a>
<nav><a href="${F.menu}"${here('menu')}>${t.menu}</a><a href="${F.events}"${here('events')}>${t.events}</a><a class="wide" href="${F.home}#find">${t.find}</a><a href="${FILE[o][key]}" lang="${o}">${t.other}</a></nav></header>
<main>${body(t, F, lang)}</main>
<footer>${t.foot}</footer>
<dialog id="send" aria-labelledby="sendh"><h2 id="sendh"></h2><p>${t.dNote}</p><pre id="msg" tabindex="0"></pre><div class="ways"><a class="go" id="way1"></a><button type="button" class="go two" id="copy">${t.copy}</button><a class="go two" id="way2"></a></div><button type="button" class="x" id="x">${t.close}</button></dialog>
<script>const DATA=${JSON.stringify(data).replace(/</g, '\\u003c')}</script><script src="site.js?v=${V}"></script>
</body></html>
`;
};

const chips = (id, label, list) => `<fieldset><legend>${label}</legend><div class="chips" id="${id}">${list.map((e, i) => `<button type="button" data-n="${i}" aria-pressed="false">${e}</button>`).join('')}</div></fieldset>`;
const guests = t => `<div><label class="l" for="g">${t.guests}: <output id="gn">200</output></label><input type="range" id="g" min="30" max="1000" step="10" value="200"></div>`;
const date = t => `<div><label class="l" for="d">${t.date}</label><input type="date" id="d"></div>`;

const home = (t, F, lang) => `
<section class="set"><div class="say"><h1>${t.h1}</h1><p class="lead">${t.lead}</p>
<form class="order" id="order">${chips('ev', t.what, t.evs)}<div class="pair">${guests(t)}${date(t)}</div>
<p class="fast" id="fast" hidden><span></span> <button type="button">${t.makeFast}</button></p>
<button type="button" class="go" id="ask">${t.ask}</button><p class="sum" id="sum" aria-live="polite"></p></form></div>
<div class="table" id="table"><div class="fill"><span>${t.fill}</span><button type="button" data-f="f">${t.fF}</button><button type="button" data-f="m">${t.fM}</button><button type="button" data-f="a">${t.fA}</button></div>
<ul class="bowls" id="bowls">${BOWLS.map(([i, e, a, , r]) => `<li><button type="button" aria-pressed="false" data-i="${i}"><span class="spot" style="--r:${r}deg"><i></i><img src="img/${i}.webp" alt="" width="330" height="300"></span><b>${lang === 'en' ? e : a}</b></button></li>`).join('')}</ul></div></section>
<section class="big"><div><h2>${t.evH}</h2><p>${t.evP}</p><a class="go" href="${F.events}">${t.evA}</a></div><img src="img/p_twelve.webp" width="1098" height="756" loading="lazy" alt=""></section>
<section class="eat"><div class="kit"><img src="img/p_kitfo.webp" width="826" height="802" loading="lazy" alt=""><p>${t.kit}</p></div>
<div><h2>${t.eatH}</h2><ul class="few">${HOME_DISHES.map(i => { const d = MENU.find(m => m[0] === i); return `<li><img src="${pic(i)}" alt="" loading="lazy" width="74" height="74"><b>${lang === 'en' ? `${d[1]}<span lang="am">${d[2]}</span>` : d[2]}</b><strong>${d[3].toLocaleString('en-US')} ${t.birr}</strong></li>`; }).join('')}</ul><a class="go" href="${F.menu}">${t.all}</a></div></section>
<section class="where" id="find"><img src="img/room.webp" width="1816" height="860" loading="lazy" alt=""><div><h2>${t.come}</h2><dl>
<div><dt>${t.places[0]}</dt><dd>${t.bole} <a href="https://www.google.com/maps/search/?api=1&query=8.9960289,38.7877734" target="_blank" rel="noopener">${t.map}</a></dd></div>
<div><dt>${t.places[1]}</dt><dd>${t.way}</dd></div><div><dt>${t.places[2]}</dt><dd>${t.way}</dd></div></dl>
<p class="call"><a href="tel:0948368888">${t.callR} 0948 36 88 88</a><a href="tel:0948555574">${t.callC} 0948 55 55 74</a></p></div></section>
<button type="button" class="go bar" id="bar" hidden></button>`;

const menu = (t, F, lang) => {
  const group = (id, h, list) => `<section class="group" data-g="${id}"><h2>${h}</h2><ul>${list.map(([i, e, a, p, k]) => `<li data-k="${k}"><button type="button" class="dish" data-d="${i}" aria-label="${t.add}${lang === 'en' ? e : a}"><span class="ph"><img src="${pic(i)}" alt="" loading="lazy" width="420" height="420"><em hidden></em></span><b>${lang === 'en' ? e : a}</b>${lang === 'en' ? `<span lang="am">${a}</span>` : ''}<strong>${p.toLocaleString('en-US')} ${t.birr}</strong></button></li>`).join('')}</ul></section>`;
  return `<div class="card"><div class="list"><h1>${t.menuH}</h1><p class="lead">${t.menuP}</p>
<div class="chips" id="show" role="group" aria-label="${t.show}">${[['a', t.sAll], ['f', t.fF], ['m', t.fM]].map(([k, n]) => `<button type="button" data-s="${k}" aria-pressed="${k === 'a'}">${n}</button>`).join('')}</div>
${group('b', t.gB, MENU.filter(m => m[5]))}${group('f', t.gF, MENU.filter(m => !m[5] && m[4] === 'f'))}${group('m', t.gM, MENU.filter(m => !m[5] && m[4] === 'm'))}</div>
<aside class="table" id="mine"><h2>${t.yours}</h2><p id="empty">${t.empty}</p><ul id="spots" aria-hidden="true"><li>+</li><li>+</li><li>+</li></ul><ul id="cart"></ul><div id="pay" hidden><p class="tot"><span>${t.total}</span><strong id="tot"></strong></p>${chips('pl', t.where, t.places)}<button type="button" class="go" id="ask">${t.order}</button></div></aside></div>
<button type="button" class="go bar" id="bar" hidden></button>`;
};

const events = (t, F, lang) => `
<section class="count"><div class="say"><h1>${t.gH}</h1><p class="num"><output id="gn">200</output></p><input type="range" id="g" min="30" max="1000" step="10" value="200" aria-label="${t.guests}"><p class="lead">${t.plate}</p>
<form class="order">${chips('ev', t.what, t.evs)}<a class="go" href="${F.home}">${t.next}</a></form></div><div class="table"><div id="plates" aria-hidden="true"></div></div></section>
<section class="sets"><h2>${t.setH}</h2>${['f', 'm', 'a'].map((k, n) => `<div class="one"><div><h3>${t.sets[n][0]}</h3><p>${t.sets[n][1]}</p><a class="go" data-use="${k}" href="${F.home}">${t.use}</a></div><ul>${BOWLS.filter(b => k === 'a' || b[3] === k).map(b => `<li><img src="img/${b[0]}.webp" alt="${lang === 'en' ? b[1] : b[2]}" loading="lazy" width="330" height="300"></li>`).join('')}</ul></div>`).join('')}</section>
<section class="how"><div><h2>${t.howH}</h2><ol>${t.how.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol><p class="call"><a href="tel:0948555574">${t.callC} 0948 55 55 74</a></p></div><img src="img/p_kitfo.webp" width="826" height="802" loading="lazy" alt=""></section>`;

for (const lang of ['en', 'am']) {
  const t = lang === 'en' ? en : am;
  writeFileSync('public/' + FILE[lang].home, page(lang, 'home', t.t1, home));
  writeFileSync('public/' + FILE[lang].menu, page(lang, 'menu', t.t2, menu));
  writeFileSync('public/' + FILE[lang].events, page(lang, 'events', t.t3, events));
}
