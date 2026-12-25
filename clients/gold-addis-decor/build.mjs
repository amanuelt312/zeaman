// Writes the three pages into public/. Run: node build.mjs
import fs from 'node:fs';
import { phone, price, pack, stages, events, days, offices } from './words.mjs';

const V = '3'; // raise after a change to site.css or site.js
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const t = ([en, am]) => `<span data-am="${esc(am)}">${esc(en)}</span>`;
const tel = n => 'tel:+251' + n.replace(/ /g, '').slice(1);
const small = s => `img/${s.img}-s.webp`;

const nav = [['package.html', ['Package', 'ጥቅል']], ['stages.html', ['Stages', 'መድረኮች']], ['#visit', ['Visit us', 'አድራሻ']]];
const links = page => nav.map(([h, w]) => `<a href="${h}"${h === page ? ' aria-current="page"' : ''}>${t(w)}</a>`).join('');

const ask = title => `
<section class="pay" id="ask">
  <div class="in">
    <div>
      <h2>${t(title || ['The full wedding package', 'ሙሉ የሠርግ ጥቅል'])}</h2>
      <p class="price">${price} <span>${t(['birr for 100 guests', 'ብር ለ100 እንግዶች'])}</span></p>
      <p>${t(['Do you have more guests? Tell us how many, and we will tell you the price.', 'ከ100 በላይ እንግዶች አሉዎት? ቁጥሩን ይንገሩን፣ ዋጋውን እንነግርዎታለን።'])}</p>
    </div>
    <form class="ask">
      <div><label for="d">${t(['Your date', 'ቀንዎ'])}</label><input type="date" id="d" name="date"><p class="eth" aria-live="polite" hidden></p></div>
      <div class="two">
        <div><label for="e">${t(['Event', 'ዝግጅት'])}</label><select id="e" name="event">${events.map(e => `<option value="${e.id}" data-am="${e.am}">${e.id}</option>`).join('')}</select></div>
        <div><label for="g">${t(['Guests', 'የእንግዶች ብዛት'])}</label><select id="g" name="guests"><option>100</option><option>150</option><option>200</option><option>300</option><option value="300+">300+</option></select></div>
      </div>
      <div class="chosen" hidden><img src="img/stage-side-s.webp" loading="lazy" alt="" width="54" height="72"><p></p><button type="button">${t(['Remove', 'አስወግድ'])}</button></div>
      <p class="msg" aria-live="polite"></p>
      <div class="go"><a class="btn send" href="sms:${tel(phone[0]).slice(4)}">${t(['Send SMS', 'ኤስኤምኤስ ይላኩ'])}</a><button type="button" class="btn line copy">${t(['Copy message', 'መልእክቱን ይቅዱ'])}</button></div>
      <p class="call">${t(['Or call us', 'ወይም ይደውሉ'])} <a href="${tel(phone[0])}">${phone[0]}</a> <a href="${tel(phone[1])}">${phone[1]}</a></p>
    </form>
  </div>
</section>`;

const visit = `
<section class="where" id="visit"><div class="wrap">
  <h2>${t(['Come and see us', 'ይምጡና ይጎብኙን'])}</h2>
  <ul>${offices.map(o => `
    <li><h3>${t(o.place)}</h3><p>${t(o.at)}</p><a href="https://www.google.com/maps/search/${o.map.replace(/ /g, '+')}" target="_blank" rel="noopener">${t(['Open map', 'ካርታ ክፈት'])}</a></li>`).join('')}
  </ul>
</div></section>`;

const viewer = `
<dialog class="viewer" aria-label="Stage photo">
  <figure><img src="img/stage-side-s.webp" loading="lazy" alt=""></figure>
  <div class="about"><button type="button" class="shut">${t(['Close', 'ዝጋ'])}</button>
    <div><h2></h2><p></p><button type="button" class="btn want">${t(['Ask for this stage', 'ይህንን መድረክ ይጠይቁ'])}</button></div>
    <div class="steps"><button type="button" data-step="-1">${t(['Previous', 'ያለፈው'])}</button><button type="button" data-step="1">${t(['Next', 'ቀጣይ'])}</button></div>
  </div>
</dialog>`;

