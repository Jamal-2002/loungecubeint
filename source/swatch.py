from PIL import Image, ImageOps
import json
P='src/riaz/05 Web-ready photos/'
T=P+'Tidel Park - Intelizign office/'; C=P+'Christina Residence (Oceana watermark cropped out)/'; E=P+'ECR Residence/'
S=[('sw_marble',C+'christina_09.jpg',(.22,.12,.42,.62),'Marble-effect laminate'),
   ('sw_walnut',C+'christina_01.jpg',(.83,.15,.97,.72),'Walnut fluted panelling'),
   ('sw_fluted',C+'christina_07.jpg',(.84,.05,.99,.6),'Fluted panels'),
   ('sw_gloss',C+'christina_06.jpg',(.35,.05,.75,.55),'High-gloss shutters'),
   ('sw_frost',T+'tidel_42.jpg',(.02,.25,.28,.7),'Frosted-band glass'),
   ('sw_shaker',E+'ecr_13.jpg',(.22,.32,.62,.62),'Moulded shaker shutters'),
   ('sw_oak',T+'tidel_02.jpg',(.71,.2,.84,.4),'Oak wood-grain panelling'),
   ('sw_flutebase',E+'ecr_20.jpg',(.42,.74,.8,.98),'Fluted base, painted')]
meta=json.load(open('build/img/meta.json'))
for k,src,b,lab in S:
    im=ImageOps.exif_transpose(Image.open(src)).convert('RGB');w,h=im.size
    im=im.crop((int(b[0]*w),int(b[1]*h),int(b[2]*w),int(b[3]*h)))
    s=min(im.size);im=ImageOps.fit(im,(s,s));im=im.resize((520,520),Image.LANCZOS)
    im.save(f'build/img/{k}.webp','WEBP',quality=72,method=6);meta[k]=[520,520]
json.dump(meta,open('build/img/meta.json','w'))
sh=Image.new('RGB',(8*180,200),'white')
for i,(k,*_) in enumerate(S): sh.paste(Image.open(f'build/img/{k}.webp').convert('RGB').resize((170,170)),(i*180,0))
sh.save('qa/sw.jpg')
