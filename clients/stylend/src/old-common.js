// Shared by the three designs: dresses, dates, Telegram links, logo and the A/B/C colours.
const PHONE='0995 929 592',TEL='+251995929592',TG='inbox990';
const MAP='https://www.google.com/maps/search/?api=1&query=Yod+Abyssinia+Bole+Addis+Ababa';
// r = width / height of the cut-out picture. Prices only where their own video shows one.
const DRESS={
 blue:{n:'Blue pearl dress',c:'#8fb1d6'},fringe:{n:'Pink fringe dress',c:'#ef7f86'},gold:{n:'Gold evening dress',c:'#c8922a'},
 k_stripe:{n:'Black sparkle dress',c:'#3a3640'},r_mini:{n:'Red short dress',c:'#d01f43'},yellow:{n:'Yellow evening dress',c:'#f2cb4e'},
 pink:{n:'Light pink dress',c:'#f0a9b8'},w_corset:{n:'White corset dress',c:'#e4ecec'},w_mini:{n:'White long-sleeve dress',c:'#eeebe0'},
 w_off:{n:'White off-shoulder dress',c:'#ece6ee'},w_rose:{n:'White rose dress',c:'#efe7d8'},w_bead:{n:'White pearl dress',c:'#ece4ea'},
 w_veil:{n:'White dress and veil',c:'#efeae2'},brown:{n:'Brown long dress',c:'#7d5747'},r_sequin:{n:'Red sequin dress',c:'#9c1620'},
 r_1800:{n:'Red two-tone dress',c:'#d8202b',p:1800},w_petal:{n:'White petal dress',c:'#efeeea'},
 w_lace:{n:'White lace dress'},w_pearl:{n:'Cream pearl dress'},k_velvet:{n:'Black velvet dress'},k_shoulder:{n:'Black and silver dress'},
 lime:{n:'Lime crystal dress'},burgundy:{n:'Wine red dress'},w_satin:{n:'White satin dress'}
};
const RATIO={"blue": 0.314, "fringe": 0.307, "gold": 0.355, "k_stripe": 0.286, "r_mini": 0.438, "yellow": 0.298, "pink": 0.32, "w_corset": 0.384, "w_mini": 0.366, "w_off": 0.444, "w_rose": 0.317, "w_bead": 0.406, "w_veil": 0.431, "brown": 0.316, "r_sequin": 0.4, "r_1800": 0.358, "w_petal": 0.326};for(const k in RATIO)DRESS[k].r=RATIO[k];
const price=d=>d.p?d.p.toLocaleString('en')+' birr':'Ask the price';
const cut=(id,alt='')=>`<picture><source media="(max-width:760px)" srcset="img/${id}-m.webp"><img src="img/${id}.webp" alt="${alt}" draggable="false"></picture>`;
const tg=t=>`https://t.me/${TG}?text=${encodeURIComponent(t)}`;
// Dates, with the Ethiopian calendar beside them.
const DAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const EM=['መስከረም','ጥቅምት','ኅዳር','ታኅሣሥ','ጥር','የካቲት','መጋቢት','ሚያዝያ','ግንቦት','ሰኔ','ሐምሌ','ነሐሴ','ጳጉሜን'];
const eth=d=>{const j=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)+2440588,r=(j-1723856)%1461,n=r%365+365*Math.floor(r/1460);return EM[Math.floor(n/30)]+' '+(n%30+1)};
const longDate=d=>`${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
const DRESSMARK='<path fill="none" stroke="var(--hanger,currentColor)" stroke-width="7" stroke-linecap="round" d="M356 115c-8-14 2-24 13-23 12 1 16 14 8 25-5 7-7 10-6 18"/><path fill="var(--hanger,currentColor)" d="M266 203c40-18 78-40 104-68 26 18 48 34 82 50l-2 7c-34-8-56-18-82-34-26 20-62 38-100 50z"/><path class="ld" fill="var(--logo,#ff2a86)" d="M288 190C286 220 286 244 277 262 276 282 300 296 330 314 362 332 372 350 378 374 384 398 368 416 330 446 296 476 226 500 160 530 96 560 66 594 62 634 66 664 80 690 102 726 104 690 98 660 118 640 142 610 186 594 226 574 208 600 158 612 122 632 124 670 134 700 164 720 204 736 260 724 312 700 356 684 384 676 420 668 432 678 438 690 448 704 446 688 438 660 420 642 450 648 478 676 494 710 502 734 526 748 542 712 552 680 544 640 524 602 500 554 470 520 456 484 440 440 430 390 440 350 454 316 478 290 476 252 474 224 462 206 446 186 436 208 400 222 362 238 330 252 300 240 294 214 292 204 292 196 288 190Z"/>';
const WORD='<g class="lw" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"><path d="M530 372c12-8 18-34 2-35-28 0-78 28-74 58 3 24 54 26 54 52 0 20-30 30-46 24"/><path d="M564 326c-4 46-14 96-12 140"/><path d="M590 398c-8 18-8 38 4 38 14 0 26-24 34-42-4 34-10 114-28 114-16 0-8-32 8-42 20-12 34-20 46-42 14-28 28-62 20-70-12-2-16 66-10 102"/><g transform="translate(-13)"><path d="M708 426c18 0 34-22 22-30-14-6-26 22-22 40 4 16 22 12 34-4"/><path d="M758 396c0 18-4 36-4 52 6-22 20-48 28-44 8 6-4 38 6 40 8 0 12-6 18-12"/><path d="M846 404c-18-6-32 22-28 36 4 12 24-4 32-24 8-24 16-52 22-78-10 34-24 78-20 104 4 8 12 4 18-4"/></g><path d="M536 352c24-4 46-4 66-4"/></g>';
const LOGO=`<svg viewBox="50 80 1160 672" role="img" aria-label="Stylend"><g>${DRESSMARK}</g><g transform="translate(-245 -165) scale(1.65)">${WORD}</g></svg>`;
document.querySelectorAll('.logo').forEach(e=>e.innerHTML=LOGO);
document.querySelectorAll('[data-foot]').forEach(e=>e.innerHTML=`<h2>Come and try it on</h2>
<p>Bole Brass, Keker building (the Yod Abyssinia building), opposite White House Hotel. 3rd floor, 3-14/1.</p>
<ul><li><a href="${tg('Hello Stylend, I want to rent a dress.')}" target="_blank" rel="noopener">Telegram @${TG}</a></li><li><a href="tel:${TEL}">Call ${PHONE}</a></li><li><a href="${MAP}" target="_blank" rel="noopener">Open the map</a></li></ul>`);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const variant=()=>{document.documentElement.dataset.v=({'#b':'b','#c':'c'})[location.hash]||'a';dispatchEvent(new Event('variant'))};
addEventListener('hashchange',variant);variant();