// Phones get the 720 px copy of a photo; big pictures use a lot of phone memory
const light = html => html.replace(/src="img\/([\w-]+)\.webp"/g, (all, n) => !n.endsWith("-big") && fs.existsSync(`public/img/${n}-s.webp`) ? `srcset="img/${n}-s.webp 720w, img/${n}.webp 1440w" sizes="(max-width: 960px) 240px, 50vw" ${all}` : all);
const page = (file, title, desc, cls, body) => fs.writeFileSync('public/' + file, `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="claude:search" content="${desc}">
<meta name="description" content="${desc}">
<meta name="robots" content="noindex">
${process.env.LIVE ? `<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:image" content="https://goldaddis.zeaman.dev/img/share.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
` : ''}<meta name="theme-color" content="#6d0a24">
<link rel="icon" href="icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="site.css${process.env.LIVE ? '?v=' + V : ''}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="${cls}">
<a class="skip" href="#ask">${t(['Go to the date form', 'ወደ ቀን መጠየቂያ'])}</a>
<header class="bar"><a class="brand" href="index.html">Gold Addis Decor</a>
  <nav class="wide" aria-label="Main">${links(file)}</nav>
  <button type="button" class="lang" lang="am">አማርኛ</button>
  <a class="btn mini" href="#ask">${t(['Ask for your date', 'ቀንዎን ይጠይቁ'])}</a>
  <details class="menu"><summary>${t(['Menu', 'ማውጫ'])}</summary><nav aria-label="Menu">${links(file)}</nav></details>
</header>
<main>${light(body)}</main>
<footer><div class="wrap">
  <img src="img/logo.webp" alt="Gold Addis Decor and event organizer" width="1200" height="667">
  <div>${phone.map(p => `<a href="${tel(p)}">${p}</a>`).join('<br>')}<br><a class="small" href="https://www.tiktok.com/@gold_addis_decor" target="_blank" rel="noopener">TikTok @gold_addis_decor</a></div>
  <p>${t(['This is a sample website made by zeaman digital. The photos are from Gold Addis Decor’s own videos.', 'ይህ በ zeaman digital የተሠራ የናሙና ድረ ገጽ ነው። ፎቶዎቹ ከ Gold Addis Decor ቪዲዮዎች የተወሰዱ ናቸው።'])}</p>
</div></footer>
<div class="thumb"><a href="${tel(phone[0])}">${t(['Call', 'ይደውሉ'])}</a><a href="#ask">${t(['Ask for your date', 'ቀንዎን ይጠይቁ'])}</a></div>
${viewer}
<script>window.STAGES=${JSON.stringify(stages)}</script>
<script src="site.js${process.env.LIVE ? '?v=' + V : ''}"></script>
</body>
</html>
`);

page('index.html', 'Gold Addis Decor: weddings in Addis Ababa', 'Hall, decor, food and cake together for one price. Ask if your wedding date is free.', 'home', `
<section class="walk" id="walk">
  <div class="hall">
    <div class="front">
      <h1>${t(['Walk into your wedding', 'ወደ ሠርግዎ ይግቡ'])}</h1>
      <div class="slot"><img src="img/aisle.webp" alt="A red carpet leads through a white wedding hall to a flower stage" width="1080" height="1920"><i class="drape"></i><i class="drape"></i></div>
      <div class="say"><p>${t([`Hall, decor, food and cake together. One price: ${price} birr.`, `አዳራሽ፣ ዲኮር፣ ምግብ እና ኬክ በአንድ ላይ። በ${price} ብር።`])}</p><a class="btn" href="#ask">${t(['Ask for your date', 'ቀንዎን ይጠይቁ'])}</a></div>
    </div>
    <div class="view" aria-hidden="true"><picture><source media="(max-aspect-ratio: 1/1), (max-width: 960px)" srcset="img/aisle-phone.webp"><img class="far" src="img/aisle-big.webp" alt="" width="2160" height="3840"></picture><picture><source media="(max-aspect-ratio: 1/1), (max-width: 960px)" srcset="img/tables-phone.webp"><img class="mid" src="img/tables-big.webp" alt="" width="2160" height="3840"></picture><picture><source media="(max-aspect-ratio: 1/1), (max-width: 960px)" srcset="img/stage-phone.webp"><img class="near" src="img/stage-wide.webp" alt="" width="2160" height="3840"></picture></div>
    <p class="line-say" data-from=".34" data-to=".6" aria-hidden="true">${t(['Your guests are here', 'እንግዶችዎ እዚህ ናቸው'])}</p>
    <p class="line-say" data-from=".74" data-to="1.2" aria-hidden="true">${t(['Your stage is ready', 'መድረክዎ ዝግጁ ነው'])}</p>
  </div>
</section>
<section class="aisle" id="package">
  <div class="runner" aria-hidden="true"><div class="cloth"><i class="braid"></i><i class="braid"></i></div><div class="roll"></div></div>
  <div class="wrap" style="--cap:1180px">
  <h2>${t(['What you get in the package', 'በጥቅሉ ውስጥ የሚያገኙት'])}</h2>
  <ol>${pack.map(p => `
    <li class="seat"><figure><img loading="lazy" src="img/${p.img}.webp" alt="${p.alt}" style="object-position:${p.at}"></figure><div><h3>${t(p.name)}</h3><p>${t(p.text)}</p></div></li>`).join('')}
  </ol>
  </div>
</section>
${ask()}
<section class="stages">
  <div class="wrap head"><h2>${t(['Stages we made', 'የሠራናቸው መድረኮች'])}</h2><a class="more" href="stages.html">${t(['See all stages', 'ሁሉንም መድረኮች ይመልከቱ'])}</a></div>
  <ul class="rail" aria-label="Stages we made">${stages.slice(0, 6).map((s, i) => `
    <li><button type="button" data-open="${i}"><img loading="lazy" src="${small(s)}" alt="${s.alt}"><b>${t(s.name)}</b></button></li>`).join('')}
  </ul>
  <div class="wrap steps"><button type="button" data-go="-1">${t(['Previous', 'ያለፈው'])}</button><button type="button" data-go="1">${t(['Next', 'ቀጣይ'])}</button></div>
</section>
<section class="days"><div class="wrap">
  <h2>${t(['We also do your other days', 'ሌሎች ዝግጅቶችንም እንሠራለን'])}</h2>
  <ul>${days.map(([id, img]) => `
    <li><button type="button" data-event="${id}"><img loading="lazy" src="img/${img}-s.webp" alt=""><b>${t([id, events.find(e => e.id === id).am])}</b><span class="hint">${t(['Ask for a date', 'ቀን ይጠይቁ'])}</span></button></li>`).join('')}
  </ul>
</div></section>
${visit}`);

