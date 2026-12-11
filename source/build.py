import base64, json, re, os, sys
B='build'; R='src/riaz'
L=R+'/02 Logos - rebuilt 3 Dec 2026/Loungecube Interiors/'
I=R+'/06 Brand kit - Loungecube/Illustrations/'
def b64(p,mime): return 'data:%s;base64,%s'%(mime,base64.b64encode(open(p,'rb').read()).decode())
def svgfile(p):
    s=open(p).read()
    s=re.sub(r'<svg width="\d+" ','<svg ',s,1)
    return s
html=open('site/index.html').read()
app=open('site/app.js').read()
# fonts
ff=''
for fam,f,w,st in [('Cinzel','Cinzel-Variable','400 900','normal'),('Crimson Text','CrimsonText-Regular','400','normal'),('Crimson Text','CrimsonText-Italic','400','italic'),('Inter','Inter-Variable','100 900','normal')]:
    ff+="@font-face{font-family:'%s';src:url(%s) format('woff2');font-weight:%s;font-style:%s;font-display:swap}\n"%(fam,b64(f'{B}/fonts/{f}.woff2','font/woff2'),w,st)
html=html.replace('/*FONTS*/',ff)
rep={'{{FAVICON_SVG}}':b64(L+'Favicon/favicon.svg','image/svg+xml'),'{{FAVICON_32}}':b64(L+'Favicon/favicon-32x32.png','image/png'),
 '{{APPLE_TOUCH}}':b64(L+'Favicon/apple-touch-icon.png','image/png'),'{{LOGO_MONO}}':b64(L+'SVG/loungecube-monogram-full-colour.svg','image/svg+xml'),
 '{{LOGO_H}}':b64(L+'SVG/loungecube-horizontal-full-colour.svg','image/svg+xml'),'{{LOGO_H_REV}}':b64(L+'SVG/loungecube-horizontal-reverse.svg','image/svg+xml'),
 '{{LOGO_S_REV}}':b64(L+'SVG/loungecube-stacked-reverse.svg','image/svg+xml')}
for k,v in rep.items(): html=html.replace(k,v)
libs=''
for f in ['node_modules/gsap/dist/gsap.min.js','node_modules/gsap/dist/ScrollTrigger.min.js','node_modules/gsap/dist/SplitText.min.js','node_modules/lenis/dist/lenis.min.js']:
    js=open(f).read(); js=re.sub(r'//# sourceMappingURL=.*','',js)
    libs+='<script>'+js.replace('</script','<\\/script')+'</script>\n'
