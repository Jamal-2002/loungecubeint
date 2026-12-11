import math, json, numpy as np
from skimage import measure
from skimage.measure import approximate_polygon
from rings import *
import trace as T
NAVY='#05193a'; OAK='#b98a5a'; OAKD='#8c6239'; RED='#ff240d'
A={}
L='stroke="%s" stroke-width="1.6"'%NAVY; Lt='stroke="%s" stroke-width="1"'%NAVY; O='stroke="%s" stroke-width="1.6"'%OAK
def P(d,a=L,i=0): return '<path class="dr" pathLength="1" style="--i:%s" d="%s" %s/>'%(i,d,a)
SM='calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" keyTimes="0;.5;1" repeatCount="indefinite"'

# ---------- 1. growth rings ----------
cx,cy,sh,rings,yr,bark,bark2=tree()
s=[]
for kind,d,i in rings:
    if kind=='e': s.append('<path class="dr" pathLength="1" style="--i:%d" d="%s" stroke="%s" stroke-opacity=".35" stroke-width=".8"/>'%(i,d,OAK))
    else: s.append('<path class="dr" pathLength="1" style="--i:%d" d="%s" stroke="%s" stroke-width="1.5"/>'%(i,d,OAKD))
s.append('<path class="dr" pathLength="1" style="--i:8" d="%s" stroke="%s" stroke-width="2"/>'%(bark,NAVY))
s.append('<path class="fade" style="--i:9" d="%s" stroke="%s" stroke-width="1" stroke-dasharray="3 5"/>'%(bark2,NAVY))
s.append('<circle cx="%d" cy="%d" r="4" fill="%s" class="fade" style="--i:0"/>'%(cx,cy,OAKD))
ang=math.radians(132)
for y,R in yr.items():
    rr=R*(1+.06*sh(ang)); x=cx+rr*math.cos(ang); yy=cy+rr*math.sin(ang)
    s.append('<g class="fade" style="--i:%d"><circle cx="%.1f" cy="%.1f" r="3" fill="%s"/><text x="%.1f" y="%.1f" class="rg-y rg-t">%s</text></g>'%(y-2019,x,yy,NAVY,x-34,yy+8,str(y)[2:] if y not in (2019,2026) else y))
EV=[(2019,-35,['2019','Loungecube starts in Chrompet'],150),(2024,-20,['2024','Intelizign, Tidel Park','Residence on ECR'],330),(2025,14,['2025','Residence in Thiruvanmiyur'],540),(2026,50,['2026','This ring is still growing'],720)]
for y,adeg,lines,LY in EV:
    a=math.radians(adeg); R=yr[y]; rr=R*(1+.06*sh(a)); x=cx+rr*math.cos(a); yy=cy+rr*math.sin(a)
    lab=''.join('<tspan x="880" dy="%s" class="%s">%s</tspan>'%('0' if k==0 else '1.35em','rg-ey' if k==0 else 'rg-el',t) for k,t in enumerate(lines))
    s.append('<g class="fade" style="--i:%d"><circle cx="%.1f" cy="%.1f" r="5" fill="%s"/><g class="rg-t"><path d="M%.1f %.1f L840 %d L870 %d" stroke="%s" stroke-width="1"/><text y="%d">%s</text></g></g>'%(y-2019+1,x,yy,RED if y==2026 else NAVY,x,yy,LY,LY,NAVY,LY+9,lab))
A['rings']='<svg viewBox="0 0 1330 900" fill="none" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="A tree-ring cross-section with one ring for each year from 2019 to 2026">'+''.join(s)+'</svg>'

# ---------- 2. studio as a knot (cover for the real map) ----------
W,H=1200,520
X,Y=np.meshgrid(np.arange(0,W,2,dtype=float),np.arange(0,H,2,dtype=float))
kx,ky=600,250; du=(X-kx)/1.6; dv=(Y-ky); rho2=np.maximum(du*du+dv*dv,1); a=64.0
psi=np.where(rho2<a*a,np.nan,dv*(1-a*a/rho2))
rr_=np.random.default_rng(5); n=np.zeros_like(X)
for k in range(4):
    fx,fy=rr_.uniform(.0015,.004),rr_.uniform(.002,.006); p=rr_.uniform(0,6.28,2); n+=np.sin(X*fx+p[0])*np.cos(Y*fy+p[1])*22/(k+1)
