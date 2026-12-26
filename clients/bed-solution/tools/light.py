from base import *
import sys
def seg(x,y,p,q):
    (ax,ay),(bx,by)=p,q;dx,dy=bx-ax,by-ay;t=np.clip(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy+1e-6),0,1)
    return np.hypot(x-ax-t*dx,y-ay-t*dy)
WARM=np.array([1.0,.70,.38]);WHITE=np.array([1.0,.83,.62])
def lin(a):return np.power(a[...,::-1].astype(np.float32)/255,2.2)   # -> RGB linear
def out(l):
    l=np.maximum(l,0);l=l*(1+l/ (1.35**2))/(1+l*.55) if False else 1-np.exp(-l*1.35);l=l/(1-np.exp(-1.35))
    return (np.clip(l,0,1)**(1/2.2)*255+np.random.default_rng(1).uniform(-.6,.6,l.shape[:2]+(1,))).clip(0,255).astype(np.uint8)
CFG={
 'green':dict(src='acc_green.png',am='am_green.npy',x=(250,1326),y=(330,1130),
   pts=[((644,840),95,2.6,WARM),((1030,830),95,2.6,WARM),((854,600),150,1.0,WHITE)],
   segs=[((400,584),(1230,584),60,1.1,WARM),((404,590),(404,870),55,1.1,WARM),((1232,590),(1232,870),55,1.1,WARM)],
   dim=[(0,0,1720,488)],sat=1.12,con=1.05,day=1.5,wb=(1.03,1,.97)),
 'tan':dict(src='p_tan.png',x=(330,1318),y=(130,1050),
   pts=[((784,216),190,1.3,WHITE),((1202,740),130,2.6,WARM)],
   segs=[((330,950),(905,1030),48,2.2,WARM),((915,1030),(1120,890),42,2.2,WARM)],dim=[(0,180,620,760)],sat=1.18,con=1.7,day=.93),
 'rust':dict(src='p_rust.png',x=(504,1438),y=(330,1190),
   pts=[((958,800),130,2.6,WARM),((500,800),130,1.8,WARM),((1186,790),70,1.6,WARM)],
   segs=[((505,420),(1026,502),62,1.5,WARM),((1028,505),(1028,770),55,1.3,WARM)],dim=[(1090,0,1720,760)],sat=1.18,con=1.7,day=.93),
 'grey':dict(src='p_grey.png',x=(502,1220),y=(430,1290),
   pts=[((632,850),150,3.0,WARM)],segs=[((530,476),(1235,462),60,1.3,WARM),((526,480),(526,990),52,1.3,WARM)],dim=[],sat=1.2,con=1.5,day=1.0,fade=110,ev=.95),
 'white':dict(src='p_cream.png',x=(500,1218),y=(480,1290),wb=(1.03,.985,1.03),
   pts=[((1005,752),150,2.6,WARM),((560,800),170,1.5,WARM),((860,250),420,.5,WHITE)],segs=[],dim=[],sat=1.2,con=1.9,day=.95,fade=150,ev=.58),
 'cream':dict(src='c1',x=(500,1218),y=(400,1200),
   pts=[((631,500),130,2.6,WARM),((1182,502),130,2.6,WARM)],segs=[],dim=[],sat=1.2,con=1.8,day=.92,fade=290,ev=.85),
}
FLAT=dict(eve=(24,18,11),deep=(9,24,24),day=(253,205,130))
def run(k):
    c=CFG[k]
    if c['src']=='c1':
        a=np.zeros((Hh,W,3),np.uint8);a[60:1340,500:1220]=cv2.imread('/root/bed/raw/cream1.png')[...,:3]
    else:a=cv2.imread(c['src'])
    am=np.load(c['am']) if 'am' in c else (a.max(2)>0).astype(np.uint8)
    I=lin(a);I=I*np.array(c.get('wb',(1.05,.965,1.07)));l=I.mean(2,keepdims=True);I=l+(I-l)*c['sat'];I=np.clip(I,0,1)
    I=np.power(I,c['con'])*1.0
    yy,xx=np.mgrid[0:Hh:4,0:W:4].astype(np.float32)
    Lm=np.zeros(yy.shape+(3,),np.float32)
    for (p,r,g,col) in c['pts']:
        d=np.hypot(xx-p[0],(yy-p[1])*1.05);Lm+=(g/(1+(d/r)**2)**1.25)[...,None]*col
        Lm+=(.16*g/(1+(d/(r*3.6))**2)**1.3)[...,None]*col
    for (p,q,r,g,col) in c['segs']:
        d=seg(xx,yy,p,q);Lm+=(g/(1+(d/r)**2)**1.2)[...,None]*col*1.0
    dim=np.ones(yy.shape,np.float32)
    for (x0,y0,x1,y1) in c['dim']:dim[y0//4:y1//4,x0//4:x1//4]=.22
    dim=cv2.GaussianBlur(dim,(0,0),5 if k=='green' else 34)
    up=lambda m:cv2.resize(m,(W,Hh),interpolation=cv2.INTER_LINEAR)
    Lm=up(Lm);dim=up(dim)[...,None]
    dimm=1-(1-dim)*np.clip((I.max(2,keepdims=True)-.35)/.3,0,1) if k in('green',) else dim
    Ig=I.mean(2,keepdims=True)
    cool=np.array([.50,.80,.86])
    Id=Ig*.72+I*.28
    # moonlight falls from the top left as a soft slanted band
    t=(xx*.55+yy*.84);band=np.exp(-((t-1010)/260)**2)*.8+np.exp(-((t-1010)/600)**2)*.35
    band=up(band.astype(np.float32))[...,None]
    deep=Id*cool*(.045+.20*band)*dimm
    eve=np.power(I,1.12)*Lm*dimm*c.get('ev',.5)+Id*cool*.022*dimm+I*WARM*.018
    # lamps themselves keep shining
    em=np.zeros(yy.shape,np.float32)
    for (p,r,g,col) in c['pts']:em+=np.exp(-(np.hypot(xx-p[0],yy-p[1])/(r*.62))**2)
    for (p,q,r,g,col) in c['segs']:em+=np.exp(-(seg(xx,yy,p,q)/16)**2)
    src=np.clip((l-.62)/.3,0,1)*up(np.clip(em,0,1))[...,None]
    eve+=src*np.array([1.5,1.12,.66])
    b=cv2.resize((src*np.array([1.,.66,.34])).astype(np.float32),(W//4,Hh//4),interpolation=cv2.INTER_AREA)
    eve+=up(cv2.GaussianBlur(b,(0,0),9))*.55+up(cv2.GaussianBlur(b,(0,0),30))*.5
    sun=np.exp(-(((xx-c['x'][0])*.8+(yy-c['y'][0])*.35)/620)**2);sun=up(sun.astype(np.float32))[...,None]
    day=I*np.array([1.05,1.0,.93])*c['day']*(1+sun*np.array([.25,.02,-.35]))
    vis=[]
    for nm,im in (('eve',out(eve)),('deep',out(deep)),('day',(np.clip(day,0,1)**(1/2.2)*255).astype(np.uint8))):
        im=im[...,::-1].copy()
        x0,x1=c['x'];y0,y1=c['y'];h=y1-y0
        flat=np.array(FLAT[nm][::-1],np.float32)
        s,m=smear(im,am,x0,x1,y0,y1)
        bl=cv2.GaussianBlur(s,(0,0),sigmaX=26,sigmaY=16);hk=cv2.GaussianBlur((~m).astype(np.float32),(0,0),7)[...,None]*((~m)[...,None])
        s=(s*(1-hk)+bl*hk+np.random.default_rng(2).normal(0,1.5,s.shape)*hk).clip(0,255)
        if 'cut' in c:
            q=c['cut']-y0;yy2=np.arange(h-q);v=np.clip(yy2/150,0,1);v=(v*v*(3-2*v))[:,None,None]
            rowc=cv2.GaussianBlur(np.repeat(s[q-14:q-4].mean(0,keepdims=True).astype(np.float32),3,0),(0,0),sigmaX=22,sigmaY=.1)[1:2]
            mk=cv2.GaussianBlur((~m[q:]).astype(np.float32),(0,0),5)[...,None];mk[(~m[q:])]=np.maximum(mk[(~m[q:])],.96)
            s[q:]=s[q:]*(1-mk)+(rowc*(1-v)+s[q:]*v)*mk
        L=int(h*16/9)-(x1-x0)
        fw=c.get('fade',300);fk=np.clip(np.arange(x1-x0)/fw,0,1);fk=(fk*fk*(3-2*fk))[None,:,None]
        s=s*fk+flat*(1-fk)
        land=np.hstack([np.tile(flat,(h,L,1)).astype(np.float32),s.astype(np.float32)])
        land=cv2.resize(land,(1600,900),interpolation=cv2.INTER_LANCZOS4).clip(0,255).astype(np.uint8)
        port=im[60:1340,500:1220].astype(np.float32)
        ky=np.clip(np.arange(1280)/c.get('top',470),0,1);ky=1-(1-ky*ky*(3-2*ky))*{'eve':.8,'deep':.7,'day':.92}[nm]
        kb=1-np.clip((np.arange(1280)-1010)/270,0,1)**1.3*{'eve':.8,'deep':.7,'day':.8}[nm]
        ky=(ky*kb)[:,None,None];port=(port*ky+flat*(1-ky)).clip(0,255).astype(np.uint8)
        if nm=='day' or nm=='eve':
            f=lambda z:cv2.addWeighted(z,1.35,cv2.GaussianBlur(z,(0,0),1.6),-.35,0)
            land,port=f(land),f(port)
        cv2.imwrite(f'o_{k}_{nm}_l.png',land);cv2.imwrite(f'o_{k}_{nm}_p.png',port);vis+=[land,port]
    row=np.hstack([cv2.resize(v,(533,300) if i%2==0 else (169,300)) for i,v in enumerate(vis)])
    return row
if __name__=='__main__':
    ks=sys.argv[1:] or list(CFG)
    cv2.imwrite('/root/bed/x.jpg',np.vstack([run(k) for k in ks]))
