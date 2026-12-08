/* closed.js – "The formula": simulation versus closed form for the linear network model, and the tempo dial.
   Data: closed-form-data.js (CLOSED), exported by scripts/18_export_web.py (the fitted network of
   the leaky-bucket page, without the outside stage). Everything shown is computed from the model;
   no measured data on this page. */
(function(){
const G=Glow3D,M=CLOSED,$=id=>document.getElementById(id);

/* ------------------------------------------------------------------ texts */
const I18N={
 en:{
  title:'The formula – simulating versus calculating a brain network – Dóra Pribeli',
  eyebrow:'Part 5 · models & maths · 100 brain regions',h1:'The <em>formula</em>',
  lede:'Why I stopped simulating, and what the formula revealed about the valley.',
  prev:'← The shift',back:'Back',next:'Next',limits:'ℹ︎ Limits',
  tL:'Tempo',spL:'Playback',pause:'Pause',resume:'Resume',reset:'Restart',full:'Fullscreen',
  simH:'Simulation',forH:'Formula',corrL:'who moves with whom',specL:'how fast: spectrum',
  simT:t=>`simulated: <b>${t}</b>`,diff:'difference from the formula',instant:'exact, computed at once',
  fAx:'frequency (Hz)',pAx:'power',
  eq1:'J C + C Jᵀ + Q = 0',eq2:'S(f) = (2πif − J)⁻¹ Q (2πif − J)⁻ᴴ',eq3:'tempo c:  C → C / c,  S(f) → S(f / c) / c²',
  min:'min',h:'h',
  s:[
   ()=>`<b>Two ways to know what a model predicts.</b> My network model says how 100 brain regions push and pull each other, with some random input. To learn what it predicts (which regions move together, how fast they fluctuate) I can <i>simulate</i> it and average for a long time, or I can <i>calculate</i> it. For this model the answer is a formula. In the middle the simulation is running: each point is a brain region, its brightness the region's activity at this moment.<div class="look"><b>Look at</b> the two panels at the bottom: on the left the simulation builds its picture slowly and noisily; on the right the formula gives the exact picture at once.</div>`,
   ()=>`<b>The simulation slowly agrees.</b> The longer it runs, the closer it gets to the formula, but slowly: running four times longer only halves the error. Fitting a model means repeating this for thousands of parameter settings.<div class="look"><b>Look at</b> the number "difference from the formula" on the left: it keeps shrinking, more and more slowly.</div>`,
   ()=>`<b>The tempo dial.</b> Now multiply every rate in the network by the same number: everything happens faster, nothing else changes.<div class="look"><b>Look at</b> the two square maps of who moves with whom: they do not change at all. Only the spectrum moves: to the right when faster, to the left when slower. Try the tempo slider top right, and watch the brain too: at a higher tempo it pulses faster, but the same regions light up together.</div>`,
   ()=>`<b>This dial is the floor of the valley.</b> The oscillator models were compared with the data only through who moves with whom, after every signal had been rescaled to the same size. Such a comparison cannot see the tempo dial: every tempo gives the same picture. Moving along <a href="valley.html">the valley floor</a> means turning this dial. And psilocybin turned exactly this dial (<a href="spectral-shift.html">the shift</a>).<div class="look"><b>Look at</b> the formula box: the maps are divided by the tempo, so after rescaling they are identical.</div>`,
   ()=>`<b>Why the formula matters.</b> It is exact, instant and can be differentiated, so I could fit all 402 parameters of the model at once to the spectra and connectivity of 58 people. Its limit: it only holds for a linear model, that is, for small fluctuations around a resting state. And to match fMRI, the model needed one more slow stage between the network and the measured signal. <a href="leaky-bucket.html">Next: the leaky bucket →</a>`
  ],
  limH:'What this does not show',
  lim:`<ul>
   <li><b>Model only.</b> Everything on this page is computed from the fitted network model (effective connectivity, 100 regions); there are no measured data here.</li>
   <li><b>Linear.</b> The formula holds for a linear network: the Stuart–Landau model of the valley, close to its resting point. Strongly nonlinear behaviour (for example oscillations with a fixed amplitude) is not captured.</li>
   <li><b>Approximate for the oscillators.</b> For the linearised Stuart–Landau model the tempo dial is exactly the valley floor (only G/|a| is visible after rescaling). For the Kuramoto model of the valley it holds approximately.</li>
   <li><b>No fMRI stage.</b> The network here has no haemodynamic stage, so its spectrum is not the measured one; that stage is the subject of the leaky-bucket page.</li>
   <li><b>Simulation details.</b> Euler steps of 0.02 s divided by the tempo; the spectrum is estimated from 64-second windows sampled every 0.5 s, and the formula includes the matching aliasing.</li>
  </ul><p>Code and derivations: <a href="https://github.com/dorapribeli/psilocybin-fmri-models" target="_blank" rel="noopener">psilocybin-fmri-models</a>, psikura/linear.py and docs/02, section 14.</p>`
 },
 hu:{
  title:'A képlet – agyi hálózat szimulálása vagy kiszámítása – Pribeli Dóra',
  eyebrow:'5. rész · modellek és matek · 100 agyterület',h1:'A <em>képlet</em>',
  lede:'Miért hagytam abba a szimulálást, és mit árult el a képlet a völgyről.',
  prev:'← Az eltolódás',back:'Vissza',next:'Tovább',limits:'ℹ︎ Korlátok',
  tL:'Tempó',spL:'Lejátszás',pause:'Szünet',resume:'Folytatás',reset:'Újraindítás',full:'Teljes képernyő',
  simH:'Szimuláció',forH:'Képlet',corrL:'ki mozog kivel',specL:'milyen gyorsan: spektrum',
  simT:t=>`szimulált idő: <b>${t}</b>`,diff:'eltérés a képlettől',instant:'pontos, azonnal kiszámolva',
  fAx:'frekvencia (Hz)',pAx:'teljesítmény',
  eq1:'J C + C Jᵀ + Q = 0',eq2:'S(f) = (2πif − J)⁻¹ Q (2πif − J)⁻ᴴ',eq3:'c tempó:  C → C / c,  S(f) → S(f / c) / c²',
  min:'perc',h:'óra',
  s:[
   ()=>`<b>Kétféleképpen tudhatjuk meg, mit jósol egy modell.</b> A hálózati modellem azt írja le, hogyan húzza és löki egymást 100 agyterület, némi véletlen bemenettel. Hogy megtudjam, mit jósol (mely területek mozognak együtt, milyen gyorsan ingadoznak), <i>szimulálhatom</i>, és sokáig átlagolhatok, vagy <i>kiszámolhatom</i>. Ennél a modellnél a válasz egy képlet. Középen a szimuláció fut: minden pont egy agyterület, a fényereje a terület pillanatnyi aktivitása.<div class="look"><b>Figyeld</b> a két alsó panelt: bal oldalt a szimuláció lassan és zajosan rakja össze a képet; jobb oldalt a képlet azonnal megadja a pontos képet.</div>`,
   ()=>`<b>A szimuláció lassan egyetért.</b> Minél tovább fut, annál közelebb kerül a képlethez, de lassan: négyszer hosszabb futás csak a felére csökkenti a hibát. Egy modell illesztésekor ezt több ezer beállításra kellene megismételni.<div class="look"><b>Figyeld</b> bal oldalt az „eltérés a képlettől” számot: egyre csökken, egyre lassabban.</div>`,
   ()=>`<b>A tempó-gomb.</b> Most szorozzuk meg a hálózat minden rátáját ugyanazzal a számmal: minden gyorsabban történik, más nem változik.<div class="look"><b>Figyeld</b> a két négyzetes térképet arról, ki mozog kivel: egyáltalán nem változnak. Csak a spektrum mozdul: gyorsabb tempónál jobbra, lassabbnál balra. Próbáld ki jobb fent a tempó-csúszkát, és figyeld közben az agyat is: magasabb tempónál gyorsabban lüktet, de ugyanazok a területek gyúlnak ki együtt.</div>`,
   ()=>`<b>Ez a gomb a völgy alja mentén mozgat.</b> Az oszcillátormodelleket csak azon keresztül vetettem össze az adattal, hogy ki mozog kivel, miután minden jelet azonos méretűre skáláztam. Egy ilyen összehasonlítás nem látja a tempó-gombot: minden tempó ugyanazt a képet adja. <a href="valley.html">A völgy</a> alján haladni ennek a gombnak a tekerését jelenti. A pszilocibin pedig pontosan ezt a gombot tekerte el (<a href="spectral-shift.html">az eltolódás</a>).<div class="look"><b>Figyeld</b> a képletdobozt: a térképek a tempóval osztódnak, így átskálázás után azonosak.</div>`,
   ()=>`<b>Miért fontos a képlet?</b> Pontos, azonnali és deriválható, így a modell mind a 402 paraméterét egyszerre illeszthettem 58 ember spektrumaira és konnektivitására. A korlátja: csak lineáris modellre érvényes, vagyis egy nyugalmi állapot körüli kis ingadozásokra. És hogy az fMRI-hez illeszkedjen, a modellnek kellett még egy lassú fokozat a hálózat és a mért jel közé. <a href="leaky-bucket.html">Tovább: a szivárgó „vödör” →</a>`
  ],
  limH:'Mit nem mutat ez az oldal',
  lim:`<ul>
   <li><b>Csak modell.</b> Ezen az oldalon minden az illesztett hálózati modellből számolt (effektív konnektivitás, 100 terület); mért adat itt nincs.</li>
   <li><b>Lineáris.</b> A képlet lineáris hálózatra érvényes: a völgy Stuart–Landau-modelljére a nyugalmi pontja közelében. Az erősen nemlineáris viselkedést (például állandó amplitúdójú oszcillációt) nem írja le.</li>
   <li><b>Az oszcillátoroknál közelítés.</b> A linearizált Stuart–Landau-modellnél a tempó-gomb pontosan a völgy alja (átskálázás után csak a G/|a| látszik). A völgy Kuramoto-modelljénél ez csak közelítőleg igaz.</li>
   <li><b>Nincs fMRI-fokozat.</b> Az itteni hálózatban nincs hemodinamikai fokozat, ezért a spektruma nem a mért spektrum; arról a szivárgó „vödör” oldala szól.</li>
   <li><b>A szimuláció részletei.</b> Euler-lépés 0,02 s osztva a tempóval; a spektrumot 64 másodperces ablakokból becsli 0,5 s-os mintavétellel, a képlet pedig tartalmazza a megfelelő átfedést (aliasing).</li>
  </ul><p>Kód és levezetések: <a href="https://github.com/dorapribeli/psilocybin-fmri-models" target="_blank" rel="noopener">psilocybin-fmri-models</a>, psikura/linear.py és docs/02, 14. rész.</p>`
 }
};
const {L,t}=G.i18n(I18N);document.title=t('title');
$('limBody').innerHTML=t('lim');
['eq1','eq2','eq3'].forEach(k=>$(k).textContent=t(k));
const num=(v,d)=>{const s=G.fmt(v,d);return L==='hu'?s.replace('.',','):s};

/* ------------------------------------------------------------------ model */
const N=M.gamma.length,gam=M.gamma,q=M.q,Gc=M.G,sq=q.map(Math.sqrt);
const nb=[...Array(N)].map(()=>[]);M.edges.i.forEach((a,k)=>{const b=M.edges.j[k],w=M.edges.w[k];nb[a].push([b,w]);nb[b].push([a,w])});
const NI=nb.map(l=>Int32Array.from(l.map(x=>x[0]))),NW=nb.map(l=>Float64Array.from(l.map(x=>x[1])));
const str=NW.map(w=>w.reduce((a,b)=>a+b,0)),sdv=M.var.map(Math.sqrt);
const x=new Float64Array(N),tmp=new Float64Array(N),xd=new Float64Array(N);   /* xd: display copy, smoothed over ~0.15 s of screen time so the brain glows instead of flickering */
let tempo=1,speed=20,paused=false,simT=0,rng=G.gaussFrom(G.mulberry32(3));
function step(h){/* Euler-Maruyama for dx = c J x dt + dW, cov(dW) = Q dt */
  for(let i=0;i<N;i++){let s=0;const ni=NI[i],nw=NW[i];for(let k=0;k<ni.length;k++)s+=nw[k]*x[ni[k]];tmp[i]=tempo*(-gam[i]*x[i]+Gc*(s-str[i]*x[i]))}
  const sh=Math.sqrt(h);for(let i=0;i<N;i++)x[i]+=h*tmp[i]+sq[i]*sh*rng()}

/* running correlation */
const S1=new Float64Array(N),S2=new Float64Array(N*N);let nS=0;
function accCorr(){nS++;for(let i=0;i<N;i++){S1[i]+=x[i];const xi=x[i],o=i*N;for(let j=i;j<N;j++)S2[o+j]+=xi*x[j]}}
const ord=M.order,iu=[];for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)iu.push([i,j]);
const exact=new Float64Array(N*N);iu.forEach(([i,j],k)=>{exact[i*N+j]=exact[j*N+i]=M.corr[k]});for(let i=0;i<N;i++)exact[i*N+i]=1;
function simCorr(out){for(let i=0;i<N;i++){const mi=S1[i]/nS,vi=S2[i*N+i]/nS-mi*mi;for(let j=i;j<N;j++){const mj=S1[j]/nS,vj=S2[j*N+j]/nS-mj*mj,c=(S2[i*N+j]/nS-mi*mj)/Math.sqrt(Math.max(1e-12,vi*vj));out[i*N+j]=out[j*N+i]=c}}}

/* Welch spectrum: samples every 0.5 s, windows of 128 samples, 50% overlap, Hann */
const DT_S=0.5,MW=128,win=Float64Array.from({length:MW},(_,n)=>0.5-0.5*Math.cos(2*Math.PI*n/MW)),W2=win.reduce((a,b)=>a+b*b,0);
const buf=[...Array(N)].map(()=>new Float64Array(MW));let bufN=0,psd=new Float64Array(MW/2),nSeg=0;
const cosT=[],sinT=[];for(let k=0;k<=MW/2;k++){cosT.push(Float64Array.from({length:MW},(_,n)=>Math.cos(2*Math.PI*k*n/MW)));sinT.push(Float64Array.from({length:MW},(_,n)=>Math.sin(2*Math.PI*k*n/MW)))}
function segment(){/* one Welch segment over all regions */
  for(let i=0;i<N;i++){const b=buf[i];let m=0;for(let n=0;n<MW;n++)m+=b[n];m/=MW;
    for(let k=1;k<MW/2;k++){let re=0,im=0;const c=cosT[k],s=sinT[k];for(let n=0;n<MW;n++){const v=(b[n]-m)*win[n];re+=v*c[n];im-=v*s[n]}psd[k]+=2*DT_S/W2*(re*re+im*im)/N}}
  nSeg++}
function sample(){for(let i=0;i<N;i++){const b=buf[i];if(bufN<MW)b[bufN]=x[i];else{b.copyWithin(0,1);b[MW-1]=x[i]}}
  if(bufN<MW)bufN++;sinceSeg++;if(bufN===MW&&sinceSeg>=MW/2){sinceSeg=0;segment()}}
let sinceSeg=0;
function resetSpec(){psd=new Float64Array(MW/2);nSeg=0;bufN=0;sinceSeg=0}
function resetAll(){x.fill(0);rng=G.gaussFrom(G.mulberry32(3));for(let k=0;k<4000;k++)step(0.02/tempo);S1.fill(0);S2.fill(0);nS=0;resetSpec();simT=0;diffHist.length=0}

/* formula spectrum at tempo c, with aliasing of the 0.5 s sampling */
const lf=M.f.map(Math.log),ls=M.spec;
function Sbase(fr){fr=Math.abs(fr);if(fr<M.f[0])return Math.exp(ls[0]);const l=Math.log(fr);if(l>lf[lf.length-1])return Math.exp(ls[ls.length-1]-2*(l-lf[lf.length-1]));return Math.exp(G.interp(lf,ls,l))}
const Sc=fr=>Sbase(fr/tempo)/(tempo*tempo);
function Sobs(fr){let s=Sc(fr);for(let k=1;k<=4;k++)s+=Sc(k/DT_S-fr)+Sc(k/DT_S+fr);return s}

/* fixed chart range (from tempo 1), so that the tempo dial visibly moves the curve */
const SPEC_HI=Math.log(Sbase(0.008))+0.5,SPEC_LO=Math.log(Sbase(1.0))-0.6;
/* ------------------------------------------------------------------ scene */
const canvas=$('gl'),ctx=canvas.getContext('2d');
const cam=G.Camera(canvas,{yaw:-1.1,pitch:0.25,dist:6.2,autoRotate:0.06,minDist:3.5,maxDist:12});
function layout(){const wide=innerWidth>980,portrait=innerWidth<innerHeight;
  cam.cx=wide?Math.min(200,(innerWidth-980)/2+100):0;cam.cy=wide?-110:portrait?-0.18*innerHeight:0;
  cam.zoom=portrait?Math.min(2.2,1.2*innerHeight/innerWidth):innerWidth<1200?1.15:1}
addEventListener('resize',layout);layout();
const C=M.geom.centroids,mean=[0,1,2].map(k=>C.reduce((a,c)=>a+c[k],0)/N),SC=1/55;
const pos=C.map(c=>[(c[0]-mean[0])*SC,(c[2]-mean[2])*SC,(c[1]-mean[1])*SC]);
const dust=(()=>{const r=G.mulberry32(99),g=G.gaussFrom(r),out=[];for(let k=0;k<1400;k++){const p=pos[Math.floor(r()*N)];out.push([p[0]+g()*0.13,p[1]+g()*0.13,p[2]+g()*0.13,0.012+r()*0.02])}return out})();
const strong=M.edges.w.map((w,k)=>[w,k]).sort((a,b)=>b[0]-a[0]).slice(0,320).map(z=>z[1]);
const ACC=G.hex('#ffd36b'),CORE=G.mix(ACC,[1,1,1],.5),Pp=[0,0,0,0],P2=[0,0,0,0];
function drawScene(){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.fillStyle='#05060c';ctx.fillRect(0,0,cam.w,cam.h);ctx.globalCompositeOperation='lighter';
  const sc=1.7*Math.sqrt(tempo);   // the variance falls as 1/tempo (and smoothing lowers it): scale for display
  for(const d of dust){cam.project(d[0],d[1],d[2],Pp);G.glow(ctx,Pp[0],Pp[1],Pp[2]*d[3]*2.2,ACC,0.06)}
  ctx.lineWidth=cam.dpr;
  for(const k of strong){const a=M.edges.i[k],b=M.edges.j[k],fa=G.clamp(xd[a]*sc/sdv[a],0,3),fb=G.clamp(xd[b]*sc/sdv[b],0,3),fl=fa*fb/9;if(fl<0.02)continue;
    cam.project(pos[a][0],pos[a][1],pos[a][2],Pp);cam.project(pos[b][0],pos[b][1],pos[b][2],P2);ctx.globalAlpha=Math.min(1,0.05+0.6*fl);ctx.strokeStyle='#ffe3a1';
    ctx.beginPath();ctx.moveTo(Pp[0],Pp[1]);ctx.lineTo(P2[0],P2[1]);ctx.stroke()}
  for(let i=0;i<N;i++){const p=pos[i];cam.project(p[0],p[1],p[2],Pp);const f=G.clamp(0.5+0.3*xd[i]*sc/sdv[i],0,1);
    G.glow(ctx,Pp[0],Pp[1],Pp[2]*0.28*(0.3+0.9*f),ACC,0.05+0.35*f*f);G.glow(ctx,Pp[0],Pp[1],Pp[2]*0.09*(0.5+1.0*f),CORE,0.12+0.88*f)}
  ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}

/* ------------------------------------------------------------------ panels */
const tmpC=new Float64Array(N*N),diffHist=[];
function heat(canvasEl,getter){const c=canvasEl,d=G.fitCanvas(c),cx=c.getContext('2d'),im=cx.createImageData(N,N);
  const pos_=G.hex('#5cc8ff'),neg=G.hex('#ff5fb2');
  for(let a=0;a<N;a++)for(let b=0;b<N;b++){const v=a===b?1:getter(ord[a]*N+ord[b]),o=(a*N+b)*4,u=G.clamp(Math.abs(v)/0.6,0,1),col=v>=0?pos_:neg;
    im.data[o]=10+col[0]*235*u;im.data[o+1]=12+col[1]*235*u;im.data[o+2]=24+col[2]*231*u;im.data[o+3]=255}
  const off=document.createElement('canvas');off.width=off.height=N;off.getContext('2d').putImageData(im,0,0);
  cx.imageSmoothingEnabled=false;cx.clearRect(0,0,c.width,c.height);cx.drawImage(off,0,0,c.width,c.height)}
function specChart(canvasEl,simPts){const c=canvasEl,d=G.fitCanvas(c),sx=c.getContext('2d'),w=c.width,h=c.height;sx.clearRect(0,0,w,h);
  const l=26*d,r=6*d,tp=6*d,bt=31*d,f0=0.008,f1=0.9,fx=v=>l+(Math.log(v)-Math.log(f0))/(Math.log(f1)-Math.log(f0))*(w-l-r);
  const hi=SPEC_HI,lo=SPEC_LO,fy=v=>tp+(1-(G.clamp(v,lo,hi)-lo)/(hi-lo))*(h-tp-bt);
  sx.strokeStyle='rgba(160,175,215,.14)';sx.lineWidth=1;sx.fillStyle='rgba(138,147,171,.9)';sx.font=`${9.5*d}px IBM Plex Mono, monospace`;sx.textAlign='center';
  for(const v of [0.01,0.03,0.1,0.3]){sx.beginPath();sx.moveTo(fx(v),tp);sx.lineTo(fx(v),h-bt);sx.stroke();sx.fillText(num(v,2).replace(/0$/,''),fx(v),h-bt+11*d)}
  sx.fillText(t('fAx'),(l+w)/2,h-2*d);
  /* the formula (always drawn, thin on the simulation panel) */
  sx.strokeStyle=simPts?'rgba(255,211,107,.45)':'#ffd36b';sx.lineWidth=(simPts?1.2:2)*d;sx.beginPath();
  for(let k=0;k<=80;k++){const fr=Math.exp(Math.log(f0)+(Math.log(Math.min(f1,1/(2*DT_S)))-Math.log(f0))*k/80),X_=fx(fr),Y_=fy(Math.log(Sobs(fr)));k?sx.lineTo(X_,Y_):sx.moveTo(X_,Y_)}sx.stroke();
  if(simPts&&nSeg>0){sx.fillStyle='#e8ecf6';for(let k=1;k<MW/2;k++){const fr=k/(MW*DT_S);if(fr<f0)continue;sx.beginPath();sx.arc(fx(fr),fy(Math.log(psd[k]/nSeg)),1.9*d,0,7);sx.fill()}}}
function panels(){
  if(nS>20){simCorr(tmpC);let s=0;for(const [i,j] of iu){const dd=tmpC[i*N+j]-exact[i*N+j];s+=dd*dd}const diff=Math.sqrt(s/iu.length);
    $('diffVal').textContent=num(diff,3);$('diffBar').style.width=(100*G.clamp(1-diff/0.3,0,1)).toFixed(1)+'%';heat($('hSim'),k=>tmpC[k])}
  const T=simT,tt=T<3600?`${num(T/60,1)} ${t('min')}`:`${num(T/3600,2)} ${t('h')}`;$('simTime').innerHTML=t('simT',tt);
  specChart($('sSim'),true);specChart($('sFor'),false)}
let exactDrawn=false;

/* ------------------------------------------------------------------ controls */
function setTempo(v){tempo=v;$('cIn').value=v;$('cOut').textContent='×'+num(v,2);resetSpec()}
$('cIn').addEventListener('input',e=>setTempo(+e.target.value));
$('spIn').addEventListener('input',e=>{speed=+e.target.value;$('spOut').textContent=speed.toFixed(0)+'×'});
$('bPause').addEventListener('click',togglePause);$('bReset').addEventListener('click',resetAll);
$('bFull').addEventListener('click',()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()});
function togglePause(){paused=!paused;$('pauseTxt').textContent=t(paused?'resume':'pause')}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key===' '){e.preventDefault();togglePause()}else if(e.key==='r'||e.key==='R')resetAll();else if(e.key==='f'||e.key==='F')$('bFull').click()});

