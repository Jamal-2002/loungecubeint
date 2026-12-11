
(function(){
'use strict';
var d=document, root=d.documentElement;
root.classList.add('js');
var RM=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var FINE=window.matchMedia('(hover: hover) and (pointer: fine)').matches;
var MOBILE=function(){return window.innerWidth<=900};
var hasGSAP=!!window.gsap;
if(hasGSAP){gsap.registerPlugin(ScrollTrigger);if(window.SplitText)gsap.registerPlugin(SplitText);}
var EXPO='expo.out', IO='expo.inOut';
var OUT='cubic-bezier(.23,1,.32,1)', INOUT='cubic-bezier(.77,0,.175,1)';
if(hasGSAP&&window.CustomEase){}
var EOUT='power3.out', EIO='power3.inOut';

/* ---------------- content ---------------- */
var PHONE='+918939893788';
var WA_TEXT='Hi Loungecube, I found you on your website. I would like to talk about my space.';
var WA_PORT='Hi Loungecube, I found you on your website. Please send me your portfolio.';
function waLink(t){return 'https://wa.me/918939893788?text='+encodeURIComponent(t||WA_TEXT)}

var PROJECTS=[
 {slug:'intelizign',name:'Intelizign',type:'IT & engineering office',place:'Tidel Park, Chennai',short:'IT office, Tidel Park',year:'2024',cat:'Workplace',img:'t02'},
 {slug:'christina',name:'Residence in Thiruvanmiyur',type:'Apartment interiors',place:'Chennai',short:'Apartment interiors, Chennai',year:'2025',cat:'Residential',img:'c09'},
 {slug:'ecr',name:'Residence on ECR',type:'Home interiors',place:'ECR, Chennai',short:'Home interiors, East Coast Road',year:'2024',cat:'Residential',img:'e35'}
];

function img(k,alt,o){o=o||{};var m=META[k]||[1600,1000];
 return '<img src="'+IMG[k]+'" alt="'+(alt||'')+'" width="'+m[0]+'" height="'+m[1]+'"'+(o.eager?' fetchpriority="high"':' loading="lazy"')+' decoding="async"'+(o.cls?' class="'+o.cls+'"':'')+'>'}
function dim(label,o){o=o||{};return '<div class="dim"'+(o.draw===false?'':' data-draw')+'><i></i><b></b>'+(label?'<span>'+label+'</span><b></b>':'')+'<i></i>'+(o.dot?'<em class="dot"></em>':'')+'</div>'}

/* stacked project cards: each card pins and the next slides over it */
function stackCards(){
 var C=[
  {p:PROJECTS[0],ims:[['t02','Reception and brand wall, Intelizign, Tidel Park']],line:'An IT and engineering office at Tidel Park, 2024'},
  {p:PROJECTS[1],ims:[['c09','Wardrobes in marble-effect laminate, Residence in Thiruvanmiyur']],line:'Apartment interiors, ready to move in, 2025'},
  {p:PROJECTS[2],ims:[['e35','Living room with moulded wall panels, Residence on ECR'],['e21','Panelled headwall with brass sconces, Residence on ECR']],line:'Home interiors on the East Coast Road, 2024'}
 ];
 return C.map(function(c,i){
  return '<a class="scard'+(c.ims.length>1?' scard--pair':'')+'" href="#/project/'+c.p.slug+'" data-dark style="z-index:'+(i+1)+'">'+
   '<div class="scard__img">'+c.ims.map(function(m){return img(m[0],m[1])}).join('')+'</div><div class="scard__shade" aria-hidden="true"></div>'+
   '<div class="scard__t"><div><h3 class="display">'+c.p.name+'</h3><p>'+c.line+'</p></div><span class="scard__go">See the project</span></div></a>';
 }).join('');
}
/* ---------------- HOME ---------------- */
function home(){
 var reasons=[
  ['01','Our own workshop','Panels are cut, pressed and edge-banded on our own machines. Nothing goes out to a vendor’s queue.'],
  ['02','One team, start to finish','The people who measure your room are the people who make and fit it. One point of contact throughout.'],
  ['03','Made to the room','Full-height wardrobes, lofts that use the last centimetre, desks sized to your floor plate.']
 ];
 var steps=[
  ['measure','01','Measure','We visit the site and take every measurement ourselves.'],
  ['design','02','Design','Layouts, finishes and drawings, agreed with you before anything is cut.'],
  ['make','03','Make','Panels are cut, edge-banded and finished in our own workshop.'],
  ['install','04','Install','Our team fits every unit on site, square and level.'],
  ['handover','05','Handover','A final walk-through together, then the space is yours.']
 ];
 var sig=[
  ['Cut','Felder K 700 S','An Austrian sliding-table panel saw with a digital fence. Every board is cut square and to exact size.','sig_cut','Felder K 700 S panel saw in the Loungecube workshop'],
  ['Press','Jai Modula J-50T','A 50-tonne hydraulic cold press. Laminate and veneer are bonded flat and evenly across the whole board.','sig_press','Jai Modula J-50T cold press in the Loungecube workshop'],
  ['Edge','KDT KE 665','A touchscreen automatic edge bander. Every exposed edge is sealed and trimmed by machine, so it stays clean.','sig_edge','KDT KE 665 edge bander in the Loungecube workshop']
 ];
 var res=['Modular kitchens','Wardrobes & lofts','TV units & feature walls','Wall panelling & fluted panels','False ceilings & cove lighting','Partitions & room dividers','Study, vanity & crockery units','Doors & shoe cabinets'];
 var wp=['Reception & brand walls','Open-plan workstations','Leadership cabins','Conference & boardrooms','Meeting & huddle rooms','Glass & aluminium partitions','Storage & pantry units','Turnkey office fit-outs'];
 var heroImgs=[['hero1','Residence on ECR','Panelled bedroom headwall'],['hero2','Intelizign, Tidel Park','Reception and brand wall'],['hero3','Residence in Thiruvanmiyur','Wardrobe and study wall']];

 return ''+
 '<section class="hero" data-hero>'+
  '<div class="contour contour--hero" aria-hidden="true">'+SVG.flowA+'</div>'+
  '<div class="wrap">'+
   '<div class="hero__copy">'+
    '<h1 class="display d-hero" data-split>Interiors<br>&amp; Woodwork</h1>'+
    '<p class="statement" data-split>We design spaces, then we make them.</p>'+
    '<p class="lead" data-fade>Loungecube Interiors designs and builds interiors for homes and workplaces across Chennai. Every panel is cut, pressed and edge-banded on machines in our own workshop.</p>'+
    '<div class="hero__ctas" data-fade><a class="btn" href="#/contact">Book a site visit</a><a class="ulink js-wa" href="#">WhatsApp us</a></div>'+
    '<p class="hero__note" data-fade>Building in Chennai since 2019. Studio in Chrompet.</p>'+
   '</div>'+
   '<div class="hero__visual">'+
    '<div class="hero__vdim" aria-hidden="true"><i></i><b></b><span>Height</span><b></b><i></i></div>'+
    '<div class="arch">'+
     '<div class="arch__trace" data-draw aria-hidden="true"></div>'+
     '<div class="arch__ph" id="heroArch"><div class="arch__inner">'+heroImgs.map(function(h,i){return img(h[0],h[1]+', '+h[2],{eager:i===0,cls:i===0?'on':''})}).join('')+'</div></div>'+
    '</div>'+
    '<div class="hero__hdim">'+dim('Width')+'</div>'+
    '<div class="hero__cap"><span class="meta" id="heroCapA">'+heroImgs[0][1]+'</span><span class="meta" id="heroCapB">'+heroImgs[0][2]+'</span></div>'+
   '</div>'+
  '</div>'+
  '<div class="hero__scroll" aria-hidden="true"><span class="ln"></span><span class="meta">Scroll</span></div>'+
 '</section>'+

 '<section class="sec work" id="work">'+
  '<div class="contour contour--work" aria-hidden="true">'+SVG.flowB+'</div>'+
  '<div class="wrap" style="position:relative;z-index:1">'+
   '<div class="sec-head"><div class="sec-head__row"><h2 class="display d-h1" data-split>Built work</h2>'+dim('')+'</div><p class="lead" style="margin-top:18px">An IT office at Tidel Park and two homes, one in Thiruvanmiyur and one on the East Coast Road. Every panel in them came off our own machines.</p></div>'+
  '</div>'+
 '</section>'+
 '<div class="stack" id="stack">'+stackCards()+'</div>'+
 '<div class="wrap stack__more"><a class="ulink" href="#/projects">All projects</a></div>'+

'<section class="sig theme-navy" data-dark id="sig" aria-label="Inside our workshop">'+
  '<div class="sig__pin">'+
   '<button class="sig__skip" type="button" id="sigSkip">Skip the workshop ↓</button>'+
   '<div class="sig__grid">'+
    '<div class="sig__copy">'+
     ''+
     '<h2 class="sr">Cut, press, edge: three machines in our workshop</h2>'+
     '<div class="sig__words" aria-hidden="true">'+sig.map(function(s,i){return '<p class="sig__word" data-i="'+i+'">'+s[0]+'</p>'}).join('')+'</div>'+
     '<div class="sig__stack">'+sig.map(function(s,i){return '<div class="sig__item" data-i="'+i+'"><h3 class="d-label">'+s[1]+'</h3><p class="small" style="color:#e9e3d8">'+s[2]+'</p></div>'}).join('')+'</div>'+
     '<div class="sig__count"><span id="sigN">01</span> / 03</div>'+
     '<a class="ulink sig__link" href="#/workshop" style="color:#fff;margin-top:22px">Inside our workshop</a>'+
     '<div class="sig__mobile">'+sig.map(function(s){return '<div class="sig__mcard"><div class="ph" data-reveal>'+img(s[3],s[4])+'</div><span class="note">'+s[1]+'</span><p class="sig__mword">'+s[0]+'</p><p class="small" style="color:#e9e3d8">'+s[2]+'</p></div>'}).join('')+'</div>'+
    '</div>'+
    '<div class="sig__frame">'+sig.map(function(s,i){return '<div class="ph" data-i="'+i+'">'+img(s[3],s[4])+'</div>'}).join('')+'</div>'+
   '</div>'+
   '<div class="sig__final" aria-hidden="true">'+img('c13','')+'<div class="sig__final-card"><p class="display d-h2">Then it comes home.</p><p class="small" style="margin:10px 0 0">The panel that reaches your room is the panel we cut, pressed and edged ourselves.</p></div></div>'+
   '<div class="sig__progress" aria-hidden="true"><div class="sig__track"><div class="sig__fill"></div></div><div class="sig__ticks"><span class="on">Cut</span><span>Press</span><span>Edge</span><span>Your room</span></div></div>'+
  '</div>'+
 '</section>'+

 '<section class="sec" id="process">'+
  '<div class="contour contour--process" aria-hidden="true">'+SVG.flowC+'</div>'+
  '<div class="wrap">'+
   '<div class="sec-head"><h2 class="display d-h1" data-split>Floor plan to front door</h2></div>'+
   '<div class="process">'+
    '<div class="process__line" aria-hidden="true">'+dim('',{draw:false})+'</div>'+
    steps.map(function(s){return '<div class="step" data-fade><div class="step__ic art" aria-hidden="true">'+SVG['icon_'+s[0]]+'</div><span class="num">'+s[1]+'</span><h3 class="d-label">'+s[2]+'</h3><p class="small" style="margin:0">'+s[3]+'</p></div>'}).join('')+
   '</div>'+
   '<div style="margin-top:44px" data-fade><a class="ulink" href="#/services">How we work</a></div>'+
  '</div>'+
 '</section>'+

 '<section class="sec" id="services" style="padding-top:0">'+
  '<div class="contour contour--knot" aria-hidden="true">'+SVG.knot+'</div>'+
  '<div class="wrap">'+
   '<div class="sec-head"><div class="sec-head__row"><h2 class="display d-h1" data-split>Homes &amp; workplaces</h2>'+dim('')+'</div></div>'+
   '<div class="svc">'+
    '<div><div class="ph svc__img ph--par" data-reveal>'+img('c01','Wardrobe and wood-panelled wall, Residence in Thiruvanmiyur')+'</div><h3 class="display d-h2" data-fade>Residential</h3><ul>'+res.map(function(x){return '<li data-fade>'+x+'</li>'}).join('')+'</ul></div>'+
    '<div><div class="ph svc__img ph--par" data-reveal>'+img('t21','Conference room with timber media wall, Intelizign')+'</div><h3 class="display d-h2" data-fade>Workplace</h3><ul>'+wp.map(function(x){return '<li data-fade>'+x+'</li>'}).join('')+'</ul></div>'+
   '</div>'+
   '<div style="margin-top:44px" data-fade><a class="ulink" href="#/services">All services</a></div>'+
  '</div>'+
 '</section>'+

 '<section class="sec band theme-navy" data-dark id="talk">'+
  '<div class="contour contour--navy" aria-hidden="true">'+SVG.flowA+'</div>'+
  '<div class="band__quill" aria-hidden="true">'+SVG.quill_rev+'</div>'+
  '<div class="wrap">'+
   '<div class="band__grid">'+
    '<div><h2 class="display d-h1" data-split style="color:#fff">Let’s build your space.</h2><p class="lead" data-fade style="margin-top:22px;color:#e9e3d8">Tell us about your home or office. We’ll visit, measure and talk it through with you, before anything is drawn or cut.</p>'+
     '<div class="band__ctas" data-fade><a class="btn js-wa" href="#">WhatsApp us</a><a class="btn btn--ghost" href="#/contact">Book a site visit</a></div><p data-fade style="margin-top:22px"><a class="ulink js-wa-port" href="#" style="color:#fff">Get our portfolio on WhatsApp</a></p></div>'+
    '<dl data-fade>'+
     '<div><dt>Phone</dt><dd><a href="tel:+918939893788">+91 89398 93788</a></dd></div>'+
     '<div><dt>Email</dt><dd><a href="mailto:rzahmed.lci@gmail.com">rzahmed.lci@gmail.com</a></dd></div>'+
     '<div><dt>Studio</dt><dd>No. 119, 1st Floor, Anna Salai, Nagalkeni,<br>Chrompet, Chennai 600 044</dd></div>'+
     
    '</dl>'+
   '</div>'+
  '</div>'+
 '</section>';
}

/* ---------------- PROJECT DATA ---------------- */
var PDATA={
 intelizign:{kicker:'Tidel Park, Chennai',statement:'Offices that work as hard as the people in them.',
  meta:[['Sector','IT & engineering office'],['Location','Tidel Park, Chennai'],['Completed','2024'],['Scope','Reception, cabins, conference rooms, open-plan floor, meeting rooms, partitions']],
  brief:'A complete office floor for a growing engineering-services company: a reception that carries the brand, private cabins for leadership, boardroom-grade conference rooms and open-plan seating for a large team.',
  approach:'Warm wood-grain panelling and a back-lit brand wall greet visitors at the entry. Across the floor, white desking with colour-coded screens in yellow, teal and blue gives every team zone its own identity. Frosted-band glass partitions keep meeting rooms bright while private.',
  hero:['t02'],alt:'Intelizign office, Tidel Park',
  gal:[['Leadership cabins','Quiet, private and finished in the reception’s warm palette.',['t14','t16','t26']],
       ['Conference rooms','Long-span tables, ergonomic seating and a timber media wall.',['t18','t21','t22']],
       ['The open floor','Row after row of workstations, each team zone in its own colour.',['t28','t35','t38','t40','t47']],
       ['Meeting rooms & partitions','Frosted-band glass: open to light, private when it matters.',['t42','t44','t45','t50','t53']]]},
 christina:{kicker:'Apartment interiors, Chennai',statement:'Homes made to measure, down to the last loft.',
  meta:[['Type','Apartment interiors'],['Location','Chennai'],['Completed','2025'],['Scope','Wardrobes, modular kitchen, TV unit, wall panelling, partitions, false ceiling']],
  brief:'Complete interior woodwork for a new apartment, delivered ready to move in: wardrobes in every bedroom, a modular kitchen and a living area that feels finished.',
  approach:'A restrained palette of high-gloss cream shutters, marble-effect laminate and warm walnut grain, repeated room to room so the home reads as one design. Wardrobes run to the ceiling with lofts above, framed by mirror and frosted-glass shutters.',
  hero:['c09'],alt:'Residence in Thiruvanmiyur, marble-effect wardrobes',
  gal:[['Wardrobes & studies','Full-height storage with mirror and frosted-glass shutters.',['c01','c02','c08','c12','c06','c14']],
       ['Living & kitchen','A fluted TV wall, a timber-and-glass divider, a high-gloss kitchen.',['c07','c16','c03','c05']]]},
 ecr:{kicker:'Home interiors, East Coast Road',statement:'Interiors that frame the heirlooms, not compete with them.',portrait:true,
  meta:[['Type','Home interiors'],['Location','ECR, Chennai'],['Completed','2024'],['Scope','Bedroom headwall, study, crockery unit, glass partition, wardrobes, media wall']],
  brief:'A family home with a classic sensibility: interiors that frame heirloom furniture and chandeliers instead of competing with them.',
  approach:'A softly European language of moulded wall panels, shaker-style shutters and brass accents, finished in warm white. A framed mirror-glass partition with a fluted base separates dining from living without closing either off.',
  hero:['e35','e36'],alt:'Residence on ECR, living room',
  gal:[['Bedroom & study','A panelled headwall with brass sconces; a study wall of shelving.',['e21','e26','e28','e11','e27','e13']],
       ['Dining & crockery','Glass-fronted crockery over a back-lit counter.',['e06','e17','e18','e20','e23']]]}
};
var ALT={t14:'Leadership cabin with timber-grain desk',t16:'Leadership cabin with lounge chairs',t26:'Cabin with glass partition',t18:'Conference room with timber panels',t21:'Conference room and media wall',t22:'Conference table, ergonomic seating',t28:'Open floor with yellow team screens',t35:'Rows of workstations',t38:'Teal team zone',t40:'Open-plan floor',t47:'Workstations along the glass corridor',t42:'Meeting room behind frosted-band glass',t44:'Corridor of glass partitions',t45:'Workstations beside meeting rooms',t50:'Blue team zone and partitions',t53:'Teal desking by the windows',
 c01:'Wardrobe with mirror shutter and walnut panelling',c02:'Wardrobe and study unit',c08:'Marble-effect wardrobe with mirror',c09:'Bedroom wardrobes in marble-effect laminate',c12:'Lofts running to the ceiling',c06:'Overhead lofts in high-gloss cream',c14:'Panelled wall and wardrobe',c07:'Fluted TV wall and console',c16:'Timber-and-glass divider',c03:'Glass divider between rooms',c05:'High-gloss modular kitchen',
 e21:'Panelled headwall with brass sconces',e26:'Bedroom with panelled wall and shelving',e28:'Headwall detail',e11:'Study wall of shelving',e27:'Study desk by the window',e13:'Shaker-style wardrobe doors',e06:'Dining with crockery unit',e17:'Crockery unit and back-lit counter',e18:'Mirror-glass partition and dining',e20:'Framed mirror-glass partition with fluted base',e23:'Dining room and glass-fronted crockery',e35:'Living room with moulded wall panels',e36:'Living room and chandelier'};

function galRows(keys,portrait){
 var rows=[],i=0,k=keys.slice();
 if(portrait){ var flip=k.length%2===0&&k.length%3===0?3:2; while(k.length){var n=k.length===4?2:(k.length===3?3:(k.length<=2?k.length:flip));rows.push(['p'+n,k.splice(0,n)]);flip=flip===2?3:2} }
 else { var pat=[1,2]; while(k.length){var n=pat[i%2];if(k.length===1)n=1;rows.push([String(n),k.splice(0,n)]);i++} }
 return rows;
}
function galHTML(g,portrait,gi){
 return '<div class="gal" data-gal="'+gi+'"><div class="gal__head"><h2 class="display d-h2" data-split>'+g[0]+'</h2><p class="statement-sm" data-fade>'+g[1]+'</p>'+dim('')+'</div><div class="gal__rows">'+
  galRows(g[2],portrait).map(function(r){return '<div class="gal__row gal__row--'+r[0]+'">'+r[1].map(function(k){return '<button class="ph" data-reveal data-lb="'+k+'" aria-label="View larger: '+(ALT[k]||'')+'">'+img(k,ALT[k]||'')+'</button>'}).join('')+'</div>'}).join('')+'</div></div>';
}
function metaTbl(rows){return '<dl class="meta-tbl">'+rows.map(function(m){return '<div><dt>'+m[0]+'</dt><dd style="margin:0">'+m[1]+'</dd></div>'}).join('')+'</dl>'}

/* ---------------- PROJECTS INDEX ---------------- */
function projectsPage(){
 var groups=[['Workplace','01','Offices that work as hard as the people in them.','elevation_workplace'],['Residential','02','Homes made to measure, down to the last loft.','elevation_home']];
 return '<section class="phead"><div class="contour contour--phead" aria-hidden="true">'+SVG.flowC+'</div><div class="wrap"><div class="phead__grid"><div><h1 class="display d-hero" data-split>Built work</h1></div>'+
  '<div><p class="lead" data-fade>Real spaces, photographed after handover. The wardrobes, panelling, cabins and workstations in them were cut, pressed and edge-banded in our workshop.</p></div></div>'+dim('Homes &amp; workplaces')+'</div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap">'+
  '<div class="filters" role="group" aria-label="Filter projects" data-fade><button aria-pressed="true" data-f="All">All</button><button aria-pressed="false" data-f="Workplace">Workplace</button><button aria-pressed="false" data-f="Residential">Residential</button></div>'+
  groups.map(function(g){
   var list=PROJECTS.filter(function(p){return p.cat===g[0]});
   return '<div class="pgroup" data-cat="'+g[0]+'" style="margin-bottom:clamp(90px,11vw,150px)">'+
    '<div class="sec-head" style="margin-bottom:28px"><span class="note" data-fade>'+g[1]+', '+g[0]+'</span><p class="statement-sm" data-fade>'+g[2]+'</p></div>'+
    '<div class="divider-draw" aria-hidden="true">'+SVG[g[3]]+'</div>'+
    '<div class="pcards">'+list.map(function(p){var D=PDATA[p.slug];
     return '<article class="pcard"><a class="pcard__media" href="#/project/'+p.slug+'" aria-label="See the project: '+p.name+'"><div class="ph ph--par" data-reveal>'+img(p.img,p.name)+'</div></a>'+
      '<div class="pcard__info"><span class="note" data-fade>'+D.kicker+'</span><h2 class="display d-h1" data-split>'+p.name+'</h2>'+
      '<div data-fade>'+metaTbl(D.meta.slice(0,3))+'</div><a class="ulink" data-fade href="#/project/'+p.slug+'">See the project</a></div></article>'}).join('')+'</div></div>';
  }).join('')+
  '</div></section>'+ctaBand('Planning something similar?','Tell us about your space. We’ll visit, measure and talk it through before anything is drawn or cut.');
}
function ctaBand(title,text){
 return '<section class="sec band theme-navy" data-dark><div class="contour contour--navy" aria-hidden="true">'+SVG.flowB+'</div><div class="band__quill" aria-hidden="true">'+SVG.quill_rev+'</div><div class="wrap"><div class="band__grid"><div><h2 class="display d-h1" data-split style="color:#fff">'+title+'</h2><p class="lead" data-fade style="margin-top:22px;color:#e9e3d8">'+text+'</p><div class="band__ctas" data-fade><a class="btn js-wa" href="#">WhatsApp us</a><a class="btn btn--ghost" href="#/contact">Book a site visit</a></div><p data-fade style="margin-top:22px"><a class="ulink js-wa-port" href="#" style="color:#fff">Get our portfolio on WhatsApp</a></p></div>'+
 '<dl data-fade><div><dt>Phone</dt><dd><a href="tel:+918939893788">+91 89398 93788</a></dd></div><div><dt>Email</dt><dd><a href="mailto:rzahmed.lci@gmail.com">rzahmed.lci@gmail.com</a></dd></div><div><dt>Studio</dt><dd>No. 119, 1st Floor, Anna Salai, Nagalkeni,<br>Chrompet, Chennai 600 044</dd></div></dl></div></div></section>';
}

/* ---------------- SINGLE PROJECT ---------------- */
function projectPage(slug){
 var p=PROJECTS.filter(function(x){return x.slug===slug})[0]; if(!p)return notFound();
 var D=PDATA[slug], idx=PROJECTS.indexOf(p), nx=PROJECTS[(idx+1)%PROJECTS.length];
 var heroHTML=D.hero.length>1?'<div class="proj-hero__duo">'+D.hero.map(function(k,i){return '<button class="ph ph--par" data-reveal data-lb="'+k+'" aria-label="View larger: '+(ALT[k]||D.alt)+'">'+img(k,ALT[k]||D.alt,{eager:i===0})+'</button>'}).join('')+'</div>'
   :'<button class="ph ph--par" data-reveal data-lb="'+D.hero[0]+'" aria-label="View larger: '+D.alt+'" style="width:100%;aspect-ratio:16/8.6">'+img(D.hero[0],D.alt,{eager:true})+'</button>';
 if(slug==='intelizign')heroHTML='<div class="db art" id="db"><button class="db__ph" data-lb="t02" aria-label="View larger: '+D.alt+'">'+SVG.trace+img('t02',D.alt,{eager:true})+'</button><div class="db__bar"><span class="caption-serif">Drawn first, then built.</span><button class="ulink" type="button" id="dbBtn">See the drawing</button></div></div>';
 return '<article><section class="proj-hero"><div class="wrap">'+
  '<div class="proj-hero__title"><div><a class="ulink" href="#/projects" data-fade style="margin-bottom:28px">All projects</a><span class="note" data-fade style="margin-top:22px">'+D.kicker+'</span><h1 class="display d-hero" data-split>'+p.name+'</h1></div>'+
  '<div><p class="statement" data-split style="font-size:clamp(24px,2.4vw,34px)">'+D.statement+'</p></div></div>'+
  '<div class="proj-hero__img">'+heroHTML+'</div></div></section>'+
  '<section class="sec"><div class="wrap"><div class="proj-body"><div data-fade>'+metaTbl(D.meta)+'</div>'+
  '<div><div class="run" data-fade><span class="caption-serif">The brief</span><p class="lead">'+D.brief+'</p></div><div class="run" data-fade><span class="caption-serif">Our approach</span><p class="lead">'+D.approach+'</p></div>'+
  '<p class="small muted" data-fade>Every cabinet, shutter and panel in this project was cut, pressed and edge-banded in our own workshop. <a class="ulink" href="#/workshop" style="padding:0;font-size:11px">Inside our workshop</a></p></div></div>'+
  D.gal.map(function(g,i){return galHTML(g,!!D.portrait,i)}).join('')+
  '</div></section>'+
  '<a class="next" href="#/project/'+nx.slug+'"><div class="wrap next__grid"><div><span class="note">Next project</span><p class="display d-hero">'+nx.name+'</p><span class="caption-serif" style="display:block;margin-top:14px">'+nx.short+'</span></div><div class="arch"><div class="arch__trace" aria-hidden="true"></div><div class="arch__ph">'+img(nx.img,nx.name)+'</div></div></div></a>'+
  '</article>'+ctaBand('Planning something similar?','Tell us about your space. We’ll visit, measure and talk it through before anything is drawn or cut.');
}

/* ---------------- lightbox ---------------- */
var LB={list:[],i:0,last:null};
function lbWire(){
 var btns=Array.prototype.slice.call(d.querySelectorAll('[data-lb]'));LB.list=btns.map(function(b){return b.dataset.lb});
 btns.forEach(function(b,i){b.addEventListener('click',function(){LB.last=b;lbOpen(i)})});
}
function lbShow(){var k=LB.list[LB.i];var im=d.getElementById('lbImg');im.src=IMG[k];im.alt=ALT[k]||'';d.getElementById('lbCap').textContent=ALT[k]||'';d.getElementById('lbCount').textContent=String(LB.i+1).padStart(2,'0')+' / '+String(LB.list.length).padStart(2,'0');
 if(hasGSAP&&!RM)gsap.fromTo(im,{opacity:0,scale:.98},{opacity:1,scale:1,duration:.25,ease:EOUT})}
function lbOpen(i){LB.i=i;var lb=d.getElementById('lb');lb.classList.add('open');lbShow();if(lenis)lenis.stop();d.getElementById('lbClose').focus()}
function lbClose(){d.getElementById('lb').classList.remove('open');if(lenis)lenis.start();if(LB.last)LB.last.focus()}
d.getElementById('lbClose').addEventListener('click',lbClose);
d.getElementById('lbPrev').addEventListener('click',function(){LB.i=(LB.i-1+LB.list.length)%LB.list.length;lbShow()});
d.getElementById('lbNext').addEventListener('click',function(){LB.i=(LB.i+1)%LB.list.length;lbShow()});
d.addEventListener('keydown',function(e){if(!d.getElementById('lb').classList.contains('open'))return;if(e.key==='Escape')lbClose();if(e.key==='ArrowRight')d.getElementById('lbNext').click();if(e.key==='ArrowLeft')d.getElementById('lbPrev').click()});

/* ---------------- filters ---------------- */
function filtersWire(){
 var bs=d.querySelectorAll('.filters button');if(!bs.length)return;
 bs.forEach(function(b){b.addEventListener('click',function(){
  var f=b.dataset.f;bs.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
  var groups=d.querySelectorAll('.pgroup');
  var show=function(){groups.forEach(function(g){g.style.display=(f==='All'||g.dataset.cat===f)?'':'none'});if(hasGSAP){ScrollTrigger.refresh();if(!RM)gsap.fromTo('.pgroup:not([style*="none"])',{opacity:0,y:8},{opacity:1,y:0,duration:.3,ease:EOUT,stagger:.05})}};
  if(hasGSAP&&!RM)gsap.to(groups,{opacity:0,duration:.15,ease:'power2.out',onComplete:show});else show();
 })});
}

/* ---------------- WORKSHOP ---------------- */
function workshopPage(){
 var M=[
  ['01','Cut','Felder K 700 S','An Austrian sliding-table panel saw with a digital fence. Every board is cut square and to exact size.','Square, exact panels are what let doors close flush and shutters sit with even gaps.',[['ws_wide2','Felder K 700 S panel saw on the workshop floor',1],['ws_saw','Felder panel saw, front view'],['ws_saw2','Panel saw with dust extractors']]],
  ['02','Press','Jai Modula J-50T','A 50-tonne hydraulic cold press. Laminate and veneer are bonded flat and evenly across the whole board.','Even pressure across the whole board keeps laminate and veneer flat, without bubbles or lifted corners.',[['ws_press','Jai Modula J-50T cold press'],['ws_press2','Cold press maker\u2019s plate']]],
  ['03','Edge','KDT KE 665','A touchscreen automatic edge bander. Every exposed edge is sealed and trimmed by machine, so it stays clean.','A machine-sealed edge looks clean for longer and helps keep moisture out of the core board.',[['ws_ke','KDT KE 665 edge bander'],['ws_ctrl','Edge bander controls and tape reel'],['ws_full','Edge bander, full length'],['ws_tech','Inside the edge bander']]]
 ];
 return '<section class="phead"><div class="contour contour--phead" aria-hidden="true">'+SVG.flowC+'</div><div class="wrap"><div class="phead__grid"><div><h1 class="display d-hero" data-split>Where every panel is made</h1></div>'+
  '<div><p class="lead" data-fade>Every Loungecube interior passes through our own machines before it reaches your home or office. The panel that leaves our workshop is the panel we cut, pressed and edged ourselves.</p></div></div>'+dim('Cut, press, edge')+'</div></section>'+
  '<section><div class="wrap"><div class="ph ph--par ws-hero" data-reveal style="aspect-ratio:21/9">'+img('ws_wide','The Loungecube workshop with the Felder panel saw and dust extractors')+'</div></div></section>'+
  '<section class="sec"><div class="wrap">'+M.map(function(m){
   return '<div class="wsm"><div><span class="note" data-fade>'+m[0]+', '+m[2]+'</span><p class="wsm__word" data-split>'+m[1]+'</p><p class="lead" data-fade>'+m[3]+'</p>'+
    '<div data-fade style="margin-top:26px;padding-top:18px;border-top:1px solid var(--line)"><span class="caption-serif" style="color:var(--accent)">What it means for you</span><p class="small" style="margin:6px 0 0">'+m[4]+'</p></div></div>'+
    '<div class="wsm__imgs">'+m[5].map(function(x){return '<button class="ph'+(x[2]?' wide':'')+'" data-reveal data-lb="'+x[0]+'" aria-label="View larger: '+x[1]+'">'+img(x[0],x[1])+'</button>'}).join('')+'</div></div>';
  }).join('')+'</div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="anatomy"><div><h2 class="display d-h1" data-split>What goes into every panel</h2>'+
   '<p class="lead" data-fade style="margin-top:22px">A core board cut to size, a face finish pressed flat, a backing that balances it against warping, and an edge band sealed by machine. Four layers, all handled in-house.</p></div>'+
   '<div class="draw-svg" aria-label="Exploded drawing of a Loungecube panel: face finish, core board, back finish and edge band" role="img">'+SVG.panel_anatomy+'</div></div></div></section>'+
  ctaBand('See it being made.','Workshop visits are by appointment. Ask us when you book your site visit.');
}

/* ---------------- SERVICES ---------------- */
function servicesPage(){
 var res=['Modular kitchens','Wardrobes & lofts','TV units & feature walls','Wall panelling & fluted panels','False ceilings & cove lighting','Partitions & room dividers','Study, vanity & crockery units','Doors & shoe cabinets'];
 var wp=['Reception & brand walls','Open-plan workstations','Leadership cabins','Conference & boardrooms','Meeting & huddle rooms','Glass & aluminium partitions','Storage & pantry units','Turnkey office fit-outs'];
 var steps=[['measure','01','Measure','We visit the site and take every measurement ourselves. Nothing is designed from a guess.'],
  ['design','02','Design','Layouts, finishes and drawings, agreed with you before anything is cut.'],
  ['make','03','Make','Panels are cut, pressed and edge-banded in our own workshop.'],
  ['install','04','Install','Our team fits every unit on site, square and level.'],
  ['handover','05','Handover','A final walk-through together, then the space is yours.']];
 return '<section class="phead"><div class="contour contour--phead" aria-hidden="true">'+SVG.flowC+'</div><div class="wrap"><div class="phead__grid"><div><h1 class="display d-hero" data-split>What we build</h1></div>'+
  '<div><p class="lead" data-fade>Interiors and woodwork for homes and workplaces across Chennai: designed with you, made in our workshop, fitted by our own team.</p></div></div>'+dim('Homes &amp; workplaces')+'</div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="svc">'+
   '<div><div class="ph svc__img ph--par" data-reveal>'+img('c07','Fluted TV wall and console, Residence in Thiruvanmiyur')+'</div><h2 class="display d-h1" data-split style="margin-bottom:22px">Residential</h2><ul>'+res.map(function(x){return '<li data-fade>'+x+'</li>'}).join('')+'</ul></div>'+
   '<div><div class="ph svc__img ph--par" data-reveal>'+img('t14','Leadership cabin, Intelizign')+'</div><h2 class="display d-h1" data-split style="margin-bottom:22px">Workplace</h2><ul>'+wp.map(function(x){return '<li data-fade>'+x+'</li>'}).join('')+'</ul></div>'+
  '</div></div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><div class="sec-head__row"><h2 class="display d-h1" data-split>Five steps, one team</h2>'+dim('')+'</div></div>'+
   '<div class="srows">'+steps.map(function(s){return '<div class="srow" data-fade><div class="step__ic art" aria-hidden="true">'+SVG['icon_'+s[0]]+'</div><span class="reason__n">'+s[1]+'</span><h3 class="d-label">'+s[2]+'</h3><p class="small" style="margin:0">'+s[3]+'</p></div>'}).join('')+'</div>'+
  '</div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><div class="sec-head__row"><h2 class="display d-h1" data-split>Materials, up close</h2>'+dim('')+'</div><p class="lead" data-fade style="margin-top:14px">Every swatch below is cropped from a finished Loungecube project, not a catalogue.</p></div>'+
   '<div class="swatches">'+[['sw_marble','Marble-effect laminate'],['sw_walnut','Walnut fluted panelling'],['sw_fluted','Fluted panels'],['sw_gloss','High-gloss shutters'],['sw_oak','Oak wood-grain'],['sw_shaker','Moulded shaker shutters'],['sw_frost','Frosted-band glass'],['sw_flutebase','Painted fluted base']].map(function(x){return '<figure class="swatch" style="margin:0"><div class="ph" data-reveal>'+img(x[0],x[1])+'</div><p>'+x[1]+'</p></figure>'}).join('')+'</div>'+
  '</div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="intro"><div><h2 class="display d-h1" data-split>Before you ask</h2></div><div class="faq" data-fade>'+
   [['Do you only design, or do you also make the furniture?','Both. We design the space with you, then cut, press and edge-band the panels in our own workshop and fit them on site.'],
    ['Which areas do you work in?','We\u2019re based in Chrompet and work on homes and offices across Chennai.'],
    ['How does a project start?','With a site visit. We measure the space ourselves, listen to what you need, then share layouts and drawings to agree before anything is cut.'],
    ['Can you make just a kitchen or wardrobes?','Yes. Alongside full interiors, we take on woodwork-only projects such as modular kitchens, wardrobes and TV units.'],
    ['What finishes can I choose from?','High-gloss, marble-effect and wood-grain laminates, veneer, fluted panels, painted moulded shutters, and mirror or frosted glass. We go through the options with you during design.'],
    ['Do you also do civil, electrical or plumbing work?','That work is handled by our sister company. Tick the box on the contact form and we\u2019ll put you in touch.']].map(function(q){return '<details><summary>'+q[0]+'</summary><div class="ans"><p class="small" style="font-size:16px;margin:0">'+q[1]+'</p></div></details>'}).join('')+
  '</div></div></div></section>'+
  ctaBand('Not sure where to start?','Book a site visit. We\u2019ll measure, listen, and tell you what we\u2019d build.');
}

/* ---------------- ABOUT ---------------- */
function aboutPage(){
 return '<section class="phead"><div class="contour contour--phead" aria-hidden="true">'+SVG.flowC+'</div><div class="wrap"><div class="phead__grid"><div><h1 class="display d-hero" data-split>Since 2019</h1></div>'+
  '<div><p class="statement" data-split style="font-size:clamp(26px,2.8vw,40px)">Every piece starts as a drawing of your room.</p></div></div>'+dim('Chrompet, Chennai')+'</div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="intro">'+
   '<div class="intro__draw draw-svg" role="img" aria-label="Line drawing of a wardrobe with its width, height and depth marked" style="justify-self:start;max-width:420px">'+SVG.wardrobe_drawn_to_measure+'</div>'+
   '<div><p class="lead" data-fade>Loungecube Interiors LLP designs and builds interiors for homes and workplaces across Chennai. Every wardrobe, kitchen, panel and workstation we install is cut, edged and finished on machines in our own workshop.</p>'+
   '<p data-fade>That means one team is accountable from the first measurement to the final handover. We control the quality of every panel and the timeline of every installation, and nothing is passed down a chain of subcontractors. You get furniture made for your room, not adapted from a catalogue.</p>'+
   '<p data-fade>We set up in Chennai in 2019. The studio is in Chrompet, and the firm is led by Riaz Ahmed N.</p>'+
   '<div class="hero__ctas" data-fade style="margin-top:30px"><a class="btn" href="#/contact">Talk to us</a><a class="ulink" href="#/workshop">Inside our workshop</a></div></div>'+
  '</div></div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="facts">'+
   '<div data-fade><strong>2019</strong><span class="meta">Set up in Chennai</span></div>'+
   '<div data-fade><strong>3 machines</strong><span class="meta">Cut, press and edge, in-house</span></div>'+
   '<div data-fade><strong>1 team</strong><span class="meta">From measurement to handover</span></div>'+
  '</div></div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="rg">'+
   '<div><h2 class="display d-h1" data-split>A ring for every year</h2><p class="lead" data-fade style="margin-top:18px">Every year in the workshop adds a ring. The ones that mattered most are marked.</p>'+
   '<ol class="rg__list"><li><b>2019</b>Loungecube starts in Chrompet</li><li><b>2024</b>Intelizign, Tidel Park, and the Residence on ECR</li><li><b>2025</b>Residence in Thiruvanmiyur</li><li><b>2026</b>This ring is still growing</li></ol></div>'+
   '<div class="rg__art art" id="rgArt">'+SVG.rings+'</div>'+
  '</div></div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="intro"><div><h2 class="display d-h1" data-split>Why the drawings</h2></div>'+
   '<div><p class="lead" data-fade>We draw before we cut. Every project starts as a measured drawing: the width, the height, the depth, and which way every shutter opens. The line drawings on this site are the same kind we make for your room.</p></div></div>'+
   '<div class="divider-draw draw-svg" aria-hidden="true" style="margin:clamp(48px,6vw,80px) 0 0">'+SVG.elevation_home+'</div></div></section>'+
  ctaBand('Let\u2019s build your space.','Tell us about your home or office. We\u2019ll visit, measure and talk it through with you, before anything is drawn or cut.');
}

/* ---------------- CONTACT ---------------- */
function contactPage(){
 return '<section class="phead"><div class="contour contour--phead" aria-hidden="true">'+SVG.flowC+'</div><div class="wrap"><div class="phead__grid"><div><h1 class="display d-hero" data-split>Talk to us</h1></div>'+
  '<div><p class="statement" data-split style="font-size:clamp(26px,2.8vw,40px)">Let\u2019s build your space.</p></div></div>'+dim('Book a site visit')+'</div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="contact">'+
  '<form class="visit" id="enq" novalidate>'+
   '<p class="visit__intro">Fill in the gaps. It opens in WhatsApp or your email app, written and ready to send.</p>'+
   '<div class="visit__lines">'+
   '<p class="visit__s"><span class="w">My name is</span> <label><span class="sr">Your name</span><input class="fld fld--name" name="name" autocomplete="name" placeholder="your name" required></label><span class="pn">,</span> <span class="w">call me on</span> <label><span class="sr">Phone number</span><input class="fld fld--phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="phone number" required></label><span class="pn">.</span></p>'+
   '<p class="visit__s"><span class="w">I\u2019m planning</span> <label><span class="sr">Type of space</span><select class="fld" name="type"><option>an apartment</option><option>a house or villa</option><option>an office</option><option>a shop or restaurant</option><option>just woodwork</option></select></label> <span class="w">in</span> <label><span class="sr">Area of Chennai</span><input class="fld fld--area" name="loc" autocomplete="address-level2" placeholder="your area"></label><span class="pn">,</span> <span class="w">about</span> <label><span class="sr">Approximate size</span><select class="fld" name="area"><option>under 1,000 sq ft</option><option>1,000 to 2,000 sq ft</option><option>2,000 to 4,000 sq ft</option><option>over 4,000 sq ft</option><option>a size I\u2019ll confirm</option></select></label><span class="pn">.</span></p>'+
   '<p class="visit__s"><span class="w">I\u2019d like to start</span> <label><span class="sr">When to start</span><select class="fld" name="when"><option>within 3 months</option><option>in 3 to 6 months</option><option>later, just exploring</option></select></label><span class="pn">,</span> <span class="w">and my budget is</span> <label><span class="sr">Budget</span><select class="fld" name="budget"><option>open to discuss</option><option>under \u20b95 lakh</option><option>\u20b95 to 10 lakh</option><option>\u20b910 to 25 lakh</option><option>above \u20b925 lakh</option></select></label><span class="pn">.</span></p>'+
   '<p class="visit__s visit__s--check"><label class="tick"><input type="checkbox" name="civil" id="f-civil"><span class="tick__box" aria-hidden="true"></span><span>I\u2019ll also need civil, electrical or plumbing work.</span></label></p>'+
   '<p class="visit__s visit__s--msg"><label for="f-msg" class="w">Anything else?</label> <textarea class="fld fld--msg" id="f-msg" name="msg" rows="2" placeholder="what you would like us to build"></textarea></p>'+
   '</div>'+
   '<p class="err" id="f-err" role="alert"></p>'+
   '<div class="form__ctas"><button class="btn" type="submit" data-via="wa">Send on WhatsApp</button><button class="btn btn--ghost" type="submit" data-via="mail">Send by email</button></div>'+
   '<p class="form__note">Nothing you type is stored on this website. Or call <a href="tel:+918939893788">+91 89398 93788</a>.</p>'+
  '</form>'+
  '<div class="cinfo" data-fade><dl>'+
   '<div><dt>Talk to</dt><dd>Riaz Ahmed N</dd></div>'+
   '<div><dt>Phone</dt><dd><a href="tel:+918939893788">+91 89398 93788</a></dd></div>'+
   '<div><dt>WhatsApp</dt><dd><a class="js-wa" href="#">Message us on WhatsApp</a></dd></div>'+
   '<div><dt>Email</dt><dd><a href="mailto:rzahmed.lci@gmail.com">rzahmed.lci@gmail.com</a></dd></div>'+
   '<div><dt>Studio</dt><dd>No. 119, 1st Floor, Anna Salai, Nagalkeni,<br>Chrompet, Chennai 600 044<br><a href="https://www.google.com/maps/search/?api=1&amp;query=No.+119+Anna+Salai+Nagalkeni+Chrompet+Chennai+600044" target="_blank" rel="noopener">Open in Google Maps</a></dd></div>'+
   
  '</dl>'+
  '<h3 class="d-label" style="margin-top:44px">What happens next</h3><div class="nexts">'+[['01','We reply on WhatsApp or call you back.'],['02','We visit, measure and listen.'],['03','You get layouts and drawings to agree, before anything is cut.']].map(function(x){return '<div><span class="reason__n">'+x[0]+'</span><p class="small" style="margin:0">'+x[1]+'</p></div>'}).join('')+'</div>'+
  '<p style="margin-top:26px"><a class="ulink js-wa-port" href="#">Get our portfolio on WhatsApp</a></p>'+
  '</div>'+
  '</div></div></section>'+
  '<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><h2 class="display d-h1" data-split>Find the studio</h2></div>'+
   '<div class="smap art" id="smap"><div class="smap__cover">'+SVG.studio+'</div>'+
    '<div class="smap__card"><strong>Loungecube studio</strong><span>No. 119, 1st Floor, Anna Salai, Nagalkeni, Chrompet, Chennai 600 044</span></div>'+
    '<div class="smap__ctas"><button class="btn" type="button" id="smapBtn">Show the map</button><a class="btn btn--ghost" href="https://www.google.com/maps/search/?api=1&amp;query=No.+119+Anna+Salai+Nagalkeni+Chrompet+Chennai+600044" target="_blank" rel="noopener">Open in Google Maps</a></div>'+
   '</div></div></section>';
}
function formWire(){
 var f=d.getElementById('enq');if(!f)return;var via='wa';
 f.querySelectorAll('[data-via]').forEach(function(b){b.addEventListener('click',function(){via=b.dataset.via})});
 var msg=f.elements.msg;function grow(){msg.style.height='auto';msg.style.height=msg.scrollHeight+'px'}msg.addEventListener('input',grow);
 f.addEventListener('submit',function(e){
  e.preventDefault();var v=function(n){return (f.elements[n].value||'').trim()};var err=d.getElementById('f-err');
  [f.elements.name,f.elements.phone].forEach(function(x){x.removeAttribute('aria-invalid')});
  if(!v('name')){f.elements.name.setAttribute('aria-invalid','true');err.textContent='Add your name so we know who to ask for.';f.elements.name.focus();return}
  if(v('phone').replace(/\D/g,'').length<10){f.elements.phone.setAttribute('aria-invalid','true');err.textContent='That phone number looks short. Add all 10 digits so we can call you back.';f.elements.phone.focus();return}
  err.textContent='';
  var lines=['Hi Loungecube, I found you on your website and would like a site visit.','Name: '+v('name'),'Phone: '+v('phone'),'Space: '+v('type').replace(/^(an?|just) /,'')+(v('loc')?', '+v('loc'):''),'Size: '+v('area'),'Start: '+v('when'),'Budget: '+v('budget')];
  if(f.elements.civil.checked)lines.push('Also needs civil, electrical or plumbing work');if(v('msg'))lines.push('','Message: '+v('msg'));
  var t=lines.join('\n');
  if(via==='wa')window.open(waLink(t),'_blank','noopener');
  else location.href='mailto:rzahmed.lci@gmail.com?subject='+encodeURIComponent('Site visit enquiry from '+v('name'))+'&body='+encodeURIComponent(t);
 });
}
function notFound(){return '<section class="phead nf"><div class="contour contour--phead" aria-hidden="true">'+SVG.flowC+'</div><div class="wrap"><div class="nf__grid"><div class="nf__art art">'+SVG.shaving+'</div><div><h1 class="display d-hero">This page got planed away</h1><p class="lead" style="margin-top:18px">The link you followed doesn\u2019t lead anywhere any more. Everything else is still here.</p><div class="hero__ctas" style="margin-top:30px"><a class="btn" href="#/">Back to the home page</a><a class="ulink" href="#/projects">See our projects</a></div></div></div></div></section>'}

/* ---------------- holding page (next iteration) ---------------- */
var TITLES={projects:'Projects',workshop:'Workshop',services:'Services',about:'About',contact:'Contact',project:'Project'};
function holding(name,param){
 var p=name==='project'&&PROJECTS.filter(function(x){return x.slug===param})[0];
 var title=p?p.name:TITLES[name]||'Page';
 return '<section class="phead"><div class="contour contour--phead" aria-hidden="true">'+SVG.flowC+'</div><div class="wrap"><div class="phead__grid"><div><span class="note" data-fade>'+(p?p.short:'Loungecube Interiors')+'</span><h1 class="display d-h1" data-split>'+title+'</h1><p class="statement-sm" data-fade style="margin-top:18px">This page is being drawn up next.</p></div><div><p class="small muted" data-fade>Iteration 1 covers the Home page. '+title+' follows once the Home page is approved.</p><div class="hero__ctas" data-fade style="margin-top:20px"><a class="btn" href="#/">Back to Home</a></div></div></div>'+dim('')+'</div></section>'+
 (p?'<section class="sec--tight"><div class="wrap"><div class="ph" data-reveal style="aspect-ratio:16/8">'+img(p.img,p.name)+'</div></div></section>':'');
}

/* ---------------- router ---------------- */
var main=d.getElementById('main'), current=null, firstLoad=true;
function parse(){var h=(location.hash||'#/').replace(/^#\/?/,'').split('/');return {name:h[0]||'home',param:h[1]||''}}
function render(r,keep){
 var V={home:home,projects:projectsPage,workshop:workshopPage,services:servicesPage,about:aboutPage,contact:contactPage};
 if(!keep)main.innerHTML=r.name==='project'?projectPage(r.param):(V[r.name]?V[r.name]():notFound());
 main.removeAttribute('data-pre');
 d.documentElement.dataset.route=r.name;
 var pp=r.name==='project'&&PROJECTS.filter(function(x){return x.slug===r.param})[0];
 d.title=r.name==='home'?'Loungecube Interiors — Interiors & Woodwork, Chennai':(pp?pp.name+', '+pp.place:(TITLES[r.name]||'Loungecube'))+' — Loungecube Interiors';
 var DESC={home:'Loungecube Interiors designs and builds interiors for homes and workplaces in Chennai. Every panel is cut, pressed and edge-banded in our own workshop. Since 2019.',projects:'Built work by Loungecube Interiors: Intelizign at Tidel Park, Residence in Thiruvanmiyur and a home on ECR, Chennai.',workshop:'Inside the Loungecube workshop in Chennai: a Felder panel saw, a Jai Modula cold press and a KDT edge bander.',services:'Modular kitchens, wardrobes, panelling and office fit-outs in Chennai, designed with you and made in our own workshop.',about:'Loungecube Interiors LLP, Chrompet, Chennai. Interiors and woodwork since 2019.',contact:'Book a site visit with Loungecube Interiors in Chrompet, Chennai. Call or WhatsApp +91 89398 93788.'};
 var md=d.querySelector('meta[name=description]');if(md)md.setAttribute('content',pp?pp.name+', '+pp.place+': '+PDATA[pp.slug].brief:(DESC[r.name]||DESC.home));
 var nv=r.name==='project'?'projects':r.name;
 d.querySelectorAll('[data-nav]').forEach(function(a){if(a.dataset.nav===nv)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 wire();
 artWire();
}
function go(){
 var r=parse(); if(current&&current.name===r.name&&current.param===r.param)return;
 closeMenu();
 if(firstLoad||!hasGSAP||RM){var pre=firstLoad&&main.dataset.pre===r.name&&!r.param;firstLoad=false;current=r;teardown();if(pre){render(r,true)}else{render(r)}window.scrollTo(0,0);init(true);return}
 current=r;
 // navigation happens tens of times a visit: no curtain, a quick crossfade (exit faster than enter)
 var out=main.animate([{opacity:1},{opacity:0}],{duration:120,easing:'ease-out',fill:'forwards'});
 out.onfinish=function(){teardown();render(r);window.scrollTo(0,0);main.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:220,easing:OUT});out.cancel();init(false)};
}
window.addEventListener('hashchange',go);

/* ---------------- wiring (non-animation) ---------------- */
function wire(){
 d.querySelectorAll('.js-wa').forEach(function(a){a.href=waLink();a.target='_blank';a.rel='noopener'});
 d.querySelectorAll('.js-wa-port').forEach(function(a){a.href=waLink(WA_PORT);a.target='_blank';a.rel='noopener'});
 tick();
}
function tick(){
 var t=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Asia/Kolkata'}).format(new Date());
 d.querySelectorAll('.js-clock').forEach(function(e){e.textContent=t});
}
setInterval(tick,15000);
d.querySelectorAll('.js-year').forEach(function(e){e.textContent=new Date().getFullYear()});

/* ---------------- header ---------------- */
var hdr=d.getElementById('hdr'), lastY=0;
function onScroll(y){
 hdr.classList.toggle('is-scrolled',y>24);
 if(!d.body.classList.contains('menu-open')){
  if(y>lastY+4&&y>200)hdr.classList.add('is-hidden');else if(y<lastY-4||y<200)hdr.classList.remove('is-hidden');
 }
 lastY=y;
 if(pvOn||pvList)previewCheck();
 var probe=36, dark=false;
 d.querySelectorAll('[data-dark]').forEach(function(s){var b=s.getBoundingClientRect();if(b.top<=probe&&b.bottom>probe)dark=true});
 hdr.classList.toggle('on-dark',dark||d.body.classList.contains('menu-open'));
}
var menuBtn=d.getElementById('menuBtn');
function closeMenu(){d.body.classList.remove('menu-open');menuBtn.setAttribute('aria-expanded','false');menuBtn.querySelector('.lbl').textContent='Menu';if(lenis)lenis.start();onScroll(window.scrollY)}
menuBtn.addEventListener('click',function(){var o=!d.body.classList.contains('menu-open');d.body.classList.toggle('menu-open',o);menuBtn.setAttribute('aria-expanded',String(o));menuBtn.querySelector('.lbl').textContent=o?'Close':'Menu';hdr.classList.remove('is-hidden');if(lenis){o?lenis.stop():lenis.start()}onScroll(window.scrollY)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.body.classList.contains('menu-open'))closeMenu()});

/* ---------------- smooth scroll ---------------- */
var lenis=null;
if(false&&hasGSAP&&window.Lenis&&!RM&&FINE){
 lenis=new Lenis({duration:1.15,easing:function(t){return Math.min(1,1.001-Math.pow(2,-10*t))},smoothWheel:true});
 lenis.on('scroll',function(e){ScrollTrigger.update();onScroll(e.scroll)});
 gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0);
}
window.addEventListener('scroll',function(){if(!lenis)onScroll(window.scrollY)},{passive:true});

/* ---------------- animations ---------------- */
var ctx=null, heroTimer=null, splits=[];
function teardown(){
 if(ctx){ctx.revert();ctx=null}
 splits.forEach(function(s){s.revert()});splits=[];
 if(heroTimer){clearInterval(heroTimer);heroTimer=null}
 if(hasGSAP)ScrollTrigger.getAll().forEach(function(t){t.kill()});
  pvOn=true;previewOff();pvList=null;
}
function init(isFirst){
 wire(); onScroll(window.scrollY);
 heroCycle();
 previewWire();
 lbWire(); filtersWire(); formWire();
 if(!hasGSAP||RM){d.querySelectorAll('[data-reveal],[data-fade],[data-draw]').forEach(function(e){e.removeAttribute('data-reveal');e.removeAttribute('data-fade');e.removeAttribute('data-draw')});return}
 d.querySelectorAll('[data-split],[data-fade]').forEach(function(el){if(!el.closest('[data-hero]')){el.removeAttribute('data-split');el.removeAttribute('data-fade')}});
 ctx=gsap.context(function(){
  var delay=0.05;
  // split headings
  d.querySelectorAll('[data-split]').forEach(function(el){
   var inHero=!!el.closest('[data-hero]');if(inHero&&!root.classList.contains('anim-hero'))return;
   var s=new SplitText(el,{type:'lines',linesClass:'split-line',mask:'lines',aria:'none'});splits.push(s);
   gsap.from(s.lines,{yPercent:105,duration:.7,ease:EOUT,stagger:.06,delay:inHero?delay+.15:0,scrollTrigger:inHero?null:{trigger:el,start:'top 88%',once:true}});
  });
  d.querySelectorAll('[data-fade]').forEach(function(el){
   var inHero=!!el.closest('[data-hero]');if(inHero&&!root.classList.contains('anim-hero'))return;
   var hi=[0,.12,.2,.26,.3,.33][Math.min(5,Array.prototype.indexOf.call(el.parentNode.children,el))];
   gsap.to(el,{opacity:1,y:0,duration:.5,ease:EOUT,delay:inHero?delay+.25+hi:0,scrollTrigger:inHero?null:{trigger:el,start:'top 92%',once:true}});
  });
  ScrollTrigger.batch('[data-reveal]',{start:'top 90%',once:true,onEnter:function(b){
   gsap.to(b,{clipPath:'inset(0% 0 0 0)',duration:.7,ease:EOUT,stagger:.06});
   gsap.to(b.map(function(x){return x.querySelector('img')}),{scale:1,duration:.9,ease:EOUT,stagger:.06});
  }});
  
  d.querySelectorAll('.dim[data-draw]').forEach(function(el){
   var inHero=!!el.closest('[data-hero]');
   var tl=gsap.timeline({delay:inHero?delay+.8:0,scrollTrigger:inHero?null:{trigger:el,start:'top 92%',once:true}});
   tl.to(el.querySelectorAll('i'),{opacity:1,duration:.4,ease:'none'})
     .to(el.querySelectorAll('b'),{scaleX:1,duration:.7,ease:EIO,stagger:.05},0)
     ;var sp=el.querySelectorAll('span,.dot');if(sp.length)tl.to(sp,{opacity:1,duration:.6},.7);
  });
  d.querySelectorAll('.arch__trace[data-draw]').forEach(function(el){gsap.to(el,{clipPath:'inset(0% 0 0 0)',duration:.9,ease:EIO,delay:delay+.3})});
  var vd=d.querySelector('.hero__vdim');if(vd)gsap.from(vd,{scaleY:0,transformOrigin:'50% 100%',duration:.8,ease:EIO,delay:delay+.4});
  var ha=d.getElementById('heroArch');if(ha&&!isFirst)gsap.from(ha,{clipPath:'inset(100% 0 0 0)',duration:.7,ease:EOUT});
  // hero image drifts on scroll

  // grain drift

  // process line
  var pl=d.querySelector('.process__line .dim');
  if(pl){gsap.set(pl.querySelectorAll('b'),{scaleX:0});gsap.to(pl.querySelectorAll('b'),{scaleX:1,ease:'none',scrollTrigger:{trigger:'.process',start:'top 80%',end:'top 35%',scrub:true}})}
  // svg icons: draw strokes
  d.querySelectorAll('.step__ic svg').forEach(function(svg){drawSVG(svg)});
  d.querySelectorAll('.band__quill svg').forEach(function(svg){drawSVG(svg,1.6)});
  d.querySelectorAll('.draw-svg svg,.divider-draw svg').forEach(function(svg){drawSVG(svg,1.8)});
  stackInit();
  sigInit();
 });
 ScrollTrigger.refresh();
}
/* footer: the monogram routed into an oak plank, and the one-line booking form */
/* artwork: draw in when seen; small loops run only while on screen */
var artIO=null;
function artWire(){
 if(artIO){artIO.disconnect();artIO=null}
 var els=Array.prototype.slice.call(d.querySelectorAll('.art'));if(!els.length)return;
 function loops(el,on){el.querySelectorAll('svg').forEach(function(s){if(!s.pauseAnimations)return;if(on&&!RM)s.unpauseAnimations();else s.pauseAnimations()})}
 els.forEach(function(el){loops(el,false)});
 var rg=d.querySelector('#rgArt svg');
 if(rg){var mq=matchMedia('(max-width: 899px)'),fit=function(){rg.setAttribute('viewBox',mq.matches?'60 60 760 770':'0 0 1330 900')};fit();mq.addEventListener?mq.addEventListener('change',fit):mq.addListener(fit)}
 var mb=d.getElementById('smapBtn');
 if(mb)mb.addEventListener('click',function(){var m=d.getElementById('smap');m.querySelector('.smap__cover').innerHTML='<iframe title="Map showing the Loungecube studio in Chrompet" src="https://www.google.com/maps?q=No.+119+Anna+Salai+Nagalkeni+Chrompet+Chennai+600044&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';m.classList.add('smap--live');mb.remove()});
 var db=d.getElementById('db'),dbb=d.getElementById('dbBtn');
 if(db&&dbb)dbb.addEventListener('click',function(){db.classList.add('db--seen');var on=db.classList.toggle('db--draw');dbb.textContent=on?'See the photograph':'See the drawing'});
 if(!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('in')});return}
 artIO=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in');loops(e.target,e.isIntersecting)})},{threshold:.2});
 els.forEach(function(el){artIO.observe(el)});
}
function plankInit(){
 var p=d.getElementById('plank');if(!p||p.querySelector('svg'))return;
 p.insertAdjacentHTML('afterbegin',SVG.plank);
 var s=p.querySelector('svg'),mq=matchMedia('(max-width: 899px)');
 function fit(){s.setAttribute('viewBox',mq.matches?'0 0 700 420':'0 0 1440 420')}
 fit();mq.addEventListener?mq.addEventListener('change',fit):mq.addListener(fit);
}
function ftrWire(){
 var f=d.getElementById('ftrForm');if(!f)return;
 f.addEventListener('submit',function(e){
  e.preventDefault();var n=f.elements.name,ph=f.elements.phone,err=d.getElementById('ftrErr');
  [n,ph].forEach(function(x){x.removeAttribute('aria-invalid')});
  if(!n.value.trim()){n.setAttribute('aria-invalid','true');err.textContent='Add your name so we know who to ask for.';n.focus();return}
  if(ph.value.replace(/\D/g,'').length<10){ph.setAttribute('aria-invalid','true');err.textContent='Add all 10 digits of your phone number so we can call you back.';ph.focus();return}
  err.textContent='';
  window.open(waLink(['Hi Loungecube, I found you on your website.','Name: '+n.value.trim(),'Phone: '+ph.value.trim(),'I would like to talk about '+f.elements.about.value+'.'].join('\n')),'_blank','noopener');
 });
}
function stackInit(){
 var cards=gsap.utils.toArray('.scard');if(!cards.length)return;
 cards.forEach(function(c,i){
  var ims=c.querySelectorAll('.scard__img img');
  if(i<cards.length-1){
   ScrollTrigger.create({trigger:c,start:'top top',pin:true,pinSpacing:false,end:'+=100%'});
   gsap.to(c.querySelector('.scard__shade'),{opacity:.55,ease:'none',scrollTrigger:{trigger:cards[i+1],start:'top bottom',end:'top top',scrub:true}});
  }
  gsap.fromTo(ims,{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'top top',scrub:true}});
  gsap.from(c.querySelector('.scard__t'),{autoAlpha:0,y:24,duration:.5,ease:EOUT,scrollTrigger:{trigger:c,start:'top 45%',once:true}});
 });
}
function drawSVG(svg,dur){
 var els=svg.querySelectorAll('path,line,circle,rect,polyline,polygon');
 els.forEach(function(e){e.setAttribute('pathLength','1');e.style.strokeDasharray='1';e.style.strokeDashoffset='1';e.dataset.fo=e.getAttribute('fill-opacity')||''; if(e.getAttribute('fill')&&e.getAttribute('fill')!=='none')e.style.fillOpacity=0});
 // keep dotted lines dotted after draw
 gsap.timeline({scrollTrigger:{trigger:svg,start:'top 88%',once:true}})
  .to(els,{strokeDashoffset:0,duration:(dur||1.1)*.6,ease:EIO,stagger:.015})
  .to(els,{fillOpacity:1,duration:.3},'-=.2')
  .add(function(){els.forEach(function(e){e.style.strokeDasharray='';e.style.strokeDashoffset='';e.removeAttribute('pathLength')})});
}

