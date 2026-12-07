// Built by google-src/build_shop.py. Do not edit here.
(()=>{
const NS='http://www.w3.org/2000/svg',svgEl=document.getElementById('shop'),svg=svgEl;
const LIME='#A9CC32',TEAL='#1D9790',NAVY='#0D1B2A',WHITE='#F5F5F0';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,u)=>a+(b-a)*u;
const P=(t,a,b)=>clamp((t-a)/(b-a));
const eOut=x=>x<=0?0:x>=1?1:(1-Math.pow(2,-10*x))/(1-Math.pow(2,-10));
const eIn=x=>x<=0?0:x>=1?1:(Math.pow(2,10*x)-1)/1023;
const eIO=x=>x<=0?0:x>=1?1:(x<.5?eIn(2*x)/2:.5+eOut(2*x-1)/2);
function spring(s,f=2.6,z=.7){ if(s<=0) return 0; if(s>2) return 1;
  const w=2*Math.PI*f, wd=w*Math.sqrt(1-z*z);
  return 1-Math.exp(-z*w*s)*(Math.cos(wd*s)+(z*w/wd)*Math.sin(wd*s)); }
const rad=d=>d*Math.PI/180;
const hash=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x);};
const mix=(a,b,u)=>{const pa=[1,3,5].map(k=>parseInt(a.substr(k,2),16)),pb=[1,3,5].map(k=>parseInt(b.substr(k,2),16));
  return 'rgb('+pa.map((v,k)=>Math.round(lerp(v,pb[k],u))).join(',')+')';};

function el(tag,attrs={},parent=svg){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);parent.appendChild(e);return e;}
const set=(e,attrs)=>{for(const k in attrs)e.setAttribute(k,attrs[k]);return e;};
const show=(e,v)=>v?e.removeAttribute('display'):e.setAttribute('display','none');
const pt=(cx,cy,r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)];
const poly=p=>'M'+p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join('L');

// LimeDroid v2 (look approved by Lion 2026-10-21), lifted from limelogic-style-swatches/droid2.js as a reusable
// module: buildDroid(parent) draws him once; poseDroid(D, s) poses him every frame from a plain state object.
// Spec: Akashic Records/LimeLogic/Claude/Skills/motion-reel-engine/styles/limedroid-character.md
const DK = { CK: '#163A24', LB: '#86C232', LD: '#5E9A1E', LP: '#B9E35E', PCB: '#0F5550', PCBD: '#09383A',
  TRACE: '#7CE36A', SEAM: '#D8FF6A', RED: '#FF4D4D', R: 150, FOOT: 214, ER: 44, SH: [118, 48] };

function dkHull(S, r1, H, r2) { const a = Math.atan2(H[1] - S[1], H[0] - S[0]), d = Math.hypot(H[0] - S[0], H[1] - S[1]) || 1,
  ph = Math.acos(clamp((r1 - r2) / d, -1, 1)), p = [];
  for (let k = 0; k <= 12; k++) { const q = a + ph - 2 * ph * k / 12; p.push([H[0] + r2 * Math.cos(q), H[1] + r2 * Math.sin(q)]); }
  for (let k = 0; k <= 16; k++) { const q = a - ph - (2 * Math.PI - 2 * ph) * k / 16; p.push([S[0] + r1 * Math.cos(q), S[1] + r1 * Math.sin(q)]); }
  return poly(p) + 'Z'; }
function dkFlipper(parent, col, side) {
  const g = el('g', {}, parent);
  const th = el('circle', { r: 13, fill: col, stroke: DK.CK, 'stroke-width': 6 }, g);
  const arm = el('path', { fill: col, stroke: DK.CK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, g);
  return (ang, len) => { const S = [side * DK.SH[0], DK.SH[1]], a = rad(ang), H = [S[0] + len * Math.cos(a), S[1] + len * Math.sin(a)], ta = a + side * rad(80);
    arm.setAttribute('d', dkHull(S, 30, H, 32)); set(th, { cx: (H[0] + 29 * Math.cos(ta)).toFixed(1), cy: (H[1] + 29 * Math.sin(ta)).toFixed(1) }); return H; }; }

function buildDroid(parent) {
  const { CK, LB, LD, LP, PCB, PCBD, TRACE, SEAM, R, ER } = DK, D = {};
  D.g = el('g', {}, parent); D.inner = el('g', {}, D.g); const inner = D.inner;
  const defs = el('defs', {}, inner);
  [-1, 1].forEach(s => { const c = el('clipPath', { id: s < 0 ? 'dk-ecl' : 'dk-ecr' }, defs); el('circle', { cx: s * 52, cy: -4, r: ER - 3 }, c); });
  const cl = el('clipPath', { id: 'dk-cl' }, defs); el('path', { d: `M0,${-R} A${R},${R} 0 0 0 0,${R}Z` }, cl);
  const cr = el('clipPath', { id: 'dk-cr' }, defs); el('path', { d: `M0,${-R} A${R},${R} 0 0 1 0,${R}Z` }, cr);
  // contact shadow (puppet craft floor: lit by the scene, planted)
  D.shadow = el('ellipse', { cx: 0, cy: DK.FOOT, rx: 150, ry: 22, fill: '#000', opacity: .28 }, D.g);
  D.g.insertBefore(D.shadow, inner);
  D.stem = el('g', {}, inner); const sd = 'M0,-138 C1,-150 4,-160 3,-170';
  el('path', { d: sd, fill: 'none', stroke: CK, 'stroke-width': 24, 'stroke-linecap': 'round' }, D.stem);
  el('path', { d: sd, fill: 'none', stroke: '#5A7D1C', 'stroke-width': 12, 'stroke-linecap': 'round' }, D.stem);
  el('path', { d: 'M5,-166 C26,-204 72,-202 90,-180 C64,-156 30,-154 5,-166Z', fill: LB, stroke: CK, 'stroke-width': 6, 'stroke-linejoin': 'round' }, D.stem);
  el('path', { d: 'M12,-166 C38,-178 62,-182 84,-180', fill: 'none', stroke: LD, 'stroke-width': 4, 'stroke-linecap': 'round' }, D.stem);
  D.legs = [-1, 1].map(s => { const lg = el('g', {}, inner), col = s < 0 ? LB : PCB;
    el('path', { d: dkHull([s * 48, 108], 30, [s * 52, 166], 28), fill: col, stroke: CK, 'stroke-width': 6 }, lg);
    el('ellipse', { cx: s * 60, cy: 190, rx: 46, ry: 24, fill: s < 0 ? LD : PCBD, stroke: CK, 'stroke-width': 6 }, lg);
    el('path', { d: `M${s * 60 - 30},196Q${s * 60},206 ${s * 60 + 30},196`, fill: 'none', stroke: CK, 'stroke-width': 3, opacity: .4 }, lg);
    return lg; });
  D.armL = dkFlipper(inner, LB, -1); D.armR = dkFlipper(inner, PCB, 1);
  const b = el('g', {}, inner);
  const gl = el('g', { 'clip-path': 'url(#dk-cl)' }, b);
  el('circle', { r: R, fill: LD }, gl); el('circle', { cx: 14, cy: -14, r: R - 8, fill: LB }, gl);
  for (let i = 0; i < 90; i++) { const x = -hash(i) * R, y = (hash(i + 40) * 2 - 1) * R; if (x > -14 || x * x + y * y > (R - 16) ** 2) continue;
    if (Math.hypot(x + 52, y + 4) < 56 || Math.hypot(x + 96, y - 48) < 32 || Math.abs(y - 64) < 16 && x > -34) continue;
    el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: (2.5 + hash(i + 80) * 3).toFixed(1), fill: LP, opacity: .6 }, gl); }
  el('ellipse', { cx: -82, cy: -92, rx: 32, ry: 13, fill: '#DDF58A', opacity: .9, transform: 'rotate(-40 -82 -92)' }, gl);
  el('ellipse', { cx: -98, cy: 48, rx: 24, ry: 13, fill: '#FF9E8F', opacity: .5 }, gl);
  const gr = el('g', { 'clip-path': 'url(#dk-cr)' }, b);
  el('circle', { r: R, fill: PCBD }, gr); el('circle', { cx: -14, cy: -14, r: R - 8, fill: PCB }, gr);
  [[[12, -120], [56, -120], [80, -96], [128, -96]], [[104, -46], [144, -46]], [[100, 84], [130, 84], [144, 68]], [[66, 108], [66, 126], [100, 126]]].forEach(p => {
    el('path', { d: poly(p), fill: 'none', stroke: TRACE, 'stroke-width': 5, 'stroke-linejoin': 'round', opacity: .7 }, gr);
    const e = p[p.length - 1]; el('circle', { cx: e[0], cy: e[1], r: 6.5, fill: TRACE, opacity: .85 }, gr); });
  el('rect', { x: 40, y: 66, width: 56, height: 42, rx: 5, fill: '#062A2C', stroke: '#1E7A72', 'stroke-width': 3 }, gr);
  el('ellipse', { cx: 98, cy: 48, rx: 24, ry: 13, fill: '#FF8A7A', opacity: .55 }, gr);
  el('circle', { r: R, fill: 'none', stroke: CK, 'stroke-width': 7 }, b);
  el('line', { x1: 0, y1: -R + 6, x2: 0, y2: R - 6, stroke: SEAM, 'stroke-width': 22, opacity: .25 }, b);
  el('line', { x1: 0, y1: -R + 3, x2: 0, y2: R - 3, stroke: SEAM, 'stroke-width': 6, 'stroke-linecap': 'round' }, b);
  el('circle', { cx: -52, cy: -4, r: ER, fill: '#F7F9EE', stroke: CK, 'stroke-width': 6 }, b);
  D.iris = el('g', {}, b);
  el('circle', { cx: -52, cy: -4, r: 29, fill: '#6DB52A', stroke: '#4E8F1C', 'stroke-width': 3 }, D.iris);
  el('circle', { cx: -52, cy: -4, r: 16, fill: '#10261A' }, D.iris);
  el('circle', { cx: -62, cy: -16, r: 9, fill: '#fff' }, D.iris); el('circle', { cx: -43, cy: 5, r: 4.5, fill: '#fff' }, D.iris);
  D.halo = el('circle', { cx: 52, cy: -4, r: 60, opacity: .3 }, b);
  el('circle', { cx: 52, cy: -4, r: ER, fill: '#062523', stroke: CK, 'stroke-width': 6 }, b);
  D.ring = el('circle', { cx: 52, cy: -4, r: 28, fill: 'none', 'stroke-width': 10, 'stroke-linecap': 'round' }, b);
  D.core = el('circle', { cx: 52, cy: -4, r: 10 }, b);
  el('circle', { cx: 40, cy: -18, r: 6, fill: '#fff', opacity: .75 }, b);
  D.lids = [-1, 1].map(s => { const lg = el('g', { 'clip-path': `url(#${s < 0 ? 'dk-ecl' : 'dk-ecr'})` }, b);
    return { s, r: el('rect', { x: s * 52 - 70, y: -130, width: 140, height: 0, fill: s < 0 ? LB : PCB }, lg),
      l: el('line', { x1: s * 52 - 60, x2: s * 52 + 60, stroke: CK, 'stroke-width': 5, 'stroke-linecap': 'round' }, lg) }; });
  D.mouth = el('path', { fill: 'none', stroke: CK, 'stroke-width': 6, 'stroke-linecap': 'round' }, b);
  return D;
}

