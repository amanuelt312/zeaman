# Writes the six pages. Usage: python3 build.py <site folder> [live address]. Raise V after a change to site.css, site.js or data.js.
import sys
O=sys.argv[1];URL=sys.argv[2].rstrip('/') if len(sys.argv)>2 else '';V=1
wide={'office':844,'officeopen':844,'officeclose':844,'slats':980,'living':960,'tall':1020,'pleats':790,'opened':750}
def im(n,alt,s='50vw',lazy=1):
    return f'<img {"loading=lazy " if lazy else ""}src="img/{n}-m.webp" srcset="img/{n}-m.webp 640w,img/{n}.webp {wide.get(n,1080)}w" sizes="(max-width:760px) 92vw,{s}" alt="{alt}">'
K=[
 dict(f='curtains',c='two cloth',h='cloth',n='Curtains',one='curtain',p='living',t='Thick cloth from the ceiling to the floor. Close it, and the room goes dark.',
  facts=[('Darker room','Good for a bedroom, or a room with strong sun.'),('Two layers','Put a thin white curtain behind it for the day.'),('Tie it back','A thick rope holds it open.')],
  ph=[('living','Living room','Beige curtains with a white sheer behind.'),('bedroom','Bedroom','Grey curtains tied back with rope.'),('tie','The rope','A thick braided rope on a gold hook.'),('pleats','Living room','Brown curtain with sewn folds at the top.')]),
 dict(f='sheer-curtains',c='two sheer',h='sheer',n='Sheer curtains',one='sheer curtain',p='opened',t='Thin white cloth. The sun comes in, and it is harder to see in from outside.',
  facts=[('Soft light','The room stays bright all day.'),('Tall windows','Semir made one that covers two floors.'),('Use it with a curtain','Sheer in the day, thick curtain at night.')],
  ph=[('tall','Tall living room','A white sheer over two floors of glass.'),('opened','The same room','Pulled open to see the garden.'),('living','Living room','White sheer behind beige curtains.')]),
 dict(f='zebra-blinds',c='zebra',h='zebra',n='Zebra blinds',one='zebra blind',p='officeopen',t='Thick and thin stripes. Move them to let in a little light, or a lot.',
  facts=[('You choose the light','Move the stripes until it feels right.'),('Good for offices','Less sun on the desk and the screen.'),('Rolls up','It goes to the top when you want the view.')],
  ph=[('office','Office','Beige zebra blinds along a long window.'),('officeclose','Close up','Thick stripes and thin stripes.'),('officeopen','Rolled up','One blind up, two blinds down.')]),
 dict(f='slat-blinds',c='slat',h='slat',n='Slat blinds',one='slat blind',p='stairs',t='Thin flat slats. Turn them for light, or pull the cord to lift them.',am='ሻተር መጋረጃ',
  facts=[('Fits small windows','It sits inside the window and takes little space.'),('Turn the slats','Light comes in, but people cannot see in easily.'),('Pull the cord','The blind goes up and the window is clear.')],
  ph=[('stairs','Stairs','Two blinds on the stair windows.'),('slats','The same stairs','A man from Semir pulls the cord.'),('study','Study','A blind over the desk.')])]
def bar(cur):
    L=[(k['f'],k['n']) for k in K]+[('visit','Ask for a visit')]
    return '<header class="bar pad"><a class="brand" href="index.html"><img src="img/logo.webp" alt="" width="36" height="60"><b>Semir Curtain<span lang="am">መጋረጃ</span></b></a><button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav">'+''.join(f'<a href="{f}.html"{" aria-current=page" if f==cur else ""}>{n}</a>' for f,n in L)+'</nav></header>'
