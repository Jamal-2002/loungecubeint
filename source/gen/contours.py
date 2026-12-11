import math, random, json
def smooth_noise(seed, n=6):
    r=random.Random(seed); amps=[(r.uniform(.4,1)/(k+1), r.uniform(0,6.283), k+1) for k in range(n)]
    return lambda t: sum(a*math.sin(f*t+p) for a,p,f in amps)
def path(pts):
    return 'M'+' L'.join('%.0f %.0f'%p for p in pts)
def knot(cx,cy,rings,r0,dr,seed,sq=1.0,closed=True):
    out=[]
    for i in range(rings):
        nz=smooth_noise(seed*31,5); nz2=smooth_noise(seed*31+i,3); R=r0+i*dr
        pts=[]
        for k in range(0,97):
            t=k/96*2*math.pi
            rr=R*(1+.09*nz(t))+dr*.18*nz2(t)
            pts.append((cx+rr*math.cos(t)*1.55,cy+rr*math.sin(t)*sq))
        out.append(path(pts)+' Z')
    return out
def flow(W,H,lines,knots,seed):
    out=[]; r=random.Random(seed)
    for i in range(lines):
        y0=-40+i*(H+80)/(lines-1); nz=smooth_noise(seed+i*7,4); pts=[]
        for k in range(0,91):
            x=-20+k*(W+40)/90; y=y0+14*nz(x/260)
            for (kx,ky,ks,kr) in knots:
                dx=(x-kx)/ (kr*1.7); dy=(y-ky)/kr
                d2=dx*dx+dy*dy
                y+=ks*(1 if y>ky else -1)*math.exp(-d2*.9)*kr*.55
            pts.append((x,y))
        out.append(path(pts))
    for (kx,ky,ks,kr) in knots:
        out+=knot(kx,ky,6,kr*.12,kr*.085,int(kx),sq=1.0)
    return out
def svg(W,H,paths,sw=1):
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" stroke-width="%s" vector-effect="non-scaling-stroke" stroke-linecap="round">'%(W,H,sw)+''.join('<path vector-effect="non-scaling-stroke" d="%s"/>'%p for p in paths)+'</svg>'
S={}
S['flowA']=svg(1600,900,flow(1600,900,26,[(1180,330,1,190),(420,690,1,120)],3))
S['flowB']=svg(1600,900,flow(1600,900,22,[(360,260,1,170),(1290,640,1,140)],11))
S['flowC']=svg(1600,600,flow(1600,600,16,[(900,300,1,160)],21))
S['knot']=svg(940,620,knot(470,310,15,16,16,5,sq=1.0))
json.dump(S,open('contours.json','w'))
for k,v in S.items(): open(k+'.svg','w').write(v.replace('currentColor','#8c6239')); print(k,len(v))
