/* valley.js – "The valley": the Kuramoto loss landscape on real data (PsiConnect, rest).
   Data: valley-data.js (VALLEY), exported by scripts/18_export_web.py – group level only. */
(function(){
const G=Glow3D,V=VALLEY,$=id=>document.getElementById(id);
let L='en';

/* ------------------------------------------------------------------ texts */
const I18N={
 en:{
  title:'The valley – what my Kuramoto model saw in real brains – Dóra Pribeli',
  eyebrow:'Part 2 · Kuramoto on real fMRI · 100 brain regions',h1:'The <em>valley</em>',
  lede:'My phase-wave model, fitted to resting-state fMRI of 58 people before and during a psilocybin session (PsiConnect).',
  prev:'← Phase waves',back:'Back',next:'Next',limits:'ℹ︎ Limits',
  m0:'Baseline',m1:'Psilocybin',m2:'Both',spL:'Speed',drop:'Drop ball',pause:'Pause',resume:'Resume',full:'Fullscreen',
  pA:'A',pB:'B',liveR:'sync now',gridR:'sync ⟨R⟩',gridM:'sync swing',loss:'mismatch',
  dataH:'What the data say',colB:'baseline',colP:'psilocybin',rR:'sync ⟨R⟩',rM:'sync swing',rBest:'best K · D',rRatio:'K/D at best',
  floorH:'mismatch along the bottom of the valley',floorX:'coupling K',
  note:'The best point slides along the valley floor (K 1.0 → 0.7), but the ratio K/D barely moves: <b>+1.6%</b> (95% CI 0 to 6%).',
  axK:'coupling K',axD:'noise D',axL:'mismatch',ratio:'K/D = 2',sparkL:'sync over time, live · A and B',click:'click the landscape to move ',
  tip:(K,D,L,R,M)=>`K = ${K} · D = ${D} · K/D = ${(K/D).toFixed(2)}<br><span class="m">mismatch</span> ${L} <span class="m">· sync</span> ${R} <span class="m">· swing</span> ${M}`,
  look:'Look at',
  emb:['1 · Fitting = rolling downhill: the ball settles on the valley floor','2 · Along the valley floor almost every setting fits equally well','3 · Psilocybin (amber): the valley stays where it was'],
  s:[
   ()=>`<b>A map of mismatch.</b> My Kuramoto model from <a href="connectome.html">Phase waves</a> has two dials: <em>K</em>, how strongly the brain regions pull each other into step, and <em>D</em>, how much random noise disturbs them. Every glowing point is one setting of the two dials. I simulated each on the human connectome and compared it with resting-state fMRI of <span class="num">58</span> people. The height shows how far the model is from the data: <b>the lower, the better</b>.<div class="look"><b>Look at</b> the deep valley running across the map: that is where the model fits best. Drag to rotate.</div>`,
   ()=>`<b>Fitting means rolling downhill.</b> A fitting algorithm behaves like a ball dropped on this map: it rolls to the lowest ground it can reach, and that point is "the answer".<div class="look"><b>Look at</b> the white ball: it comes to rest somewhere on the valley floor, not at one special lowest point. Press <kbd>B</kbd> to drop it again from somewhere else.</div>`,
   ()=>`<b>There is no single lowest point, only a long valley.</b> Along the valley floor the ratio of the two dials stays about the same, <span class="num">K/D ≈ 2</span>: strong pulling with strong noise fits as well as weak pulling with weak noise. The data can tell us this ratio, but not the two dials separately.<div class="look"><b>Look at</b> the gold beads: each shows where the fit lands when the 58 people are resampled. They spread along the valley floor instead of piling up in one place.</div>`,
   ()=>`<b>Two different brains, one fingerprint.</b> A has <span class="num">K = 0.40</span>, B has <span class="num">K = 1.00</span>: two and a half times stronger pulling. Yet what fMRI can measure comes out almost the same. <b>Sync ⟨R⟩</b> is how much the regions pulse together (0 = not at all, 1 = perfectly in step); <b>sync swing</b> is how much that togetherness rises and falls over time.<div class="look"><b>Look at</b> the two small brains bottom left and the numbers under them: K is very different, sync and swing nearly equal. You can click the landscape to move A or B.</div>`,
   ()=>`<b>Now add psilocybin.</b> I fitted the same model to the psilocybin session. The map changes a little, but the valley stays where it was. The best point slides along it (<span class="num">K 1.0 → 0.7</span>), while the ratio K/D, the one thing the model can actually measure, changes by only <span class="num">1.6%</span>. In this model's eyes, nothing happened.<div class="look"><b>Look at</b> the blue line (before) and the pink line (during) along the bottom of the valley: they lie almost on top of each other.</div>`,
   ()=>`<b>The model was looking in the wrong place.</b> It only compared how much the regions pulse <i>together</i>, in a narrow frequency band, after every signal had been rescaled to the same size. That throws away the thing psilocybin changed most reliably: <em>how fast</em> the signals fluctuate. <a href="motion.html">Next: sync or head motion? →</a>`
  ],
  limH:'What this does not show',
  lim:`<ul>
   <li><b>One open-label dataset.</b> PsiConnect, resting state, 58 people with both sessions. No placebo, and the psilocybin session always came second.</li>
   <li><b>Group level only.</b> The map is fitted to the group average; nothing here is about one person.</li>
   <li><b>A group connectome.</b> Coupling runs over an average human structural connectome (HCP, 100 regions), not the participants' own.</li>
   <li><b>The bumps are noise.</b> Each point is the average of 4 simulations; the ripples along the valley floor come from simulation noise and the grid spacing.</li>
   <li><b>The null is not a weak dial.</b> On simulated data the ratio K/D is recovered well (r ≈ 0.95), so the model could have seen a change in it.</li>
   <li><b>Synchrony itself.</b> Measured sync rises slightly under psilocybin (+0.03), but the rise follows the increase in head movement and vanishes when that is accounted for.</li>
   <li><b>Better models, same valley.</b> With effective connectivity and Stuart–Landau oscillators the fit improves a lot, but the same kind of valley appears and it does not move either.</li>
  </ul><p>Data: PsiConnect (OpenNeuro ds006110). Analysis code and full report: <a href="https://github.com/dorapribeli/psilocybin-fmri-models" target="_blank" rel="noopener">psilocybin-fmri-models</a>, docs/04, sections C2–C3.</p>`
 },
 hu:{
  title:'A völgy – mit látott a Kuramoto-modellem valódi agyakban – Pribeli Dóra',
  eyebrow:'2. rész · Kuramoto valódi fMRI-n · 100 agyterület',h1:'A <em>völgy</em>',
  lede:'A fázishullám-modellem, 58 ember nyugalmi fMRI-jére illesztve, pszilocibin előtt és alatt (PsiConnect).',
  prev:'← Fázishullámok',back:'Vissza',next:'Tovább',limits:'ℹ︎ Korlátok',
  m0:'Előtte',m1:'Pszilocibin',m2:'Mindkettő',spL:'Sebesség',drop:'Golyó',pause:'Szünet',resume:'Folytatás',full:'Teljes képernyő',
  pA:'A',pB:'B',liveR:'szinkron most',gridR:'szinkron ⟨R⟩',gridM:'szinkron ingása',loss:'eltérés',
  dataH:'Mit mond az adat',colB:'előtte',colP:'pszilocibin',rR:'szinkron ⟨R⟩',rM:'szinkron ingása',rBest:'legjobb K · D',rRatio:'K/D a legjobbnál',
  floorH:'eltérés a völgy alján',floorX:'csatolás K',
  note:'A legjobb pont végigcsúszik a völgy alján (K 1,0 → 0,7), de a K/D arány alig mozdul: <b>+1,6%</b> (95% CI: 0 és 6% között).',
  axK:'csatolás K',axD:'zaj D',axL:'eltérés',ratio:'K/D = 2',sparkL:'szinkron az időben, élő · A és B',click:'kattints a tájra, hogy mozgasd: ',
  tip:(K,D,L,R,M)=>`K = ${K} · D = ${D} · K/D = ${(K/D).toFixed(2)}<br><span class="m">eltérés</span> ${L} <span class="m">· szinkron</span> ${R} <span class="m">· ingás</span> ${M}`,
  look:'Figyeld',
  emb:['1 · Illesztés = lefelé gurulás: a golyó a völgy alján áll meg','2 · A völgy alján szinte minden beállítás egyformán jó','3 · Pszilocibin (borostyán): a völgy a helyén marad'],
  s:[
   ()=>`<b>Az eltérés térképe.</b> A <a href="connectome.html">Fázishullámok</a> Kuramoto-modelljének két gombja van: <em>K</em>, hogy az agyterületek mennyire húzzák egymást egy ütembe, és <em>D</em>, hogy mennyi véletlen zaj zavarja őket. Minden világító pont a két gomb egy beállítása. Mindegyiket lefuttattam a valódi emberi konnektomon, és összevetettem <span class="num">58</span> ember nyugalmi fMRI-jével. A magasság azt mutatja, mennyire tér el a modell az adattól: <b>minél mélyebben, annál jobb</b>.<div class="look"><b>Figyeld</b> a térképen átfutó mély völgyet: ott illeszkedik a legjobban a modell. Húzással forgathatod.</div>`,
   ()=>`<b>Az illesztés lefelé gurulás.</b> Egy illesztő algoritmus úgy viselkedik, mint egy erre a térképre ejtett golyó: a legmélyebb pontra gurul, ahová eljut, és az lesz „a válasz”.<div class="look"><b>Figyeld</b> a fehér golyót: valahol a völgy alján áll meg, nem egyetlen kitüntetett legmélyebb ponton. A <kbd>B</kbd> gombbal máshonnan is leejtheted.</div>`,
   ()=>`<b>A völgynek nincs legmélyebb pontja.</b> A völgy alján végig a két gomb aránya nagyjából ugyanaz, <span class="num">K/D ≈ 2</span>: az erős húzás erős zajjal ugyanolyan jól illeszkedik, mint a gyenge húzás gyenge zajjal. Az adatból ez az arány kiderül, a két gomb külön-külön viszont nem.<div class="look"><b>Figyeld</b> az arany gyöngyöket: mindegyik azt mutatja, hová kerül az illesztés, ha a 58 embert újramintavételezem. A völgy alján szóródnak szét, nem egy helyen gyűlnek össze.</div>`,
   ()=>`<b>Két különböző agy, egy ujjlenyomat.</b> Az A pontban <span class="num">K = 0,40</span>, a B-ben <span class="num">K = 1,00</span>: két és félszer erősebb húzás. Amit az fMRI mérni tud belőlük, mégis majdnem ugyanaz. A <b>szinkron ⟨R⟩</b> azt mutatja, mennyire lüktetnek együtt a területek (0 = egyáltalán nem, 1 = tökéletesen egy ütemben); a <b>szinkron ingása</b> azt, mennyire hullámzik ez az együttlüktetés az időben.<div class="look"><b>Figyeld</b> a két kis agyat bal lent és az alattuk lévő számokat: a K nagyon különbözik, a szinkron és az ingása majdnem egyforma. A tájra kattintva áthelyezheted az A-t vagy a B-t.</div>`,
   ()=>`<b>Most jöjjön a pszilocibin.</b> Ugyanezt a modellt a pszilocibines ülésre is illesztettem. A térkép kicsit változik, de a völgy a helyén marad. A legjobb pont végigcsúszik rajta (<span class="num">K 1,0 → 0,7</span>), a K/D arány viszont, az egyetlen, amit a modell valóban mérni tud, csak <span class="num">1,6%</span>-kal változik. A modell szemében nem történt semmi.<div class="look"><b>Figyeld</b> a völgy alján futó kék (előtte) és rózsaszín (alatta) vonalat: majdnem fedik egymást.</div>`,
   ()=>`<b>A modell rossz helyen kereste a változást.</b> Csak azt hasonlította össze, mennyire lüktetnek <i>együtt</i> a területek, egy keskeny frekvenciasávban, miután minden jelet azonos méretűre skáláztam. Ezzel éppen azt dobtam el, amit a pszilocibin a legmegbízhatóbban megváltoztatott: hogy <em>milyen gyorsan</em> ingadoznak a jelek. <a href="motion.html">Tovább: szinkron vagy fejmozgás? →</a>`
  ],
  limH:'Mit nem mutat ez az oldal',
  lim:`<ul>
   <li><b>Egy nyílt adatbázis, placebo nélkül.</b> PsiConnect, nyugalmi állapot, 58 ember mindkét ülésből. A pszilocibines ülés mindig a második volt.</li>
   <li><b>Csak csoportszint.</b> A térkép a csoportátlagra illesztett; semmi sem szól egy-egy emberről.</li>
   <li><b>Átlagos konnektom.</b> A csatolás egy átlagos emberi strukturális konnektomon fut (HCP, 100 terület), nem a résztvevők sajátján.</li>
   <li><b>A buckák zajból vannak.</b> Minden pont 4 szimuláció átlaga; a völgy alján látható hullámzás a szimulációs zajból és a rács lépésközéből jön.</li>
   <li><b>A nulla nem gyenge gomb miatt van.</b> Szimulált adaton a K/D arány jól visszanyerhető (r ≈ 0,95), tehát a modell láthatott volna benne változást.</li>
   <li><b>Maga a szinkron.</b> A mért szinkron kicsit nő pszilocibin alatt (+0,03), de ez a fejmozgás növekedését követi, és a mozgás figyelembevételével eltűnik.</li>
   <li><b>Jobb modell, ugyanaz a völgy.</b> Effektív konnektivitással és Stuart–Landau-oszcillátorokkal az illeszkedés sokat javul, de ugyanilyen völgy jelenik meg, és az sem mozdul.</li>
  </ul><p>Adat: PsiConnect (OpenNeuro ds006110). Elemző kód és teljes jelentés: <a href="https://github.com/dorapribeli/psilocybin-fmri-models" target="_blank" rel="noopener">psilocybin-fmri-models</a>, docs/04, C2–C3.</p>`
 }
};
const I=G.i18n(I18N),t=I.t;L=I.L;document.title=t('title');
$('limBody').innerHTML=t('lim');

/* ------------------------------------------------------------------ data */
const nK=V.K.length,nD=V.D.length,K=V.K,D=V.D;
const surf=[V.baseline.loss,V.psilocybin.loss].map(Lm=>Lm.map(row=>row.map(v=>Math.log(v))));
let lo=Infinity,hi=-Infinity;for(const S of surf)for(const row of S)for(const v of row){lo=Math.min(lo,v);hi=Math.max(hi,v)}
hi=Math.min(hi,lo+2.4);                                   // compress the far, very high corner
const hn=surf.map(S=>S.map(row=>row.map(v=>Math.min(1,(v-lo)/(hi-lo)))));
const X=i=>(i/(nK-1)-.5)*3.4, Z=j=>(j/(nD-1)-.5)*2.6, Y=h=>-0.62+1.25*h;
const EMB0=/[?&]embed\b/.test(location.search);
/* in the written report the chart colours of the article are used: baseline teal, psilocybin amber */
const WAKE=G.hex(EMB0?'#22aed0':'#5cc8ff'),PSY=G.hex(EMB0?'#d99a1a':'#ff5fb2'),GOLD=G.hex(EMB0?'#e8ecf6':'#ffd36b'),COLA=G.hex('#ffd36b'),COLB=G.hex('#a99bff'),DIM=[.26,.22,.48];
const dlogD=Math.log(D[nD-1]/D[0])/(nD-1);
const jOfD=d=>Math.log(d/D[0])/dlogD;

/* ------------------------------------------------------------------ scene */
const canvas=$('gl'),ctx=canvas.getContext('2d');
/* ?embed: the landscape alone, for the written report (no panels, no live simulations, plays itself) */
const EMBED=/[?&]embed\b/.test(location.search);if(EMBED)document.documentElement.classList.add('embed');
const cam=G.Camera(canvas,{yaw:-0.55,pitch:0.62,dist:7.2,autoRotate:0.035,minDist:3.5,maxDist:11,maxDpr:EMBED?1.25:2,noWheel:EMBED});
/* the title and story occupy the left column: shift the scene to the right on wide screens */
function layout(){if(EMBED){cam.cx=0;cam.cy=innerWidth<500?-18:-36;cam.zoom=innerWidth<500?1.08:1.0;return}const wide=innerWidth>980,portrait=innerWidth<innerHeight;
  cam.cx=wide?Math.min(170,(innerWidth-980)/2+80):0;cam.cy=wide?-0.1*innerHeight:portrait?-0.16*innerHeight:0;
  cam.zoom=portrait?Math.min(3.4,1.5*innerHeight/innerWidth):innerWidth<1200?1.7:1.5}
addEventListener('resize',layout);layout();
let blend=0,tBlend=0,mode=0;               // 0 baseline, 1 psilocybin, 2 both
let showFloor=false,showBoot=false,showRatio=false,showPins=true;
const H=(i,j,b)=>hn[0][i][j]*(1-b)+hn[1][i][j]*b;
function Hc(u,v,b){/* bilinear, continuous indices */
  u=G.clamp(u,0,nK-1.0001);v=G.clamp(v,0,nD-1.0001);const i=Math.floor(u),j=Math.floor(v),a=u-i,c=v-j;
  return H(i,j,b)*(1-a)*(1-c)+H(i+1,j,b)*a*(1-c)+H(i,j+1,b)*(1-a)*c+H(i+1,j+1,b)*a*c}
/* smoothed copy for the ball's physics only (3x3 box); the drawn surface is the raw data */
const hs=hn.map(S=>S.map((row,i)=>row.map((_,j)=>{let s=0,n=0;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const ii=i+a,jj=j+c;if(ii>=0&&ii<nK&&jj>=0&&jj<nD){s+=S[ii][jj];n++}}return s/n})));
function Hs(u,v,b){u=G.clamp(u,0,nK-1.0001);v=G.clamp(v,0,nD-1.0001);const i=Math.floor(u),j=Math.floor(v),a=u-i,c=v-j,
  f=(ii,jj)=>hs[0][ii][jj]*(1-b)+hs[1][ii][jj]*b;
  return f(i,j)*(1-a)*(1-c)+f(i+1,j)*a*(1-c)+f(i,j+1)*(1-a)*c+f(i+1,j+1)*a*c}
function floorLine(b){const out=[];for(let i=2;i<nK;i++){   /* K = 0 and 0.05: no coupling to speak of, skipped */
let jb=0;for(let j=1;j<nD;j++)if(H(i,j,b)<H(i,jb,b))jb=j;
  let jj=jb;if(jb>0&&jb<nD-1){const y0=H(i,jb-1,b),y1=H(i,jb,b),y2=H(i,jb+1,b),den=y0-2*y1+y2;if(den>1e-9)jj=jb+G.clamp(0.5*(y0-y2)/den,-.5,.5)}
  out.push([i,jj])}return out}

/* ball */
/* floorLine starts at i = 2; index helper */
const flAt=(fl,i)=>fl[G.clamp(i-2,0,fl.length-1)];
const ball={on:false,u:0,v:0,vu:0,vv:0,trail:[],slide:false,s:0};
function dropBall(u,v){ball.on=true;ball.slide=false;ball.u=u!=null?u:2+Math.random()*(nK-5);ball.v=v!=null?v:(Math.random()<.5?0.5:nD-1.5);ball.vu=ball.vv=0;ball.trail=[]}
function stepBall(dt){
  if(!ball.on)return;
  if(ball.slide){/* glide along the valley floor between A and B */
    ball.s+=dt*0.12;const fl=floorLine(blend),a=pins[0].i,b=pins[1].i,lo_=Math.min(a,b),hi_=Math.max(a,b);
    const u=lo_+(hi_-lo_)*(0.5-0.5*Math.cos(ball.s*2*Math.PI)),i=Math.floor(u),f=u-i;
    ball.u=u;ball.v=flAt(fl,i)[1]*(1-f)+flAt(fl,Math.min(nK-1,i+1))[1]*f;
  }else{
    for(let k=0;k<4;k++){const e=0.05,b=blend;
      const gu=(Hs(ball.u+e,ball.v,b)-Hs(ball.u-e,ball.v,b))/(2*e),gv=(Hs(ball.u,ball.v+e,b)-Hs(ball.u,ball.v-e,b))/(2*e);
      ball.vu=ball.vu*0.965-gu*dt*9;ball.vv=ball.vv*0.965-gv*dt*9;
      ball.u=G.clamp(ball.u+ball.vu*dt*6,0,nK-1);ball.v=G.clamp(ball.v+ball.vv*dt*6,0,nD-1)}
  }
  ball.trail.push([ball.u,ball.v]);if(ball.trail.length>90)ball.trail.shift();
}

/* pins A and B (grid indices) */
const pins=[{i:8,j:16},{i:20,j:21}];        // K = 0.40, D = 0.196 and K = 1.00, D = 0.498
let activePin=0;

/* ------------------------------------------------------------------ probes: live Kuramoto on the connectome */
const N=V.omega.length,nbr=[...Array(N)].map(()=>[]);
V.edges.i.forEach((a,q)=>{const b=V.edges.j[q],w=V.edges.w[q];nbr[a].push([b,w]);nbr[b].push([a,w])});
const NI=nbr.map(l=>Int32Array.from(l.map(x=>x[0]))),NW=nbr.map(l=>Float64Array.from(l.map(x=>x[1])));
const strong=V.edges.w.map((w,q)=>[w,q]).sort((a,b)=>b[0]-a[0]).slice(0,260).map(x=>x[1]);
const C=V.geom.centroids;
function makeProbe(k){
  const rnd=G.mulberry32(11),gs=G.gaussFrom(G.mulberry32(23));
  const p={k,th:Float64Array.from({length:N},()=>rnd()*2*Math.PI),tmp:new Float64Array(N),hist:[],R:0,Rs:0,acc:0,
    reset(){const r=G.mulberry32(11);for(let i=0;i<N;i++)p.th[i]=r()*2*Math.PI;p.hist=[]},
    step(dt){const Kv=K[pins[k].i],Dv=D[pins[k].j],sd=Math.sqrt(2*Dv*dt),th=p.th,c=p.tmp;
      for(let i=0;i<N;i++){let s=0;const ni=NI[i],nw=NW[i],ti=th[i];for(let q=0;q<ni.length;q++)s+=nw[q]*Math.sin(th[ni[q]]-ti);c[i]=s}
      for(let i=0;i<N;i++){th[i]+=dt*(V.omega[i]+Kv*c[i])+sd*gs();if(th[i]>1e4)th[i]-=2*Math.PI*1000}},
    order(){let x=0,y=0;for(let i=0;i<N;i++){x+=Math.cos(p.th[i]);y+=Math.sin(p.th[i])}return Math.hypot(x,y)/N}};
  return p}
const probes=[makeProbe(0),makeProbe(1)];
let speed=10,paused=false,simT=0;

/* ------------------------------------------------------------------ drawing */
const P=[0,0,0,0],P2=[0,0,0,0];
function accent(){return G.mix(WAKE,PSY,blend)}
function line3(a,b,col,alpha,w){cam.project(a[0],a[1],a[2],P);cam.project(b[0],b[1],b[2],P2);
  ctx.globalAlpha=alpha;ctx.strokeStyle=`rgb(${col[0]*255|0},${col[1]*255|0},${col[2]*255|0})`;ctx.lineWidth=w*cam.dpr;
  ctx.beginPath();ctx.moveTo(P[0],P[1]);ctx.lineTo(P2[0],P2[1]);ctx.stroke()}
function label(txt,x,y,z,col,size,align){cam.project(x,y,z,P);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  ctx.fillStyle=col;ctx.font=`${(size||11)*cam.dpr}px "IBM Plex Mono",ui-monospace,monospace`;ctx.textAlign=align||'center';ctx.fillText(txt,P[0],P[1]);
  ctx.globalCompositeOperation='lighter'}
function drawScene(){
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.fillStyle='#05060c';ctx.fillRect(0,0,cam.w,cam.h);
  ctx.globalCompositeOperation='lighter';
  const b=blend,acc=accent(),y0=-0.66;
  /* base frame */
  const corners=[[X(0),y0,Z(0)],[X(nK-1),y0,Z(0)],[X(nK-1),y0,Z(nD-1)],[X(0),y0,Z(nD-1)]];
  for(let q=0;q<4;q++)line3(corners[q],corners[(q+1)%4],[.63,.69,.84],.18,1);
  /* wireframe */
  /* grid lines, batched into 8 brightness bins (one stroke per bin instead of one per segment) */
  const NB=8,bins=[...Array(NB)].map(()=>new Path2D()),PP=[];
  for(let i=0;i<nK;i++){PP.push([]);for(let j=0;j<nD;j++){cam.project(X(i),Y(H(i,j,b)),Z(j),P);PP[i].push([P[0],P[1]])}}
  const seg=(i,j,i2,j2)=>{const h=(H(i,j,b)+H(i2,j2,b))/2,k=Math.min(NB-1,Math.floor(Math.pow(1-h,3)*NB));const a=PP[i][j],c=PP[i2][j2];bins[k].moveTo(a[0],a[1]);bins[k].lineTo(c[0],c[1])};
  for(let i=0;i<nK;i++)for(let j=0;j<nD;j++){if(i<nK-1)seg(i,j,i+1,j);if(j<nD-1)seg(i,j,i,j+1)}
  ctx.strokeStyle=`rgb(${acc[0]*255|0},${acc[1]*255|0},${acc[2]*255|0})`;ctx.lineWidth=cam.dpr;
  for(let k=0;k<NB;k++){ctx.globalAlpha=0.05+0.42*(k+0.5)/NB;ctx.stroke(bins[k])}
  /* points */
  for(let i=0;i<nK;i++)for(let j=0;j<nD;j++){
    const h=H(i,j,b);cam.project(X(i),Y(h),Z(j),P);const lowness=Math.pow(1-h,2);
    const col=G.mix(DIM,G.mix(acc,[1,1,1],.25),lowness);
    G.glow(ctx,P[0],P[1],P[2]*(0.07+0.08*lowness),col,0.35+0.65*lowness)}
  /* K/D = 2 line on the surface */
  if(showRatio){let prev=null;for(let u=1;u<=nK-1;u+=0.25){const v=jOfD(K[1]*u/2);if(v<0||v>nD-1){prev=null;continue}
      const p=[X(0)+(X(1)-X(0))*u,Y(Hc(u,v,b))+0.035,Z(0)+(Z(1)-Z(0))*v];if(prev)line3(prev,p,[1,1,1],0.55,1.2);prev=p}
    const ue=nK-1.5,ve=jOfD(K[1]*ue/2);if(ve<=nD-1)label(t('ratio'),X(0)+(X(1)-X(0))*ue+0.1,Y(Hc(ue,ve,b))+0.22,Z(0)+(Z(1)-Z(0))*ve,'rgba(232,236,246,.85)',11)}
  /* valley floor(s) */
  if(showFloor){const which=mode===2?[0,1]:[b];
    for(const bb of which){const fl=floorLine(bb),col=mode===2?(bb?PSY:WAKE):G.mix(acc,[1,1,1],.4);let prev=null;
      for(const [i,jj] of fl){const p=[X(i),Y(Hc(i,jj,bb))+0.02,Z(0)+(Z(1)-Z(0))*jj];if(prev)line3(prev,p,col,0.9,2);prev=p}}}
  /* bootstrap beads */
  if(showBoot){const sets=mode===2?[[V.baseline.boot_counts,WAKE],[V.psilocybin.boot_counts,PSY]]:[[b<.5?V.baseline.boot_counts:V.psilocybin.boot_counts,GOLD]];
    for(const [cnt,col] of sets){let tot=0;for(const r of cnt)for(const c of r)tot+=c;
      for(let i=0;i<nK;i++)for(let j=0;j<nD;j++){const c=cnt[i][j];if(!c)continue;const fr=c/tot;
        for(let s=0;s<Math.min(6,Math.ceil(fr*40));s++){cam.project(X(i),Y(H(i,j,b))+0.07+s*0.07,Z(j),P);G.glow(ctx,P[0],P[1],P[2]*(0.10+0.25*Math.sqrt(fr)),col,0.9)}}}}
  /* pins */
  if(showPins)pins.forEach((p,k)=>{const col=k?COLB:COLA,h=H(p.i,p.j,b),base=[X(p.i),Y(h),Z(p.j)],top=[X(p.i),Y(h)+0.62,Z(p.j)];
    line3(base,top,col,0.8,1.5);cam.project(top[0],top[1],top[2],P);G.glow(ctx,P[0],P[1],P[2]*0.2,col,1);
    cam.project(base[0],base[1],base[2],P);G.glow(ctx,P[0],P[1],P[2]*0.16,col,0.9);
    label(k?'B':'A',top[0],top[1]+0.13,top[2],k?'#a99bff':'#ffd36b',13)});
  /* ball */
  if(ball.on){ball.trail.forEach(([u,v],q)=>{cam.project(X(0)+(X(1)-X(0))*u,Y(Hc(u,v,b))+0.05,Z(0)+(Z(1)-Z(0))*v,P);
      G.glow(ctx,P[0],P[1],P[2]*0.07,[1,1,1],0.05+0.4*q/ball.trail.length)});
    cam.project(X(0)+(X(1)-X(0))*ball.u,Y(Hc(ball.u,ball.v,b))+0.08,Z(0)+(Z(1)-Z(0))*ball.v,P);
    G.glow(ctx,P[0],P[1],P[2]*0.32,[1,.97,.9],1);G.glow(ctx,P[0],P[1],P[2]*0.75,acc,0.5)}
  /* axes */
  const mc='rgba(138,147,171,.95)';
  const dec=v=>L==='hu'?String(v).replace('.',','):String(v);
  for(const k of [0,0.5,1,1.5]){const i=Math.round(k/(K[1]-K[0]));label(dec(k.toFixed(1)),X(i),y0-0.1,Z(nD-1)+0.3,mc,10)}
  label(t('axK')+' →',0,y0-0.1,Z(nD-1)+0.9,'rgba(232,236,246,.9)',11);
  for(const d of [0.01,0.03,0.1,0.3]){const j=jOfD(d);label(dec(d),X(nK-1)+0.32,y0-0.06,Z(0)+(Z(1)-Z(0))*j,mc,10,'left')}
  {const jm=(jOfD(0.03)+jOfD(0.1))/2;label(t('axD')+' ↗',X(nK-1)+0.95,y0-0.06,Z(0)+(Z(1)-Z(0))*jm,'rgba(232,236,246,.9)',10.5,'left')}
  line3([X(nK-1)+0.15,y0,Z(0)],[X(nK-1)+0.15,y0+1.0,Z(0)],[.63,.69,.84],.25,1);
  label('↑ '+t('axL'),X(nK-1)+0.2,y0+1.1,Z(0),mc,10);
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}

/* mini brains (axial view, anterior up) */
const miniC=[$('mA'),$('mB')].map(c=>({c,x:c.getContext('2d')})),col3=[0,0,0],colB=[0,0,0];
function drawMini(k){
  const {c,x}=miniC[k],d=G.fitCanvas(c),w=c.width,h=c.height,p=probes[k],th=p.th,pal=blend<.5?0:1;
  x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,w,h);x.globalCompositeOperation='lighter';
  const sc=Math.min(w/150,h/185),cx=w/2,cy=h/2,px=i=>cx+C[i][0]*sc,py=i=>cy-(C[i][1]+17.5)*sc;
  const fire=new Float64Array(N);for(let i=0;i<N;i++)fire[i]=Math.pow((1+Math.cos(th[i]))/2,4);
  x.lineWidth=1*d;
  for(const q of strong){const a=V.edges.i[q],b=V.edges.j[q],fl=Math.pow((1+Math.cos(th[a]-th[b]))/2,8)*Math.max(fire[a],fire[b]);
    G.phaseCol(pal,th[a],col3);x.globalAlpha=Math.min(1,0.04+0.7*fl);x.strokeStyle=`rgb(${Math.min(255,col3[0]*255)|0},${Math.min(255,col3[1]*255)|0},${Math.min(255,col3[2]*255)|0})`;
    x.beginPath();x.moveTo(px(a),py(a));x.lineTo(px(b),py(b));x.stroke()}
  for(let i=0;i<N;i++){G.phaseCol(pal,th[i],col3);const f=fire[i];G.glow(x,px(i),py(i),(9+13*f)*d,col3,0.4+0.6*f)}
  x.globalAlpha=1;x.globalCompositeOperation='source-over'}