html=html.replace('<!--LIBS-->',libs)
meta=json.load(open(f'{B}/img/meta.json'))
used=set(re.findall(r"'([a-z0-9_]+)'",app))|{'hero1','hero2','hero3','sig_cut','sig_press','sig_edge','c13','t02','e35','c01','t21'}
IMG={k:b64(f'{B}/img/{k}.webp','image/webp') for k in meta if k in used}
SVG={'grain':svgfile(I+'grain-rings.svg')}
for n in ['measure','design','make','install','handover']: SVG['icon_'+n]=svgfile(I+f'process-icon-{n}.svg')
q=svgfile(I+'quill-swash.svg').replace('#05193A','#ffffff').replace('#fbf8f2','#12264a')
SVG['quill_rev']=q
for n in ['wardrobe-drawn-to-measure','panel-anatomy','elevation-home','elevation-workplace']: SVG[n.replace('-','_')]=svgfile(I+n+'.svg')
SVG.update(json.load(open('gen/contours.json')));SVG.update(json.load(open('gen/plank.json')));SVG.update(json.load(open('gen/art.json')))
data='var IMG='+json.dumps(IMG)+';\nvar META='+json.dumps({k:meta[k] for k in IMG})+';\nvar SVG='+json.dumps(SVG)+';'
WEB=len(sys.argv)>1 and sys.argv[1]=='web'
if WEB:
    import shutil
    O='dist-web'; shutil.rmtree(O,ignore_errors=True); os.makedirs(O+'/assets/img'); os.makedirs(O+'/assets/fonts'); os.makedirs(O+'/assets/js')
    for k in IMG: shutil.copy(f'{B}/img/{k}.webp',f'{O}/assets/img/{k}.webp')
    IMG={k:f'assets/img/{k}.webp' for k in IMG}
    data='var IMG='+json.dumps(IMG)+';\nvar META='+json.dumps({k:meta[k] for k in IMG})+';\nvar SVG='+json.dumps(SVG)+';'
    # fonts as files
    for f in os.listdir(f'{B}/fonts'): shutil.copy(f'{B}/fonts/{f}',f'{O}/assets/fonts/{f}')
    html=re.sub(r"url\(data:font/woff2;base64,[^)]*\)",lambda m:m.group(0),html)
    ffw=''
    for fam,f,w,st in [('Cinzel','Cinzel-Variable','400 900','normal'),('Crimson Text','CrimsonText-Regular','400','normal'),('Crimson Text','CrimsonText-Italic','400','italic'),('Inter','Inter-Variable','100 900','normal')]:
        ffw+="@font-face{font-family:'%s';src:url(assets/fonts/%s.woff2) format('woff2');font-weight:%s;font-style:%s;font-display:swap}\n"%(fam,f,w,st)
    html=html.replace(ff,ffw)
    html=html.replace('<style>','<link rel="preload" href="assets/fonts/Cinzel-Variable.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="preload" href="assets/img/hero1.webp" as="image" fetchpriority="high">\n<style>',1)
    # libs as files
    lib_js=''.join(re.findall(r'<script>(.*?)</script>\n',libs,flags=re.S))
    open(f'{O}/assets/js/vendor.js','w').write(lib_js.replace('<\\/script','</script'))
    html=html.replace(libs,'')
    open(f'{O}/assets/js/app.js','w').write(data+'\n'+app)
    import hashlib
    hv=hashlib.md5(open(f'{O}/assets/js/vendor.js','rb').read()).hexdigest()[:8]; ha=hashlib.md5(open(f'{O}/assets/js/app.js','rb').read()).hexdigest()[:8]
    html=html.replace('<script>\n/*DATA*/\n</script>\n<script>\n/*APP*/\n</script>','<script>(function(){function L(s,cb){var e=document.createElement("script");e.src=s;e.onload=cb;document.body.appendChild(e)}function go(){L("assets/js/vendor.js?v='+hv+'",function(){L("assets/js/app.js?v='+ha+'")})}if(document.readyState==="complete")go();else addEventListener("load",go)})()</script>')
    # logos/favicons to files
    import base64 as _b
    def dump(uri,name):
        mime,b=uri[5:].split(';base64,'); p=f'assets/{name}'; open(f'{O}/{p}','wb').write(_b.b64decode(b)); return p
    for k,name in [('{{FAVICON_SVG}}','favicon.svg'),('{{FAVICON_32}}','favicon-32.png'),('{{APPLE_TOUCH}}','apple-touch-icon.png'),('{{LOGO_MONO}}','logo-monogram.svg'),('{{LOGO_H}}','logo-horizontal.svg'),('{{LOGO_H_REV}}','logo-horizontal-reverse.svg'),('{{LOGO_S_REV}}','logo-stacked-reverse.svg')]:
        html=html.replace(rep[k],dump(rep[k],name))
    open(f'{O}/index.html','w').write(html)
    open(f'{O}/robots.txt','w').write('User-agent: *\nAllow: /\nSitemap: https://loungecubeint.com/sitemap.xml\n')
    open(f'{O}/sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://loungecubeint.com/</loc></url></urlset>\n')
    tot=sum(os.path.getsize(os.path.join(r,f)) for r,_,fs in os.walk(O) for f in fs)
    print('web build',O,round(os.path.getsize(O+'/index.html')/1e3),'KB html,',round(tot/1e6,2),'MB total'); sys.exit()
html=html.replace('/*DATA*/',data).replace('/*APP*/',app)
out=sys.argv[1] if len(sys.argv)>1 else 'dist/loungecube-website-v1.html'
os.makedirs(os.path.dirname(out),exist_ok=True); open(out,'w').write(html)
print(out, round(len(html)/1e6,2),'MB', len(IMG),'images')
