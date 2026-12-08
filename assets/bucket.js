/* bucket.js – "The leaky bucket": where in the chain the psilocybin speed-up happens.
   Data: bucket-data.js (BUCKET), exported by scripts/18_export_web.py – group level only.
   The animation simulates the fitted linear network (dx = Jx dt + noise) and one first-order
   stage per region ("bucket"): before y' = k (x - y); bigger hole y' = -c k y + k x (same inflow);
   faster water: the network runs at tempo c, the bucket is unchanged. */
(function(){
const G=Glow3D,B=BUCKET,$=id=>document.getElementById(id);

/* ------------------------------------------------------------------ texts */
const I18N={
 en:{
  title:'The leaky bucket – where psilocybin changes the brain\'s time scale – Dóra Pribeli',
  eyebrow:'Part 6 · network model · 100 brain regions',h1:'The leaky <em>bucket</em>',
  lede:'Psilocybin makes the fMRI signal faster. A model fitted to 58 people asks where in the chain the speed-up happens.',
  prev:'← The formula',back:'Back',next:'Next',limits:'ℹ︎ Limits',
  e1:'Faster water',e0:'Bigger hole',e1s:'the network itself speeds up',e0s:'the bucket drains faster',
  cL:'How much',spL:'Playback',pause:'Pause',resume:'Resume',reset:'Restart',full:'Fullscreen',
  before:'Before',during:'During',net:'network',bucket:'bucket',level:'water level = what fMRI measures',levelS:'level = fMRI',
  barsH:'What fMRI sees',slow:'slow',fast:'fast',dB:'data before',dP:'data during',mY:'your choice',
  mis:'distance from the data',details:'Details',hide:'Hide details',tabS:'spectrum',tabC:'which wins?',
  fAx:'frequency (Hz)',pAx:'power',mB:'model, before',mP:'model, your choice',
  ctx:{rest:'rest',meditation:'meditation',music:'music',movie:'movie'},
  mods:{none:'no change',gamma:'local rates only',hrf:'bucket faster, same gain',drive:'stronger inflow',G:'stronger coupling',rescale:'faster water',leak:'bigger hole','leak+G':'bigger hole + coupling'},
  cvNote:(a,b)=>`distance on new people (lower = better) · bigger hole beats faster water in <b>${a} of ${b}</b> tests here; <b>31 of 36</b> over all four conditions`,
  s:[
   ()=>`<b>What fMRI really measures.</b> At the top of each column is the brain network of the model I fitted to 58 people: fast and restless. fMRI does not see this activity directly. It first flows into a slow store, like water into a <em>bucket with a hole</em>, and fMRI measures the water level.<div class="look"><b>Look at</b> the line under each bucket: the water level moves much more slowly than the flicker above it.</div>`,
   ()=>`<b>Under psilocybin the level moves faster.</b> In the measured data the slow fluctuations lose strength and the fast ones stay the same (<a href="spectral-shift.html">the shift</a>). Something in the chain from network to water level got faster.<div class="look"><b>Look at</b> the panel on the right: the pink bar (data during) is much lower than the blue one for slow fluctuations, and equal for fast ones.</div>`,
   ()=>`<b>Way 1: faster water.</b> Maybe the network itself speeds up, and the bucket stays as it was.<div class="look"><b>Look at</b> the right column: its brain flickers faster than the left one. Then compare the gold bars (your choice) with the pink ones, and check the distance bar.</div>`,
   ()=>`<b>Way 2: a bigger hole.</b> Maybe the network stays exactly as it was, and the bucket drains faster: the same water flows in, but it doesn't stay as long.<div class="look"><b>Look at</b> the two brains: they now flicker identically. Only the holes differ. Is the distance bar shorter than with faster water?</div>`,
   ()=>`<b>The bigger hole wins.</b> Tested on people the model had not seen, it beats faster water in <span class="num">31 of 36</span> tests across rest, meditation, music and film (narrowest at rest: 8 of 12). <b>But what is the hole?</b> In models of blood flow, the signal that widens the vessels behaves exactly like this bucket. So the hole may be <b>in the blood vessels</b>, or in a slow neural process. fMRI alone cannot tell.<div class="look"><b>Look at</b> "Details → which wins?" for all the alternatives I tested.</div>`,
   ()=>`<b>In one sentence:</b> psilocybin makes brain signals faster, and in my model the speed-up sits in the slow stage between the neurons and what fMRI measures, which might be the blood vessels.<div class="look"><b>Next step:</b> the EEG of the same people, which measures neurons directly and has no bucket. I wrote down my predictions before looking at it.</div>`
  ],
  limH:'What this does not show',
  lim:`<ul>
   <li><b>One open-label dataset.</b> PsiConnect, 58 people (rest); no placebo, fixed session order. Arousal and breathing were not measured.</li>
   <li><b>Group level.</b> The model is fitted to the group-average spectra and connectivity; it says nothing about individuals.</li>
   <li><b>A crude bucket.</b> The stage is a first-order low-pass filter, a stand-in for the haemodynamic response, not a biophysical model of blood flow.</li>
   <li><b>Two descriptions of the baseline.</b> A slow network with a 2.3 s bucket and an eight times faster network with a 4 s bucket fit almost equally well. "Bigger hole" wins in both; the animation shows the first.</li>
   <li><b>Found, not predicted.</b> The bigger-hole model was added after the first comparison of models. It needs confirmation on independent data.</li>
   <li><b>Tests are not independent.</b> "31 of 36" counts cross-validation splits; it is not a significance test. At rest the margin is small.</li>
   <li><b>Receptors.</b> The regional pattern of the change does not robustly follow the serotonin 5-HT2A receptor map (r = +0.15, p = 0.11).</li>
   <li><b>The animation.</b> Both columns get the same random input so that differences come only from the change; time runs faster than real time; the water level is the average over all regions.</li>
  </ul><p>Data: PsiConnect (OpenNeuro ds006110). Code and full report: <a href="https://github.com/dorapribeli/psilocybin-fmri-models" target="_blank" rel="noopener">psilocybin-fmri-models</a>, docs/04, section C8; EEG plan: docs/05.</p>`
 },
 hu:{
  title:'A szivárgó „vödör” – hol változtatja meg a pszilocibin az agy időskáláját – Pribeli Dóra',
  eyebrow:'6. rész · hálózati modell · 100 agyterület',h1:'A szivárgó <em>„vödör”</em>',
  lede:'A pszilocibin alatt az fMRI-jel gyorsabb lesz. Egy 58 emberre illesztett modell azt kérdezi: a lánc melyik pontján?',
  prev:'← A képlet',back:'Vissza',next:'Tovább',limits:'ℹ︎ Korlátok',
  e1:'Gyorsabb víz',e0:'Nagyobb lyuk',e1s:'maga a hálózat gyorsul',e0s:'a „vödör” gyorsabban ürül',
  cL:'Mennyivel',spL:'Lejátszás',pause:'Szünet',resume:'Folytatás',reset:'Újraindítás',full:'Teljes képernyő',
  before:'Előtte',during:'Alatta',net:'hálózat',bucket:'„vödör”',level:'vízszint = amit az fMRI mér',levelS:'vízszint = fMRI',
  barsH:'Amit az fMRI lát',slow:'lassú',fast:'gyors',dB:'adat előtte',dP:'adat alatta',mY:'a te választásod',
  mis:'távolság az adattól',details:'Részletek',hide:'Részletek elrejtése',tabS:'spektrum',tabC:'melyik nyer?',
  fAx:'frekvencia (Hz)',pAx:'teljesítmény',mB:'modell, előtte',mP:'modell, a te választásod',
  ctx:{rest:'nyugalom',meditation:'meditáció',music:'zene',movie:'film'},
  mods:{none:'nincs változás',gamma:'csak lokális ráták',hrf:'„vödör” gyorsul, erősítés fix',drive:'erősebb befolyás',G:'erősebb csatolás',rescale:'gyorsabb víz',leak:'nagyobb lyuk','leak+G':'nagyobb lyuk + csatolás'},
  cvNote:(a,b)=>`távolság új embereken (kisebb = jobb) · a nagyobb lyuk itt <b>${b}-ből ${a}</b> tesztben jobb a gyorsabb víznél; mind a négy helyzetben együtt <b>36-ból 31</b>-ben`,
  s:[
   ()=>`<b>Mit mér valójában az fMRI?</b> Mindkét oszlop tetején annak a modellnek az agyi hálózata látszik, amelyet 58 emberre illesztettem: gyors és nyugtalan. Az fMRI ezt az aktivitást nem látja közvetlenül. Az előbb egy lassú tárolóba folyik, mint víz egy <em>lyukas „vödörbe”</em>, és az fMRI a vízszintet méri.<div class="look"><b>Figyeld</b> a „vödrök” alatti vonalat: a vízszint sokkal lassabban mozog, mint a fenti vibrálás.</div>`,
   ()=>`<b>Pszilocibin alatt a vízszint gyorsabban mozog.</b> A mért adatban a lassú ingadozások gyengülnek, a gyorsak maradnak (<a href="spectral-shift.html">az eltolódás</a>). A hálózattól a vízszintig tartó láncban valami gyorsabb lett.<div class="look"><b>Figyeld</b> a jobb oldali panelt: a lassú ingadozásoknál a rózsaszín oszlop (adat alatta) sokkal alacsonyabb a kéknél, a gyorsaknál egyforma.</div>`,
   ()=>`<b>1. lehetőség: gyorsabb víz.</b> Talán maga a hálózat gyorsul fel, a „vödör” pedig marad, ami volt.<div class="look"><b>Figyeld</b> a jobb oszlopot: az agya gyorsabban vibrál, mint a bal oldali. Aztán vesd össze az arany oszlopokat (a te választásod) a rózsaszínekkel, és nézd meg a távolság-csíkot.</div>`,
   ()=>`<b>2. lehetőség: nagyobb lyuk.</b> Talán a hálózat pontosan ugyanolyan marad, és a „vödör” ürül gyorsabban: ugyanannyi víz folyik be, de rövidebb ideig marad benne.<div class="look"><b>Figyeld</b> a két agyat: most pontosan együtt vibrálnak. Csak a lyukak különböznek. Rövidebb a távolság-csík, mint a gyorsabb víznél?</div>`,
   ()=>`<b>A nagyobb lyuk nyer.</b> Olyan embereken tesztelve, akiket a modell nem látott, a 36 tesztből <span class="num">31</span>-ben jobb a gyorsabb víznél, nyugalomban, meditációban, zenében és filmnézés közben (nyugalomban a legszorosabb: 12-ből 8). <b>De mi a lyuk?</b> A véráramlás modelljeiben az ereket tágító jel pontosan úgy viselkedik, mint ez a „vödör”. A lyuk tehát lehet <b>az erekben</b>, de lehet egy lassú idegi folyamatban is. Az fMRI egymagában nem tud dönteni.<div class="look"><b>Figyeld</b> a „Részletek → melyik nyer?” fület: ott van minden alternatíva, amit kipróbáltam.</div>`,
   ()=>`<b>Egy mondatban:</b> a pszilocibin gyorsabbá teszi az agyi jeleket, és a modellem szerint a gyorsulás az idegsejtek és az fMRI által mért jel közötti lassú fokozatban van, ami lehet, hogy az erekben.<div class="look"><b>A következő lépés:</b> ugyanezen emberek EEG-je, amely közvetlenül az idegsejteket méri, és nincs benne „vödör”. A jóslataimat leírtam, mielőtt megnéztem volna.</div>`
  ],
  limH:'Mit nem mutat ez az oldal',
  lim:`<ul>
   <li><b>Egy nyílt adatbázis, placebo nélkül.</b> PsiConnect, 58 ember (nyugalom); rögzített ülés-sorrend. Az éberséget és a légzést nem mérték.</li>
   <li><b>Csoportszint.</b> A modell a csoportátlag spektrumaira és konnektivitására illesztett; egyénekről nem mond semmit.</li>
   <li><b>Durva „vödör”.</b> A fokozat egy elsőrendű aluláteresztő szűrő, a hemodinamikai válasz egyszerű helyettesítője, nem a véráramlás biofizikai modellje.</li>
   <li><b>A baseline kétféle leírása.</b> Egy lassú hálózat 2,3 s-os „vödörrel” és egy nyolcszor gyorsabb hálózat 4 s-os „vödörrel” majdnem egyformán jól illeszkedik. A „nagyobb lyuk” mindkettőben nyer; az animáció az elsőt mutatja.</li>
   <li><b>Utólag talált, nem előre jósolt.</b> A „nagyobb lyuk” modelljét az első összehasonlítás után vezettem be; független adaton kell megerősíteni.</li>
   <li><b>A tesztek nem függetlenek.</b> A „36-ból 31” keresztvalidációs felosztásokat számol, nem szignifikanciateszt. Nyugalomban kicsi a különbség.</li>
   <li><b>Receptorok.</b> A változás regionális mintázata nem követi megbízhatóan az 5-HT2A szerotoninreceptor térképét (r = +0,15, p = 0,11).</li>
   <li><b>Az animáció.</b> A két oszlop ugyanazt a véletlen bemenetet kapja, hogy a különbség csak a változásból jöjjön; az idő gyorsítva fut; a vízszint az összes terület átlaga.</li>
  </ul><p>Adat: PsiConnect (OpenNeuro ds006110). Kód és teljes jelentés: <a href="https://github.com/dorapribeli/psilocybin-fmri-models" target="_blank" rel="noopener">psilocybin-fmri-models</a>, docs/04, C8; EEG-terv: docs/05.</p>`
 }
};
const {L,t}=G.i18n(I18N);document.title=t('title');
$('limBody').innerHTML=t('lim');
const num=(v,d)=>{const s=G.fmt(v,d);return L==='hu'?s.replace('.',','):s};

/* ------------------------------------------------------------------ model */
const N=B.params.gamma.length,gam=B.params.gamma,q=B.params.q,kap=B.params.f_h.map(f=>2*Math.PI*f),Gc=B.params.G;
const nb=[...Array(N)].map(()=>[]);B.edges.i.forEach((a,k)=>{const b=B.edges.j[k],w=B.edges.w[k];nb[a].push([b,w]);nb[b].push([a,w])});
const NI=nb.map(l=>Int32Array.from(l.map(x=>x[0]))),NW=nb.map(l=>Float64Array.from(l.map(x=>x[1])));
const str=NW.map(w=>w.reduce((a,b)=>a+b,0)),sq=q.map(v=>Math.sqrt(v));
const xa=new Float64Array(N),xb=new Float64Array(N),ya=new Float64Array(N),yb=new Float64Array(N),xi=new Float64Array(N),tmp=new Float64Array(N);
let explain=1,cAmt={0:1.28,1:1.25},speed=6,paused=false,simT=0;
const effLeak=()=>explain===0?cAmt[0]:1, effNet=()=>explain===1?cAmt[1]:1;
let gs=G.gaussFrom(G.mulberry32(5));
function drift(x,c,out){for(let i=0;i<N;i++){let s=0;const ni=NI[i],nw=NW[i];for(let k=0;k<ni.length;k++)s+=nw[k]*x[ni[k]];out[i]=c*(-gam[i]*x[i]+Gc*(s-str[i]*x[i]))}}
function step(dt){
  const sd=Math.sqrt(dt);for(let i=0;i<N;i++)xi[i]=sq[i]*sd*gs();
  drift(xa,1,tmp);for(let i=0;i<N;i++)xa[i]+=dt*tmp[i]+xi[i];
  const cn=effNet();if(cn===1){xb.set(xa)}else{drift(xb,cn,tmp);for(let i=0;i<N;i++)xb[i]+=dt*tmp[i]+xi[i]}
  const cl=effLeak();
  for(let i=0;i<N;i++){ya[i]+=dt*kap[i]*(xa[i]-ya[i]);yb[i]+=dt*(-cl*kap[i]*yb[i]+kap[i]*xb[i])}}
/* burn-in; standard deviations (baseline) used to scale the display */
const sdx=new Float64Array(N),sdy=new Float64Array(N);let sdX=1,sdY=1;
const meanN=(v,s)=>{let m=0;for(let i=0;i<N;i++)m+=v[i]/s[i];return m/N};
(function(){const h=0.05;for(let k=0;k<2000;k++)step(h);const s1=new Float64Array(N),s2=new Float64Array(N),m1=new Float64Array(N),m2=new Float64Array(N);let n=0;const XA=[],YA=[];
  for(let k=0;k<8000;k++){step(h);if(k%4===0){n++;for(let i=0;i<N;i++){s1[i]+=xa[i];m1[i]+=xa[i]*xa[i];s2[i]+=ya[i];m2[i]+=ya[i]*ya[i]}XA.push(xa.slice());YA.push(ya.slice())}}
  for(let i=0;i<N;i++){sdx[i]=Math.sqrt(Math.max(1e-12,m1[i]/n-(s1[i]/n)**2));sdy[i]=Math.sqrt(Math.max(1e-12,m2[i]/n-(s2[i]/n)**2))}
  let sx=0,sx2=0,sy=0,sy2=0;for(let k=0;k<XA.length;k++){const X=meanN(XA[k],sdx),Y=meanN(YA[k],sdy);sx+=X;sx2+=X*X;sy+=Y;sy2+=Y*Y}
  sdX=Math.sqrt(sx2/XA.length-(sx/XA.length)**2);sdY=Math.sqrt(sy2/YA.length-(sy/YA.length)**2)})();
function restart(){xa.fill(0);xb.fill(0);ya.fill(0);yb.fill(0);gs=G.gaussFrom(G.mulberry32(5));for(let k=0;k<1500;k++)step(0.05);hist.length=0;simT=0}

/* ------------------------------------------------------------------ scene (2D layout, two columns) */
const canvas=$('gl'),ctx=canvas.getContext('2d');
const C=B.geom.centroids,mean=[0,1,2].map(k=>C.reduce((a,c)=>a+c[k],0)/N);
const pos=C.map(c=>[(c[0]-mean[0])/70,(c[2]-mean[2])/70,(c[1]-mean[1])/70]);
const strong=B.edges.w.map((w,k)=>[w,k]).sort((a,b)=>b[0]-a[0]).slice(0,220).map(x=>x[1]);
const WAKE=G.hex('#5cc8ff'),PSY=G.hex('#ff5fb2'),hist=[],drips=[[],[]];
let W_=1,H_=1,dpr=1,yaw=0;
function resize(){dpr=Math.min(devicePixelRatio||1,2);const r=canvas.getBoundingClientRect();canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);W_=canvas.width;H_=canvas.height}
addEventListener('resize',resize);resize();
function region(){const w=innerWidth,h=innerHeight;
  if(w<=520)return {x0:12,x1:w-12,y0:150,y1:h-300};
  return {x0:w>980?480:20,x1:w>1250?w-420:w-20,y0:40,y1:h-24}}
function drawColumn(s,cx,k,top){
  const x=s?xb:xa,y=s?yb:ya,acc=s?PSY:WAKE,core=G.mix(acc,[1,1,1],.5),hex=s?'#ff5fb2':'#5cc8ff',d=dpr;
  /* brain (small, rotating) */
  const R=78*k*d,cy=top+R*0.95,cyw=Math.cos(yaw),syw=Math.sin(yaw),P=[];
  for(let i=0;i<N;i++){const p=pos[i],x1=cyw*p[0]+syw*p[2],z1=-syw*p[0]+cyw*p[2];P.push([cx+x1*R,cy-p[1]*R+z1*R*0.18])}
  ctx.globalCompositeOperation='lighter';ctx.lineWidth=d;
  for(const e of strong){const a=B.edges.i[e],b=B.edges.j[e],fl=G.clamp(x[a]/sdx[a],0,3)*G.clamp(x[b]/sdx[b],0,3)/9;if(fl<0.02)continue;
    ctx.globalAlpha=Math.min(1,0.05+0.6*fl);ctx.strokeStyle=hex;ctx.beginPath();ctx.moveTo(P[a][0],P[a][1]);ctx.lineTo(P[b][0],P[b][1]);ctx.stroke()}
  for(let i=0;i<N;i++){const f=G.clamp(0.5+0.25*x[i]/sdx[i],0,1);G.glow(ctx,P[i][0],P[i][1],(6+14*f)*k*d,core,0.15+0.85*f)}
  /* inflow streams */
  const X=meanN(x,sdx)/sdX,inflow=G.clamp(0.5+0.25*X,0.05,1),tankTop=cy+R*1.25,tw=150*k*d,th=150*k*d,tx0=cx-tw/2;
  const Y=meanN(y,sdy)/sdY,lv=G.clamp(0.5+0.2*Y,0.05,0.95);
  for(let j=-2;j<=2;j++){ctx.globalAlpha=0.15+0.6*inflow;ctx.strokeStyle='#e8ecf6';ctx.lineWidth=(0.8+2.2*inflow)*d;ctx.beginPath();
    ctx.moveTo(cx+j*R*0.25,cy+R*0.55);ctx.quadraticCurveTo(cx+j*R*0.12,tankTop-20*k*d,cx+j*6*k*d,tankTop+(1-lv)*th);ctx.stroke()}
  ctx.globalCompositeOperation='source-over';
  /* the bucket */
  const c=s?effLeak():1,wl=tankTop+(1-lv)*th,gr=ctx.createLinearGradient(0,wl,0,tankTop+th);gr.addColorStop(0,hex);gr.addColorStop(1,'rgba(10,12,24,.3)');
  ctx.globalAlpha=0.8;ctx.fillStyle=gr;ctx.fillRect(tx0,wl,tw,tankTop+th-wl);ctx.globalAlpha=1;
  const hw=10*k*d*c;ctx.strokeStyle='rgba(232,236,246,.7)';ctx.lineWidth=2*d;ctx.beginPath();ctx.moveTo(tx0,tankTop);ctx.lineTo(tx0,tankTop+th);ctx.lineTo(cx-hw/2,tankTop+th);
  ctx.moveTo(cx+hw/2,tankTop+th);ctx.lineTo(tx0+tw,tankTop+th);ctx.lineTo(tx0+tw,tankTop);ctx.stroke();
  if(!paused&&Math.random()<0.6*speed/6*c*lv*2)drips[s].push([cx+(Math.random()-.5)*hw*.7,tankTop+th,0]);
  drips[s]=drips[s].filter(p=>{p[2]+=0.4*d;p[1]+=p[2];ctx.fillStyle=hex;ctx.globalAlpha=G.clamp(1-(p[1]-tankTop-th)/(36*k*d),0,1);ctx.fillRect(p[0]-1.2*d,p[1],2.4*d,5*d);return p[1]<tankTop+th+36*k*d});ctx.globalAlpha=1;
  /* labels */
  ctx.font=`${11*d}px "IBM Plex Mono",ui-monospace,monospace`;ctx.textAlign='left';ctx.fillStyle='rgba(138,147,171,.95)';
  ctx.fillText(t('net'),tx0-6*d,top+10*d);ctx.fillText(t('bucket')+(s?'  ×'+num(c,2):''),tx0+tw+8*d,tankTop+th*0.5);
  ctx.font=`italic ${26*k*d}px "Instrument Serif",Georgia,serif`;ctx.textAlign='center';ctx.fillStyle=hex;
  ctx.fillText(s?t('during')+' · '+(explain?t('e1'):t('e0')).toLowerCase():t('before'),cx,top-6*d);
  /* water-level trace */
  const ty=tankTop+th+48*k*d,tw2=Math.min(260*k*d,2.1*tw),th2=56*k*d,span=120,t0=Math.max(0,simT-span),xo=tt=>cx-tw2/2+(tt-t0)/span*tw2,yo=v=>ty+th2/2-G.clamp(v/3,-1,1)*th2/2;
  ctx.strokeStyle='rgba(160,175,215,.15)';ctx.lineWidth=d;ctx.beginPath();ctx.moveTo(cx-tw2/2,ty+th2/2);ctx.lineTo(cx+tw2/2,ty+th2/2);ctx.stroke();
  ctx.strokeStyle=hex;ctx.lineWidth=2*d;ctx.beginPath();let first=true;for(const hh of hist){if(hh.t<t0)continue;const X_=xo(hh.t),Y_=yo(hh['y'+s]);if(first){ctx.moveTo(X_,Y_);first=false}else ctx.lineTo(X_,Y_)}ctx.stroke();
  ctx.font=`${10*d}px "IBM Plex Mono",ui-monospace,monospace`;ctx.fillStyle='rgba(138,147,171,.95)';ctx.textAlign='center';ctx.fillText(k<0.85?t('levelS'):t('level'),cx,ty+th2+14*d)}
function drawScene(){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.fillStyle='#05060c';ctx.fillRect(0,0,W_,H_);
  const r=region(),colW=(r.x1-r.x0)/2,k=Math.max(0.55,Math.min(colW/300,(r.y1-r.y0)/600,1.25));
  const top=(r.y0+Math.max(30,((r.y1-r.y0)-560*k)/2))*dpr;
  drawColumn(0,(r.x0+colW*0.5)*dpr,k,top);drawColumn(1,(r.x0+colW*1.5)*dpr,k,top)}

/* ------------------------------------------------------------------ simple bars: what fMRI sees */
const f=B.f,lcs=B.cs.map(Math.log),slowM=f.map(v=>v<0.045),fastM=f.map(v=>v>0.1&&v<0.25);
function curveAt(which,c){const lc=Math.log(c),S=B.curves[which].spec;return f.map((_,k)=>G.interp(lcs,S.map(r=>r[k]),lc))}
const bandRatio=(a,b,m)=>{let s=0,n=0;for(let k=0;k<f.length;k++)if(m[k]){s+=a[k]-b[k];n++}return Math.exp(s/n)};
const lossAt=(which,c)=>G.interp(lcs,B.curves[which].loss,Math.log(c));
const bestLoss=Math.min(...B.curves.leak.loss,...B.curves.rescale.loss);
const bc=$('bars'),bx=bc.getContext('2d');
function drawBars(){const d=G.fitCanvas(bc),w=bc.width,h=bc.height,which=explain?'rescale':'leak',c=cAmt[explain],cur=curveAt(which,c),base=B.model_baseline;
  const data={slow:bandRatio(B.emp.psilocybin.mean,B.emp.baseline.mean,slowM),fast:bandRatio(B.emp.psilocybin.mean,B.emp.baseline.mean,fastM)},
        mod={slow:bandRatio(cur,base,slowM),fast:bandRatio(cur,base,fastM)};
  const top=14*d,bot=24*d,mx=1.4,yo=v=>h-bot-(Math.min(v,mx)/mx)*(h-bot-top);bx.clearRect(0,0,w,h);bx.font=`${10.5*d}px IBM Plex Mono, monospace`;bx.textAlign='center';
  bx.strokeStyle='rgba(160,175,215,.2)';bx.setLineDash([3*d,3*d]);bx.beginPath();bx.moveTo(0,yo(1));bx.lineTo(w,yo(1));bx.stroke();bx.setLineDash([]);
  [['slow',0],['fast',1]].forEach(([kk,g])=>{const gx=w*(0.25+0.5*g),bw=w*0.1;
    [[1,'#5cc8ff'],[data[kk],'#ff5fb2'],[mod[kk],'#ffd36b']].forEach(([v,col],s)=>{const x=gx+(s-1)*bw*1.25-bw/2;bx.fillStyle=col;bx.globalAlpha=0.85;bx.fillRect(x,yo(v),bw,yo(0)-yo(v));bx.globalAlpha=1;
      bx.fillStyle='#e8ecf6';if(s)bx.fillText('×'+num(v,2),x+bw/2,yo(v)-4*d)});
    bx.fillStyle='#e8ecf6';bx.fillText(t(kk),gx,h-6*d)});
  const v=lossAt(which,c),n0=B.loss_no_change;$('misVal').textContent=num(v,3);$('misBar').style.width=(100*G.clamp((n0-v)/(n0-bestLoss),0,1)).toFixed(1)+'%'}

/* ------------------------------------------------------------------ details: spectrum and model comparison */
const sp=$('spec'),sx=sp.getContext('2d');let tab=0,cvCtx='rest',showDetails=false;const LN10=Math.log(10);
function drawSpec(){const d=G.fitCanvas(sp),w=sp.width,h=sp.height;sx.clearRect(0,0,w,h);if(tab===1){drawCV(d,w,h);return}
  const l=34*d,r=8*d,tp=8*d,bt=26*d,fx=v=>l+(Math.log(v)-Math.log(0.01))/(Math.log(0.5)-Math.log(0.01))*(w-l-r);
  const all=[...B.emp.baseline.mean,...B.emp.psilocybin.mean,...B.model_baseline].map(v=>v/LN10),ymin=Math.min(...all)-0.15,ymax=Math.max(...all)+0.1,fy=v=>tp+(1-(v/LN10-ymin)/(ymax-ymin))*(h-tp-bt);
  sx.strokeStyle='rgba(160,175,215,.14)';sx.lineWidth=1;sx.fillStyle='rgba(138,147,171,.9)';sx.font=`${10*d}px IBM Plex Mono, monospace`;sx.textAlign='center';
  for(const v of [0.01,0.03,0.1,0.3]){sx.beginPath();sx.moveTo(fx(v),tp);sx.lineTo(fx(v),h-bt);sx.stroke();sx.fillText(num(v,v<0.1?2:1),fx(v),h-bt+12*d)}
  sx.fillText(t('fAx'),(l+w-r)/2,h-3*d);
  const line=(arr,col,wd,dash)=>{sx.setLineDash(dash||[]);sx.strokeStyle=col;sx.lineWidth=wd*d;sx.beginPath();arr.forEach((v,k)=>{const X_=fx(f[k]),Y_=fy(v);k?sx.lineTo(X_,Y_):sx.moveTo(X_,Y_)});sx.stroke();sx.setLineDash([])};
  line(B.model_baseline,'#5cc8ff',1.4,[4*d,3*d]);line(curveAt(explain?'rescale':'leak',cAmt[explain]),'#ffd36b',1.8);
  [['baseline','#5cc8ff'],['psilocybin','#ff5fb2']].forEach(([kk,col])=>{const m=B.emp[kk].mean,se=B.emp[kk].se;sx.fillStyle=col;sx.strokeStyle=col;
    m.forEach((v,j)=>{const X_=fx(f[j]);sx.globalAlpha=.7;sx.beginPath();sx.moveTo(X_,fy(v-1.96*se[j]));sx.lineTo(X_,fy(v+1.96*se[j]));sx.stroke();sx.globalAlpha=1;sx.beginPath();sx.arc(X_,fy(v),2.3*d,0,7);sx.fill()})});
  sx.textAlign='right';sx.fillStyle='#5cc8ff';sx.fillText('● '+t('dB')+'  -- '+t('mB'),w-r,tp+10*d);sx.fillStyle='#ff5fb2';sx.fillText('● '+t('dP'),w-r,tp+23*d);sx.fillStyle='#ffd36b';sx.fillText('— '+t('mP'),w-r,tp+36*d)}
function drawCV(d,w,h){const order=['none','gamma','hrf','drive','G','rescale','leak','leak+G'],v=B.cv[cvCtx],mx=Math.max(...order.map(k=>v[k]));
  const l=190*d,r=40*d,tp=4*d,rowH=(h-tp-4*d)/order.length;sx.font=`${10*d}px IBM Plex Mono, monospace`;
  order.forEach((k,i)=>{const y=tp+i*rowH,bw=(w-l-r)*v[k]/mx,hl=k==='leak'||k==='leak+G'?'#ffd36b':k==='rescale'?'#a99bff':'rgba(160,175,215,.45)';
    sx.fillStyle='rgba(138,147,171,.95)';sx.textAlign='right';sx.fillText(t('mods')[k],l-6*d,y+rowH*0.62);
    sx.fillStyle=hl;sx.globalAlpha=k==='none'?0.5:0.9;sx.fillRect(l,y+rowH*0.18,bw,rowH*0.6);sx.globalAlpha=1;sx.textAlign='left';sx.fillStyle='#e8ecf6';sx.fillText(num(v[k],3),l+bw+4*d,y+rowH*0.62)})}
function setTab(k){tab=k;document.querySelectorAll('#specTabs button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.t===k)));$('ctxTabs').hidden=k!==1;$('cvNote').hidden=k!==1;cvNoteText()}
function cvNoteText(){const [a,b]=B.cv_folds[cvCtx];$('cvNote').innerHTML=t('cvNote',a,b)}
function setDetails(on){showDetails=on;$('detBox').hidden=!on;$('bDet').textContent=on?t('hide'):t('details')}
document.querySelectorAll('#specTabs button').forEach(b=>b.addEventListener('click',()=>setTab(+b.dataset.t)));
const ctxT=$('ctxTabs');ctxT.innerHTML=Object.keys(B.cv).map(k=>`<button data-c="${k}" aria-pressed="${k==='rest'}">${t('ctx')[k]}</button>`).join('');
ctxT.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{cvCtx=b.dataset.c;ctxT.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));cvNoteText()}));
$('bDet').addEventListener('click',()=>setDetails(!showDetails));