// s: {x, y (ground line), sc, lift, sq, tilt, look:[x,y], armL:[deg,len], armR:[deg,len], lid (0..1), pain (0..1),
//     happy (0..1), droop (deg), led: 'red'|'spin'|'calm'|'lime', t, tap}
function poseDroid(D, s) {
  const { FOOT, ER, RED, SEAM, TRACE } = DK;
  set(D.g, { transform: `translate(${s.x.toFixed(1)},${s.y.toFixed(1)}) scale(${s.sc.toFixed(4)}) translate(0,${(-FOOT).toFixed(1)})` });
  set(D.inner, { transform: `translate(0,${(-s.lift).toFixed(1)}) rotate(${s.tilt.toFixed(2)} 0 ${FOOT}) translate(0,${FOOT}) scale(${(1.03 + s.sq).toFixed(4)},${(.98 - s.sq).toFixed(4)}) translate(0,${-FOOT})` });
  // the shadow stays on the ground and shrinks as he rises
  const sh = clamp(1 - s.lift / 260, .35, 1);
  set(D.shadow, { rx: (150 * sh).toFixed(1), ry: (22 * sh).toFixed(1), opacity: (.28 * sh).toFixed(3) });
  set(D.legs[1], { transform: `translate(0,${(-(s.tap || 0)).toFixed(1)}) rotate(${(-(s.tap || 0) * .6).toFixed(1)} 60 190)` });
  D.armL(s.armL[0], s.armL[1]); D.armR(s.armR[0], s.armR[1]);
  set(D.stem, { transform: `rotate(${s.droop.toFixed(2)} 0 -138)` });
  set(D.iris, { transform: `translate(${s.look[0].toFixed(1)},${s.look[1].toFixed(1)})` });
  D.lids.forEach(o => { const yl = -4 - ER + 2 * ER * s.lid, rot = `rotate(${(o.s * 14 * s.pain).toFixed(2)} ${o.s * 52} ${yl.toFixed(1)})`;
    set(o.r, { height: Math.max(0, yl + 130).toFixed(1), transform: rot }); set(o.l, { y1: yl.toFixed(1), y2: yl.toFixed(1), transform: rot, opacity: s.lid > .02 ? 1 : 0 }); });
  const curve = lerp(10, 18, s.happy) - 20 * s.pain;
  D.mouth.setAttribute('d', `M-22,64 Q0,${(64 + curve).toFixed(1)} 22,64`);
  let col = RED, halo = .18 + .14 * Math.sin(2 * Math.PI * s.t * 2);
  if (s.led === 'spin') { col = SEAM; halo = .3; }
  if (s.led === 'calm') { col = SEAM; halo = .22; }
  if (s.led === 'lime') { col = TRACE; halo = .34; }
  set(D.ring, { stroke: col, 'stroke-dasharray': s.led === 'spin' ? '44 132' : 'none', transform: s.led === 'spin' ? `rotate(${(900 * s.t % 360).toFixed(1)} 52 -4)` : '' });
  set(D.core, { fill: col }); set(D.halo, { fill: col, opacity: halo.toFixed(3) });
}
// The shop on the street: shared by every clip of the guide. All state comes in through frameWorld(t, s).
// Flat colour, one shade step, no outlines on the world (C10 Parlour Flat). Ground line y 880.
const G=880, WD={};
const RR=(x,y,w,h,r,fill,p,more={})=>el('rect',{x,y,width:w,height:h,rx:r,fill,...more},p);
const TX=(str,x,y,size,fill,p,o={})=>{const t=el('text',{x,y,'font-size':size,fill,'font-family':o.f||'DM','font-weight':o.w||500,'text-anchor':o.a||'start','letter-spacing':o.ls||0},p);t.textContent=str;return t;};
const about=(x,y,sx,sy=sx,r=0)=>`translate(${x},${y}) rotate(${(+r).toFixed(2)}) scale(${sx.toFixed(4)},${sy.toFixed(4)}) translate(${-x},${-y})`;
function leaf(x,y,ang,len,w){const a=rad(ang),dx=Math.cos(a),dy=Math.sin(a),mx=x+dx*len*.5,my=y+dy*len*.5;
  return `M${x},${y}Q${(mx-dy*w).toFixed(1)},${(my+dx*w).toFixed(1)} ${(x+dx*len).toFixed(1)},${(y+dy*len+len*.16).toFixed(1)}Q${(mx+dy*w*.3).toFixed(1)},${(my-dx*w*.3).toFixed(1)} ${x},${y}Z`;}
function plant(x,y,k,flower,p){const g=el('g',{},p);[-160,-135,-110,-90,-68,-42,-18].forEach((a,i)=>el('path',{d:leaf(x,y,a,(62+(i%3)*16)*k,17*k),fill:i%2?'#2F8F4E':'#3FA45C'},g));
  if(flower)[[-34,-46],[4,-74],[38,-50]].forEach(([a,b])=>{for(let q=0;q<5;q++)el('circle',{cx:x+a*k+9*k*Math.cos(q*1.257),cy:y+b*k+9*k*Math.sin(q*1.257),r:8*k,fill:flower},g);el('circle',{cx:x+a*k,cy:y+b*k,r:5*k,fill:'#FFD45C'},g);});return g;}

