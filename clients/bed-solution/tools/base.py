import cv2,numpy as np
from st import H
W,Hh=1720,1400
def warp(b,o):
    A=cv2.imread(b+'.png');B=cv2.imread(o+'.png');T=np.float64([[1,0,500],[0,1,60],[0,0,1]])
    M=T@H(A,B);w=cv2.warpPerspective(B,M,(W,Hh),flags=cv2.INTER_LANCZOS4)
    m=cv2.erode(cv2.warpPerspective(np.full(B.shape[:2],255,np.uint8),M,(W,Hh)),np.ones((7,7)));return w,m
def smear(acc,am,x0,x1,y0,y1):
    """crop [y0:y1], keep x0:x1, extend sideways by blurred edge"""
    a=acc[y0:y1,x0:x1].copy();m=am[y0:y1,x0:x1]>0
    # fill holes per row from nearest valid
    for y in range(a.shape[0]):
        v=np.flatnonzero(m[y])
        if len(v)==0: continue
        a[y,:v[0]]=a[y,min(v[0]+3,a.shape[1]-1)];a[y,v[-1]+1:]=a[y,v[-1]-3]
    return a,m
def extend(a,L,R):
    big=cv2.copyMakeBorder(a,0,0,L,R,cv2.BORDER_REPLICATE)
    soft=cv2.GaussianBlur(cv2.resize(big,None,fx=.25,fy=.25,interpolation=cv2.INTER_AREA),(0,0),sigmaX=20,sigmaY=11)
    soft=cv2.resize(soft,(big.shape[1],big.shape[0]))
    x=np.arange(big.shape[1]);k=np.ones(len(x))
    if L:k=np.minimum(k,np.clip((x-L)/110,0,1))
    if R:k=np.minimum(k,np.clip((L+a.shape[1]-x)/110,0,1))
    k=(k*k*(3-2*k))[None,:,None];return (big*k+soft*(1-k)).astype(np.uint8)