/* hero image cycle */
function heroCycle(){
 var arch=d.getElementById('heroArch');if(!arch)return;
 var ims=arch.querySelectorAll('img'),caps=[['Residence on ECR','Panelled bedroom headwall'],['Intelizign, Tidel Park','Reception and brand wall'],['Residence in Thiruvanmiyur','Wardrobe and study wall']],i=0;
 var A=d.getElementById('heroCapA'),B=d.getElementById('heroCapB');
 if(RM)return;
 heroTimer=setInterval(function(){
  if(d.hidden||window.scrollY>window.innerHeight)return;
  var prev=ims[i];i=(i+1)%ims.length;var nx=ims[i];
  if(hasGSAP){
   gsap.killTweensOf([prev,nx]);
   gsap.set(nx,{opacity:1,zIndex:2,clipPath:'inset(100% 0 0 0)'});
   gsap.to(nx,{clipPath:'inset(0% 0 0 0)',duration:.9,ease:EIO});
   gsap.set(prev,{zIndex:1});
   gsap.delayedCall(1,function(){gsap.set(prev,{opacity:0,zIndex:0})});
   gsap.to([A,B],{opacity:0,filter:'blur(2px)',duration:.18,ease:'power2.out',onComplete:function(){A.textContent=caps[i][0];B.textContent=caps[i][1];gsap.to([A,B],{opacity:1,filter:'blur(0px)',duration:.25,ease:EOUT})}});
  }
 },6000);
}