/* ------------------------------------------------------------------ controls */
const segE=[...document.querySelectorAll('#explSeg button')];
function setExplain(e){explain=e;segE.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.e===e)));$('cIn').value=cAmt[e];$('cOut').textContent='×'+num(cAmt[e],2);
  $('eSub').textContent=e?t('e1s'):t('e0s');if(e===0)xb.set(xa)}
function setAmt(v){cAmt[explain]=v;$('cIn').value=v;$('cOut').textContent='×'+num(v,2)}
segE.forEach(b=>b.addEventListener('click',()=>setExplain(+b.dataset.e)));
$('cIn').addEventListener('input',e=>setAmt(+e.target.value));
$('spIn').addEventListener('input',e=>{speed=+e.target.value;$('spOut').textContent=speed.toFixed(0)+'×'});
$('bPause').addEventListener('click',togglePause);$('bReset').addEventListener('click',restart);
$('bFull').addEventListener('click',()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()});
function togglePause(){paused=!paused;$('pauseTxt').textContent=t(paused?'resume':'pause')}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;
  if(e.key===' '){e.preventDefault();togglePause()}else if(e.key==='r'||e.key==='R')restart();else if(e.key==='f'||e.key==='F')$('bFull').click();
  else if(e.key==='1')setExplain(1);else if(e.key==='2')setExplain(0)});