f=psi+n
def cont(field,levels,tol=.6):
    out=[]
    for lv in levels:
        for c in measure.find_contours(field,lv):
            if len(c)<8: continue
            c=approximate_polygon(c,tol); out.append('M'+' '.join('%d %d'%(q[1]*2,q[0]*2) for q in c))
    return ''.join(out)
grain=cont(f,np.arange(-600,600,13)); kr=cont(np.sqrt(du*du+dv*dv),[14,25,36,47,57])
A['studio']=('<svg viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="1200" height="520" fill="#efe4d0"/>'
 '<path d="%s" stroke="%s" stroke-opacity=".45"/><path d="%s" stroke="%s" stroke-opacity=".7"/>'
 '<circle class="pulse" cx="%d" cy="%d" r="22" stroke="%s" stroke-width="1.5"/><circle cx="%d" cy="%d" r="9" fill="%s"/></svg>')%(grain,OAKD,kr,OAKD,kx,ky,RED,kx,ky,RED)

# ---------- 3. process drawings, each with a small looping motion ----------
def wrap(inner): return '<svg viewBox="14 22 230 146" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+inner+'</svg>'
tape=P('M114 122 H222 v12 H114',O,.6)+''.join(P('M%d 122 v%d'%(x,6 if (x-120)%20 else 10),Lt,.8+k*.03) for k,x in enumerate(range(120,222,10)))+P('M222 117 v22',L,1.1)
measure_=(P('M30 150 h150',Lt,0)+'<clipPath id="tpc"><rect x="113" y="100" width="140" height="50"/></clipPath><g clip-path="url(#tpc)"><g>'+tape+
 '<animateTransform attributeName="transform" type="translate" values="0 0;-46 0;0 0" dur="4.2s" %s/></g></g>'%SM+
 '<rect x="30" y="70" width="84" height="78" rx="10" fill="#fbf8f2" class="fade" style="--i:0"/>'+
 P('M40 70 h64 a10 10 0 0 1 10 10 v58 a10 10 0 0 1 -10 10 h-64 a10 10 0 0 1 -10 -10 v-58 a10 10 0 0 1 10 -10z',L,0)+
 P('M72 109 m-18 0 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0',L,.3)+P('M72 109 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0',Lt,.4))
design_=(P('M36 36 h170 v118 h-170z',L,0)+P('M36 136 h170 M150 136 v18',Lt,.3)+P('M64 52 h80 v70 h-80z M104 52 v70 M64 88 h40',L,.5)+P('M98 92 v10 M110 92 v10',Lt,.7)+
 P('M160 142 h36 M160 147 h24',Lt,.9)+
 '<g>'+P('M156 124 l64 -74 l8 7 l-64 74 l-11 4 z',O,1.1)+P('M220 50 l8 7 M160 119 l8 7',O,1.2)+
 '<animateTransform attributeName="transform" type="translate" values="0 0;5 -3;-2 3;0 0" keyTimes="0;.35;.7;1" dur="2.6s" repeatCount="indefinite"/></g>')
teeth=''.join(P('M%.1f %.1f L%.1f %.1f'%(126+36*math.cos(t),92+36*math.sin(t),126+42*math.cos(t+.14),92+42*math.sin(t+.14)),Lt,.7) for t in [i*math.pi/9 for i in range(18)])
make_=('<g>'+P('M126 92 m-36 0 a36 36 0 1 0 72 0 a36 36 0 1 0 -72 0',L,.4)+P('M126 92 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0',Lt,.6)+P('M126 70 v-8 M145 103 l7 4 M107 103 l-7 4',Lt,.65)+teeth+
 '<animateTransform attributeName="transform" type="rotate" from="0 126 92" to="360 126 92" dur="2.8s" repeatCount="indefinite"/></g>'+
 '<rect x="42" y="104" width="150" height="28" fill="#fbf8f2" class="fade" style="--i:.2"/>'+P('M42 104 h150 v28 h-150z',O,.2)+P('M24 132 h196 M40 132 v28 M204 132 v28',L,0)+
 '<g>'+P('M196 116 q6 -12 12 -4 M206 124 q8 -8 10 2',Lt,1.1)+'<animate attributeName="opacity" values="1;.2;1" dur=".9s" repeatCount="indefinite"/></g>'+P('M52 92 h20 l-6 -5 M72 92 l-6 5',Lt,1.2))