const spark=$('rspark'),sx=spark.getContext('2d');
function drawSpark(){
  const d=G.fitCanvas(spark),w=spark.width,h=spark.height,span=60,t0=Math.max(0,simT-span),pad=4*d,yOf=v=>h-pad-(h-2*pad)*v,xOf=tt=>(tt-t0)/span*w;
  sx.clearRect(0,0,w,h);sx.strokeStyle='rgba(160,175,215,.14)';sx.lineWidth=1;for(const y of [0,0.5,1]){sx.beginPath();sx.moveTo(0,yOf(y));sx.lineTo(w,yOf(y));sx.stroke()}
  ['#ffd36b','#a99bff'].forEach((col,k)=>{const hst=probes[k].hist;sx.strokeStyle=col;sx.lineWidth=1.6*d;sx.beginPath();let first=true;
    for(const [tt,r] of hst){if(tt<t0)continue;const X_=xOf(tt),Y_=yOf(r);if(first){sx.moveTo(X_,Y_);first=false}else sx.lineTo(X_,Y_)}sx.stroke()});
  sx.fillStyle='rgba(138,147,171,.9)';sx.font=`${10*d}px IBM Plex Mono, monospace`;sx.fillText(t('sparkL'),4*d,11*d)}

/* data panel chart: mismatch along the valley floor */
const fc=$('floorChart'),fx=fc.getContext('2d');
function drawFloorChart(){
  const d=G.fitCanvas(fc),w=fc.width,h=fc.height,l=34*d,r=8*d,tp=10*d,bt=22*d;
  fx.clearRect(0,0,w,h);
  const prof=[0,1].map(s=>K.map((_,i)=>Math.min(...V[s?'psilocybin':'baseline'].loss[i])));
  const ymin=Math.log(1.3),ymax=Math.log(6),xOf=k=>l+(k/1.5)*(w-l-r),yOf=v=>tp+(1-(Math.log(v)-ymin)/(ymax-ymin))*(h-tp-bt);
  fx.strokeStyle='rgba(160,175,215,.14)';fx.lineWidth=1;fx.fillStyle='rgba(138,147,171,.9)';fx.font=`${10*d}px IBM Plex Mono, monospace`;
  for(const v of [1.5,2,3,4,6]){fx.beginPath();fx.moveTo(l,yOf(v));fx.lineTo(w-r,yOf(v));fx.stroke();fx.textAlign='right';fx.fillText(L==='hu'?String(v).replace('.',','):String(v),l-4*d,yOf(v)+3*d)}
  fx.textAlign='center';for(const k of [0,0.5,1,1.5])fx.fillText(L==='hu'?k.toFixed(1).replace('.',','):k.toFixed(1),xOf(k),h-8*d);
  [[0,'#5cc8ff'],[1,'#ff5fb2']].forEach(([s,col])=>{fx.strokeStyle=col;fx.lineWidth=1.8*d;fx.globalAlpha=mode===2||Math.round(blend)===s?1:0.35;fx.beginPath();
    prof[s].forEach((v,i)=>{const X_=xOf(K[i]),Y_=yOf(Math.min(6,v));i?fx.lineTo(X_,Y_):fx.moveTo(X_,Y_)});fx.stroke()});
  fx.globalAlpha=1;
  pins.forEach((p,k)=>{fx.fillStyle=k?'#a99bff':'#ffd36b';fx.beginPath();fx.arc(xOf(K[p.i]),yOf(Math.min(6,curLoss(p.i,p.j))),3.5*d,0,7);fx.fill()})}