def page(f,title,desc,body,cls=''):
    og=f'<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="{URL}/img/share.jpg"><meta property="og:url" content="{URL}/{"" if f=="index" else f+".html"}"><meta name="twitter:card" content="summary_large_image">' if URL else ''
    open(f'{O}/{f}.html','w').write(f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>{title}</title><meta name="claude:search" content="{desc}"><meta name="description" content="{desc}"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#072329"><link rel="icon" href="img/logo.webp">{og}<link rel="stylesheet" href="site.css?{V}"></head><body>
{body}
<footer class="pad">Sample website by zeaman digital. Photos: Semir Curtains.</footer>
<script src="data.js?{V}"></script><script src="site.js?{V}"></script></body></html>''')
call=lambda h='',t='Tell us about your window':f'<section class="call sec pad"><div><h2>{t}</h2><div data-tel></div></div><div><p data-address></p><a class="btn" href="visit.html{h}">Ask for a visit</a></div></section>'
R=[('living','Living room','A thick curtain and a thin white one behind it.',0),('bedroom','Bedroom','Close it and sleep. Tie it back in the morning.',0),('office','Office','You choose how much light comes in.',2),('stairs','Stairs and small windows','Flat slats that take little space.',3)]
hang=f'<section class="hang">{im("installers","Two men from Semir Curtain carry a new curtain into a bedroom","33vw")}{im("ladder","A man from Semir Curtain hangs a curtain from a ladder","33vw")}<div><h2>We hang it for you</h2><p>Our team brings it to your home and puts it up.</p></div></section>'
page('index','Semir Curtain: let the light in','Curtains and blinds for homes and offices in Addis Ababa.',f'''<main><section class="open" id="open"><div class="room"><canvas class="pic" id="c" role="img" aria-label="A man from Semir Curtain opens a tall white curtain in a living room"></canvas><div class="dark" id="dark"></div>{bar('')}
<div class="say pad"><h1>Let the light in</h1><p>Curtains and blinds for homes and offices in Addis Ababa.</p><div class="go"><a class="btn" href="visit.html">Ask for a visit</a><span>Scroll to open<br>the curtain</span></div></div></div></section>
<section class="sec pad"><h2>Which room is it for?</h2><div class="row">'''+''.join(f'<a href="{K[k]["f"]}.html">{im(p,"")}<b>{n}</b>{t}<em>See {K[k]["n"].lower()}</em></a>' for p,n,t,k in R)+f'''</div></section>
<a class="next pad" href="sheer-curtains.html"><b>Very tall window?<br>See sheer curtains</b>{im('tall','','190px')}</a>
{hang}{call()}</main>''')
for i,k in enumerate(K):
    n=K[(i+1)%4]
    page(k['f'],f"{k['n']}: Semir Curtain",k['t'],f'''<main><section class="kind">{bar(k['f'])}<div class="txt pad"><h1>{k['n']}</h1><p>{k['t']}{f' <span lang="am">{k["am"]}</span>' if 'am' in k else ''}</p><label class="pull" for="pull"><span>Slide to open</span><input type="range" id="pull" min="0" max="100" value="0"></label><a class="btn" href="visit.html#{k['h']}">Ask for a visit</a></div>
<div class="stage {k['c']}" id="stage" style="--o:0">{im(k['p'],f"A room with {k['n'].lower()} by Semir Curtain",'54vw',0)}<div class="dark"></div><i></i><i></i></div></section>
<section class="sec pad"><h2>Why choose {k['n'].lower()}?</h2><ul class="facts">'''+''.join(f'<li><b>{a}</b>{b}</li>' for a,b in k['facts'])+f'''</ul></section>
<section class="sec pad" style="padding-top:0"><h2>In real rooms</h2><div class="row{' three' if len(k['ph'])==3 else ''}">'''+''.join(f'<figure>{im(p,a)}<figcaption><b>{a}</b>{b}</figcaption></figure>' for p,a,b in k['ph'])+f'''</div></section>
<a class="next pad" href="{n['f']}.html"><b>Next: {n['n'].lower()}</b>{im(n['p'],'','190px')}</a>{call('#'+k['h'],f"Do you want {k['n'].lower()}?")}</main>''')
page('visit','Ask for a visit: Semir Curtain','Set your window size, choose a curtain or blind, and send it to Semir by SMS.',f'''<main><section class="tool" style="position:relative">{bar('visit')}<div class="wall" id="wall"><div class="pane" id="pane"><i class="h"></i><i class="h"></i><div class="tx"><span id="tx"></span></div><div class="ty"><span id="ty"></span></div></div></div>
<div class="side"><h1>How big is your window?</h1><div><label for="w">Width <output id="ow"></output></label><input type="range" id="w" min="80" max="600" step="10" value="240"><label for="h">Height <output id="oh"></output></label><input type="range" id="h" min="80" max="600" step="10" value="250"></div><div class="cl" id="cl" role="group" aria-label="What do you want to hang?"></div><label for="at">Which area are you in?<input type="text" id="at" autocomplete="off" maxlength="60" placeholder="Bole, CMC, Sarbet"></label><a class="btn" id="go">Send by SMS</a><small>Your phone opens a message. Read it, then press send.</small></div></section>
<section class="call sec pad"><div><h2>Or come to the shop</h2><p data-address></p><a class="btn" href="https://www.google.com/maps/search/?api=1&amp;query=Edna+Mall+Bole+Addis+Ababa" target="_blank" rel="noopener">Find Edna Mall on the map</a></div><div data-tel></div></section></main>''')
