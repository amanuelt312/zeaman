from PIL import Image
import glob,os
os.chdir('/root/bed/gn')
for f in glob.glob('/root/bed/n/o_*.png'):
    _,k,n,s=os.path.basename(f)[:-4].split('_')
    Image.open(f).save(f'img/{k}-{n}-{s}.webp',quality=84 if n!='deep' else 76,method=4)
for k,b in dict(green=(150,560,630,1040),tan=(140,430,720,1010),rust=(0,480,600,1080),grey=(0,560,560,1120),cream=(60,480,640,1060),white=(40,560,620,1140)).items():
    Image.open(f'/root/bed/n/o_{k}_eve_p.png').crop(b).resize((132,132),3).save(f'img/{k}-t.webp',quality=80)
Image.open('/root/bed/n/o_green_eve_l.png').crop((0,30,1600,870)).resize((1200,630),3).save('img/share.jpg',quality=84)