function buildWorld(){
  const X0=-500,XW=3000;
  RR(X0,-400,XW,1400,0,'#8ED1E6');
  // the sun, with flat rings of light behind it
  WD.sun=el('g');[[420,'#A4DAE6'],[300,'#BCE3DF'],[200,'#DDECCB']].forEach(([r,f])=>el('circle',{r,fill:f},WD.sun));el('circle',{r:96,fill:'#FFD45C'},WD.sun);el('circle',{cx:-10,cy:-10,r:80,fill:'#FFE07F'},WD.sun);
  WD.clouds=[[-60,170,1.05],[330,110,.8],[980,60,1],[1600,30,.8]].map(([x,y,s],k)=>{const g=el('g');[[0,0,52],[58,-26,56],[122,-6,44]].forEach(([a,b,r])=>el('circle',{cx:a*s,cy:b*s,r:r*s,fill:'#F6FBFC'},g));RR(-50*s,0,215*s,46*s,23*s,'#F6FBFC',g);RR(-30*s,30*s,170*s,16*s,8*s,'#DCEBF0',g);return{g,x,y,k};});
  // Northern Range in three layers
  el('path',{d:'M-500,600 C-300,470 -120,520 40,440 C220,350 380,500 560,470 C760,430 900,330 1120,420 C1360,520 1560,380 1760,430 C1980,480 2200,420 2500,470 L2500,900 L-500,900Z',fill:'#7DBFA0'});
  el('path',{d:'M-500,690 C-260,560 -60,640 160,600 C380,560 560,610 780,560 C1020,500 1220,620 1460,570 C1720,520 1980,600 2500,560 L2500,900 L-500,900Z',fill:'#4CA56B'});
  el('path',{d:'M-500,790 C-200,700 120,740 420,730 C760,720 1080,690 1400,735 C1760,780 2100,710 2500,740 L2500,900 L-500,900Z',fill:'#2F7F47'});
  for(let i=0;i<26;i++){const x=-480+i*112+hash(i)*50,y=748+hash(i+9)*24;el('circle',{cx:x,cy:y,r:34+hash(i+3)*22,fill:i%2?'#286F3E':'#358A4E'});}
  // light pole and wires
  RR(-222,330,18,560,4,'#6B5140');RR(-290,372,154,12,3,'#6B5140');
  WD.wires=[-280,-213,-146].map(x=>el('path',{fill:'none',stroke:'#3C4650','stroke-width':3,d:`M${x},372 Q500,${520} 2100,250`}));
  // coconut palm
  el('path',{d:'M-62,890 C-82,740 -48,560 2,420',fill:'none',stroke:'#8A5A33','stroke-width':30,'stroke-linecap':'round'});
  el('path',{d:'M-54,890 C-74,740 -40,560 8,420',fill:'none',stroke:'#A26D42','stroke-width':12,'stroke-linecap':'round'});
  WD.palm=el('g');[[-18,16],[14,22],[-2,34]].forEach(([a,b])=>el('circle',{cx:2+a,cy:420+b,r:17,fill:'#7A9B2E'},WD.palm));
  [-176,-148,-118,-84,-52,-22,8,172,30].forEach((a,k)=>el('path',{d:leaf(2,420,a,170+(k%3)*22,44),fill:k%2?'#2F8F4E':'#257A41'},WD.palm));

  // ── the shop: x 50..650 ──
  const S=WD.shop=el('g');
  RR(62,480,576,400,0,'#F4A6B6',S);RR(590,480,48,400,0,'#E48FA3',S);
  for(let y=552;y<840;y+=30)RR(62,y,576,3,0,'#E99BAD',S);
  RR(62,838,576,42,0,'#2BB3A6',S);RR(590,838,48,42,0,'#239589',S);
  RR(62,480,18,400,0,'#FFF3D6',S);RR(620,480,18,400,0,'#F0DDB6',S);
  // opening: warm room behind, shutter in front
  const defs=el('defs',{},S),cp=el('clipPath',{id:'open'},defs);RR(172,610,276,200,0,'#000',cp);
  RR(160,598,300,224,6,'#FFF3D6',S);
  const IN=el('g',{'clip-path':'url(#open)'},S);
  RR(172,610,276,200,0,'#FFCB6B',IN);RR(172,610,276,60,0,'#FFDB92',IN);
  [702,762].forEach(y=>{RR(190,y,240,9,0,'#B67A3F',IN);RR(190,y+9,240,5,0,'#E0A850',IN);});
  // clip 3 of 9: the shelves are nearly bare (they fill up in the services clip)
  [[206,702,'#E63946'],[238,702,'#2BB3A6'],[394,702,'#F4C430'],[352,762,'#4CAF50'],[384,762,'#E63946']].forEach(([x,y,f])=>{RR(x,y-40,22,40,5,f,IN);RR(x+4,y-46,14,8,2,'#FFF3D6',IN);});
  el('line',{x1:310,y1:610,x2:310,y2:634,stroke:'#6B4A35','stroke-width':4},IN);WD.bulbG=el('circle',{cx:310,cy:646,r:46,fill:'#FFF1B8',opacity:.6},IN);el('circle',{cx:310,cy:646,r:14,fill:'#FFFBE6'},IN);
  WD.shutter=el('g',{},IN);RR(172,610,276,204,0,'#A9B4BD',WD.shutter);for(let y=622;y<812;y+=17){RR(172,y,276,5,0,'#8894A0',WD.shutter);RR(172,y+5,276,2,0,'#C3CCD3',WD.shutter);}RR(284,786,52,10,5,'#5F6B76',WD.shutter);RR(172,804,276,10,0,'#6F7B87',WD.shutter);
  RR(148,806,324,20,5,'#B67A3F',S);RR(148,822,324,7,3,'#8D5A2C',S);
  // jalousie window + flower box
  RR(88,604,62,156,4,'#FFF3D6',S);RR(95,611,48,142,0,'#1E8077',S);for(let y=614;y<750;y+=15)RR(95,y,48,9,0,'#2BB3A6',S);
  // roof, fretwork
  el('path',{d:'M96,398 L604,398 L668,492 L32,492Z',fill:'#C9523F'},S);el('path',{d:'M96,398 L604,398 L610,408 L90,408Z',fill:'#DD6B55'},S);
  for(let i=0;i<=24;i++){const u=i/24;el('line',{x1:96+508*u,y1:400,x2:32+636*u,y2:490,stroke:'#AE4232','stroke-width':4},S);}
  RR(30,488,640,14,3,'#FFF3D6',S);
  for(let x=34;x<666;x+=31.6){el('path',{d:`M${x},501 h31.6 l-4,14 q-11.8,22 -23.6,0Z`,fill:'#FFF8E8'},S);el('circle',{cx:x+15.8,cy:512,r:4.6,fill:'#E48FA3'},S);}
  // sign board: pencil outline only (the painter comes in clip 4)
  RR(176,322,10,86,0,'#6B4A35',S);RR(514,322,10,86,0,'#6B4A35',S);
  RR(140,306,420,90,10,'#E9D7AE',S);RR(140,302,420,88,10,'#FFF3D6',S);
  el('text',{x:350,y:369,'font-size':62,'font-family':'Anton','text-anchor':'middle','letter-spacing':7,fill:'none',stroke:'#9A8F7C','stroke-width':2.5,'stroke-dasharray':'7 5'},S).textContent='YOUR SHOP';
  // awning drops over the counter when the shop opens
  WD.awn=el('g',{},S);for(let i=0;i<10;i++){const x=146+i*32.8;el('path',{d:`M${x+(5-i)*1.2},600 L${x+32.8+(4-i)*1.2},600 L${x+32.8},652 q-16.4,20 -32.8,0Z`,fill:i%2?'#FFF8E8':'#A9CC32'},WD.awn);}
  RR(146,594,328,9,3,'#FFF3D6',S);
  // hours board
  RR(474,576,132,232,8,'#8D5A2C',S);RR(482,584,116,216,4,'#24453F',S);
  WD.hb=el('g',{},S);TX('HOURS',540,616,27,'#FFF3D6',WD.hb,{f:'Anton',w:400,a:'middle',ls:3});RR(500,625,80,3,1,'#FFF3D6',WD.hb,{opacity:.6});
  WD.q=TX('?',540,742,104,'#7FA39B',S,{f:'Anton',w:400,a:'middle'});
  WD.h1=el('g',{},S);TX('MON TO FRI',540,656,18.5,'#DCEFE9',WD.h1,{w:700,a:'middle'});
  WD.h2=TX('9',503,708,50,LIME,S,{f:'Anton',w:400,a:'middle'});WD.h2b=TX('to',534,704,24,'#DCEFE9',S,{w:700,a:'middle'});WD.h3=TX('5',566,708,50,LIME,S,{f:'Anton',w:400,a:'middle'});
  WD.h4=el('g',{},S);TX('SAT + SUN',540,748,18.5,'#DCEFE9',WD.h4,{w:700,a:'middle'});TX('closed',540,780,30,'#FF9E8F',WD.h4,{w:700,a:'middle'});
  // street plants, crates
  RR(84,766,70,20,5,'#8D5A2C',S);plant(119,768,.55,'#FF5C7A',S);

  // street
  RR(X0,G,XW,26,0,'#E2D8C8');RR(X0,G+22,XW,10,0,'#B9AE9D');RR(X0,G+32,XW,500,0,'#3A4150');
  // the dark before opening: a tint over the day world with a hole that grows from the OPEN sign
  const d2=el('defs'),m=el('mask',{id:'dm',maskUnits:'userSpaceOnUse',x:X0,y:-400,width:XW,height:1900},d2);RR(X0,-400,XW,1900,0,'#fff',m);WD.hole=el('circle',{cx:310,cy:560,r:0,fill:'#000'},m);
  WD.tint=RR(X0,-400,XW,G+432,0,'#4B5596',svg,{mask:'url(#dm)',style:'mix-blend-mode:multiply'});
  WD.flash=el('circle',{cx:310,cy:560,r:0,fill:'none',stroke:'#FFF6C9','stroke-width':26});
  WD.stars=[];for(let i=0;i<34;i++){WD.stars.push(el('circle',{cx:-250+hash(i)*1500,cy:20+hash(i+50)*330,r:1.6+hash(i+7)*2.4,fill:'#FFF6D8'}));}
  // hanging sign: CLOSED flips to OPEN (above the tint, so it reads in the dark)
  el('path',{d:'M250,502 V536 M370,502 V536',stroke:'#FFF3D6','stroke-width':4});
  WD.sgl=el('rect',{x:204,y:520,width:212,height:84,rx:24,fill:'#D8FF6A',opacity:0});
  WD.sc=el('g');RR(218,532,184,60,12,'#7C2A34',WD.sc);TX('CLOSED',310,579,42,'#FFD9D2',WD.sc,{f:'Anton',w:400,a:'middle',ls:3});
  WD.so=el('g');RR(218,532,184,60,12,'#0D3B2E',WD.so,{stroke:'#D8FF6A','stroke-width':5});TX('OPEN',310,579,44,'#D8FF6A',WD.so,{f:'Anton',w:400,a:'middle',ls:7});
  // bunting (public holidays): along the eave, then across to the board
  WD.bunt=[];const swag=(x0,y0,x1,y1,sag,n,o)=>{const Q=u=>[lerp(x0,x1,u),lerp(y0,y1,u)+sag*4*u*(1-u)];const ln=el('path',{d:poly([...Array(25)].map((_,i)=>Q(i/24))),fill:'none',stroke:'#FFF8E8','stroke-width':3,pathLength:1,'stroke-dasharray':1});
    const fl=[...Array(n)].map((_,i)=>{const [x,y]=Q((i+.5)/n);return{e:el('path',{d:`M${x-15},${y}h30l-15,36Z`,fill:['#DA1A35','#FFFFFF','#16181D'][i%3]}),x,y,i};});WD.bunt.push({ln,fl,o});};
  swag(36,497,206,497,16,5,0);swag(414,497,664,497,20,7,.12);swag(664,482,2060,330,60,30,.25);
  WD.bump=plant(676,884,.78,'#FFB13D');
}
// s: {dark:'#rrggbb' tint, burst 0.., sun:[x,y], shut 0..1, sign 0..1 (flip), h:[mon,open,close,sat] springs, bunt: time since the holiday word}
function frameWorld(t,s){
  set(WD.sun,{transform:`translate(${s.sun[0].toFixed(1)},${s.sun[1].toFixed(1)}) scale(${(1+.012*Math.sin(t*2)).toFixed(4)})`});
  WD.clouds.forEach(o=>set(o.g,{transform:`translate(${(o.x+9*t*(o.k%2?-1:1)).toFixed(1)},${o.y})`}));
  set(WD.palm,{transform:`rotate(${(2.2*Math.sin(t*1.6)).toFixed(2)} 2 420)`});
  set(WD.tint,{fill:s.dark});set(WD.hole,{r:(2600*s.burst).toFixed(1)});
  const fb=s.burst;show(WD.flash,fb>0&&fb<.98);set(WD.flash,{r:(2600*fb).toFixed(1),opacity:(.8*(1-fb)).toFixed(3)});
  WD.stars.forEach((e,i)=>set(e,{opacity:(s.stars*(.45+.4*Math.sin(t*3+i*2))).toFixed(3)}));
  set(WD.shutter,{transform:`translate(${(s.shut>0&&s.shut<1?1.2*Math.sin(t*90):0).toFixed(2)},${(-206*s.shut).toFixed(1)})`});
  set(WD.awn,{transform:about(310,600,1,Math.max(0,s.awn))});show(WD.awn,s.awn>.01);
  const f=s.sign,c=Math.cos(Math.PI*f),sw=2.4*Math.sin(t*2.1);show(WD.sc,c>0);show(WD.so,c<=0);
  set(WD.sc,{transform:about(310,510,1,Math.max(.02,c),sw)});set(WD.so,{transform:about(310,510,1,Math.max(.02,-c),sw)});
  set(WD.sgl,{opacity:c<=0?(.26+.06*Math.sin(t*5)).toFixed(3):0});
  const q=1-clamp(s.h[0]*1.5);show(WD.q,q>0);set(WD.q,{transform:about(540,704,q,q,6*Math.sin(t*3))});
  [[WD.h1,540,650],[WD.h2,503,690],[WD.h3,566,690],[WD.h4,540,762]].forEach(([e,x,y],k)=>{show(e,s.h[k]>.01);set(e,{transform:about(x,y,Math.max(.01,s.h[k]))});});
  show(WD.h2b,s.h[2]>.3);
  WD.bunt.forEach(b=>{const u=s.bunt-b.o;show(b.ln,u>0);set(b.ln,{'stroke-dashoffset':(1-eOut(P(u,0,.6))).toFixed(3)});
    b.fl.forEach(o=>{const k=clamp(spring(u-.06-o.i*.028,3,.6),0,1.3);show(o.e,k>.01);set(o.e,{transform:about(o.x,o.y,k,k,7*Math.sin(t*3.2+o.i))});});});
  set(WD.bump,{transform:`rotate(${(1.8*Math.sin(t*1.9+1)).toFixed(2)} 676 884)`});
}
function soc(n,x,y,k,p){const g=el('g',{transform:`translate(${x},${y}) scale(${k})`},p);
  if(n==='ig'){RR(-23,-23,46,46,12,'#D62E7C',g);RR(-13,-13,26,26,8,'none',g,{stroke:'#fff','stroke-width':4});el('circle',{r:6,fill:'none',stroke:'#fff','stroke-width':4},g);}
  if(n==='fb'){el('circle',{r:24,fill:'#1877F2'},g);el('path',{d:'M-2,24 V4 h-8 v-9 h8 v-6 q0,-10 10,-10 h6 v8 h-4 q-4,0 -4,4 v4 h8 l-1.5,9 h-6.5 v20Z',fill:'#fff'},g);}
  if(n==='yt'){RR(-25,-18,50,36,10,'#FF0033',g);el('path',{d:'M-7,-9 L10,0 L-7,9Z',fill:'#fff'},g);}
  if(n==='tt'){RR(-23,-23,46,46,12,'#050505',g);el('path',{d:'M3,-15 V8 a7.5,7.5 0 1 1 -7.5,-7.5 M3,-15 q2,9 11,10',fill:'none',stroke:'#fff','stroke-width':5},g);}
  if(n==='wa'){el('path',{d:'M-22,23 l5,-13 a21,21 0 1 1 8,8Z',fill:'#25D366'},g);el('path',{d:'M-8,-9 q-3,8 6,15 q8,6 12,0 l-6,-5 l-4,3 q-5,-3 -6,-7 l3,-3 l-3,-6Z',fill:'#fff'},g);}
  if(n==='ms'){el('path',{d:'M-20,20 v-10 a22,20 0 1 1 10,6Z',fill:'#0A84FF'},g);el('path',{d:'M-11,5 l8,-9 l6,5 l9,-6 l-8,9 l-6,-5Z',fill:'#fff'},g);}
  return g;}