install_=(P('M30 30 v130 M30 160 h190',L,0)+''.join(P('M30 %d l-8 8'%y,Lt,.1) for y in range(38,160,14))+P('M60 70 h120 v80 h-120z M120 70 v80 M112 104 v14 M128 104 v14',L,.4)+
 P('M60 52 h120 v12 h-120z',O,.8)+P('M106 54 h28 v8 h-28z',O,1)+P('M116 54 v8 M124 54 v8',O,1.05)+
 '<circle cx="120" cy="58" r="2.6" class="fade" style="--i:1.1" fill="%s"><animate attributeName="cx" values="120;111;128;120;120" keyTimes="0;.3;.6;.8;1" dur="3.6s" repeatCount="indefinite"/></circle>'%OAKD+
 P('M196 70 v80 M192 70 h8 M192 150 h8',Lt,1.2))
handover_=(P('M60 26 h96 v134 h-96z',L,0)+P('M68 34 h80 v118 h-80z',Lt,.2)+P('M140 92 h8',L,.4)+P('M30 160 h180',Lt,.5)+
 '<g>'+P('M180 58 m-10 0 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0',O,.7)+P('M180 68 v44 M180 100 h7 M180 108 h5',O,.9)+P('M188 64 L199 84',Lt,1)+
 P('M196 80 h40 v22 h-40z',L,1.1)+'<circle cx="202" cy="91" r="1.8" class="fade" style="--i:1.2" stroke="%s"/>'%NAVY+
 '<text x="220" y="94.5" class="st-tag fade" style="--i:1.3">Yours</text>'+
 '<animateTransform attributeName="transform" type="rotate" values="-5 180 48;5 180 48;-5 180 48" dur="3.4s" %s/></g>'%SM)
for k,v in [('measure',measure_),('design',design_),('make',make_),('install',install_),('handover',handover_)]: A['icon_'+k]=wrap(v)

# ---------- 4. the Tidel Park reception as a blueprint, traced over the photograph ----------
INK='#f5f0e8'; OAKL='#d8b48a'
c=T.c
def poly(pts,fill,i,op=1): return '<polygon class="fade" style="--i:%s" points="%s" fill="%s" fill-opacity="%s"/>'%(i,' '.join('%.1f,%.1f'%p for p in pts),fill,op)
t=['<defs><pattern id="bpg" width="40" height="40" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="40" y2="0" stroke="#fff" stroke-opacity=".07"/><line x1="0" y1="0" x2="0" y2="40" stroke="#fff" stroke-opacity=".07"/></pattern>'
   '<pattern id="bpG" width="200" height="200" patternUnits="userSpaceOnUse"><line x1="0" y1="0" x2="200" y2="0" stroke="#fff" stroke-opacity=".1"/><line x1="0" y1="0" x2="0" y2="200" stroke="#fff" stroke-opacity=".1"/></pattern>'
   '<clipPath id="bpside"><polygon points="%s"/></clipPath></defs>'%' '.join('%.1f,%.1f'%p for p in [c(1207,140),c(1352,127),c(1352,810),c(1210,905)]),
   '<rect width="1360" height="906" fill="#0a2550"/><rect width="1360" height="906" fill="url(#bpg)"/><rect width="1360" height="906" fill="url(#bpG)"/>']
def lines(g,i0,w,op=1,col=INK):
    return ''.join('<path class="dr" pathLength="1" style="--i:%.2f" d="%s" stroke="%s" stroke-width="%s"%s/>'%(i0+k*.25,T.d(pl),col,w,' stroke-opacity="%s"'%op if op<1 else '') for k,pl in enumerate(g))
