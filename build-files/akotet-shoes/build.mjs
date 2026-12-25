// Makes index.html and one page per shoe.   node build.mjs [https://site.address] [--search]
// --search lets Google list the site. Leave it out until the shop has agreed to the site.
// The address is only needed for the live site: it turns on link pictures and the site map.
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import sharp from 'sharp';
import { SHOES, KINDS, COLOURS, SHOPS } from './shoes.mjs';

const PUBLIC = new URL('./public/', import.meta.url);
const BASE = (process.argv.slice(2).find(a => a.startsWith('http')) || '').replace(/\/$/, '');
const SEARCH = process.argv.includes('--search');
const LOGO = readFileSync(new URL('logo.svg', import.meta.url), 'utf8').trim();
const OUT = 'target="_blank" rel="noopener"';
const birr = n => n.toLocaleString('en-US') + ' birr';
const order = s => 'https://t.me/AkotetContact?text=' + encodeURIComponent(`Hello Akotet Shoes. I want code ${s.code}.`);
const mapOf = shop => 'https://www.google.com/maps/search/?api=1&amp;query=' + encodeURIComponent(shop[3]);
const between = s => `${s.sizes[0]} to ${s.sizes.at(-1)}`;
const HERO = [621, 580, 597, 616, 526, 614, 639, 587, 598, 623];
const byCode = code => SHOES.find(s => s.code === code);

for (const s of SHOES) s.h = (await sharp(new URL(`img/${s.code}.webp`, PUBLIC).pathname).metadata()).height;
const full = (s, alt = s.name, more = '') => `<img src="img/${s.code}.webp" width="1300" height="${s.h}" alt="${alt}"${more}>`;
const small = (s, alt = s.name) => `<img src="small/${s.code}.webp" width="640" height="${Math.round(s.h * 640 / 1300)}" alt="${alt}" loading="lazy">`;
const card = s => `<li data-kind="${s.kind}" data-colour="${s.colour}" data-sizes="${s.sizes.join(' ')}"><a href="${s.code}.html" style="--tint:${s.back}"><span class="pic">${small(s, '')}</span><b>${s.name}</b><span>${birr(s.price)}, code ${s.code}</span></a></li>`;
const icon = d => `<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="${d}"/></svg>`;
const contacts = `<a href="tel:+251913576070">0913 576 070</a><a href="tel:+251949138989">0949 138 989</a><a href="https://t.me/akotetshoes" ${OUT}>Telegram</a><a href="https://www.tiktok.com/@akotet_shoes" ${OUT}>TikTok</a><a href="https://www.instagram.com/akotetshoes/" ${OUT}>Instagram</a>`;

const head = (title, about, file, back, more = '') => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>${title}</title>
<meta name="description" content="${about}">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="${back}">
${BASE && !SEARCH ? '<meta name="robots" content="noindex">\n' : ''}<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${about}">${BASE ? `
<meta property="og:url" content="${BASE}/${file === 'index' ? '' : file + '.html'}"><meta property="og:image" content="${BASE}/og/${file}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${BASE}/${file === 'index' ? '' : file + '.html'}">` : ''}
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%23171310'/%3E%3Cpath fill='%23d9a88c' d='M4 22V11l5 1 3-2 9 7c4 1 7 2 7 5zm0 2h24v2H4z'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rethink+Sans:wght@400;500;600;800&display=swap">
<link rel="stylesheet" href="site.css">${more}</head>`;
const header = home => `<header><div class="w"><a class="brand" href="${home ? '#top' : 'index.html'}">${LOGO}Akotet Shoes</a><nav aria-label="Main"><a href="${home ? '' : 'index.html'}#all">All shoes</a><a href="${home ? '' : 'index.html'}#shops">Our shops</a></nav></div></header>`;
const footer = `<footer><div class="w"><h2>Which shoe do you want?</h2><div class="c"><a class="go" href="https://t.me/AkotetContact" ${OUT}>Order on Telegram</a>${contacts}</div>
<small>Sample website, made by <a href="https://zeaman.dev" ${OUT}>Zaman</a> to show Akotet Shoes. Codes, prices, sizes and photos are from the Akotet Shoes Telegram channel. Shoe names are ours.</small></div></footer>
<script src="site.js"></script></body></html>
`;
const shops = title => `<section class="shops" id="shops"><div class="w"><h2>${title}</h2><ul>${SHOPS.map(p => `<li><h3>${p[0]}</h3><p>${p[1]}<br>${p[2]}</p><a href="${mapOf(p)}" ${OUT}>Open map</a></li>`).join('')}</ul></div></section>`;