// What the shop gains in clips 1, 2 and 4 to 9. world.js (clip 3) stays as it is; these props sit on top of it.
// Customers are kiskadees: one asleep on the board at first, a whole flock by clip 9.
const W2={};
const wrapParts=()=>{ // clip 1 builds the shop piece by piece: wrap the drawn shop into named parts, order unchanged
  const S=WD.shop,kids=[...S.childNodes],P={};let part='walls';
  for(const k of kids){const d=k.getAttribute('d')||'',x=k.getAttribute('x'),y=k.getAttribute('y');
    if(k.tagName==='defs')part='win';else if(x==='88'&&y==='604')part='jal';else if(d.startsWith('M96,398 L604,398 L668'))part='roof';else if(x==='176'&&y==='322')part='brd';
    else if(k===WD.awn)part='awn';else if(x==='474'&&y==='576')part='hrs';else if(x==='84'&&y==='766')part='box';
    if(!P[part])P[part]=el('g',{},S);P[part].appendChild(k);}
  ['walls','win','jal','roof','brd','awn','hrs','box'].forEach(k=>P[k]&&S.appendChild(P[k]));
  P.strings=WD.sgl.previousSibling;return P;};

// the shop's own logo: a juice cup. Used on the painted sign, in Google's logo box and on the bio screen
function shopLogo(x,y,r,p){const g=el('g',{transform:`translate(${x},${y}) scale(${r/100})`},p);el('circle',{r:100,fill:'#2BB3A6'},g);el('circle',{r:86,fill:'none',stroke:'#FFF3D6','stroke-width':5},g);
  el('path',{d:'M14,-32 L34,-74 L50,-70',fill:'none',stroke:'#E63946','stroke-width':9,'stroke-linecap':'round','stroke-linejoin':'round'},g);
  el('path',{d:'M-40,-32 H40 L28,56 Q27,62 20,62 H-20 Q-27,62 -28,56Z',fill:'#FFF3D6'},g);el('path',{d:'M-35,-8 H35 L27,50 Q26,55 20,55 H-20 Q-26,55 -27,50Z',fill:'#FFB13D'},g);RR(-46,-42,92,14,7,'#FFF8E8',g);
  el('circle',{cx:0,cy:22,r:15,fill:'#FFD45C'},g);return g;}