const curLoss=(i,j)=>Math.exp(Math.log(V.baseline.loss[i][j])*(1-blend)+Math.log(V.psilocybin.loss[i][j])*blend);

/* readouts */
function readouts(){
  pins.forEach((p,k)=>{const s=k?'B':'A';
    const n=(v,d)=>L==='hu'?G.fmt(v,d).replace('.',','):G.fmt(v,d);
    $('k'+s).textContent=n(K[p.i],2);$('d'+s).textContent=n(D[p.j],3);$('r'+s).textContent=n(K[p.i]/D[p.j],2);
    $('gR'+s).textContent=n(V.sim_R[p.i][p.j],3);$('gM'+s).textContent=n(V.sim_meta[p.i][p.j],3);$('l'+s).textContent=n(curLoss(p.i,p.j),2);
    $('R'+s).textContent=n(probes[k].Rs,2)})}
function dataTable(){
  const B=V.baseline,Pp=V.psilocybin,lr=b=>Math.log(K[b[0]]/D[b[1]]);
  $('vR0').textContent=G.fmt(B.emp_R,3);$('vR1').textContent=G.fmt(Pp.emp_R,3);
  $('vM0').textContent=G.fmt(B.emp_meta,3);$('vM1').textContent=G.fmt(Pp.emp_meta,3);
  $('vB0').textContent=`${G.fmt(K[B.best[0]],2)} · ${G.fmt(D[B.best[1]],2)}`;$('vB1').textContent=`${G.fmt(K[Pp.best[0]],2)} · ${G.fmt(D[Pp.best[1]],2)}`;
  $('vL0').textContent=G.fmt(Math.exp(lr(B.best)),2);$('vL1').textContent=G.fmt(Math.exp(lr(Pp.best)),2);
  if(L==='hu')document.querySelectorAll('.kv span[id^=v]').forEach(e=>e.textContent=e.textContent.replace(/\./g,','))}