/* ------------------------------------------------------------------ story */
let wob=null;
const story=G.storyteller(I18N[L].s.map((s,k)=>({text:s,enter:()=>{
  clearInterval(wob);wob=null;
  document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));
  const target={0:['pSim','pFor'],1:['pDiff'],2:['pSim','pFor','ctrlBox'],3:['eqBox']}[k];if(target)target.forEach(id=>$(id).classList.add('hl'));
  if(k<2)setTempo(1);
  if(k===2){let up=true;setTempo(1);wob=setInterval(()=>{setTempo(up?2:1);up=!up},6000)}
}})),{text:$('sTxt'),count:$('sCount'),dots:$('sDots'),prev:$('sPrev'),next:$('sNext')});
$('cIn').addEventListener('pointerdown',()=>{clearInterval(wob);wob=null});
G.sheet($('bLimits'),$('sheet'));
setTempo(1);resetAll();story.show(0);

/* ------------------------------------------------------------------ loop */
let last=performance.now(),uiAcc=0,cAcc=0,sAcc=0;
function frame(now){const dt=Math.min(0.05,(now-last)/1000);last=now;cam.step(dt);
  if(!paused){let simDt=dt*speed;const h=0.02/tempo;
    while(simDt>1e-9){const hh=Math.min(h,simDt);step(hh);simDt-=hh;simT+=hh;cAcc+=hh;sAcc+=hh;
      if(cAcc>=0.25){cAcc=0;accCorr()}if(sAcc>=DT_S){sAcc-=DT_S;sample()}}}
  {const a=1-Math.exp(-dt/0.15);for(let i=0;i<N;i++)xd[i]+=a*(x[i]-xd[i])}
  drawScene();uiAcc+=dt;if(uiAcc>0.25){uiAcc=0;panels();if(!exactDrawn){heat($('hFor'),k=>exact[k]);exactDrawn=true}}
  requestAnimationFrame(frame)}
addEventListener('resize',()=>{exactDrawn=false});
requestAnimationFrame(frame);
})();