const prices = SHOES.map(s => s.price), low = Math.min(...prices), high = Math.max(...prices);
const about = `Real leather shoes and boots for men, ${low.toLocaleString('en-US')} to ${birr(high)}. Four shops in Ethiopia, and delivery. Order on Telegram.`;
const home = head('Akotet Shoes: real leather shoes in Ethiopia', about, 'index', byCode(HERO[0]).back, BASE ? '' : `\n<meta name="claude:search" content="Akotet Shoes full sample website. ${about}">`) + `
<body>${header(true)}
<main id="top"><section class="hero" aria-label="Some of our shoes" style="--back:${byCode(HERO[0]).back}"><h1>Akotet</h1>
<ul class="track" tabindex="0" aria-label="Shoes. Swipe to see the next one.">${HERO.map(byCode).map((s, i) => `<li data-back="${s.back}" data-name="${s.name}" data-line="${birr(s.price)}, code ${s.code}"><a href="${s.code}.html" tabindex="-1" draggable="false">${full(s, s.name, i > 1 ? ' loading="lazy" draggable="false"' : ' fetchpriority="high" draggable="false"')}</a></li>`).join('')}</ul>
<div class="info"><div class="w"><div aria-live="polite"><h2>${byCode(HERO[0]).name}</h2><p>${birr(byCode(HERO[0]).price)}, code ${HERO[0]}</p></div>
<div class="arr"><button type="button" aria-label="Shoe before">${icon('M12 3L5 10l7 7')}</button><span>1 of ${HERO.length}</span><button type="button" aria-label="Next shoe">${icon('M8 3l7 7-7 7')}</button></div>
<a class="go" href="${HERO[0]}.html">Choose your size</a></div></div></section>
<section class="kinds" aria-label="Kinds of shoes">${[['Boots', 616], ['Lace-up', 580], ['Slip-on', 579]].map(([k, c]) => `<a href="#all" data-pick="${k}" style="background:${byCode(c).back}"><b>${k}</b>${full(byCode(c), '', ' loading="lazy"')}<span>See all ${SHOES.filter(s => s.kind === k).length}</span></a>`).join('')}</section>
<section class="all" id="all"><div class="w"><h2>All ${SHOES.length} shoes</h2>
<div class="filters"><div role="group" aria-label="Kind" data-by="kind">${KINDS.map(k => `<button type="button" aria-pressed="false" value="${k}">${k}</button>`).join('')}</div>
<div role="group" aria-label="Colour" data-by="colour">${COLOURS.map(([c, hex]) => `<button type="button" aria-pressed="false" value="${c}"><i style="background:${hex}"></i>${c}</button>`).join('')}</div>
<div role="group" aria-label="Your size" data-by="size"><span>Your size</span>${[39, 40, 41, 42, 43, 44, 45].map(z => `<button type="button" aria-pressed="false" value="${z}">${z}</button>`).join('')}</div></div>
<p class="count" aria-live="polite"><span></span><button type="button" hidden>Clear</button></p>
<ul class="grid">${SHOES.map(card).join('\n')}</ul><button class="go more" type="button" hidden>Show more shoes</button></div></section>
<section class="leather"><div class="w"><h2>100% real leather. Look close.</h2></div></section>
<section class="close" aria-label="Leather up close">${[['t1', 'Smooth brown leather with stitching', 'Smooth leather', 621], ['t2', 'Leather pressed with a crocodile pattern', 'Crocodile pattern', 598], ['t3', 'Soft tan suede', 'Soft suede', 616]].map(([f, alt, t, c]) => `<a href="${c}.html"><img src="img/${f}.jpg" alt="${alt}" loading="lazy"><span>${t}, code ${c}</span></a>`).join('')}</section>
<section class="how"><div class="w"><h2>How to buy</h2><ol><li><h3>Choose a shoe and your size</h3><p>Every shoe has a code. The price is fixed.</p></li><li><h3>Send it to us on Telegram</h3><p>The message is already written. You only press send.</p></li><li><h3>We deliver to where you are</h3><p>Or come to one of our four shops and try them on.</p></li></ol></div></section>
${shops('Four shops')}</main>
` + footer;

