#!/usr/bin/env python3
"""Writes site/. LIVE=https://address python3 build.py adds the share picture and ?v= to files."""
import os,time,shutil
from urllib.parse import quote
R=os.path.dirname(os.path.abspath(__file__));LIVE=os.environ.get('LIVE','').rstrip('/');V='?v='+str(int(time.time())) if LIVE else ''
logo=open(f'{R}/logo.svg').read();TEL='+251987666662'
sms=lambda t:f'sms:{TEL}?body={quote(t)}'
# key, page, name, Amharic, colour, text, picture text, three captions
B=[
('green','green-bed','The green bed','አረንጓዴ አልጋ','#566840','A wide, soft green frame behind your head. Two small lamps, and a long seat at your feet.','Wide bed with a green frame, two small lamps and a long seat',('The soft back, with a lamp on each side','A ring lamp and a green side table','The long seat at your feet')),
('tan','wood-bed','The wood bed','የእንጨት አልጋ','#a0673a','Wood all around, a soft back to lean on, and a warm light under the bed.','Wood bed with a light brown back and a warm light under it',('The side table is the same wood','In our shop in Megenagna','The light under the bed')),
('rust','brown-bed','The brown bed','ቡናማ አልጋ','#8f4a24','Soft brown cloth. The back is wider than the bed, so the side tables fit inside it.','Brown bed with a wide back and white covers',('The wide back, in two parts','Soft cloth and round corners','A big bed for a big room')),
('grey','grey-bed','The grey bed','ግራጫ አልጋ','#5d6b6b','Dark grey outside, soft white behind your pillow. A small table and a lamp next to you.','Dark grey bed with a white back and a table lamp',('Your lamp and your table, close to you','The soft white back','Low, wide and quiet')),
('cream','cream-bed','The cream bed','ክሬም አልጋ','#b7a27c','Light and simple. Soft cloth on every side, with round corners.','Cream bed with round corners between two wall lamps',('The soft round back','The round corner','In a light bedroom')),
('white','white-bed','The white bed','ነጭ አልጋ','#c9c4b6','A high, soft back and a wide side. The round seat at the end has the same cloth.','White bed with a high soft back and a round seat',('A wide, soft side','The high back behind your pillows','The bed with its round seat'))]
def pic(k,n,a,x=''):return f'<picture><source media="(max-width:800px),(max-aspect-ratio:1/1)" srcset="img/{k}-{n}-p.webp"><img src="img/{k}-{n}-l.webp" alt="{a}"{x}></picture>'
LAZY=' loading=lazy decoding=async'
def nav(cur=''):
    c=lambda k:' aria-current="page"' if cur==k else ''
    return f'<header class="top"><a class="logo" href="index.html" aria-label="Bed Solution, home">{logo}</a><nav class="nav"><a href="index.html#beds">Beds</a><a href="room.html"{c("room")}>Your room</a><a class="call" href="visit.html"{c("visit")}>Visit</a></nav></header>'