/* ------------------------------------------------------------------ story */
const story=G.storyteller(I18N[L].s.map((s,k)=>({text:s,enter:()=>{
  document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));
  const target={1:'pBars',2:'ctrlBox',3:'ctrlBox',4:'bDet'}[k];if(target)$(target).classList.add('hl');
  if(k===0||k===1){setExplain(0);setAmt(1.0);setDetails(false)}
  if(k===2){setExplain(1);setAmt(1.25);setDetails(false)}
  if(k===3){setExplain(0);setAmt(1.28);setDetails(false)}
  if(k===4){setExplain(0);setAmt(1.28);setDetails(true);setTab(1)}
  if(k===5){setExplain(0);setAmt(1.28);setDetails(false)}}})),{text:$('sTxt'),count:$('sCount'),dots:$('sDots'),prev:$('sPrev'),next:$('sNext')});
G.sheet($('bLimits'),$('sheet'));
setExplain(0);setTab(0);setDetails(false);story.show(0);

/* ------------------------------------------------------------------ loop */
let last=performance.now(),uiAcc=0,hAcc=0;
function frame(now){const dt=Math.min(0.05,(now-last)/1000);last=now;yaw+=dt*0.25;
  if(!paused){let simDt=dt*speed;while(simDt>1e-9){const h=Math.min(0.05,simDt);step(h);simDt-=h;simT+=h;hAcc+=h;
      if(hAcc>=0.25){hAcc=0;hist.push({t:simT,y0:meanN(ya,sdy)/sdY,y1:meanN(yb,sdy)/sdY});if(hist.length>520)hist.shift()}}}
  drawScene();uiAcc+=dt;if(uiAcc>0.1){uiAcc=0;drawBars();if(showDetails)drawSpec()}
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
