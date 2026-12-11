from grain import *
import re
from skimage.measure import approximate_polygon
W,H=1440,420; cx,cy,lh=330,215,300
M,(x0,y0,w,h)=logo_mask(W,H,cx,cy,lh)
d=ndimage.distance_transform_edt(~M)
X,Y=np.meshgrid(np.arange(W,dtype=float),np.arange(H,dtype=float))
a=150.0; rho2=((X-cx)/1.3)**2+(Y-cy)**2; rho2=np.maximum(rho2,1)
psi=np.where(rho2<a*a,np.nan,(Y-cy)*(1-a*a/rho2))
k2x,k2y,b=1180,250,60.0; r2=((X-k2x)/1.6)**2+(Y-k2y)**2; r2=np.maximum(r2,1)
psi2=np.where(r2<b*b,np.nan,(Y-k2y)*(1-b*b/r2))
f=psi+noise(W,H,21,10)+(psi2-(Y-k2y))*np.exp(-((X-k2x)**2+(Y-k2y)**2)/(2*180**2))
def P(field,levels,tol=.7,minlen=10):
    out=[]
    for lv in levels:
        for c in measure.find_contours(field,lv):
            if len(c)<minlen: continue
            c=approximate_polygon(c,tolerance=tol)
            out.append('M'+' '.join('%d %d'%(round(p[1]),round(p[0])) for p in c))
    return ''.join(out)
lines=P(np.where(d<18,np.nan,f),np.arange(-H,H,9))
k=np.sqrt(((X-k2x)/1.6)**2+(Y-k2y)**2)
knot=P(k,np.arange(8,56,9),tol=.5)
rings=P(d,[5,11],tol=.5)
logo=open(L+'loungecube-monogram-full-colour.svg').read()
inner=re.sub(r'<title>.*?</title>','',logo[logo.find('>',logo.find('<svg'))+1:logo.rfind('</svg>')],flags=re.S)
inner=re.sub(r'(\d+\.\d{2})\d+',r'\1',inner)
vb=logo.split('viewBox="')[1].split('"')[0]
svg=('<svg class="plank__art" viewBox="0 0 1440 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'
 '<defs><linearGradient id="pkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d3b3"/><stop offset="1" stop-color="#d7bd96"/></linearGradient></defs>'
 '<rect width="1440" height="420" fill="url(#pkg)"/>'
 '<g fill="none" stroke-linecap="round" stroke-linejoin="round">'
 '<path d="%s" stroke="#8c6239" stroke-opacity=".5" stroke-width="1"/>'
 '<path d="%s" stroke="#5c3f22" stroke-opacity=".45" stroke-width="1"/>'
 '<path d="%s" stroke="#5c3f22" stroke-opacity=".55" stroke-width="1"/></g>'
 '<svg x="%d" y="%d" width="%d" height="%d" viewBox="%s">%s</svg></svg>')%(lines,knot,rings,x0,y0,w,h,vb,inner)
open('plank.svg','w').write(svg)
import json; json.dump({'plank':svg},open('/home/claude/lci-site/gen/plank.json','w'))
print(len(svg))