FOOT=f'''<footer><div class="logo">{logo}</div><p>Bed Solution by LIQ Furniture. Sample website by zeaman digital. The photos are from Bed Solution’s own videos; the light in them was changed on a computer. Bed names and sizes are still to be confirmed.</p><nav aria-label="Social pages"><a href="https://www.tiktok.com/@bed_solution">TikTok</a><a href="https://www.instagram.com/bed_solution_">Instagram</a></nav></footer>'''
def page(name,title,desc,body,cls='',theme='#18120b'):
    og=f'<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="{LIVE}/img/share.jpg"><meta property="og:url" content="{LIVE}/{"" if name=="index" else name}"><meta name="twitter:card" content="summary_large_image">' if LIVE else ''
    srch='' if LIVE else '<meta name="claude:search" content="Sample website for Bed Solution, a shop in Addis Ababa that makes only beds. Real bedrooms at night: drag the moon and morning comes. Six beds, a drawing that shows if a bed fits your room, and how to visit.">'
    open(f'{R}/site/{name}.html','w').write(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8">{'<base href="/">' if LIVE and name=="404" else ""}{srch}<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>{title}</title><meta name="description" content="{desc}">{og}
<link rel="icon" href="img/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="style.css{V}"><meta name="theme-color" content="{theme}"></head><body{f' class="{cls}"' if cls else ''}>
<main>{body}</main>
{FOOT}
<script src="app.js{V}"></script></body></html>''')
def room(k,alt,say,right,cls=''):
    return f'''<section class="room{cls}" id="room" style="--t:0;--e:1;--d:0">
<div class="lay deep"><b></b>{pic(k,'deep','')}</div>
<div class="lay eve"><b></b>{pic(k,'eve',alt,' fetchpriority=high')}</div>
<div class="lay sun"><b></b>{pic(k,'day','')}</div>
{nav()}
<div class="say">{say}</div>
<div class="base"><div class="time"><div class="clock"><label for="t">Move the moon</label><output id="o" for="t"></output></div>
<div class="track"><input id="t" type="range" min="0" max="480" step="1" value="0"><div class="orb hint"></div></div></div>
{right}</div></section>'''
def fit(head,lead,h='h2',n='',c='',pick=False):
    pics='<fieldset><legend>Choose a bed</legend><div class="chips pics">'+''.join(f'<label title="{b[2]}"><input type="radio" name="bed" data-n="{b[2].lower()}" data-c="{b[4]}" aria-label="{b[2]}"{" checked" if i==0 else ""}><span><img src="img/{b[0]}-t.webp" alt="" width="132" height="132"></span></label>' for i,b in enumerate(B))+'</div></fieldset>' if pick else ''
    sizes=''.join(f'<label><input type="radio" name="size" value="{s}"{" checked" if s=="1.80" else ""}><span>{s} m</span></label>' for s in ('1.20','1.50','1.80','2.00'))
    step=lambda k,t,o:f'<div><p>{t}</p><button type="button" data-k="{k}" data-d="-.1" aria-label="{t} smaller">−</button><output id="{o}"></output><button type="button" data-k="{k}" data-d=".1" aria-label="{t} bigger">+</button></div>'
    return f'''<section class="fit{' first' if h=='h1' else ''}" id="fit" data-n="{n}" data-c="{c}"><div><{h}>{head}</{h}><p class="lead">{lead}</p>{pics}
<fieldset><legend>How wide is the bed?</legend><div class="chips">{sizes}</div></fieldset>
<div class="step">{step('w','Room width','ow')}{step('l','Room length','ol')}</div>
<p class="verdict" aria-live="polite"></p><a class="ask" id="send" href="#">Send this and ask the price</a>
<small>The bed here is 2.00 m long. The frame is a little bigger than the mattress, so ask us for the exact size.</small></div>
<div class="plan"><svg viewBox="-12 0 540 548" role="img" aria-label="Your room from above, with the bed in it"><defs><radialGradient id="lg"><stop stop-color="#ffcf8a" stop-opacity=".85"/><stop offset=".25" stop-color="#ffbf6d" stop-opacity=".38"/><stop offset="1" stop-color="#ffb55c" stop-opacity="0"/></radialGradient><clipPath id="clip"><rect rx="6"/></clipPath></defs>
<rect id="wall" rx="6" fill="#153230" stroke="#ffd9a0" stroke-width="7"/><g clip-path="url(#clip)"><circle id="g1" cy="50" r="210" fill="url(#lg)"/><circle id="g2" cy="50" r="210" fill="url(#lg)"/>
<g id="bed"><rect id="fr" y="4" height="198" rx="16"/><rect id="hd" x="-8" y="0" height="20" rx="9"/><rect id="mt" x="7" y="16" height="179" rx="12" fill="#fff8ec"/><rect id="p1" x="16" y="26" height="38" rx="14" fill="#e9dcc6"/><rect id="p2" y="26" height="38" rx="14" fill="#e9dcc6"/><rect id="cv" x="7" y="84" height="111" rx="12" fill="#f0dfc0"/></g></g>
<text id="t1" text-anchor="middle"/><text id="t2" text-anchor="middle"/><text id="t3" text-anchor="middle"/>
<g id="grab"><circle r="46" fill="transparent"/><circle r="24" fill="#fbbd63"/><path d="M-8-8 8 8M8 0v8H0M-8 0v-8h8" fill="none" stroke="#2a1a08" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g></svg></div></section>'''
def panel(b,cta=True):
    k,p,n,_,_,t,a,_=b
    return f'<article class="bed" id="{k}">{pic(k,"eve",a,LAZY)}<div><h3>{n}</h3><p>{t}</p><div class="go"><a class="ask" href="{p}.html" aria-label="See {n.lower()}">See this bed</a><a class="txt" href="{sms(f"Hello Bed Solution. How much is {n.lower()}?")}">Ask the price</a></div></div></article>'
def visit():
    return f'''<section class="visit" id="visit">{pic('tan','day','The wood bed in the morning',LAZY)}<div><h2>Come and lie down on one.</h2><p>Megenagna, next to Bellevue Hotel<br><span lang="am">መገናኛ፣ ቤልቪዉ ሆቴል አጠገብ</span></p><div class="tel"><a href="tel:+251987666662">0987 666 662</a><a href="tel:+251987666663">0987 666 663</a></div></div></section>'''
def home():
    say='''<h1 class="stack" id="w1"><span class="on">Good <br>night.</span><span aria-hidden="true">Sleep <br>well.</span><span aria-hidden="true">Good <br>morning.</span></h1>
<p class="stack" id="w2" lang="am"><span class="on">ደህና እደሩ</span><span aria-hidden="true">መልካም እንቅልፍ</span><span aria-hidden="true">እንደምን አደሩ</span></p>'''
    pick=''.join(f'<button type="button" data-k="{b[0]}" aria-pressed="{str(i==0).lower()}" aria-label="{b[2]}" title="{b[2]}"><img src="img/{b[0]}-t.webp" alt="" width="66" height="66"></button>' for i,b in enumerate(B))
    right=f'<div class="pickw"><p class="pk" id="pk">The green bed</p><div class="pick" role="group" aria-label="Choose a bed">{pick}</div></div>'
    page('index','Bed Solution: we make only beds','Bed Solution makes only beds. Megenagna, Addis Ababa.',room('green',B[0][6],say,right)+
     '<section class="eight"><b aria-hidden="true">8</b><div><h2><span class="sr">8 </span>hours in bed, every night.</h2><p>So choose your bed well. We make only beds. <span lang="am">አልጋ ብቻ።</span></p></div></section>'
     '<section id="beds" aria-label="Our beds">'+'\n'.join(panel(b) for b in B[1:]+B[:1])+'</section>'
     '<a class="link" href="room.html"><b>Will it fit your room?</b><span class="ask">See it in your room</span></a>'+visit())
def beds():
    for i,b in enumerate(B):
        k,p,n,am,c,t,a,cap=b;nx=B[(i+1)%len(B)];w=n.split()
        say=f'<h1>The <br>{w[1]} bed.</h1><p lang="am">{am}</p>'
        right=f'<a class="ask" href="{sms(f"Hello Bed Solution. How much is {n.lower()}?")}">Ask the price</a>'
        figs=''.join(f'<figure><img src="img/{k}-{j}.webp" alt="{n}: {x[0].lower()+x[1:]}" width="720" height="{dict(HT).get(f"{k}-{j}",900)}"{LAZY}><figcaption>{x}</figcaption></figure>' for j,x in enumerate(cap,1))
        page(p,f'{n}: Bed Solution',t,room(k,a,say,right,' roomname')+
         f'<section class="look"><h2>In the morning light.</h2><p>{t}</p>{figs}</section>'+
         fit('Will it fit your room?','Pull the corner of the room, or use the buttons.',n=n.lower(),c=c)+
         f'<a class="bed next" href="{nx[1]}.html">{pic(nx[0],"eve",nx[6],LAZY)}<div><p>Next</p><h3>{nx[2]}</h3></div></a>')
from PIL import Image
HT=[(f'{b[0]}-{j}',Image.open(f'{R}/site/img/{b[0]}-{j}.webp').size[1]) for b in B for j in (1,2,3)]
def rest():
    page('room','Will it fit your room? Bed Solution','Choose a bed, give the size of your room, and see if it fits.',nav('room')+fit('Will it fit your room?','Choose a bed and a size. Then pull the corner of the room, or use the buttons.','h1',pick=True)+visit(),theme='#091818')
    chip=lambda n,xs:''.join(f'<label><input type="radio" name="{n}" value="{v}"{" checked" if i==0 else ""}><span>{t}</span></label>' for i,(v,t) in enumerate(xs))
    page('visit','Visit Bed Solution in Megenagna','Megenagna, next to Bellevue Hotel. 0987 666 662.',f'''<div class="sun">{nav('visit')}<section class="come"><div><h1>Come and lie down on one.</h1><p>Megenagna, next to Bellevue Hotel<br><span lang="am">መገናኛ፣ ቤልቪዉ ሆቴል አጠገብ</span></p><div class="tel"><a href="tel:+251987666662">0987 666 662</a><a href="tel:+251987666663">0987 666 663</a></div><div class="go"><a class="ask" href="https://www.google.com/maps/search/?api=1&amp;query=Bellevue+Hotel+Megenagna+Addis+Ababa">Find Bellevue Hotel on the map</a></div></div><img src="img/tan-2.webp" alt="The shop, with a wood bed, an orange chair and a small round table" width="720" height="900"></section></div>
<section class="three"><h2>Before you come</h2><div><h3>Measure your room.</h3><p>Write down the width and the length. <a href="room.html">See which size fits</a>.</p></div><div><h3>Take a photo of it.</h3><p>Then it is easier to choose a colour with us.</p></div><div><h3>Call us first.</h3><p>Ask if we are open, and if the bed you like is in the shop.</p></div></section>
<section class="tell" id="tell"><h2>Tell us you are coming</h2><fieldset><legend>Which day?</legend><div class="chips">{chip('day',[('today','Today'),('tomorrow','Tomorrow'),('on Saturday','Saturday'),('next week','Next week')])}</div></fieldset><fieldset><legend>What time?</legend><div class="chips">{chip('time',[('in the morning','Morning'),('in the afternoon','Afternoon')])}</div></fieldset><a class="ask" href="#">Send an SMS</a></section>''',theme='#fdcd82')
    page('404','Page not found: Bed Solution','This page is not here.',nav()+'<section class="lost"><h1>This page is asleep.</h1><p style="margin-bottom:24px">There is nothing here. Our beds are on the first page.</p><a class="ask" href="index.html">Go to the first page</a></section>')
if __name__=='__main__':
    for f in ('style.css','app.js'):shutil.copy(f'{R}/{f}',f'{R}/site/{f}')
    open(f'{R}/site/img/icon.svg','w').write('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#18120b"/><path d="M42 40A18 18 0 1 1 30 14a15 15 0 0 0 12 26Z" fill="#fbbd63"/></svg>')
    home();beds();rest();print(sorted(f for f in os.listdir(f'{R}/site') if f.endswith('.html')))
