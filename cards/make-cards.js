// Makes the visiting cards. Needs: npm i playwright qrcode @fontsource/gloock @fontsource/plus-jakarta-sans, and Python with pypdf.
// If the agency name or web address changes, change it here and run: node make-cards.js
const { chromium } = require('playwright'); const QR=require(require.resolve('qrcode',{paths:[process.env.CARD_TOOLS||__dirname]})); const fs=require('fs');
const OUT=__dirname+'/'; process.chdir(process.env.CARD_TOOLS||__dirname); const URL_='https://growvia-digital.growviadigital.workers.dev/card';
// All sizes in mm. Finished card 85.6 x 54 (bank card size), 3 mm bleed each side.
const W=85.6,H=54,B=3;
const people=[{id:'raghwendra',n:'Raghwendra',t:'+91 72751 98910',m:'raghwendrasingh408@gmail.com'},{id:'shivam',n:'Shivam',t:'+91 73984 45880',m:'yesterdayinsance@gmail.com'}];
const P=[[-4,49],[3,44.5],[7,46.5],[14,39],[18.5,41.8],[26,33.5],[30.5,36.8],[39,27],[43.5,30.5],[52,20.5],[55.5,23.2],[63,14.5]].map(([x,y])=>[x<0?x:x*.92,y]);
const at=x=>{for(let i=1;i<P.length;i++)if(x<=P[i][0]){const[a,b]=[P[i-1],P[i]];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return P[P.length-1][1]};
const peak=P[P.length-1];
const arc=(cx,cy,r,mid,half)=>{const a=(mid-half)*Math.PI/180,b=(mid+half)*Math.PI/180;return `M${cx+r*Math.cos(a)} ${cy+r*Math.sin(a)}A${r} ${r} 0 0 1 ${cx+r*Math.cos(b)} ${cy+r*Math.sin(b)}`};
const defs=`<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" x1="0" y1="50" x2="66" y2="12"><stop offset="0" stop-color="#b9822f"/><stop offset=".55" stop-color="#d9a54a"/><stop offset="1" stop-color="#f3d08c"/></linearGradient><linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#800020"/><stop offset="1" stop-color="#c2243f"/></linearGradient></defs>`;
const logo=(x,y,k,foil)=>`<g transform="translate(${x} ${y}) scale(${k})">${foil?'':`<rect width="9" height="9" rx="1.9" fill="url(#m)"/><path transform="translate(1.5 1.5) scale(.25)" d="M4 16l5-5 4 4 7-8" fill="none" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
 <text x="11.3" y="4.9" font-size="5.1" font-weight="800" letter-spacing="-.08" fill="#f5eff1">Growvia</text><text x="11.45" y="8.6" font-size="2.35" font-weight="600" letter-spacing=".62" fill="#c9bcc0">DIGITAL</text>`}</g>`;
function front(foil){ const c=foil?'#000':'url(#g)'; let bars='';
 if(!foil){const t=['#2a0710','#3d0a17','#5c0f22','#33091a','#4a0c1c'];let i=0;for(let x=-3;x<55.5;x+=2.35,i++){const lift=[3.4,6.2,4.4,8,5][i%5];const y=at(x+.9)+lift;bars+=`<rect x="${x}" y="${y}" width="1.75" height="${H+B+1-y}" fill="${t[(i*2)%5]}"/>`}}
 return (foil?'':`<rect x="-3" y="-3" width="91.6" height="60" fill="#070707"/>`)+bars+
 `<path d="M${P.map(p=>p.join(' ')).join('L')}" fill="none" stroke="${c}" stroke-width=".95" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${peak[0]}" cy="${peak[1]}" r="1.55" fill="${foil?'#000':'#f3d08c'}"/>`+
 [4.6,7.7,10.8].map(r=>`<path d="${arc(peak[0],peak[1],r,-8,42)}" fill="none" stroke="${foil?'#000':'#ecc073'}" stroke-width=".95" stroke-linecap="round"/>`).join('')+
 logo(6,6,1,foil)+(foil?'':`<g font-weight="700" font-size="3.9" fill="#f5eff1"><text x="62" y="38.6">Tap your</text><text x="62" y="43.2">phone</text></g><text x="62" y="48" font-size="2.4" font-weight="500" fill="#c9bcc0">to reach us</text>`);}
function back(qr){ const n=qr.modules.size,s=19.6/n,qx=57.8,qy=8.2;let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.modules.get(r,c)){let e=c;while(e+1<n&&qr.modules.get(r,e+1))e++;d+=`M${(qx+c*s).toFixed(3)} ${(qy+r*s).toFixed(3)}h${((e-c+1)*s).toFixed(3)}v${(s+.01).toFixed(3)}h-${((e-c+1)*s).toFixed(3)}z`;c=e}
 return `<rect x="-3" y="-3" width="91.6" height="60" fill="#4a0c1c"/>`+
 people.map((p,i)=>{const y=i*25.2;return `<text x="5.8" y="${12.4+y}" font-family="Gloock" font-size="7" fill="#fffaf6">${p.n}</text><text x="6" y="${18.2+y}" font-size="3.5" font-weight="700" fill="#ecc073">${p.t}</text><text x="6" y="${22.8+y}" font-size="2.7" font-weight="500" fill="#f0dfe2">${p.m}</text>`}).join('')+
 `<path d="M6 27.7H49.7" stroke="#8a3a4c" stroke-width=".25"/>`+
 `<rect x="55.6" y="6" width="24" height="24" rx="1.6" fill="#fffaf6"/><path d="${d}" fill="#14050a"/><text x="79.6" y="34.4" text-anchor="end" font-size="2.35" font-weight="600" fill="#f0dfe2">Scan to reach us</text>`+
 `<text x="79.6" y="40.4" text-anchor="end" font-size="2.75" font-weight="700" fill="#fffaf6">Growvia Digital</text><text x="79.6" y="44.5" text-anchor="end" font-size="2.35" font-weight="500" fill="#f0dfe2">E-commerce &amp;</text><text x="79.6" y="48" text-anchor="end" font-size="2.35" font-weight="500" fill="#f0dfe2">social media</text>`;}