page('package.html', 'The wedding package: Gold Addis Decor', 'Everything in the 185,000 birr wedding package: hall, decor, food, cake, champagne and service.', 'sub', `
<section class="intro wrap"><h1>${t(['Everything in one package', 'ሁሉም በአንድ ጥቅል'])}</h1><p>${t([`${price} birr for 100 guests. Scroll down to see each part.`, `${price} ብር ለ100 እንግዶች። እያንዳንዱን ለማየት ወደ ታች ይውረዱ።`])}</p></section>
<div class="lace" aria-hidden="true"></div>
<section class="tour"><div class="wrap">
  <div class="arch" aria-hidden="true">${pack.map((p, i) => `<img${i ? ' loading="lazy"' : ' class="on"'} src="img/${p.img}.webp" alt="" style="object-position:${p.at}">`).join('')}</div>
  <ol>${pack.map(p => `
    <li><img class="flat" loading="lazy" src="img/${p.img}.webp" alt="${p.alt}"><h2>${t(p.name)}</h2><p>${t(p.text)}</p></li>`).join('')}
    <li class="last"><h2>${t(['Drinks', 'መጠጥ'])}</h2><p>${t(['Soft drinks and water on the tables.', 'ለስላሳ መጠጥ እና ውሃ በጠረጴዛ ላይ።'])}</p></li>
  </ol>
</div></section>
<section class="food"><div class="wrap">
  <div><h2>${t(['A full buffet of Ethiopian food', 'ሙሉ የኢትዮጵያ ምግብ ቡፌ'])}</h2><p>${t(['Doro wot, tibs, rice, greens and more. Your guests take what they like.', 'ዶሮ ወጥ፣ ጥብስ፣ ሩዝ፣ ጎመን እና ሌሎችም። እንግዶችዎ የሚወዱትን ያነሳሉ።'])}</p></div>
  <div class="plates"><img loading="lazy" src="img/food-buffet.webp" alt="Rice and greens in clay pots"><img loading="lazy" src="img/food-pot.webp" alt="Doro wot with eggs in a gold pot"><img loading="lazy" src="img/food-mesob.webp" alt="Red rice under a pink and green basket"></div>
</div></section>
${ask(['Is your date free?', 'ቀንዎ ክፍት ነው?'])}
${visit}`);

page('stages.html', 'Wedding stages: Gold Addis Decor', 'Wedding stages made by Gold Addis Decor. Choose one and ask if your date is free.', 'sub', `
<section class="intro wrap"><h1>${t(['Choose your stage', 'መድረክዎን ይምረጡ'])}</h1><p>${t(['Open a photo and ask for the stage you like.', 'ፎቶውን ይክፈቱ፣ የወደዱትን መድረክ ይጠይቁ።'])}</p></section>
<div class="lace" aria-hidden="true"></div>
<section class="wall"><ul class="wrap">${stages.map((s, i) => `
  <li><button type="button" data-open="${i}"><img${i > 3 ? ' loading="lazy"' : ''} src="${small(s)}" alt="${s.alt}"><b>${t(s.name)}</b></button></li>`).join('')}
</ul></section>
${ask(['Is your date free?', 'ቀንዎ ክፍት ነው?'])}
${visit}`);
console.log('built');