dataTable();

/* ------------------------------------------------------------------ controls */
const segBtns=[...document.querySelectorAll('.seg button')];
function setMode(m){mode=m;tBlend=m===2?0.5:m;segBtns.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.s===m)));
  document.documentElement.style.setProperty('--accent',m===1?'var(--psy)':m===2?'#c99bff':'var(--wake)')}
segBtns.forEach(b=>b.addEventListener('click',()=>setMode(+b.dataset.s)));
$('spIn').addEventListener('input',e=>{speed=+e.target.value;$('spOut').textContent=speed.toFixed(0)+'×'});
$('bDrop').addEventListener('click',()=>{dropBall();showPins=true});
$('bPause').addEventListener('click',togglePause);
$('bFull').addEventListener('click',()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()});
function togglePause(){paused=!paused;$('pauseTxt').textContent=t(paused?'resume':'pause')}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;
  if(e.key===' '){e.preventDefault();togglePause()}else if(e.key==='b'||e.key==='B'){dropBall()}else if(e.key==='f'||e.key==='F'){$('bFull').click()}
  else if(e.key==='1')setMode(0);else if(e.key==='2')setMode(1);else if(e.key==='3')setMode(2)});
document.querySelectorAll('.probe').forEach(el=>el.addEventListener('click',()=>{activePin=+el.dataset.k;markActive()}));
function markActive(){document.querySelectorAll('.probe').forEach(el=>el.classList.toggle('active',+el.dataset.k===activePin));$('hint').textContent=t('click')+(activePin?'B':'A')}
markActive();