// painted sign over the pencil outline. paint(u) reveals it left to right behind a brush
function buildSign(){const S=WD.shop,d=el('defs',{},S),c=el('clipPath',{id:'sgp'},d);W2.sgr=RR(140,296,420,100,0,'#000',c);
  const g=W2.sign=el('g',{'clip-path':'url(#sgp)'},S);RR(140,302,420,88,10,'#C9523F',g);RR(148,310,404,72,6,'none',g,{stroke:'#FFF3D6','stroke-width':3});shopLogo(190,346,30,g);
  el('text',{x:382,y:369,'font-size':62,'font-family':'Anton','text-anchor':'middle','letter-spacing':5,fill:'#FFF3D6'},g).textContent='YOUR SHOP';
  const b=W2.brush=el('g',{},S);el('path',{d:'M-9,0 L9,0 L7,-34 L-7,-34Z',fill:'#8A939C'},b);el('path',{d:'M-9,0 Q-12,20 2,34 Q13,18 9,0Z',fill:'#C9523F'},b);el('path',{d:'M-7,-34 H7 L4,-110 Q0,-118 -4,-110Z',fill:'#E0A850'},b);}
function paint(u){set(W2.sgr,{width:(430*u).toFixed(1)});show(W2.brush,u>0&&u<1);set(W2.brush,{transform:`translate(${(140+420*u).toFixed(1)},${(340+26*Math.sin(u*26)).toFixed(1)}) rotate(24)`});}

// shelves: three services, three rows of goods
function buildGoods(){const IN=WD.shutter.parentNode,add=f=>{const g=el('g');IN.insertBefore(g,WD.shutter);f(g);return g;};
  const bottle=(x,y,f,g)=>{RR(x,y-40,22,40,5,f,g);RR(x+4,y-46,14,8,2,'#FFF3D6',g);RR(x+3,y-26,16,12,2,'#FFF3D6',g,{opacity:.75});};
  W2.goods=[add(g=>['#FFB13D','#4CAF50','#E63946','#FFB13D'].forEach((f,i)=>bottle(268+i*31,702,f,g))),
    add(g=>[196,246,296].forEach((x,i)=>{RR(x,732,42,30,4,['#FFF3D6','#F4A6B6','#FFF3D6'][i],g);RR(x-2,728,46,9,3,'#C9523F',g);})),
    add(g=>[196,286,376].forEach(x=>{RR(x,796,74,10,4,'#C3CCD3',g);for(let k=0;k<4;k++)el('circle',{cx:x+13+k*16,cy:789,r:9,fill:k%2?'#E0A850':'#C98A3C'},g);}))];}
const goods=(...u)=>W2.goods.forEach((g,i)=>{const a=u[i]===undefined?u[0]:u[i];show(g,a>.01);set(g,{transform:about(310,[702,762,806][i],Math.max(.01,a))});});

// chalk board on the pavement; chalk(u) writes it line by line
function buildChalk(){const g=W2.ch=el('g',{},svg);el('path',{d:'M52,896 L70,700 M196,896 L180,700',stroke:'#6B4A35','stroke-width':12,'stroke-linecap':'round'},g);RR(44,676,160,190,8,'#8D5A2C',g);RR(54,686,140,170,4,'#24453F',g);
  const d=el('defs',{},g);W2.cl=[['FRESH',726,40,LIME],['JUICE',768,40,LIME],['hot lunch',802,27,'#DCEFE9'],['Mon to Fri',834,27,'#DCEFE9']].map(([s,y,z,f],i)=>{const c=el('clipPath',{id:'chk'+i},d),r=RR(54,y-40,0,52,0,'#000',c);TX(s,124,y,z,f,el('g',{'clip-path':`url(#chk${i})`},g),{f:z>30?'Anton':'DM',w:z>30?400:700,a:'middle',ls:z>30?3:0});return r;});
  W2.stick=RR(0,0,9,30,3,'#FFF8E8',g);}
function chalk(t,t0,d){W2.cl.forEach((r,i)=>set(r,{width:(140*P(t,t0+i*d/4,t0+(i+.9)*d/4)).toFixed(1)}));const k=clamp((t-t0)/d*4,0,3.999),i=Math.floor(k),on=t>t0&&t<t0+d;show(W2.stick,on);set(W2.stick,{transform:`translate(${(54+140*Math.min(1,(k-i)/.9)).toFixed(1)},${[700,742,782,814][i]+8*Math.sin(t*40)}) rotate(28)`});}

// a kiskadee, drawn at its feet. pose: hop height, flying 0/1, facing 1/-1
function kis(parent,k=1){const b=el('g',{},parent),o={b,k};o.in=el('g',{},b);const g=o.in;
  el('path',{d:'M-30,-18 L-66,-4 L-62,-16 L-34,-32Z',fill:'#7A5433'},g);el('ellipse',{cx:0,cy:-28,rx:36,ry:27,fill:'#FFD028'},g);o.w=el('path',{d:'M-34,-34 Q-8,-52 14,-30 Q-6,-10 -34,-20Z',fill:'#8A6039'},g);const h=o.h=el('g',{},g);
  el('circle',{cx:28,cy:-54,r:22,fill:'#FFF8E8'},h);el('path',{d:'M7,-58 A22,22 0 0 1 49,-60 Z',fill:'#1E1A18'},h);el('path',{d:'M8,-54 L50,-54 L50,-47 L10,-47Z',fill:'#1E1A18'},h);el('path',{d:'M47,-56 L70,-48 L47,-43Z',fill:'#1E1A18'},h);el('path',{d:'M14,-40 Q28,-28 42,-40 L40,-34 Q28,-24 16,-34Z',fill:'#FFD028'},h);el('circle',{cx:34,cy:-51,r:4.5,fill:'#fff'},h);
  o.f=el('path',{d:'M-6,-3 v7 M8,-3 v7',stroke:'#1E1A18','stroke-width':4},g);return o;}
