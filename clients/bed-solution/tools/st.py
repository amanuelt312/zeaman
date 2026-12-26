import cv2,numpy as np,sys
def H(a,b,mask=None):
    s=cv2.SIFT_create(6000,contrastThreshold=0.01)
    ka,da=s.detectAndCompute(a,None);kb,db=s.detectAndCompute(b,None)
    g=[m for m,n in cv2.BFMatcher().knnMatch(db,da,k=2) if m.distance<.72*n.distance]
    P=np.float32([kb[m.queryIdx].pt for m in g]);Q=np.float32([ka[m.trainIdx].pt for m in g])
    h,i=cv2.findHomography(P,Q,cv2.RANSAC,4);print(len(g),int(i.sum()));return h
def pano(base,others,out,pad=(500,500,60,60)):
    A=cv2.imread(base+'.png');h,w=A.shape[:2];l,r,t,b=pad
    T=np.float64([[1,0,l],[0,1,t],[0,0,1]]);W=w+l+r;Hh=h+t+b
    acc=cv2.warpPerspective(A,T,(W,Hh));am=cv2.warpPerspective(np.full((h,w),255,np.uint8),T,(W,Hh))
    for o in others:
        B=cv2.imread(o+'.png');M=T@H(A,B)
        wb=cv2.warpPerspective(B,M,(W,Hh),flags=cv2.INTER_LANCZOS4);bm=cv2.warpPerspective(np.full(B.shape[:2],255,np.uint8),M,(W,Hh))
        bm=cv2.erode(bm,np.ones((5,5)))
        ov=(am>0)&(bm>0)
        g=[np.median(acc[...,c][ov].astype(float))/np.median(wb[...,c][ov].astype(float)) for c in range(3)];print(o,np.round(g,3))
        wb=np.clip(wb*np.array(g),0,255).astype(np.uint8)
        d1=cv2.distanceTransform((am>0).astype(np.uint8),cv2.DIST_L2,3)
        # keep acc, feather to B near acc edge
        a=np.clip(d1/50,0,1);a[bm==0]=1;a[am==0]=0
        acc=(acc*a[...,None]+wb*(1-a[...,None])*((bm>0)[...,None])).astype(np.uint8)
        am=((am>0)|(bm>0)).astype(np.uint8)*255
    cv2.imwrite(out,acc);print(out,acc.shape)
if __name__=='__main__':
    pano('rF',['rE','rG','rD'],'p_rust.png')
    pano('gB',['gA','gC'],'p_green.png')
    pano('sA',['sB'],'p_grey.png')
    pano('cA',['cB'],'p_cream.png')
    pano('tB',['tA','tC','tD'],'p_tan.png')
