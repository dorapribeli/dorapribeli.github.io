/* motion.js – "Sync or motion?": did global synchrony really rise under psilocybin, or did heads just move more?
   Data: motion-data.js (MOTION), exported by scripts/19_export_motion_web.py – per-person CHANGES (n = 58)
   and group statistics from work/results/motion; one example person's two runs for the close-up panel.
   Everything drawn here is measured data; nothing is simulated. */
(function(){
const G=Glow3D,M=MOTION,$=id=>document.getElementById(id);

/* ------------------------------------------------------------------ texts */
const I18N={
 en:{
  title:'Sync or motion? – what head movement did to my psilocybin result – Dóra Pribeli',
  eyebrow:'Part 3 · head motion · rest, 58 people',h1:'Sync or <em>motion</em>?',
  lede:'At first the brain regions seemed to pulse more together under psilocybin. Then I looked at how much people moved.',
  prev:'← The valley',back:'Back',next:'Next',limits:'ℹ︎ Limits',
  mR:'Synchrony',mT:'Tempo',thrL:'moved at most',full:'Fullscreen',reset:'Reset',
  exH:'One person, two scans',exFD:'head motion (FD)',exR:'synchrony R(t)',before:'before',during:'during',
  exSub:(a,b)=>`mean motion ${a} → <b>${b} mm</b>`,
  varH:'Without extra motion, five ways',raw:'raw change',
  vName:{std:'regression to ΔFD = 0',fdreg:'motion regressed out',censored:'jerky moments cut out',matched:'motion-matched people',gsr:'global signal removed',still:'only the stillest people'},
  axX:'change in head motion (mm) →',axR:'change in synchrony',axT:'change in tempo (log knee)',zero:'no extra motion',
  meanL:v=>`average change ${v}`,atMean:v=>`at average motion: ${v}`,atZero:(v,p)=>`without extra motion: ${v} (${p})`,
  keep:(k,n,m)=>`${k} of ${n} people · mean ${m}`,
  tip:(i,x,y,yl)=>`person ${i}<br><span class="m">motion</span> ${x} mm <span class="m">· ${yl}</span> ${y}`,
  emb:['1 · Every dot is a person: on average, synchrony rose a little','2 · …but those who moved more (brighter dots) rose more (r = 0.64)','3 · Without extra motion only +0.010 would remain (p = 0.44)','4 · The tempo change does not follow head motion'],
  s:[
   ()=>`<b>It looked like a result.</b> Every dot is one person (rest, <span class="num">n = 58</span>): how much their global synchrony ⟨R⟩ changed under psilocybin. On average it rose by <span class="num">+0.031</span>: the regions pulsed a little more together. With a plain paired test that is borderline (<span class="num">p = 0.053</span>).<div class="look"><b>Look at</b> the gold line: the average of the dots sits above zero.</div>`,
   ()=>`<b>But the heads moved too.</b> In the psilocybin session two thirds of the people moved more (mean framewise displacement <span class="num">0.101 → 0.117 mm</span>), and head motion is known to inflate fMRI synchrony. Now every dot moves sideways to its own change in motion.<div class="look"><b>Look at</b> the dots: they line up on a slope (<span class="num">r = 0.64</span>). Bottom left: one person whose motion doubled.</div>`,
   ()=>`<b>Two questions, two answers.</b> The line through the dots answers two different questions. At the <em>average</em> increase in motion it gives <span class="num">+0.031</span>. If nobody had moved more (ΔFD = 0), only <span class="num">+0.010</span> would remain (<span class="num">p = 0.44</span>). My first motion correction centred the motion variable and so, by mistake, answered the first question. The corrected test answers the second.<div class="look"><b>Look at</b> the two rings on the line: grey at average motion, white at no extra motion.</div>`,
   ()=>`<b>Five ways to remove motion.</b> Regressing motion out of the signals, cutting the jerky moments, comparing motion-matched people, removing the global signal: all leave a small, non-significant effect. Only the stillest 33 people show <span class="num">+0.042</span> (<span class="num">p = 0.02</span>). So the honest answer is: with these data a rise in synchrony can be <i>neither claimed nor excluded</i>.<div class="look"><b>Look at</b> the panel bottom right, and drag the slider top right to keep only people whose motion barely changed.</div>`,
   ()=>`<b>Now the same test for the tempo.</b> The other change, the faster fluctuation of the signals (<a href="spectral-shift.html">next part</a>), plotted against motion in exactly the same way. The dots form a flat band (<span class="num">r = 0.11</span>), and without extra motion the effect is just as large: <span class="num">+0.41</span> in log knee frequency (<span class="num">p &lt; 0.001</span>).<div class="look"><b>Look at</b> the white ring: it stays far above zero. This effect does not come from motion.</div>`,
   ()=>`<b>What I learned.</b> Knowing the name of a correction step is not enough: it has to be checked on simulated data where the right answer is known. And without a placebo session, extra motion and the drug effect stay tangled. Inside a scan, synchrony hardly follows moment-to-moment motion (<span class="num">r ≈ 0.01</span> before, <span class="num">0.07</span> during), so this is not a frame-by-frame artefact, rather a shared cause such as arousal or breathing. <a href="spectral-shift.html">Next: the shift →</a>`
  ],
  limH:'What this does not show',
  lim:`<ul>
   <li><b>Open label, fixed order.</b> PsiConnect has no placebo, and the psilocybin session is always the second. Motion, arousal, breathing and the drug effect change together.</li>
   <li><b>A linear correction.</b> "Without extra motion" extrapolates a straight line to ΔFD = 0. If motion acted non-linearly, the corrected value would be off; that is why five other controls are shown.</li>
   <li><b>One summary of motion.</b> Mean framewise displacement per scan. DVARS gave the same picture.</li>
   <li><b>The global signal is not only noise.</b> Removing it erases the synchrony change, but it may also remove real, brain-wide activity.</li>
   <li><b>The stillest people are few.</b> n = 33 (motion below 0.15 mm in both scans, change below 0.03 mm). Their larger effect is one reason the question stays open.</li>
  </ul><p>Data: PsiConnect (OpenNeuro ds006110). Code and full report: <a href="https://github.com/dorapribeli/psilocybin-fmri-models" target="_blank" rel="noopener">psilocybin-fmri-models</a>, docs/04, sections C3, C4 and C9.</p>`
 },
 hu:{
  title:'Szinkron vagy mozgás? – mit csinált a fejmozgás a pszilocibin-eredményemmel – Pribeli Dóra',
  eyebrow:'3. rész · fejmozgás · nyugalom, 58 ember',h1:'Szinkron vagy <em>mozgás</em>?',
  lede:'Elsőre úgy tűnt, hogy pszilocibin alatt az agyterületek jobban együtt ingadoznak. Aztán megnéztem, ki mennyit mozgott.',
  prev:'← A völgy',back:'Vissza',next:'Tovább',limits:'ℹ︎ Korlátok',
  mR:'Szinkron',mT:'Tempó',thrL:'legfeljebb ennyivel többet mozgott',full:'Teljes képernyő',reset:'Alaphelyzet',
  exH:'Egy ember, két felvétel',exFD:'fejmozgás (FD)',exR:'szinkron R(t)',before:'előtte',during:'alatta',
  exSub:(a,b)=>`átlagos mozgás ${a} → <b>${b} mm</b>`,
  varH:'Mozgásnövekedés nélkül, ötféleképpen',raw:'nyers változás',
  vName:{std:'regresszió ΔFD = 0-ra',fdreg:'+ mozgás kivonva a jelekből',censored:'mozgó pillanatok kivágva',matched:'mozgás szerint párosítva',gsr:'globális jel eltávolítva',still:'csak a legnyugodtabbak'},
  axX:'a fejmozgás változása (mm) →',axR:'a szinkron változása',axT:'a tempó változása (log térd)',zero:'nincs több mozgás',
  meanL:v=>`átlagos változás ${v}`,atMean:v=>`átlagos mozgásnál: ${v}`,atZero:(v,p)=>`mozgásnövekedés nélkül: ${v} (${p})`,
  keep:(k,n,m)=>`${n} emberből ${k} · átlag ${m}`,
  tip:(i,x,y,yl)=>`${i}. ember<br><span class="m">mozgás</span> ${x} mm <span class="m">· ${yl}</span> ${y}`,
  emb:['1 · Minden pont egy ember: átlagosan kicsit nőtt a szinkron','2 · …de akinek jobban nőtt a mozgása (világosabb pont), annak a szinkronja is (r = 0,64)','3 · Mozgásnövekedés nélkül csak +0,010 maradna (p = 0,44)','4 · A tempóváltozás nem követi a fejmozgást'],
  s:[
   ()=>`<b>Eredménynek tűnt.</b> Minden pont egy ember (nyugalom, <span class="num">n = 58</span>): mennyit változott a globális szinkronja (⟨R⟩) pszilocibin alatt. Átlagosan <span class="num">+0,031</span>-gyel nőtt: a területek kicsit jobban együtt ingadoztak. Sima páros teszttel ez határeset (<span class="num">p = 0,053</span>).<div class="look"><b>Figyeld</b> az arany vonalat: a pontok átlaga a nulla fölött van.</div>`,
   ()=>`<b>Csakhogy a fejek is mozogtak.</b> A pszilocibines ülésen az emberek kétharmada többet mozgott (az átlagos elmozdulás <span class="num">0,101 → 0,117 mm</span>), a fejmozgásról pedig tudjuk, hogy megnöveli az fMRI-ben mért szinkront. Most minden pont oldalra csúszik a saját mozgásváltozásához.<div class="look"><b>Figyeld</b> a pontokat: egy emelkedő mentén sorakoznak (<span class="num">r = 0,64</span>). Bal alul: egy ember, akinek a mozgása megduplázódott.</div>`,
   ()=>`<b>Két kérdés, két válasz.</b> A pontokra illesztett egyenes két különböző kérdésre felel. <em>Átlagos</em> mozgásnövekedés mellett <span class="num">+0,031</span>-et ad. Ha viszont senki nem mozgott volna többet (ΔFD = 0), csak <span class="num">+0,010</span> maradna (<span class="num">p = 0,44</span>). Az első mozgáskorrekcióm a mozgásváltozót centrálta, így tévedésből az első kérdésre felelt. A javított teszt a másodikra.<div class="look"><b>Figyeld</b> a két kört az egyenesen: szürke az átlagos mozgásnál, fehér a mozgásnövekedés nélkül.</div>`,
   ()=>`<b>Ötféle módon a mozgás nélkül.</b> A mozgás kivonása a jelekből, a mozgó pillanatok kivágása, mozgás szerint párosított emberek, a globális jel eltávolítása: mindegyik után kicsi, nem szignifikáns hatás marad. Csak a legnyugodtabb 33 embernél jön ki <span class="num">+0,042</span> (<span class="num">p = 0,02</span>). A becsületes válasz ezért: ezekkel az adatokkal a szinkron növekedése <i>se nem állítható, se nem zárható ki</i>.<div class="look"><b>Figyeld</b> a jobb alsó panelt, és húzd a jobb felső csúszkát, hogy csak azok maradjanak, akiknek alig változott a mozgása.</div>`,
   ()=>`<b>Most ugyanez a tempóval.</b> A másik változás, a jelek gyorsabb ingadozása (<a href="spectral-shift.html">következő rész</a>), pontosan ugyanígy a mozgás függvényében. A pontok vízszintes sávot alkotnak (<span class="num">r = 0,11</span>), és mozgásnövekedés nélkül is ugyanakkora a hatás: a térdfrekvencia logaritmusában <span class="num">+0,41</span> (<span class="num">p &lt; 0,001</span>).<div class="look"><b>Figyeld</b> a fehér kört: messze a nulla fölött marad. Ez a hatás nem a mozgásból jön.</div>`,
   ()=>`<b>Amit tanultam.</b> Egy korrekciós lépésről nem elég tudni a nevét: szimulált adaton, ahol ismert a helyes válasz, ellenőrizni kell, hogy tényleg azt csinálja-e. Placebós ülés nélkül pedig a több mozgás és a szer hatása összefonódik. Egy felvételen belül a szinkron alig követi a pillanatnyi mozgást (<span class="num">r ≈ 0,01</span> előtte, <span class="num">0,07</span> alatta), tehát nem képkockánkénti műtermékről van szó, inkább közös okról, például az éberségről vagy a légzésről. <a href="spectral-shift.html">Tovább: az eltolódás →</a>`
  ],
  limH:'Mit nem mutat ez az oldal',
  lim:`<ul>
   <li><b>Nyílt címkés, rögzített sorrend.</b> A PsiConnectben nincs placebo, és a pszilocibines ülés mindig a második. A mozgás, az éberség, a légzés és a szer hatása együtt változik.</li>
   <li><b>Lineáris korrekció.</b> A „mozgásnövekedés nélkül” egy egyenest hosszabbít meg ΔFD = 0-ig. Ha a mozgás nem lineárisan hat, a korrigált érték téved; ezért látszik még öt másik ellenőrzés.</li>
   <li><b>A mozgás egyetlen számmal.</b> Felvételenként az átlagos elmozdulás (FD). A DVARS ugyanezt a képet adta.</li>
   <li><b>A globális jel nem csak zaj.</b> Eltávolítva eltűnik a szinkronváltozás, de valódi, egész agyra kiterjedő aktivitás is elveszhet vele.</li>
   <li><b>Kevés a legnyugodtabb ember.</b> n = 33 (mindkét felvételen 0,15 mm alatti mozgás, 0,03 mm alatti változás). Az ő nagyobb hatásuk az egyik oka, hogy a kérdés nyitva marad.</li>
  </ul><p>Adat: PsiConnect (OpenNeuro ds006110). Kód és teljes jelentés: <a href="https://github.com/dorapribeli/psilocybin-fmri-models" target="_blank" rel="noopener">psilocybin-fmri-models</a>, docs/04, C3, C4 és C9.</p>`
 }
};
const {L,t}=G.i18n(I18N);document.title=t('title');
const lim=$('limBody');if(lim)lim.innerHTML=t('lim');
const num=(v,d)=>{const s=G.fmt(v,d);return L==='hu'?s.replace('.',','):s};
const sgn=(v,d)=>(v>=0?'+':'−')+num(Math.abs(v),d);
const pf=p=>p<0.001?(L==='hu'?'< 0,001':'< 0.001'):num(p,p<0.1?3:2);
const pT=p=>p<0.001?'p '+pf(p):'p = '+pf(p);

/* ------------------------------------------------------------------ data */
const N=M.n;
const sets=[{x:M.dfd,y:M.dR,line:M.R.line,effect0:M.R.effect0,p0:M.R.p0,r:M.R.r,ylab:()=>t('axR'),lo:-0.25,hi:0.36,tick:0.1,d:3},
            {x:M.tempo.dfd,y:M.tempo.d,line:M.tempo.line,effect0:M.tempo.effect0,p0:M.tempo.p0,r:M.tempo.r,ylab:()=>t('axT'),lo:-1.1,hi:1.6,tick:0.5,d:2}];
const xLo=-0.12,xHi=0.26;
const order=[...Array(N).keys()];
/* beeswarm offsets for the "column" view: sort by value, spread neighbours sideways */
function swarm(y){const idx=[...order].sort((a,b)=>y[a]-y[b]),off=new Float64Array(N);
  idx.forEach((i,k)=>{off[i]=((k%5)-2)*0.012+((Math.floor(k/5)%2)?0.006:0)});return off}
const swarmOff=sets.map(s=>swarm(s.y));
const EMB0=/[?&]embed\b/.test(location.search);  /* in the written report: the article's amber (psilocybin change), brighter = more extra motion */
const WAKE=G.hex(EMB0?'#7a5a22':'#5cc8ff'),PSY=G.hex(EMB0?'#ffc04d':'#ff5fb2'),GOLD=G.hex('#ffd36b'),WHITE=[.95,.96,1];
/* dot colour: how much more the person moved (blue = less, pink = more) */
const rank=x=>{const s=[...x].sort((a,b)=>a-b);return x.map(v=>s.indexOf(v)/(x.length-1))};
const colOf=sets.map(s=>rank(s.x).map(q=>G.mix(WAKE,PSY,G.clamp(q*1.15-.05,0,1))));

/* ------------------------------------------------------------------ state */
const EMBED=/[?&]embed\b/.test(location.search);if(EMBED)document.documentElement.classList.add('embed');
let ySet=0,spread=0,tSpread=0,morph=0,tMorph=0,showMean=1,tShowMean=1,showLine=0,tShowLine=0,thr=0.26,hover=-1;
const pos=order.map(i=>({x:0,y:sets[0].y[i]}));

/* ------------------------------------------------------------------ scene */
const canvas=$('gl'),ctx=canvas.getContext('2d');
let W=1,H=1,dpr=1,box={l:0,r:1,t:0,b:1};
function resize(){dpr=Math.min(devicePixelRatio||1,EMBED?1.25:2);W=canvas.width=Math.round(innerWidth*dpr);H=canvas.height=Math.round(innerHeight*dpr);
  const wide=innerWidth>980,u=dpr;
  if(EMBED)box={l:70*u,r:W-30*u,t:30*u,b:H-80*u};
  else box={l:(wide?Math.max(500,innerWidth*0.38):60)*u,r:W-(wide?60:30)*u,t:(wide?150:innerWidth<=520?178:120)*u,b:H-(innerHeight>760&&wide?250:120)*u}}
addEventListener('resize',resize);resize();
const X=v=>box.l+(v-xLo)/(xHi-xLo)*(box.r-box.l);
function Y(v){const a=sets[0],b=sets[1],lo=a.lo+(b.lo-a.lo)*morph,hi=a.hi+(b.hi-a.hi)*morph;return box.b-(v-lo)/(hi-lo)*(box.b-box.t)}
const colX=()=>(X(xLo)+X(xHi))/2;

function drawAxes(){
  const u=dpr,s=sets[ySet];ctx.save();ctx.globalAlpha=1;ctx.strokeStyle='rgba(160,175,215,.16)';ctx.lineWidth=1*u;
  ctx.font=`${11*u}px "IBM Plex Mono",monospace`;ctx.fillStyle='#8a93ab';
  /* horizontal ticks of the current measure */
  const lo=s.lo,hi=s.hi;for(let v=Math.ceil(lo/s.tick)*s.tick;v<=hi+1e-9;v+=s.tick){const y=Y(v);
    ctx.beginPath();ctx.moveTo(box.l,y);ctx.lineTo(box.r,y);ctx.strokeStyle=Math.abs(v)<1e-9?'rgba(232,236,246,.45)':'rgba(160,175,215,.10)';ctx.stroke();
    ctx.textAlign='right';ctx.fillText(Math.abs(v)<1e-9?'0':sgn(v,1),box.l-8*u,y+4*u)}
  ctx.save();ctx.translate(box.l-46*u,(box.t+box.b)/2);ctx.rotate(-Math.PI/2);ctx.textAlign='center';ctx.fillText(s.ylab(),0,0);ctx.restore();
  /* x axis appears with the spread */
  ctx.globalAlpha=spread;ctx.textAlign='center';
  for(const v of [-0.1,0,0.1,0.2]){const x=X(v);ctx.beginPath();ctx.moveTo(x,box.b);ctx.lineTo(x,box.b+5*u);ctx.strokeStyle='rgba(160,175,215,.35)';ctx.stroke();ctx.fillText(num(v,1),x,box.b+18*u)}
  ctx.textAlign='left';ctx.fillText(t('axX'),box.l,box.b+36*u);
  /* the "no extra motion" line */
  const x0=X(0);ctx.setLineDash([4*u,5*u]);ctx.strokeStyle='rgba(232,236,246,.35)';ctx.beginPath();ctx.moveTo(x0,box.t);ctx.lineTo(x0,box.b);ctx.stroke();ctx.setLineDash([]);
  if(!(EMBED&&innerWidth<=520&&showLine>0.3)){ctx.fillStyle='#e8ecf6';ctx.textAlign='left';ctx.fillText(t('zero'),x0+6*u,box.t+12*u)}
  ctx.restore()}

function keptMean(){let s=0,k=0;const S=sets[ySet];for(let i=0;i<N;i++)if(Math.abs(S.x[i])<=thr){s+=S.y[i];k++}return [k,k?s/k:NaN]}

function drawScene(){
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.fillStyle='#05060c';ctx.fillRect(0,0,W,H);
  drawAxes();const u=dpr,S=sets[ySet];const labs=[];
  /* mean line (gold) */
  if(showMean>0.01){const [k,m]=keptMean();const y=Y(m);ctx.globalAlpha=showMean;ctx.strokeStyle='#ffd36b';ctx.lineWidth=2*u;
    ctx.beginPath();ctx.moveTo(box.l,y);ctx.lineTo(box.r,y);ctx.stroke();
    labs.push({s:thr<0.25?t('keep',k,N,sgn(m,S.d)):t('meanL',sgn(m,S.d)),x:box.r,y:y-8*u,a:'right',c:'#ffd36b',al:showMean})}
  /* regression line and the two answers */
  if(showLine>0.01){const [a,b]=S.line,x1=X(xLo),x2=X(xHi);ctx.globalAlpha=showLine*.9;ctx.strokeStyle='#e8ecf6';ctx.lineWidth=1.6*u;
    ctx.beginPath();ctx.moveTo(x1,Y(a*xLo+b));ctx.lineTo(x2,Y(a*xHi+b));ctx.stroke();
    const xm=M.R.mean_dfd,ring=(x,y,c,r)=>{ctx.beginPath();ctx.arc(x,y,r*u,0,2*Math.PI);ctx.strokeStyle=c;ctx.lineWidth=2.5*u;ctx.stroke()};
    ctx.globalAlpha=showLine;ctx.font=`500 ${13*u}px "IBM Plex Mono",monospace`;ctx.textAlign='left';
    if(ySet===0){const ym=Y(a*xm+b);ring(X(xm),ym,'#8a93ab',9);labs.push({s:t('atMean',sgn(a*xm+b,3)),x:X(xm)+14*u,y:ym-14*u,a:'left',c:'#aab3c9',al:showLine})}
    const y0=Y(b);ring(X(0),y0,'#ffffff',11);labs.push({s:t('atZero',sgn(S.effect0,S.d),pT(S.p0)),x:X(0)+18*u,y:y0+(ySet===0?30:-20)*u,a:'left',c:'#ffffff',al:showLine})}
  /* people */
  ctx.globalCompositeOperation='lighter';
  for(let i=0;i<N;i++){const p=pos[i],c=colOf[ySet][i],keep=Math.abs(S.x[i])<=thr,big=(i===hover?2.2:1)*(EMBED?22:26)*u;
    G.glow(ctx,p.sx,p.sy,big,c,keep?.95:.18)}
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
  /* labels last, above the dots, with a dark halo; kept inside the canvas and moved apart when they would collide */
  ctx.font=`500 ${(innerWidth<=520?11.5:13)*u}px "IBM Plex Mono",monospace`;ctx.textAlign='left';ctx.lineJoin='round';const placed=[];
  /* small embed: once the fitted line is shown, keep only its answer at no extra motion (the others crowd the dots) */
  const show=(EMBED&&innerWidth<=520&&showLine>0.3)?labs.filter(L_=>L_.c==='#ffffff'):labs;
  for(const L_ of show){const w=ctx.measureText(L_.s).width;let x0=L_.a==='right'?L_.x-w:L_.x;x0=Math.max(6*u,Math.min(x0,W-6*u-w));let y=L_.y;
    for(let g=0;g<6;g++){const hit=placed.find(r=>x0<r.x1&&r.x0<x0+w&&y-12*u<r.y1&&r.y0<y+3*u);if(!hit)break;y=hit.y1+14*u}
    placed.push({x0,x1:x0+w,y0:y-12*u,y1:y+3*u});ctx.globalAlpha=L_.al;ctx.strokeStyle='rgba(5,6,12,.92)';ctx.lineWidth=5*u;ctx.strokeText(L_.s,x0,y);ctx.fillStyle=L_.c;ctx.fillText(L_.s,x0,y)}
  ctx.globalAlpha=1}

function stepDots(dt){
  const k=1-Math.exp(-dt*3.2);spread+=(tSpread-spread)*k;morph+=(tMorph-morph)*k;showMean+=(tShowMean-showMean)*k;showLine+=(tShowLine-showLine)*k;
  const A=sets[0],B=sets[1],cx=colX();
  for(let i=0;i<N;i++){const p=pos[i];
    const y=A.y[i]*(1-morph)+B.y[i]*morph,xv=(A.x[i]*(1-morph)+B.x[i]*morph);
    const xc=cx+(swarmOff[0][i]*(1-morph)+swarmOff[1][i]*morph)*(box.r-box.l)*0.9;
    p.sx=xc+(X(xv)-xc)*spread;p.sy=Y(y)}}

/* ------------------------------------------------------------------ side panels (not in embed) */
function drawExample(){
  const c=$('exC');if(!c)return;const d=G.fitCanvas(c),x=c.getContext('2d'),w=c.width,h=c.height;x.clearRect(0,0,w,h);
  const E=M.example,n=E.baseline.fd.length,hh=h/2-6*d,pad=4*d;
  const lane=(arr,y0,max,col,alpha)=>{x.beginPath();arr.forEach((v,i)=>{const px=pad+i/(n-1)*(w-2*pad),py=y0+hh-Math.min(1,v/max)*hh;i?x.lineTo(px,py):x.moveTo(px,py)});
    x.globalAlpha=alpha;x.strokeStyle=col;x.lineWidth=1.3*d;x.stroke();x.globalAlpha=1};
  lane(E.baseline.fd,0,0.5,'#5cc8ff',.9);lane(E.psilocybin.fd,0,0.5,'#ff5fb2',.9);
  lane(E.baseline.R,hh+12*d,1,'#5cc8ff',.8);lane(E.psilocybin.R,hh+12*d,1,'#ff5fb2',.8);
  x.font=`${10*d}px "IBM Plex Mono",monospace`;x.fillStyle='#8a93ab';x.fillText(t('exFD'),pad,10*d);x.fillText(t('exR'),pad,hh+22*d)}
function drawVariants(){
  const c=$('varC');if(!c)return;const d=G.fitCanvas(c),x=c.getContext('2d'),w=c.width,h=c.height;x.clearRect(0,0,w,h);
  const rows=[{k:'raw',v:M.R.mean,p:M.R.p_plain,n:N,raw:true},{k:'std',v:M.R.effect0,p:M.R.p0,n:N},...M.variants.map(v=>({k:v.key,v:v.effect,p:v.p,n:v.n}))];
  const lab=158*d,vw=112*d,lo=-0.02,hi=0.05,X0=v=>lab+(v-lo)/(hi-lo)*(w-lab-vw-8*d),rh=h/rows.length;
  x.strokeStyle='rgba(232,236,246,.35)';x.beginPath();x.moveTo(X0(0),0);x.lineTo(X0(0),h);x.stroke();
  x.font=`${10.5*d}px "IBM Plex Mono",monospace`;x.textBaseline='middle';
  rows.forEach((r,i)=>{const y=(i+.5)*rh,col=r.raw?'#ffd36b':r.k==='still'?'#a99bff':'#e8ecf6';
    x.fillStyle='#8a93ab';x.textAlign='left';x.fillText(r.raw?t('raw'):t('vName')[r.k],0,y);
    x.fillStyle=col;x.globalAlpha=r.p<0.05?1:.55;const a=X0(0),b=X0(r.v);x.fillRect(Math.min(a,b),y-4*d,Math.abs(b-a),8*d);x.globalAlpha=1;
    x.textAlign='left';x.fillStyle='#e8ecf6';x.fillText(`${sgn(r.v,3)}  ${pT(r.p)}`,w-vw,y)})}

/* ------------------------------------------------------------------ controls */
const tip=$('tip');
function setSet(k){ySet=k;tMorph=k;document.querySelectorAll('#mSeg button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.m===k)))}
if(!EMBED){
  document.querySelectorAll('#mSeg button').forEach(b=>b.addEventListener('click',()=>{setSet(+b.dataset.m);tSpread=1;tShowLine=1}));
  const thrIn=$('thrIn'),thrOut=$('thrOut');
  const setThr=v=>{thr=v;thrOut.textContent=v>=0.25?(L==='hu'?'mind':'all'):num(v,2)};
  thrIn.addEventListener('input',()=>{setThr(+thrIn.value);tShowMean=1;tSpread=1});setThr(0.26);
  $('bReset').addEventListener('click',()=>{thrIn.value=0.26;setThr(0.26);story.refresh()});
  $('bFull').addEventListener('click',()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()});
  addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='1'){setSet(0)}else if(e.key==='2'){setSet(1);tSpread=1;tShowLine=1}else if(e.key==='f'||e.key==='F')$('bFull').click()});
  canvas.addEventListener('pointermove',e=>{const mx=e.clientX*dpr,my=e.clientY*dpr;let best=-1,bd=(14*dpr)**2;
    for(let i=0;i<N;i++){const p=pos[i],dd=(p.sx-mx)**2+(p.sy-my)**2;if(dd<bd){bd=dd;best=i}}
    hover=best;if(best<0){tip.hidden=true;return}const S=sets[ySet];
    tip.innerHTML=t('tip',best+1,sgn(S.x[best],3),sgn(S.y[best],S.d),ySet?t('mT').toLowerCase():t('mR').toLowerCase());tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px';tip.hidden=false});
  canvas.addEventListener('pointerleave',()=>{hover=-1;tip.hidden=true});
  const E=M.example;$('exSub').innerHTML=t('exSub',num(E.baseline.mean_fd,3),num(E.psilocybin.mean_fd,3));
}
const hl=(...ids)=>{['pEx','pVar','ctrlBox'].forEach(id=>{const e=$(id);if(e)e.classList.toggle('hl',ids.includes(id))})};

/* ------------------------------------------------------------------ story */
const story=G.storyteller(I18N[L].s.map((s,k)=>({text:s,enter:[
  ()=>{setSet(0);tSpread=0;tShowMean=1;tShowLine=0;hl()},
  ()=>{setSet(0);tSpread=1;tShowMean=1;tShowLine=0;hl('pEx')},
  ()=>{setSet(0);tSpread=1;tShowMean=.35;tShowLine=1;hl()},
  ()=>{setSet(0);tSpread=1;tShowMean=1;tShowLine=1;hl('pVar','ctrlBox')},
  ()=>{setSet(1);tSpread=1;tShowMean=.35;tShowLine=1;hl()},
  ()=>{setSet(0);tSpread=1;tShowMean=.35;tShowLine=1;hl('pEx')}
][k]})),EMBED?{text:document.createElement('div'),count:document.createElement('span'),dots:document.createElement('span'),prev:document.createElement('button'),next:document.createElement('button')}:{text:$('sTxt'),count:$('sCount'),dots:$('sDots'),prev:$('sPrev'),next:$('sNext')});
if(!EMBED){G.sheet($('bLimits'),$('sheet'));story.show(0)}

/* embed timeline (inside the written report): the same four steps, playing by themselves */
let embPhase=-1,embT=0,visible=true;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function embedPhase(k){embPhase=k;embT=0;
  [()=>{setSet(0);tSpread=0;tShowMean=1;tShowLine=0},()=>{setSet(0);tSpread=1;tShowMean=1;tShowLine=0},
   ()=>{setSet(0);tSpread=1;tShowMean=.35;tShowLine=1},()=>{setSet(1);tSpread=1;tShowMean=.35;tShowLine=1}][k]();
  const cap=$('embCap');if(cap)cap.innerHTML=t('emb')[k]}
if(EMBED){
  const cap=document.createElement('div');cap.id='embCap';cap.className='embcap';document.body.appendChild(cap);
  try{new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(document.documentElement)}catch(e){}
  if(reduce){embedPhase(2);spread=1;showLine=1}else embedPhase(0)}

/* ------------------------------------------------------------------ loop */
let last=performance.now(),uiAcc=1;
function frame(now){
  const dt=Math.min(0.05,(now-last)/1000);last=now;
  if(EMBED&&(!visible||document.hidden)){requestAnimationFrame(frame);return}
  stepDots(dt);drawScene();
  if(EMBED&&!reduce){embT+=dt;if(embT>(embPhase===2?9:7))embedPhase((embPhase+1)%4)}
  if(!EMBED){uiAcc+=dt;if(uiAcc>0.5){uiAcc=0;drawExample();drawVariants()}}
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