// flies in from (x0,y0), lands on (x,y) at time t1, then hops and looks about
function kisFly(o,t,t1,x0,y0,x,y,dir=1,seed=0){const d=.85,u=P(t,t1-d,t1),v=1-Math.pow(1-u,2.2);show(o.b,t>t1-d);if(t<=t1-d)return;const air=u<1;
  const q=(t+seed*.77)%2.3,hp=!air&&q<.28?14*Math.sin(Math.PI*q/.28):0,X=lerp(x0,x,v),Y=lerp(y0,y,v)-70*Math.sin(Math.PI*u)*(1-.4*u)-hp;
  set(o.b,{transform:`translate(${X.toFixed(1)},${Y.toFixed(1)}) scale(${(o.k*dir).toFixed(3)},${o.k}) rotate(${air?-14:0})`});set(o.w,{transform:air||hp>2?`rotate(${(-30+30*Math.sin(t*46+seed)).toFixed(1)} 10 -30)`:''});
  set(o.h,{transform:`rotate(${(7*Math.sign(Math.sin(t*2.1+seed*1.9))).toFixed(1)} 20 -40)`});show(o.f,!air);}

// padlock and chain on the shutter (clip 2)
function buildLock(){const g=W2.lk=el('g');W2.chain=[];for(let i=0;i<19;i++){const a=i-9;W2.chain.push({a,e:el('ellipse',{cx:310+a*15,cy:700+Math.abs(a)*-3.4,rx:10,ry:6.5,fill:'none',stroke:i%2?'#5F6B76':'#45505A','stroke-width':5},g)});}
  const p=W2.pad=el('g');W2.shk=el('path',{d:'M-26,0 V-30 A26,26 0 0 1 26,-30 V0',fill:'none',stroke:'#C3CCD3','stroke-width':13},p);RR(-46,-8,92,76,12,'#E9B949',p);RR(-46,50,92,18,9,'#C9952C',p);el('circle',{cy:22,r:11,fill:'#5B4212'},p);el('path',{d:'M-5,24 H5 L8,46 H-8Z',fill:'#5B4212'},p);}
function lock(t,B,jig){const u=P(t,B,B+.22),f=Math.max(0,t-B-.25),y=2400*f*f*.5-160*f;set(W2.shk,{transform:`translate(0,${(-22*eOut(u)).toFixed(1)}) rotate(${(12*eOut(u)).toFixed(1)} 26 0)`});
  const gy=Math.min(y,134),bn=y>=134?22*Math.abs(Math.sin((t-B-.6)*9))*Math.exp(-(t-B-.6)*5):0;set(W2.pad,{transform:`translate(${(310+90*Math.min(f,.45)).toFixed(1)},${(716+gy-bn).toFixed(1)}) rotate(${(jig*9*Math.sin(t*44)+(f>0?Math.min(f*160,78):0)).toFixed(1)})`});
  W2.chain.forEach(({a,e})=>{const s=Math.sign(a)||1;set(e,{transform:f>0?`translate(${(s*(120*f+260*f*f)).toFixed(1)},${(1500*f*f).toFixed(1)}) rotate(${(a*20*f).toFixed(1)} ${310+a*15} 700)`:`translate(0,${(jig*2.5*Math.sin(t*50+a)).toFixed(1)})`});show(e,f<.75);});}

// a lime tick badge that stamps on (clip 2). Ours, not Google's blue one
function badge(p,x,y,r){const g=el('g',{},p),pts=[];for(let i=0;i<48;i++){const a=i/48*2*Math.PI,q=r*(1+.07*Math.cos(a*12));pts.push([x+q*Math.cos(a),y+q*Math.sin(a)]);}el('path',{d:poly(pts)+'Z',fill:LIME,stroke:'#FFF8E8','stroke-width':r*.1,'stroke-linejoin':'round'},g);
  el('path',{d:`M${x-r*.42},${y+r*.02} l${r*.3},${r*.32} l${r*.56},${-r*.62}`,fill:'none',stroke:NAVY,'stroke-width':r*.2,'stroke-linecap':'round','stroke-linejoin':'round'},g);return{g,x,y};}

// map pin that lands over the shop (clip 1)
function buildPin(){W2.pr=[0,1].map(()=>el('ellipse',{fill:'none',stroke:LIME,'stroke-width':8}));const g=W2.pin=el('g');el('path',{d:'M0,0 C-14,-44 -74,-78 -74,-138 A74,74 0 0 1 74,-138 C74,-78 14,-44 0,0Z',fill:LIME,stroke:'#FFF8E8','stroke-width':8,'stroke-linejoin':'round'},g);el('circle',{cy:-138,r:46,fill:NAVY},g);el('path',{d:'M-26,-134 h52 v24 h-52Z M-30,-158 h60 l6,20 h-72Z',fill:'#FFF3D6'},g);RR(-8,-128,16,18,2,NAVY,g);}
function pin(t,B){const a=B-.28,u=P(t,a,B);show(W2.pin,t>a);const s=t>B?.2*Math.exp(-(t-B)*7)*Math.cos((t-B)*24):-.12*u,y=lerp(-420,292,u*u)-(t>B+.6?7*(1-Math.cos((t-B-.6)*3.2)):0);set(W2.pin,{transform:`translate(350,${y.toFixed(1)}) scale(${(1+s).toFixed(3)},${(1-s).toFixed(3)})`});
  W2.pr.forEach((e,i)=>{const q=((t-B)/1.5+i*.5);const k=q-Math.floor(q),on=t>B&&q>=i*.5;show(e,on&&k<1);set(e,{cx:350,cy:292,rx:(30+300*eOut(k)).toFixed(1),ry:(7+46*eOut(k)).toFixed(1),opacity:(.8*(1-k)).toFixed(3)});});}

// the moon for the two night clips
function buildMoon(){W2.moon=el('g');el('circle',{r:78,fill:'#DDE3F5',opacity:.16},W2.moon);el('circle',{r:52,fill:'#F4F1DC'},W2.moon);[[-16,-12,11],[14,10,8],[-6,22,6]].forEach(([x,y,r])=>el('circle',{cx:x,cy:y,r,fill:'#DEDABF'},W2.moon));}

// kites, one for each social page (clip 8), strings tied to the shop
const KCOL=[['#E1306C','#FFB13D'],['#1877F2','#F5F5F0'],['#FF0033','#FFE07F'],['#16181D','#25D3C8']];
function buildKites(){W2.kites=['ig','fb','yt','tt'].map((n,i)=>{const g=el('g'),o={i,n,s:el('path',{fill:'none',stroke:'#FFF8E8','stroke-width':3.5},g),k:el('g',{},g)};const [a,b]=KCOL[i];
  o.tail=el('path',{fill:'none',stroke:b==='#F5F5F0'?a:b,'stroke-width':7,'stroke-linecap':'round'},g);g.insertBefore(o.tail,o.k);el('path',{d:'M0,-86 L64,-18 L0,86 L-64,-18Z',fill:a},o.k);el('path',{d:'M0,-86 L64,-18 L0,-18Z M0,86 L-64,-18 L0,-18Z',fill:b,opacity:.28},o.k);el('path',{d:'M0,-86 V86 M-64,-18 H64',stroke:'#FFF8E8','stroke-width':3},o.k);soc(n,0,-18,.92,o.k);o.g=g;return o;});}
function kites(t,ts){const P0=[[96,150],[300,112],[500,142],[700,110]];W2.kites.forEach((o,i)=>{const t0=ts[i],u=spring(t-t0,.85,.72);show(o.g,t>t0);if(t<=t0)return;const ax=[110,240,440,588][i],ay=400,x=lerp(ax,P0[i][0],u)+12*Math.sin(t*1.5+i*2),y=lerp(ay,P0[i][1],u)+9*Math.sin(t*2.1+i),r=9*Math.sin(t*1.7+i*1.4),k=clamp((t-t0)*4,0,1)*.98;
  set(o.k,{transform:`translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${k.toFixed(3)})`});const bx=x-Math.sin(rad(r))*86*k,by=y+Math.cos(rad(r))*86*k;set(o.s,{d:`M${x.toFixed(1)},${(y-18).toFixed(1)} Q${((x+ax)/2+14).toFixed(1)},${((y+ay)/2+20).toFixed(1)} ${ax},${ay}`});
  const pts=[];for(let j=0;j<=12;j++)pts.push([bx+13*Math.sin(t*6-j*.8+i)*j/12-j*1.5,by+j*5*k]);set(o.tail,{d:poly(pts)});});}

