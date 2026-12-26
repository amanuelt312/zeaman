# Makes every picture of the site from the cut-outs (f/) and the cropped shop photos (m/). Run from the photo folder.
from PIL import Image;import sys
O=sys.argv[1]
C='blue fringe gold k_stripe r_mini yellow pink w_corset w_mini w_off w_rose w_bead w_veil brown r_sequin r_1800 w_petal'.split()
P=C+'w_lace w_pearl k_velvet k_shoulder lime burgundy w_satin'.split()
sv=lambda i,n,q=84:i.save(f'{O}/{n}.webp',quality=q,method=5)
def h(i,H):return i.resize((round(i.width*H/i.height),H),Image.LANCZOS) if H<i.height else i
for n in C:
  i=Image.open(f'f/{n}.png');sv(h(i,900),n);sv(h(i,600),n+'-m')
for n in P:
  i=Image.open(f'm/{n}.png');w,H=i.size;sv(i,'room-'+n,86);sv(i.resize((330,round(330*H/w)),Image.LANCZOS),'room-'+n+'-m',82)
  t=int(H*(.13 if H>w*1.6 else .2));sv(i.crop((0,t,w,min(H,t+w))),'close-'+n,86)
i=Image.open('p/shop.png');sv(i,'shop',86)
