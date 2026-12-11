import numpy as np, cairosvg, io, math, json
from PIL import Image
from scipy import ndimage
from skimage import measure
L='/home/claude/lci-site/src/riaz/02 Logos - rebuilt 3 Dec 2026/Loungecube Interiors/SVG/'
def logo_mask(W,H,cx,cy,h,file='loungecube-monogram-full-colour.svg'):
    # render logo at height h, place centred at (cx,cy) on WxH grid -> boolean mask
    svg=open(L+file).read()
    vb=[float(v) for v in svg.split('viewBox="')[1].split('"')[0].split()]
    w=int(h*vb[2]/vb[3])
    png=cairosvg.svg2png(bytestring=svg.encode(),output_width=w,output_height=int(h))
    im=Image.open(io.BytesIO(png)).convert('RGBA'); a=np.array(im)[:,:,3]>40
    M=np.zeros((H,W),bool); x0=int(cx-w/2); y0=int(cy-h/2)
    ys,xs=np.nonzero(a); ys=ys+y0; xs=xs+x0; k=(ys>=0)&(ys<H)&(xs>=0)&(xs<W); M[ys[k],xs[k]]=True
    return M,(x0,y0,w,int(h))
def noise(W,H,seed,scale=1.0):
    r=np.random.default_rng(seed); X,Y=np.meshgrid(np.arange(W),np.arange(H))
    f=np.zeros((H,W))
    for k in range(5):
        fx,fy=r.uniform(.0015,.006)*(k+1)/2,r.uniform(.002,.008)*(k+1)/2; p=r.uniform(0,6.28,2)
        f+=np.sin(X*fx+p[0])*np.cos(Y*fy+p[1])/(k+1)
    return f*scale
def paths_from(field,levels,step=1,minlen=20,smooth=2):
    out=[]
    for lv in levels:
        for c in measure.find_contours(field,lv):
            if len(c)<minlen: continue
            c=c[::smooth]
            out.append('M'+' L'.join('%.1f %.1f'%(p[1]*step,p[0]*step) for p in c))
    return out
def svg(W,H,paths,stroke,sw=1,extra=''):
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="100%%" height="100%%" preserveAspectRatio="xMidYMid slice" fill="none" stroke="%s" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round">%s%s</svg>'%(W,H,stroke,sw,''.join('<path d="%s"/>'%p for p in paths),extra)