// string lights (clip 9)
// when the lights come on, the room, the awning and the sign are lit: bright copies over the dusk tint
function buildGlow(){const IN=WD.shutter.parentNode;IN.setAttribute('id','inG');WD.awn.setAttribute('id','awG');W2.sign.setAttribute('id','sgG');W2.glow=el('g');['inG','awG','sgG'].forEach(h=>el('use',{href:'#'+h},W2.glow));}
function buildLights(){W2.li=[];const sw=(x0,y0,x1,y1,sag,n)=>{const Q=u=>[lerp(x0,x1,u),lerp(y0,y1,u)+sag*4*u*(1-u)];el('path',{d:poly([...Array(25)].map((_,i)=>Q(i/24))),fill:'none',stroke:'#2B2F3A','stroke-width':4});for(let i=0;i<n;i++){const [x,y]=Q((i+.5)/n);W2.li.push({h:el('circle',{cx:x,cy:y+14,r:26,fill:'#FFE07F'}),b:el('circle',{cx:x,cy:y+14,r:9})});}};
  sw(-40,236,140,320,26,5);sw(560,320,2100,190,130,30);sw(36,500,206,500,20,5);sw(414,500,664,500,24,7);}
const lights=(t,B)=>W2.li.forEach((o,i)=>{const u=P(t,B+i*.028,B+i*.028+.12);set(o.b,{fill:u>.5?'#FFF6C9':'#6E6A62'});set(o.h,{opacity:(u*(.36+.09*Math.sin(t*4+i*1.7))).toFixed(3)});});

// chat bubbles over the shop (clip 7)
function bubble(str,x,y,side,me){const g=el('g'),s=46,w=str.length*s*.5+70;RR(x,y,w,88,30,me?'#D6F7B8':'#FFFFFF',g);el('path',{d:side>0?`M${x+w-62},${y+80} l34,36 l2,-52Z`:`M${x+62},${y+80} l-34,36 l-2,-52Z`,fill:me?'#D6F7B8':'#FFFFFF'},g);const t=TX(str,x+w/2,y+60,s,NAVY,g,{w:700,a:'middle'});return{g,t,x:side>0?x+w-30:x+30,y:y+100};}
const bub=(o,u)=>{show(o.g,u>.01);set(o.g,{transform:about(o.x,o.y,Math.max(.01,u))});};
// The page's shop. Same drawing as the nine guide clips (world.js, world2.js, droidkit.js); here the visitor's ticks
// switch the parts on. build_shop.py joins the files into js/google-shop.js, so edit this file, not the output.
buildWorld(); buildSign(); buildGoods(); buildChalk(); buildMoon(); buildPin();
[...svg.querySelectorAll('[font-family="DM"]')].forEach(t => t.setAttribute('font-family', 'DM Sans'));

// string lights along the eave and across to the light pole
W2.li = [];
[[36, 500, 206, 500, 20, 5], [414, 500, 664, 500, 24, 7], [664, 440, 2300, 250, 110, 30]].forEach(([x0, y0, x1, y1, sag, n]) => {
  const Q = u => [lerp(x0, x1, u), lerp(y0, y1, u) + sag * 4 * u * (1 - u)], g = W2.lg = W2.lg || el('g');
  el('path', { d: poly([...Array(25)].map((_, i) => Q(i / 24))), fill: 'none', stroke: '#2B2F3A', 'stroke-width': 4 }, g);
  for (let i = 0; i < n; i++) { const [x, y] = Q((i + .5) / n); W2.li.push({ h: el('circle', { cx: x, cy: y + 14, r: 26, fill: '#FFE07F', opacity: .42 }, g), b: el('circle', { cx: x, cy: y + 14, r: 9, fill: '#FFF6C9' }, g) }); }
});

// kites, two on each side of the map pin
const KITES = [['ig', '#E1306C', '#FFB13D', 40, 190, 110], ['fb', '#1877F2', '#F5F5F0', 190, 96, 240], ['yt', '#FF0033', '#FFE07F', 520, 92, 440], ['tt', '#16181D', '#25D3C8', 716, 176, 588]].map(([n, a, b, x, y, ax]) => {
  const g = el('g'), o = { g, x, y, ax, s: el('path', { fill: 'none', stroke: '#FFF8E8', 'stroke-width': 3.5 }, g), tail: el('path', { fill: 'none', stroke: b === '#F5F5F0' ? a : b, 'stroke-width': 7, 'stroke-linecap': 'round' }, g), k: el('g', {}, g) };
  el('path', { d: 'M0,-86 L64,-18 L0,86 L-64,-18Z', fill: a }, o.k); el('path', { d: 'M0,-86 L64,-18 L0,-18Z M0,86 L-64,-18 L0,-18Z', fill: b, opacity: .28 }, o.k);
  el('path', { d: 'M0,-86 V86 M-64,-18 H64', stroke: '#FFF8E8', 'stroke-width': 3 }, o.k); soc(n, 0, -18, .92, o.k); return o;
});

const tick = badge(svg, 596, 330, 56);
const droid = buildDroid(svg);
// LimeDroid answers the customer once WhatsApp is on
const chat = el('g'); RR(700, 470, 330, 92, 32, '#D6F7B8', chat); el('path', { d: 'M800,552 l-8,46 l50,-42Z', fill: '#D6F7B8' }, chat);
TX('Yes, we open!', 865, 531, 43, NAVY, chat, { w: 700, a: 'middle' }).setAttribute('font-family', 'DM Sans');
// every tick brings a customer
const BIRDS = [[230, 302, 1], [290, 806, 1], [470, 302, -1], [285, 896, -1], [412, 806, -1], [540, 577, -1], [385, 900, -1], [640, 486, -1], [124, 677, 1]].map(([x, y, d], i) => ({ o: kis(svg, .95), x, y, d, i, t1: -9, on: false }));

const SKY = ['#4B5596', '#5C68AE', '#7A82C4', '#A796C4', '#D3AFC0', '#F3C9B4', '#FFDDB8', '#FFEBD2', '#FFF8EC', '#FFFFFF'];
const part = [...Array(10)].map(() => ({ on: false, t: -9 }));
let sky = 0, lastTick = -9, joy = -9, now = 0;
const U = (i, f = 2.4, z = .62) => { const p = part[i], s = now - p.t; return p.on ? Math.min(spring(s, f, z), 1.3) : 1 - eOut(clamp(s / .3)); };
const flat = (i, d) => { const p = part[i], s = clamp((now - p.t) / d); return p.on ? s : 1 - clamp((now - p.t) / .25); };
const ease = x => x * x * (3 - 2 * x);