/* hover + click on the landscape */
const tip=$('tip');
function nearest(ex,ey){const r=canvas.getBoundingClientRect(),mx=(ex-r.left)*cam.dpr,my=(ey-r.top)*cam.dpr;let best=null,bd=(24*cam.dpr)**2;
  for(let i=0;i<nK;i++)for(let j=0;j<nD;j++){cam.project(X(i),Y(H(i,j,blend)),Z(j),P);const dd=(P[0]-mx)**2+(P[1]-my)**2;if(dd<bd){bd=dd;best=[i,j]}}return best}
canvas.addEventListener('pointermove',e=>{if(cam.dragging){tip.hidden=true;return}const n=nearest(e.clientX,e.clientY);
  if(!n){tip.hidden=true;return}const [i,j]=n;
  tip.innerHTML=t('tip',G.fmt(K[i],2),G.fmt(D[j],3),G.fmt(curLoss(i,j),2),G.fmt(V.sim_R[i][j],2),G.fmt(V.sim_meta[i][j],3));
  tip.style.left=e.clientX+'px';tip.style.top=e.clientY+'px';tip.hidden=false});
canvas.addEventListener('pointerleave',()=>tip.hidden=true);
cam.onClick=e=>{const n=nearest(e.clientX,e.clientY);if(!n)return;pins[activePin]={i:n[0],j:n[1]};probes[activePin].reset();showPins=true;
  activePin=1-activePin;markActive()};

