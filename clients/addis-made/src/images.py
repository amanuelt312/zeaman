# Makes the pictures for the site from the full-size photos. Usage: images.py <am dir> <three-designs/img dir> <out dir>
# Afterwards, by hand: white floor removed from cut-k_lime, bottom 5.5% cut from cut-hem_lime.
import json,shutil,sys,os
from PIL import Image,ImageFilter
A,T,O=sys.argv[1:4]
bb=json.load(open(A+'/bb.json'));sh=lambda i:i.filter(ImageFilter.UnsharpMask(1.2,55,2))
def save(i,n,q=86): i.save(f'{O}/{n}.webp',quality=q,method=4)
K='red r_orange mango r_peach r_brown k_mustard k_lime xmas k_green k_teal r_navy r_lilac purple r_pink k_brown'.split()
H=['hem_'+x for x in 'blue gold green lime orange pink red'.split()]
for n in K: shutil.copyfile(f'{T}/cut-{n}.webp',f'{O}/cut-{n}.webp')
for n in H:
    i=Image.open(f'{A}/cl/{n}.png');i=i.crop(bb[n]);a=i.getchannel('A');i=sh(i.convert('RGB'));i.putalpha(a);save(i,'cut-'+n);print(n,i.size)
close=dict(red='red_close',mango='mango_close',purple='purple_close',xmas='xmas_close')
for n in K+H:
    p=Image.open(f'{A}/raw/{n}.png').convert('RGB');save(p if p.width>720 else sh(p),'ph-'+n,84)
    if n in close: c=Image.open(f'{A}/raw/{close[n]}.png').convert('RGB');s=c.width/720;c=c.crop((0,round(300*s),c.width,round(1200*s)))
    else:
        b=bb[n];cx=(b[0]+b[2])//2;h=b[3]-b[1];t=b[1]+round(h*(.55 if n in H else .13));w=min(400,2*min(cx,720-cx));c=p.crop((cx-w//2,t,cx+w//2,min(1280,t+round(w*1.25))))
    save(sh(c),'close-'+n,86)
for n in('rail-a','rail-b'): shutil.copyfile(f'{T}/{n}.webp',f'{O}/{n}.webp')
# small-*.webp (phones): each cut-*.webp resized to 760 px high.