function draw(t, snap) {
  now = t;
  const n = part.filter(p => p.on).length;
  sky = snap ? n : sky + (n - sky) * .07;
  const lo = Math.min(8, Math.floor(sky)), day = sky / 9, tint = mix(SKY[lo], SKY[lo + 1], sky - lo);
  const open = U(3), shut = clamp(Math.max(ease(flat(3, .7)), ease(flat(5, .5))));
  frameWorld(t % 600, { dark: tint, burst: 0, sun: [760, lerp(860, 190, ease(day))], stars: clamp(1 - day * 2), shut, awn: clamp(open, 0, 1.2), sign: ease(flat(3, .45)), h: [open, open, open, open], bunt: -9 });
  WD.clouds.forEach(o => set(o.g, { transform: `translate(${(o.x + 30 * Math.sin(t * .06 + o.k * 2)).toFixed(1)},${o.y})` }));
  set(W2.moon, { transform: `translate(820,${(120 + 500 * day).toFixed(1)})`, opacity: clamp(1 - day * 2.4).toFixed(2) });
  // 1 map pin
  const pu = flat(1, .32), settle = part[1].on ? now - part[1].t - .32 : -1, sq = settle > 0 ? .2 * Math.exp(-settle * 7) * Math.cos(settle * 24) : 0;
  show(W2.pin, pu > 0); set(W2.pin, { transform: `translate(350,${(lerp(-420, 292, pu * pu) - (settle > .6 ? 6 * (1 - Math.cos(settle * 2.6)) : 0)).toFixed(1)}) scale(${(1 + sq).toFixed(3)},${(1 - sq).toFixed(3)})` });
  W2.pr.forEach((e, i) => { const q = settle / 1.5 + i * .5, k = q - Math.floor(q), on = settle > 0 && settle < 4.5 && !snap; show(e, on); if (on) set(e, { cx: 350, cy: 292, rx: (30 + 300 * eOut(k)).toFixed(1), ry: (7 + 46 * eOut(k)).toFixed(1), opacity: (.8 * (1 - k)).toFixed(3) }); });
  // 2 verified, 4 painted sign, 5 shelves, 6 chalkboard, 7 chat
  const b = U(2, 3); show(tick.g, b > .01); set(tick.g, { transform: about(tick.x, tick.y, Math.max(.01, b), Math.max(.01, b), -8) });
  paint(ease(flat(4, .9)));
  goods(U(5, 3), U(5, 2.4), U(5, 2));
  const c = U(6); show(W2.ch, c > .01); set(W2.ch, { transform: about(124, 896, Math.max(.01, c)) }); chalk(part[6].on ? now - part[6].t : 9, .25, 1.1);
  const w = U(7, 3); show(chat, w > .01); set(chat, { transform: about(800, 590, Math.max(.01, w)) });
  // 8 kites
  KITES.forEach((o, i) => { const s = now - part[8].t - i * .13, u = part[8].on ? spring(s, .95, .72) : 1 - eOut(clamp((now - part[8].t) / .35)), vis = u > .01 && (!part[8].on || s > 0); show(o.g, vis); if (!vis) return;
    const x = lerp(o.ax, o.x, u) + 11 * Math.sin(t * 1.3 + i * 2), y = lerp(400, o.y, u) + 8 * Math.sin(t * 1.8 + i), r = 8 * Math.sin(t * 1.5 + i * 1.4), k = clamp(u * 2) * .9, bx = x - Math.sin(rad(r)) * 86 * k, by = y + Math.cos(rad(r)) * 86 * k;
    set(o.k, { transform: `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${k.toFixed(3)})` });
    set(o.s, { d: `M${x.toFixed(1)},${(y - 18).toFixed(1)} Q${((x + o.ax) / 2 + 14).toFixed(1)},${((y + 400) / 2 + 20).toFixed(1)} ${o.ax},400` });
    set(o.tail, { d: poly([...Array(13)].map((_, j) => [bx + 13 * Math.sin(t * 5 - j * .8 + i) * j / 12 - j * 1.5, by + j * 5 * k])) }); });
  // 9 lights
  const l = flat(9, 1); show(W2.lg, l > 0); W2.li.forEach((o, i) => { const u = clamp(l * 1.6 - (i / W2.li.length) * .6); set(o.b, { opacity: u.toFixed(2) }); set(o.h, { opacity: (u * (.38 + .08 * Math.sin(t * 3 + i * 1.7))).toFixed(3) }); });
  BIRDS.forEach(o => { if (!o.on) return show(o.o.b, false); kisFly(o.o, t, o.t1, o.i % 2 ? -320 : 980, 60 + o.i % 3 * 120, o.x, o.y, o.d, o.i); });
  // LimeDroid: worried in the dark, hops on every tick, jumps when all nine are on
  const hop = (a, d, h) => { const q = (t - a) / d; return q > 0 && q < 1 ? h * Math.sin(Math.PI * q) : 0; };
  const lift = hop(lastTick, .45, 70) + hop(joy + .4, .5, 130) + hop(joy + 1, .5, 130), pain = n ? 0 : 1, cheer = t - joy < 2.6 && t > joy ? 1 : 0, look = t - lastTick < 1.4 ? [-11, -5] : [10 * Math.sin(t * .5), 2];
  const q = t % 3.7, lid = q < .14 ? Math.sin(Math.PI * q / .14) : 0;
  poseDroid(droid, { x: 800, y: G + 12, sc: .62, lift, sq: .012 * Math.sin(t * 3), tilt: -3 * pain + 1.4 * Math.sin(t * 2), look, armL: cheer ? [235, 92] : t - lastTick < 1.2 ? [205, 92] : [118, 82], armR: cheer ? [-55 + 14 * Math.sin(t * 14), 92] : [62, 80], lid: Math.max(lid, .42 * pain), pain, happy: n ? 1 : 0, droop: 34 * pain + 3 * Math.sin(t * 2.4), led: n === 9 ? 'lime' : n ? 'calm' : 'red', t, tap: 0 });
  document.documentElement.style.setProperty('--night', (1 - day).toFixed(3));
}

const still = matchMedia('(prefers-reduced-motion: reduce)'), box = svgEl.parentNode;
let seen = false, raf = 0, prev = 0;
const clock = () => performance.now() / 1000 + 20;
// The whole shop, kites to pavement and LimeDroid with his speech bubble (x -60 to 1050), always fits in the part of the
// scene the tick list does not cover. Any extra width shows more street.
function view() { const r = box.getBoundingClientRect(); if (!r.width) return;
  const b = [...document.querySelectorAll('.board')].map(e => e.getBoundingClientRect()).find(e => e.width), free = b && b.left > r.left + 200 ? b.left - r.left - 12 : r.width;
  const k = Math.min(r.height / 1010, free / 1110), w = r.width / k, h = r.height / k, x = Math.max(-250, 495 - free / k / 2); // the drawn street starts at -250
  svgEl.setAttribute('viewBox', `${x.toFixed(0)} ${(950 - h).toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}`); }
function loop(ms) { raf = seen && !still.matches && !document.hidden ? requestAnimationFrame(loop) : 0; if (ms - prev < 30) return; prev = ms; draw(clock()); }
const wake = () => { if (still.matches) { part.forEach(p => { p.t = -99; }); BIRDS.forEach(o => { o.t1 = -99; }); lastTick = joy = -99; draw(40, true); } else if (!raf && seen) raf = requestAnimationFrame(loop); };
window.Shop = {
  view,
  // the client's own name on the sign: one line, or two when the name is long. The juice logo and juice board are not theirs, so they go.
  async name(raw) { const name = raw.trim().toUpperCase(); try { await document.fonts.load('62px Anton', name); } catch { /* falls back to the next font */ }
    const signs = [...svg.querySelectorAll('text')].filter(e => e.textContent === 'YOUR SHOP'), w = name.split(/\s+/);
    signs.forEach(e => { const fit = lines => { e.replaceChildren(...lines.map(l => { const s = document.createElementNS(NS, 'tspan'); s.textContent = l; return s; })); set(e, { 'font-size': 60, 'letter-spacing': 2 }); return Math.min(/[^\x00-\x7f]/.test(name) ? 48 : 60, 60 * 350 / Math.max(...[...e.children].map(s => s.getComputedTextLength()))); };
      let z = fit([name]), two = false; if (z < 40 && w.length > 1) { const cut = w.slice(1).map((_, i) => [w.slice(0, i + 1).join(' '), w.slice(i + 1).join(' ')]).sort((a, b) => Math.max(a[0].length, a[1].length) - Math.max(b[0].length, b[1].length))[0], z2 = Math.min(33, fit(cut)); if (z2 > z) { z = z2; two = true; } else z = fit([name]); }
      set(e, { 'font-size': z.toFixed(1), 'letter-spacing': (2 * z / 60).toFixed(2) }); [...e.children].forEach((s, i) => set(s, { x: 350, y: (346 + z * .43 + (two ? (i - .5) * 36 : 0)).toFixed(1) }));
      if (e.getAttribute('fill') === 'none') set(e, { fill: '#2A2430', stroke: 'none' }); });
    [...W2.sign.children].forEach(e => { if (e.tagName === 'g') show(e, false); });
    const board = [...W2.ch.querySelectorAll('text')]; ['COME', 'IN', 'We are on', 'Google'].forEach((x, i) => { if (board[i]) board[i].textContent = x; }); draw(clock(), true); },
  // parts already done when a client comes back: no replay, they are just there
  start(list) { part.forEach((p, i) => { p.on = list.includes(i); p.t = -99; }); BIRDS.forEach((o, k) => { o.on = k < list.length; o.t1 = -99; }); draw(clock(), true); },
  set(i, on) { const t = clock(); part[i].on = on; part[i].t = t; if (on) lastTick = t; const n = part.filter(p => p.on).length; if (n === 9) joy = t;
    BIRDS.forEach((o, k) => { const want = k < n; if (want && !o.on) o.t1 = t + 1.1; o.on = want; }); wake(); },
  // for pictures: everything settled
  pose(list) { part.forEach((p, i) => { p.on = list.includes(i); p.t = -99; }); BIRDS.forEach((o, k) => { o.on = k < list.length; o.t1 = -99; }); seen = false; lastTick = joy = -99; draw(41, true); },
  part: WD, droid
};
new ResizeObserver(view).observe(box); view(); draw(clock(), true);
new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(box);
document.addEventListener('visibilitychange', wake); still.addEventListener('change', wake);

})();