/* ------------------------------------------------------------------ story */
const story=G.storyteller(I18N[L].s.map((s,k)=>({text:s,enter:[
  ()=>{setMode(0);showFloor=showBoot=showRatio=false;ball.on=false;cam.goTo(-0.55,0.62,6.4)},
  ()=>{setMode(0);showFloor=showBoot=showRatio=false;dropBall(27,1.0);cam.goTo(-0.35,0.75,6.0)},
  ()=>{setMode(0);showFloor=showRatio=showBoot=true;ball.on=true;ball.slide=true;ball.s=0;cam.goTo(-0.15,0.95,6.2)},
  ()=>{setMode(0);showFloor=true;showBoot=false;showRatio=true;pins[0]={i:8,j:16};pins[1]={i:20,j:21};probes.forEach(p=>p.reset());ball.on=false;cam.goTo(-0.75,0.55,5.6)},
  ()=>{setMode(2);showFloor=showBoot=true;showRatio=false;ball.on=false;cam.goTo(-0.2,0.95,6.3)},
  ()=>{setMode(1);showFloor=true;showBoot=false;showRatio=false;ball.on=false;cam.goTo(-0.55,0.45,6.8)}
][k]})),{text:$('sTxt'),count:$('sCount'),dots:$('sDots'),prev:$('sPrev'),next:$('sNext')});
G.sheet($('bLimits'),$('sheet'));
if(!EMBED)story.show(0);