G=dict(T.GROUPS)
room=[pl for pl in G['room'] if pl[0] not in ((128,560),(160,566),(80,880),(700,906),(1360,820))]
t.append(lines(room,0,1.1,.6)); t.append(lines(G['wall'],2.4,1.7))
t.append(''.join('<path class="dr" pathLength="1" style="--i:%.2f" d="M%d %d l-3 10 h10 z" stroke="%s" stroke-width="1.2"/>'%(4+k*.2,x,y,INK) for k,(x,y) in enumerate([(617,281),(680,274),(751,266),(828,258)])))
# solid faces so lines behind the counter are hidden, then the counter itself
t.append(poly([c(128,262),c(150,248),c(592,268),c(592,125),c(700,100),c(1352,127),c(1352,810),c(1210,905),c(133,700)],'#0a2550',4.6))
t.append(poly([c(128,262),c(592,292),c(592,125),c(1207,140),c(1210,905),c(133,700)],'#123468',4.8,.55))
t.append('<g clip-path="url(#bpside)" class="fade" style="--i:6.4">'+''.join('<line x1="%d" y1="440" x2="%d" y2="740" stroke="%s" stroke-opacity=".45"/>'%(x,x-90,INK) for x in range(850,1000,9))+'</g>')
t.append(lines(G['desk'],4.8,2.4)); t.append(poly([c(624,108),c(1140,125),c(1143,547),c(624,490)],INK,7.4,.14)); t.append(lines(G['panel'],7.4,2.2,1,OAKL)); t.append(lines(G['card'],8.4,1.2))
# callouts and title block (hidden on phones)
def call(x,y,tx,ty,label,i,anchor='start'):
    return '<g class="fade bp-t" style="--i:%s"><circle cx="%d" cy="%d" r="3.5" fill="%s"/><polyline points="%d,%d %d,%d %d,%d" stroke="%s" stroke-opacity=".8"/><text x="%d" y="%d" text-anchor="%s" class="bp-lab">%s</text></g>'%(i,x,y,OAKL,x,y,tx,ty,tx+(26 if anchor=='start' else -26),ty,OAKL,tx+(32 if anchor=='start' else -32),ty+6,anchor,label)
t.append(call(960,330,1100,150,'Backlit brand wall',9))
t.append(call(735,520,700,790,'White front panel',9.4,'end'))
t.append(call(560,600,520,745,'Reception counter',9.8,'end'))
t.append(call(425,400,300,170,'Glass entry door',10.2,'end'))
t.append('<g class="fade bp-t" style="--i:10.6"><rect x="1010" y="716" width="330" height="92" stroke="%s" stroke-width="1.4" fill="#0a2550"/><line x1="1010" y1="762" x2="1340" y2="762" stroke="%s" stroke-opacity=".6"/><text x="1026" y="747" class="bp-tt">Reception, Intelizign</text><text x="1026" y="786" class="bp-ts">Tidel Park, Chennai. View from the entry.</text><text x="1026" y="801" class="bp-ts">Loungecube Interiors LLP. Not to scale.</text></g>'%(INK,INK))
A['trace']='<svg class="db__lines" viewBox="0 0 1360 906" preserveAspectRatio="xMidYMid slice" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+''.join(t)+'</svg>'

# ---------- 5. the shaving ----------
cl=[(600-k*6.5,318) for k in range(41)]
for k in range(1,201):
    tt=k/200; a_=math.pi/2+tt*1.75*2*math.pi; r=82*(1-.82*tt); cl.append((340+r*math.cos(a_)*1.15,236+r*math.sin(a_)))
def nrm(i):
    a_=cl[max(i-1,0)]; b=cl[min(i+1,len(cl)-1)]; dx,dy=b[0]-a_[0],b[1]-a_[1]; l=math.hypot(dx,dy) or 1; return -dy/l,dx/l
top=[];bot=[]
for i,p in enumerate(cl):
    w=11*(1-.55*i/len(cl)); nx,ny=nrm(i); top.append((p[0]+nx*w,p[1]+ny*w)); bot.append((p[0]-nx*w,p[1]-ny*w))
s5='<path class="dr fillin" pathLength="1" style="--i:0" d="M%sZ" stroke="%s" stroke-width="1.4" fill="#ead8b8"/>'%(' L'.join('%.1f %.1f'%q for q in top+bot[::-1]),OAKD)
for f_ in (.33,.66):
    pts=[(a_[0]+(b[0]-a_[0])*f_,a_[1]+(b[1]-a_[1])*f_) for a_,b in zip(top,bot)]
    s5+='<path class="dr" pathLength="1" style="--i:%s" d="M%s" stroke="%s" stroke-opacity=".5" stroke-width=".8"/>'%(.4+f_,' L'.join('%.1f %.1f'%q for q in pts),OAKD)
s5+=P('M300 330 H620 V362 H300 Z',L,1)+''.join(P('M306 %d C380 %d 460 %d 614 %d'%(y,y-3,y+3,y),'stroke="%s" stroke-width=".8" stroke-opacity=".6"'%OAKD,1.2) for y in (340,350))+P('M612 300 L640 300 L650 330 L606 330 Z',L,1.3)
A['shaving']='<svg viewBox="200 120 470 260" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+s5+'</svg>'
A.pop('rings');A.pop('studio')   # removed from the site at Namazi's request, 11 Dec
json.dump(A,open('/home/claude/lci-site/gen/art.json','w'))
print({k:len(v) for k,v in A.items()})
