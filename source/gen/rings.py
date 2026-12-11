import math, random
def nz(seed,n=5):
    r=random.Random(seed); A=[(r.uniform(.5,1)/(k+1),r.uniform(0,6.283),k+1) for k in range(n)]
    return lambda t: sum(a*math.sin(f*t+p) for a,p,f in A)
def ring(cx,cy,R,shared,own,amp=.06,own_amp=.012,n=100):
    pts=[]
    for i in range(n+1):
        t=i/n*2*math.pi
        rr=R*(1+amp*shared(t)+own_amp*own(t))
        pts.append((cx+rr*math.cos(t),cy+rr*math.sin(t)))
    return 'M'+' '.join('%d %d'%(round(p[0]),round(p[1])) for p in pts)+'Z'
def tree():
    cx,cy=430,440; sh=nz(4)
    years=list(range(2019,2027)); out=[]; yr={}
    R0=34; step=46
    k=0
    for i,y in enumerate(years):
        Rin=R0+i*step
        # earlywood lines (faint) then the year line (latewood)
        for j in range(1,4):
            out.append(('e',ring(cx,cy,Rin-step+j*step/4,sh,nz(100+i*7+j),own_amp=.01),i))
        out.append(('y',ring(cx,cy,Rin,sh,nz(200+i),own_amp=.008),i)); yr[y]=Rin
    bark=ring(cx,cy,R0+7*step+16,sh,nz(999,9),amp=.06,own_amp=.035,n=240)
    bark2=ring(cx,cy,R0+7*step+30,sh,nz(998,11),amp=.06,own_amp=.05,n=240)
    return cx,cy,sh,out,yr,bark,bark2
