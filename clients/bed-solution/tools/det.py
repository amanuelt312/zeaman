# close pictures in clean daylight
import cv2,numpy as np
from light import lin,CFG
D={ # name: file, crop x0,y0,x1,y1
 'green-1':('gD.png',(0,250,720,1150),'green2'),'green-2':('/root/bed/raw/green5.png',(0,150,720,1050),'g'),'green-3':('gB.png',(0,330,720,1230),'pale'),
 'tan-1':('tD.png',(0,300,720,1200),'pale'),'tan-2':('tE.png',(0,380,720,1280),'pale'),'tan-3':('tA.png',(0,300,720,1200),'pale'),
 'rust-1':('rD.png',(0,380,720,1280),'pale'),'rust-2':('rF.png',(60,560,560,1185),'pale'),'rust-3':('rG.png',(0,180,720,1080),'pale'),
 'grey-1':('sA.png',(0,640,460,1215),'pale'),'grey-2':('sB.png',(120,640,720,1390-640+640-110),'pale'),'grey-3':('sA.png',(0,380,720,1280),'pale'),
 'cream-1':('/root/bed/raw/cream2.png',(0,330,720,1230),'pale'),'cream-2':('/root/bed/raw/cream1.png',(170,560,620,1122),'pale'),'cream-3':('/root/bed/raw/cream1.png',(0,300,720,1200),'pale'),
 'white-1':('cB.png',(0,380,720,1280),'pale'),'white-2':('cC.png',(0,420,720,1280),'pale'),'white-3':('cA.png',(0,380,720,1280),'pale')}
G={'pale':((1.05,.965,1.05),1.18,1.65,.97),'g':((1.02,1,.98),1.1,1.0,1.35),'green2':((1.03,.985,1.0),1.12,1.35,1.12)}
row=[]
for k,(f,(x0,y0,x1,y1),g) in D.items():
    a=cv2.imread(f)[...,:3][y0:min(y1,1280),x0:x1]
    wb,sat,con,ex=G[g];I=lin(a)*np.array(wb);l=I.mean(2,keepdims=True);I=np.clip(l+(I-l)*sat,0,1)**con*np.array([1.03,1,.95])*ex
    o=(np.clip(I,0,1)**(1/2.2)*255).astype(np.uint8)[...,::-1]
    h,w=o.shape[:2];o=cv2.resize(o,(720,int(720*h/w)),interpolation=cv2.INTER_LANCZOS4) if w!=720 else o
    o=o[:900];o=cv2.addWeighted(o,1.4,cv2.GaussianBlur(o,(0,0),1.5),-.4,0)
    cv2.imwrite(f'/root/bed/gn/img/{k}.webp',o,[cv2.IMWRITE_WEBP_QUALITY,82]);print(k,o.shape,end=' ')
    row.append(cv2.resize(o,(216,int(216*o.shape[0]/720)))[:270]);
row=[np.pad(r,((0,270-r.shape[0]),(0,0),(0,0))) for r in row]
cv2.imwrite('/root/bed/x2.jpg',np.vstack([np.hstack(row[i:i+9]) for i in (0,9)]))
