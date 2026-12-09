from PIL import Image, ImageOps, ImageEnhance, ImageStat
import os, json
P='src/riaz/05 Web-ready photos/'
T=P+'Tidel Park - Intelizign office/'; C=P+'Christina Residence (Oceana watermark cropped out)/'; E=P+'ECR Residence/'; W=P+'Workshop - Loungecube/'
def load(p): return ImageOps.exif_transpose(Image.open(p)).convert('RGB')
def crop(im,b):
    if not b: return im
    w,h=im.size; return im.crop((int(b[0]*w),int(b[1]*h),int(b[2]*w),int(b[3]*h)))
def wb(im,amt):
    # partial gray-world white balance
    r,g,b=ImageStat.Stat(im).mean; m=(r+g+b)/3
    f=[1+amt*(m/r-1),1+amt*(m/g-1),1+amt*(m/b-1)]
    ch=[c.point(lambda v,k=k: min(255,v*k)) for c,k in zip(im.split(),f)]
    return Image.merge('RGB',ch)
def duo(im, dark=(5,25,58), light=(245,240,232)):
    g=ImageOps.autocontrast(ImageOps.grayscale(im),cutoff=1)
    g=ImageEnhance.Contrast(g).enhance(1.08)
    return ImageOps.colorize(g,dark,light)
J=[]  # (key, src, crop, maxw, mode)
def add(k,src,b=None,mw=1500,mode=None,q=63): J.append((k,src,b,mw,mode,q))
# hero arch crops (portrait)
add('hero1',E+'ecr_21.jpg',None,960)
add('hero2',T+'tidel_02.jpg',(0.27,0,0.77,1),1000)
add('hero3',C+'christina_01.jpg',(0.18,0,0.62,1),900,'wbC')
# workshop duotone for signature sequence
add('sig_cut',W+'workshop-07_panel-saw_front.jpg',(0,0.28,1,0.86),1100,'duo')
add('sig_press',W+'workshop-04_cold-press_maker-logo-and-plate.jpg',(0,0.0,1,0.58),1100,'duo')
add('sig_edge',W+'workshop-11_edge-bander_KE665-lettering.jpg',(0,0.12,1,0.72),1100,'duo')
# workshop colour
for k,f,b in [('ws_wide','workshop-06_panel-saw_overhead.jpg',None),('ws_wide2','workshop-10_panel-saw_overhead-2.jpg',None),
  ('ws_saw','workshop-07_panel-saw_front.jpg',(0,0.2,1,0.9)),('ws_saw2','workshop-08_panel-saw_with-dust-extractors.jpg',(0,0.1,1,0.8)),
  ('ws_press','workshop-03_cold-press_full-machine.jpg',(0,0.05,1,0.75)),('ws_press2','workshop-04_cold-press_maker-logo-and-plate.jpg',(0,0,1,0.6)),
  ('ws_ke','workshop-11_edge-bander_KE665-lettering.jpg',(0,0.1,1,0.8)),('ws_edge','workshop-15_edge-bander_glass-window.jpg',(0,0.1,1,0.8)),
  ('ws_ctrl','workshop-16_edge-bander_controls-and-tape-reel.jpg',(0,0.25,1,0.85)),('ws_tech','workshop-14_edge-bander_EDGE-TECH-panel.jpg',(0,0.1,1,0.75)),
  ('ws_full','workshop-18_edge-bander_full-length.jpg',(0,0.2,1,0.85))]:
    add(k,W+f,b,1200,'ws')
for n in [2,14,16,26,18,21,22,28,35,38,40,47,42,44,45,50,53]:
    add(f't{n:02d}',T+f'tidel_{n:02d}.jpg',None,1360)
for n in [13,1,2,8,9,12,6,14,7,5,3,16]:
    add(f'c{n:02d}',C+f'christina_{n:02d}.jpg',None,1360,'wbC')
for n in [35,36,21,26,28,11,27,13,6,17,18,20,23]:
    add(f'e{n:02d}',E+f'ecr_{n:02d}.jpg',None,960)
meta={}; tot=0
for k,src,b,mw,mode,q in J:
    im=crop(load(src),b)
    if mode=='wbC': im=wb(im,0.45)
    if mode=='ws': im=ImageEnhance.Color(wb(im,0.3)).enhance(0.85)
    if mode=='duo': im=duo(im)
    if im.width>mw: im=im.resize((mw,round(im.height*mw/im.width)),Image.LANCZOS)
    out=f'build/img/{k}.webp'; im.save(out,'WEBP',quality=q,method=6)
    s=os.path.getsize(out); tot+=s; meta[k]=[im.width,im.height]
json.dump(meta,open('build/img/meta.json','w'))
print(len(J),'images',round(tot/1e6,2),'MB')