/* re-build motion when the layout switches between desktop and mobile */
var wasMobile=MOBILE(),rzT=null;
window.addEventListener('resize',function(){clearTimeout(rzT);rzT=setTimeout(function(){if(MOBILE()!==wasMobile&&current){wasMobile=MOBILE();teardown();init(false)}},250)});

/* signature pinned sequence */
function sigInit(){
 var sec=d.getElementById('sig');if(!sec||MOBILE())return;
 var sk=d.getElementById('sigSkip');if(sk)sk.addEventListener('click',function(){var w=d.getElementById('work');if(lenis)lenis.scrollTo(w,{offset:-20});else w.scrollIntoView()});
 var words=sec.querySelectorAll('.sig__word'),items=sec.querySelectorAll('.sig__item'),phs=sec.querySelectorAll('.sig__frame .ph'),ticks=sec.querySelectorAll('.sig__ticks span'),n=d.getElementById('sigN'),fin=sec.querySelector('.sig__final'),fill=sec.querySelector('.sig__fill');
 gsap.set(words,{yPercent:110});gsap.set(words[0],{yPercent:0});
 gsap.set(items,{autoAlpha:0,y:24});gsap.set(items[0],{autoAlpha:1,y:0});
 gsap.set(phs,{clipPath:'inset(100% 0 0 0)'});gsap.set(phs[0],{clipPath:'inset(0% 0 0 0)'});
 var tl=gsap.timeline({defaults:{ease:'power3.inOut'},scrollTrigger:{trigger:sec,start:'top top',end:'+=200%',pin:sec.querySelector('.sig__pin'),scrub:.35,anticipatePin:1,
  onUpdate:function(s){var k=Math.min(3,Math.floor(s.progress*4.02));ticks.forEach(function(t,j){t.classList.toggle('on',j<=k)});n.textContent='0'+Math.min(3,k+1)}}});
 [1,2].forEach(function(i){
  var at=i*1.2-0.2;
  tl.to(words[i-1],{yPercent:-110,duration:.6},at)
    .to(words[i],{yPercent:0,duration:.6},at)
    .to(items[i-1],{autoAlpha:0,y:-20,duration:.4},at)
    .to(items[i],{autoAlpha:1,y:0,duration:.5},at+.2)
    .to(phs[i],{clipPath:'inset(0% 0 0 0)',duration:.8},at);
 });
 tl.to(fin,{clipPath:'inset(0% 0% 0% 0%)',duration:1.1,ease:'power3.inOut'},3.3)
   .from(fin.querySelector('.sig__final-card'),{y:40,autoAlpha:0,duration:.5},3.9)
   .to(fill,{scaleX:1,ease:'none',duration:4.4},0);
}