/* embed timeline: 1 ball rolls into the valley, 2 the valley floor and the resampled fits, 3 psilocybin: the valley stays */
let embPhase=-1,embT=0,visible=true;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function embedPhase(k){embPhase=k;embT=0;const cap=$('embCap');
  if(k===0){setMode(0);showFloor=showBoot=showRatio=false;showPins=false;dropBall(27,1.0);cam.goTo(-0.35,0.75,6.6)}
  if(k===1){setMode(0);showFloor=showRatio=showBoot=true;showPins=false;ball.on=true;ball.slide=true;ball.s=0;pins[0]={i:8,j:16};pins[1]={i:20,j:21};cam.goTo(-0.15,0.95,6.8)}
  if(k===2){setMode(2);showFloor=true;showBoot=false;showRatio=false;showPins=false;ball.on=false;cam.goTo(-0.25,0.85,6.8)}
  if(cap)cap.innerHTML=t('emb')[k]}
if(EMBED){
  const cap=document.createElement('div');cap.id='embCap';cap.className='embcap';document.body.appendChild(cap);
  try{new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(document.documentElement)}catch(e){}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)last=performance.now()});
  if(reduce){setMode(2);showFloor=true;showRatio=true;cam.auto=0;cap.innerHTML=t('emb')[2]}else embedPhase(0)}