const svg=(b,trim)=>`<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" viewBox="${trim?`0 0 ${W} ${H}`:`-3 -3 ${W+6} ${H+6}`}" font-family="'Plus Jakarta Sans'">${defs}${b}</svg>`;
const f64=(f,n,w)=>`@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${f}-latin-${w}-normal.woff2`).toString('base64')}) format("woff2")}`;
const head='<style>'+f64('gloock/files/gloock','Gloock',400)+[500,600,700,800].map(w=>f64('plus-jakarta-sans/files/plus-jakarta-sans','Plus Jakarta Sans',w)).join('')+'</style>';
(async()=>{ const qr=QR.create(URL_,{errorCorrectionLevel:'M'}); console.log('qr modules',qr.modules.size,'mm each',(19.6/qr.modules.size).toFixed(2));
 const b=await chromium.launch(); const load=async(p,h)=>{await p.setContent(h,{waitUntil:'load'});await p.evaluate(()=>Promise.all([...document.fonts].map(f=>f.load())))};
 const pdf=async(name,pages)=>{const p=await b.newPage();await load(p,head+`<style>@page{size:${W+6}mm ${H+6}mm;margin:0}body{margin:0;-webkit-print-color-adjust:exact}div{width:${W+6}mm;height:${H+6}mm;overflow:hidden;break-after:page}div:last-child{break-after:auto}svg{display:block;width:100%;height:100%}</style>`+pages.map(x=>`<div>${svg(x)}</div>`).join(''));
  if(!await p.evaluate(()=>document.fonts.check('20px Gloock')&&document.fonts.check('800 20px "Plus Jakarta Sans"')))throw Error('fonts missing');
  const over=await p.evaluate(()=>[...document.querySelectorAll('text')].map(t=>{const r=t.getBBox();return [t.textContent,+r.x.toFixed(1),+(r.x+r.width).toFixed(1)]}).filter(r=>r[1]>=5&&r[2]>80||r[1]<4)); const hit=await p.evaluate(()=>[...document.querySelectorAll('div')].flatMap(d=>{const t=[...d.querySelectorAll('text')],q=d.querySelector('rect[width="24"]'),e=q?[...t,q]:t,b=e.map(x=>x.getBoundingClientRect()),o=[];for(let i=0;i<e.length;i++)for(let j=i+1;j<e.length;j++){const a=b[i],c=b[j],x=Math.min(a.right,c.right)-Math.max(a.left,c.left),y=Math.min(a.bottom,c.bottom)-Math.max(a.top,c.top);if(x>0&&y>6)o.push(e[i].textContent+' x '+(e[j].textContent||'QR'))}return o})); console.log(name,'overlaps',hit); if(over.length)console.log('outside safe area',over);
  await p.pdf({path:OUT+name,preferCSSPageSize:true,printBackground:true});await p.close()};
 await Promise.all([pdf('print-card.pdf',[front(),back(qr)]),pdf('print-gold-foil-layer.pdf',[front(true)])]);
 // Picture of the finished cards
 const p=await b.newPage({viewport:{width:1600,height:1200},deviceScaleFactor:2});
 await load(p,head+`<style>body{margin:0;width:1600px;height:1200px;overflow:hidden;background:radial-gradient(1100px 800px at 30% 15%,#3a2a2e,#1b1416 60%,#120d0f);position:relative}
 .c{position:absolute;width:800px;height:${800*H/W}px;border-radius:${800*3.18/W}px;overflow:hidden;box-shadow:0 0 0 1px rgba(255,255,255,.09),0 2px 3px rgba(0,0,0,.6),0 18px 28px rgba(0,0,0,.45),0 50px 90px rgba(0,0,0,.5)}
 .c.s{width:720px;height:${720*H/W}px;border-radius:${720*3.18/W}px}.c svg{display:block;width:100%;height:100%}.c::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,rgba(255,255,255,.09),rgba(255,255,255,0) 38%)}</style>
 <div class="c" style="left:120px;top:90px;transform:rotate(-4deg)">${svg(front(),1)}</div><div class="c" style="left:680px;top:600px;transform:rotate(3deg)">${svg(back(qr),1)}</div>`);
 await p.screenshot({path:OUT+'preview.png'}); await b.close();
 // Tell the printer where to cut
 require('child_process').execFileSync('python3',['-c',`import sys
from pypdf import PdfWriter
from pypdf.generic import RectangleObject as R
mm=72/25.4
for f in sys.argv[1:]:
    w=PdfWriter(clone_from=f)
    for p in w.pages: p.trimbox=R([3*mm,3*mm,88.6*mm,57*mm]); p.bleedbox=p.mediabox
    w.write(f)`,OUT+'print-card.pdf',OUT+'print-gold-foil-layer.pdf']);
})().catch(e=>{console.log('FAILED',e.message);process.exit(1)});