/* project list hover preview */
var pv=d.getElementById('preview'),pvX,pvY,pvOn=false,pvList=null,pvKey=null,PM={x:-9999,y:-9999};
d.addEventListener('mousemove',function(e){PM.x=e.clientX;PM.y=e.clientY},{passive:true});
function previewWire(){
 pvList=d.getElementById('plist');
 if(!pvList||!FINE||!hasGSAP||RM){pvList=null;return}
 pv.innerHTML=PROJECTS.map(function(p){return '<img data-k="'+p.img+'" src="'+IMG[p.img]+'" alt="">'}).join('');
 pvX=gsap.quickTo(pv,'x',{duration:.45,ease:'power3'});pvY=gsap.quickTo(pv,'y',{duration:.45,ease:'power3'});
 pvList.addEventListener('mousemove',function(e){pvX(e.clientX-150);pvY(e.clientY-190);previewCheck()});
 pvList.addEventListener('mouseleave',previewOff);
}
// Decide from the real pointer position, not from enter/leave events (which don't fire while scrolling).
function previewCheck(){
 if(!pvList||!pvList.isConnected){previewOff();return}
 var el=d.elementFromPoint(PM.x,PM.y), a=el&&el.closest?el.closest('#plist a'):null;
 if(!a||d.body.classList.contains('menu-open')){previewOff();return}
 if(pvKey!==a.dataset.preview){pvKey=a.dataset.preview;pv.querySelectorAll('img').forEach(function(im){im.classList.toggle('on',im.dataset.k===pvKey)})}
 if(!pvOn){pvOn=true;gsap.set(pv,{x:PM.x-150,y:PM.y-190});gsap.fromTo(pv,{opacity:0,scale:.94},{opacity:1,scale:1,duration:.22,ease:EOUT,overwrite:true})}
}
function previewOff(){if(!hasGSAP||!pvOn)return;pvOn=false;pvKey=null;gsap.to(pv,{opacity:0,scale:.96,duration:.15,ease:'power2.out',overwrite:true})}
d.documentElement.addEventListener('mouseleave',previewOff);
window.addEventListener('blur',previewOff);