/* ------------------------------------------------------------------ loop */
let last=performance.now(),uiAcc=0,lastDraw=0;
function frame(now){
  if(EMBED){/* light mode: about 25 frames per second, nothing at all while scrolled out of view or in a hidden tab */
    if(!visible||document.hidden||now-lastDraw<40||(reduce&&lastDraw>0&&now-lastDraw<1000)){requestAnimationFrame(frame);return}
    const dt=Math.min(0.05,(now-lastDraw)/1000);lastDraw=now;last=now;
    cam.step(dt);blend+=(tBlend-blend)*(1-Math.exp(-dt*2.2));if(!reduce){stepBall(dt);embT+=dt;if(embT>(embPhase===0?7:9))embedPhase((embPhase+1)%3)}
    drawScene();requestAnimationFrame(frame);return}
  const dt=Math.min(0.05,(now-last)/1000);last=now;
  cam.step(dt);blend+=(tBlend-blend)*(1-Math.exp(-dt*2.2));
  if(!paused){stepBall(dt);
    let simDt=dt*speed;const h=V.dt||0.05;
    while(simDt>1e-9){const s=Math.min(h,simDt);probes.forEach(p=>p.step(s));simDt-=s;simT+=s}
    probes.forEach(p=>{p.R=p.order();p.Rs+=(p.R-p.Rs)*0.08;p.acc+=dt*speed;if(p.acc>0.4){p.acc=0;p.hist.push([simT,p.R]);if(p.hist.length>400)p.hist.shift()}})}
  drawScene();drawMini(0);drawMini(1);
  uiAcc+=dt;if(uiAcc>0.12){uiAcc=0;readouts();drawSpark();drawFloorChart()}
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
