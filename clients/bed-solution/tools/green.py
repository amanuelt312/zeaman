from base import *
A=cv2.imread('G2.png');acc=np.zeros((Hh,W,3),np.uint8);am=np.zeros((Hh,W),np.uint8)
acc[60:1340,500:1220]=A;am[60:1340,500:1220]=255
for o,side in (('G1','r'),('G3','l')):
    w,m=warp('G2',o);m=m.copy();m[905:]=0
    if side=='r': m[:,:1160]=0
    else: m[:,560:]=0
    ov=(m>0)&(am>0);g=[np.median(acc[...,c][ov]/1.)/np.median(w[...,c][ov]/1.) for c in range(3)]
    w=np.clip(w*np.array(g),0,255)
    x=np.arange(W);k=np.clip((x-1160)/55,0,1) if side=='r' else np.clip((560-x)/55,0,1)
    k=(k[None,:]*(m>0))[...,None];acc=(acc*(1-k)+w*k).astype(np.uint8);am=np.maximum(am,m)
cv2.imwrite('acc_green.png',acc);np.save('am_green.npy',am)
A3=acc.astype(np.float32);F=A3.copy()
X=np.arange(W)
def pp(a,b,edge,sgn):   # go back and forth over the clean columns a..b
    n=b-a;d=np.maximum((X-edge)*sgn,0)%(2*n);d=np.where(d<n,d,2*n-1-d);return (a+d if sgn<0 else b-d)
def fill(la,lb,ra,rb):
    return np.where(X<504,pp(la,lb,504,-1),np.where(X>1215,pp(ra,rb,1215,1),X)).clip(0,W-1)
Fa=A3[:,fill(504,546,1140,1215)];Fb=A3[:,fill(504,634,1132,1215)]
Fl=lambda z:np.concatenate([cv2.GaussianBlur(z[:,:504],(0,0),2.2),z[:,504:1216],cv2.GaussianBlur(z[:,1216:],(0,0),2.2)],1)
vb=np.clip((np.arange(Hh)-950)/25,0,1)[:,None,None];F=Fa*(1-vb)+Fb*vb
m2=np.zeros((Hh,W),np.float32);m2[60:1340]=1
v=np.clip((np.arange(Hh)-880)/30,0,1)[:,None]*np.ones((1,W));v[:,504:1216]=0
# soft join at the sides of the middle photo
F2=A3*(1-v[...,None])+F*v[...,None]
am2=np.maximum(am,((v>=1)*m2*255).astype(np.uint8))
cv2.imwrite('acc_green.png',F2.clip(0,255).astype(np.uint8));np.save('am_green.npy',am2)