/* ---------------- loader ---------------- */
var skipLoader=true;
if(hasGSAP&&!RM&&FINE&&window.innerWidth>=900)root.classList.add('anim-hero');
function boot(){
 window.__lciBooted=true;
 plankInit();ftrWire();
 if(window.__PRERENDER){render(parse());return}
 go();
 var ld=d.getElementById('loader');
 if(skipLoader){root.classList.add('no-loader');return}
 sessionStorage.setItem('lci-seen','1');
 if(lenis)lenis.stop();
 var cnt={v:0},cEl=d.getElementById('ldCount'),st=ld.querySelectorAll('.loader__steps span'),ldd=d.getElementById('ldDim');
 gsap.set(ldd.querySelector('b'),{scaleX:0,transformOrigin:'0 50%'});
 var tl=gsap.timeline();
 tl.from('.loader__mono',{autoAlpha:0,y:16,duration:.7,ease:EXPO})
   .to(ldd.querySelector('b'),{scaleX:1,duration:1.1,ease:IO},.15)
   .to(cnt,{v:100,duration:1.1,ease:IO,onUpdate:function(){cEl.textContent=String(Math.round(cnt.v)).padStart(3,'0');var k=Math.floor(cnt.v/34);st.forEach(function(s,j){s.classList.toggle('on',j<=k)})}},.15)
   .to(ld,{yPercent:-100,duration:1,ease:IO},'+=.15')
   .add(function(){init(true);},'-=.75')
   .add(function(){ld.style.display='none';if(lenis)lenis.start()});
}
// init(true) for first render is called by loader; patch go() first call
var _init=init;
init=function(isFirst){ if(isFirst&&!skipLoader&&!init._fromLoader){init._fromLoader=true;return} _init(isFirst) };
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',boot);else boot();
})();