// Four other shoes: same kind first, then same leather and colour, then the nearest price.
const like = s => SHOES.filter(o => o !== s).map(o => [(o.kind === s.kind) * 8 + (o.leather === s.leather) * 3 + (o.colour === s.colour) * 2 - Math.abs(o.price - s.price) / 400, o]).sort((a, b) => b[0] - a[0]).slice(0, 4).map(x => x[1]);
const page = s => head(`${s.name}, code ${s.code}: Akotet Shoes`, `${s.leather}, ${birr(s.price)}, sizes ${between(s)}. Order on Telegram.`, s.code, s.back, `
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: s.name, sku: String(s.code), brand: { '@type': 'Brand', name: 'Akotet Shoes' }, color: s.colour, material: s.leather, ...(BASE && { image: `${BASE}/og/${s.code}.jpg` }), offers: { '@type': 'Offer', price: s.price, priceCurrency: 'ETB' } })}</script>`) + `
<body class="one" style="--back:${s.back}" data-code="${s.code}">${header(false)}
<main><section class="shoe"><div class="w"><div class="look"><span class="num" aria-hidden="true">${s.code}</span><button type="button" class="zoom" aria-pressed="false" aria-label="Look closer">${full(s, s.name, ' fetchpriority="high"')}</button></div>
<div class="buy"><h1>${s.name.replace(/\S+-\S+?(?=,|\s|$)/g, '<span>$&</span>')}</h1><p class="p">${birr(s.price)}</p><p>Code ${s.code}. ${s.leather}.</p>
<p class="l" id="z">Your size</p><div class="zs" role="group" aria-labelledby="z">${s.sizes.map(z => `<button type="button" aria-pressed="false" value="${z}">${z}</button>`).join('')}</div>
<a class="go" data-order href="${order(s)}" ${OUT}>Order on Telegram</a><p class="call">Or call <a href="tel:+251913576070">0913 576 070</a></p></div></div></section>
<section class="facts${s.photo ? ' with' : ''}">${s.photo ? `<img src="ph/${s.code}.jpg" alt="${s.name} held up in the shop" loading="lazy">` : ''}<dl><div><dt>Leather</dt><dd>100% real. ${s.leather}.</dd></div><div><dt>Price</dt><dd>${birr(s.price)}. The price is fixed.</dd></div><div><dt>Sizes</dt><dd>${s.sizes.length === s.sizes.at(-1) - s.sizes[0] + 1 ? between(s) : s.sizes.join(', ')}</dd></div><div><dt>Delivery</dt><dd>We bring it to where you are. Or try it on in one of our four shops.</dd></div></dl></section>
<section class="all"><div class="w"><h2>More like this</h2><ul class="grid">${like(s).map(card).join('\n')}</ul><a class="go more" href="index.html#all">See all ${SHOES.length} shoes</a></div></section>
${shops('Try it on')}</main>
<div class="bar"><p><b>${birr(s.price)}</b><span>Code ${s.code}</span></p><a class="go" data-order href="${order(s)}" ${OUT}>Order on Telegram</a></div>
` + footer;

for (const f of readdirSync(PUBLIC)) if (/^\d+\.html$/.test(f)) unlinkSync(new URL(f, PUBLIC));
writeFileSync(new URL('index.html', PUBLIC), home);
for (const s of SHOES) writeFileSync(new URL(s.code + '.html', PUBLIC), page(s));
if (BASE && SEARCH) {
  writeFileSync(new URL('sitemap.xml', PUBLIC), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...SHOES.map(s => s.code + '.html')].map(u => `<url><loc>${BASE}/${u}</loc></url>`).join('')}</urlset>\n`);
  writeFileSync(new URL('robots.txt', PUBLIC), `User-agent: *\nAllow: /\nSitemap: ${BASE}/sitemap.xml\n`);
}
console.log('made', SHOES.length + 1, 'pages');
