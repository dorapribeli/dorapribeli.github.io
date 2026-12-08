/* spectral.js – "The shift": what psilocybin does to the fMRI signal (PsiConnect, four conditions).
   Data: spectral-data.js (SPECTRAL), exported by scripts/18_export_web.py – group level only.
   The flickering signals are GENERATED: one relaxation (Ornstein-Uhlenbeck) process per region with
   that region's measured baseline time scale; the psilocybin brain uses the group best fit
   (same random input, faster relaxation). Spectra, bars and percentages are measured data. */
(function(){
const G=Glow3D,S=SPECTRAL,$=id=>document.getElementById(id);

/* ------------------------------------------------------------------ texts */
const I18N={
 en:{
  title:'The shift – what psilocybin does to the fMRI signal – Dóra Pribeli',
  eyebrow:'Part 4 · measured spectra · 4 conditions',h1:'The <em>shift</em>',
  lede:'The one effect of psilocybin that held up in every test: brain signals fluctuate faster.',
  prev:'← Sync or motion?',back:'Back',next:'Next',limits:'ℹ︎ Limits',
  ctx:{rest:'Rest',meditation:'Meditation',music:'Music',movie:'Movie'},
  spL:'Playback',pause:'Pause',resume:'Resume',full:'Fullscreen',
  traceH:'One region, close up',before:'before',during:'during',
  barsH:'Strength of the fluctuations',slow:'slow',fast:'fast',slowSub:'slower than 22 s',fastSub:'4–10 s',
  people:(k,n)=>`shorter time scale in <b>${k} of ${n}</b> people`,
  tau:(a,b)=>`time scale ${a} s → <b>${b} s</b>`,
  gameH:'Weaker or faster?',qL:'weaker',fL:'faster',mis:'distance from the pink dots',
  fAx:'← slow · frequency (Hz) · fast →',pAx:'strength',dB:'before',dP:'during',mC:'your curve',
  bestTxt:(q,f)=>`closest reachable: weaker only <b>${q}</b> · faster only <b>${f}</b>`,
  splitB:'Before',splitP:'During psilocybin',
  s:[
   ()=>`<b>Two brains, the same 58 people.</b> Left: before psilocybin. Right: during. Every dot is a brain region, and its brightness follows how its fMRI signal rises and falls. These signals are generated from the measured data, so they have exactly the measured tempo of each region.<div class="look"><b>Look at</b> the right brain: it flickers faster, and the big slow swells are weaker.</div>`,
   ()=>`<b>One region, close up.</b> Both lines are driven by the same random input. The only difference is how quickly the signal forgets where it was.<div class="look"><b>Look at</b> the panel bottom left: the blue line (before) makes long, slow waves; the pink line (during) turns around more often, and its long waves are gone.</div>`,
   ()=>`<b>What changed, in numbers.</b> The slow fluctuations (one rise and fall takes longer than about 20 seconds) lost a large part of their strength. The fast ones (4–10 seconds) stayed the same. The signal did not get weaker overall: it got <em>faster</em>.<div class="look"><b>Look at</b> the bars: the slow pair shrinks, the fast pair stays equal. Below them: in how many people the time scale got shorter.</div>`,
   ()=>`<b>Weaker or faster? Try it.</b> The right panel shows the strength of the fluctuations from slow (left) to fast (right): blue dots before, pink dots during. Two stories could explain the change: the signals got <i>weaker</i>, or they got <i>faster</i>. Move the sliders to bring your curve onto the pink dots.<div class="look"><b>Look at</b> the distance bar: "weaker" lowers the whole curve and misses on the right; "faster" removes only the slow part and fits.</div>`,
   ()=>`<b>In all four situations.</b> The same people also meditated, listened to music and watched a film in both sessions. The slow fluctuations weaken in every one of them. The film is partly different: there the fast fluctuations also grew, so it needs both "faster" and "stronger".<div class="look"><b>Look at</b> the buttons top right: switch between the four situations and watch the slow bars.</div>`,
   ()=>`<b>Not head movement, but what?</b> People moved their heads more under psilocybin, but this change hardly follows the movement, and it stays just as clear when movement is accounted for. Still, fMRI measures blood flow, not neurons. The speed-up could be in the neurons or in the vessels. <a href="closed-form.html">Next: a model that can locate it →</a>`
  ],
  limH:'What this does not show',
  lim:`<ul>
   <li><b>Generated signals.</b> The flickering dots and the traces are model-generated from the measured spectra (one relaxation process per region), not raw recordings. Bars, dots and percentages are measured data.</li>
   <li><b>One open-label dataset.</b> PsiConnect: 56–59 people per condition, no placebo, psilocybin session always second. Expectation, arousal and breathing are not controlled.</li>
   <li><b>Known direction.</b> Earlier psychedelic studies also report less slow-wave power and a flatter hierarchy of time scales; what is new here is the decomposition into "faster" versus "weaker" and the replication across four conditions.</li>
   <li><b>Group curves.</b> The game uses the group-average spectrum; at the level of single people the time scale shortens by a factor of about 1.5 (median).</li>
   <li><b>Blood, not neurons.</b> fMRI measures a haemodynamic signal whose own time scale is a few seconds. A faster vascular response would look exactly like faster neural dynamics.</li>
  </ul><p>Data: PsiConnect (OpenNeuro ds006110). Code and full report: <a href="https://github.com/dorapribeli/psilocybin-fmri-models" target="_blank" rel="noopener">psilocybin-fmri-models</a>, docs/04, sections C4, C6 and C7.</p>`
 },
 hu:{
  title:'Az eltolódás – mit csinál a pszilocibin az fMRI-jellel – Pribeli Dóra',
  eyebrow:'4. rész · mért spektrumok · 4 helyzet',h1:'Az <em>eltolódás</em>',
  lede:'A pszilocibin egyetlen hatása, amely minden próbát kiállt: az agyi jelek gyorsabban ingadoznak.',
  prev:'← Szinkron vagy mozgás?',back:'Vissza',next:'Tovább',limits:'ℹ︎ Korlátok',
  ctx:{rest:'Nyugalom',meditation:'Meditáció',music:'Zene',movie:'Film'},
  spL:'Lejátszás',pause:'Szünet',resume:'Folytatás',full:'Teljes képernyő',
  traceH:'Egy terület közelről',before:'előtte',during:'alatta',
  barsH:'Az ingadozások ereje',slow:'lassú',fast:'gyors',slowSub:'22 s-nál lassabb',fastSub:'4–10 s',
  people:(k,n)=>`rövidebb időskála <b>${n} emberből ${k}</b>-nél`,
  tau:(a,b)=>`időskála ${a} s → <b>${b} s</b>`,
  gameH:'Gyengébb vagy gyorsabb?',qL:'gyengébb',fL:'gyorsabb',mis:'távolság a rózsaszín pöttyöktől',
  fAx:'← lassú · frekvencia (Hz) · gyors →',pAx:'erősség',dB:'előtte',dP:'alatta',mC:'a te görbéd',
  bestTxt:(q,f)=>`legközelebb: csak gyengébb <b>${q}</b> · csak gyorsabb <b>${f}</b>`,
  splitB:'Előtte',splitP:'Pszilocibin alatt',
  s:[
   ()=>`<b>Két agy, ugyanaz az 58 ember.</b> Bal oldalon a pszilocibin előtt, jobb oldalon alatta. Minden pont egy agyterület, a fényereje azt követi, hogyan emelkedik és süllyed az fMRI-jele. A jeleket a mért adatból generáltam, így minden területnek pontosan a mért tempója van.<div class="look"><b>Figyeld</b> a jobb oldali agyat: gyorsabban vibrál, és a nagy, lassú hullámai gyengébbek.</div>`,
   ()=>`<b>Egy terület közelről.</b> Mindkét vonalat ugyanaz a véletlen bemenet hajtja. Az egyetlen különbség, hogy a jel milyen gyorsan „felejti el”, hol tartott.<div class="look"><b>Figyeld</b> a bal alsó panelt: a kék vonal (előtte) hosszú, lassú hullámokat vet; a rózsaszín (alatta) gyakrabban fordul meg, és eltűntek a hosszú hullámai.</div>`,
   ()=>`<b>Mi változott, számokban.</b> A lassú ingadozások (egy fel-le mozgás 20 másodpercnél tovább tart) erejük nagy részét elvesztették. A gyorsak (4–10 másodperc) ugyanolyanok maradtak. A jel tehát nem lett összességében gyengébb: <em>gyorsabb</em> lett.<div class="look"><b>Figyeld</b> az oszlopokat: a lassú pár összemegy, a gyors pár egyforma marad. Alattuk: hány embernél rövidült az időskála.</div>`,
   ()=>`<b>Gyengébb vagy gyorsabb? Próbáld ki.</b> A jobb oldali panel az ingadozások erejét mutatja a lassútól (balra) a gyorsig (jobbra): kék pöttyök előtte, rózsaszínek alatta. Két történet magyarázhatná a változást: a jelek <i>gyengébbek</i> lettek, vagy <i>gyorsabbak</i>. Húzd a csúszkákat, hogy a görbéd a rózsaszín pöttyökre kerüljön.<div class="look"><b>Figyeld</b> a távolság-csíkot: a „gyengébb” az egész görbét lejjebb viszi, és jobb oldalt elvéti; a „gyorsabb” csak a lassú részt veszi el, és illeszkedik.</div>`,
   ()=>`<b>Mind a négy helyzetben.</b> Ugyanezek az emberek mindkét ülésen meditáltak, zenét hallgattak és filmet néztek is. A lassú ingadozások mindegyikben gyengülnek. A film részben más: ott a gyors ingadozások is erősödtek, így ott a „gyorsabb” mellé „erősebb” is kell.<div class="look"><b>Figyeld</b> a jobb felső gombokat: válts a négy helyzet között, és nézd a lassú oszlopokat.</div>`,
   ()=>`<b>Nem a fejmozgás, de akkor mi?</b> Pszilocibin alatt az emberek többet mozgatták a fejüket, de ez a változás alig követi a mozgást, és a mozgás figyelembevételével is ugyanolyan világos marad. Az fMRI azonban a véráramlást méri, nem az idegsejteket. A gyorsulás lehet az idegsejtekben, de lehet az erekben is. <a href="closed-form.html">Tovább: egy modell, amely megmutatja, hol →</a>`
  ],
  limH:'Mit nem mutat ez az oldal',
  lim:`<ul>
   <li><b>Generált jelek.</b> A vibráló pontok és a vonalak a mért spektrumokból generált jelek (területenként egy relaxációs folyamat), nem nyers felvételek. Az oszlopok, a pöttyök és a százalékok mért adatok.</li>
   <li><b>Egy nyílt adatbázis, placebo nélkül.</b> PsiConnect: helyzetenként 56–59 ember, a pszilocibines ülés mindig a második. Az elvárás, az éberség és a légzés nincs kontrollálva.</li>
   <li><b>Ismert irány.</b> Korábbi pszichedelikus vizsgálatok is kevesebb lassú ingadozásról és laposabb időskála-hierarchiáról számolnak be; az új itt a „gyorsabb vagy gyengébb” szétválasztás és a megismétlés négy helyzetben.</li>
   <li><b>Csoportgörbék.</b> A játék a csoportátlag spektrumát használja; egyénenként az időskála nagyjából 1,5-szeresen rövidül (medián).</li>
   <li><b>Vér, nem idegsejt.</b> Az fMRI hemodinamikai jelet mér, amelynek saját időskálája néhány másodperc. Egy gyorsabb érválasz pontosan úgy nézne ki, mint a gyorsabb idegi dinamika.</li>
  </ul><p>Adat: PsiConnect (OpenNeuro ds006110). Kód és teljes jelentés: <a href="https://github.com/dorapribeli/psilocybin-fmri-models" target="_blank" rel="noopener">psilocybin-fmri-models</a>, docs/04, C4, C6 és C7.</p>`
 }
};
const {L,t}=G.i18n(I18N);document.title=t('title');
$('limBody').innerHTML=t('lim');
document.querySelectorAll('[data-i18n-ctx]').forEach(e=>e.textContent=t('ctx')[e.dataset.i18nCtx]);
const num=(v,d)=>{const s=G.fmt(v,d);return L==='hu'?s.replace('.',','):s};

/* ------------------------------------------------------------------ signals */
let ctxName='rest',speed=5,paused=false,simT=0;
const C=S.geom.centroids,N=C.length;
const x0=new Float64Array(N),x1=new Float64Array(N);
let rng=G.gaussFrom(G.mulberry32(7));
function params(){const c=S[ctxName],fit=ctxName==='movie'?c.fits.both:c.fits.faster;return {c:fit.c,a:fit.a,reg:c.regional}}
let P_=params();
function step(h){const {c,a,reg}=P_;
  for(let i=0;i<N;i++){const k0=2*Math.PI*reg[i][0],sig=Math.PI*Math.sqrt(2*reg[i][1]),z=rng();
    const e0=Math.exp(-k0*h),k1=c*k0,e1=Math.exp(-k1*h);
    x0[i]=e0*x0[i]+sig*Math.sqrt((1-e0*e0)/(2*k0))*z;
    x1[i]=e1*x1[i]+Math.sqrt(a)*sig*Math.sqrt((1-e1*e1)/(2*k1))*z}}
const sd=()=>{const reg=P_.reg;return reg.map(r=>Math.PI*Math.sqrt(2*r[1])/Math.sqrt(4*Math.PI*r[0]))};
let SD=sd();
function restart(){x0.fill(0);x1.fill(0);rng=G.gaussFrom(G.mulberry32(7));for(let k=0;k<600;k++)step(0.5);hist.length=0;simT=0}

/* ------------------------------------------------------------------ scene */
const canvas=$('gl'),ctx=canvas.getContext('2d');
const cam=G.Camera(canvas,{yaw:0,pitch:0.22,dist:9.4,autoRotate:0.05,minDist:5,maxDist:14});
function layout(){const wide=innerWidth>980,portrait=innerWidth<innerHeight;
  cam.cx=wide?Math.min(200,(innerWidth-980)/2+100):0;cam.cy=wide?-60:portrait?-0.18*innerHeight:0;
  cam.zoom=portrait?Math.min(2.2,1.15*innerHeight/innerWidth):innerWidth<1200?1.15:1}
addEventListener('resize',layout);layout();
const mean=[0,1,2].map(k=>C.reduce((a,c)=>a+c[k],0)/N),SC=1/55;
const pos=C.map(c=>[(c[0]-mean[0])*SC,(c[2]-mean[2])*SC,(c[1]-mean[1])*SC]);
const dust=(()=>{const r=G.mulberry32(99),g=G.gaussFrom(r),out=[];for(let k=0;k<1500;k++){const p=pos[Math.floor(r()*N)];out.push([p[0]+g()*0.13,p[1]+g()*0.13,p[2]+g()*0.13,0.012+r()*0.02])}return out})();
const WAKE=G.hex('#5cc8ff'),PSY=G.hex('#ff5fb2'),Pp=[0,0,0,0],P2=[0,0,0,0];
let sel=S.geom.network.findIndex((n,i)=>n===6&&S.geom.hemi[i]===0);    // a left default-mode region
function drawBrain(s){
  const off=s?1.9:-1.9,x=s?x1:x0,acc=s?PSY:WAKE,core=G.mix(acc,[1,1,1],.45);
  for(const d of dust){cam.project(d[0]+off,d[1],d[2],Pp);G.glow(ctx,Pp[0],Pp[1],Pp[2]*d[3]*2.2,acc,0.07)}
  ctx.lineWidth=cam.dpr;
  for(let k=0;k<S.edges.i.length;k++){const a=S.edges.i[k],b=S.edges.j[k],fa=G.clamp(x[a]/SD[a],0,3),fb=G.clamp(x[b]/SD[b],0,3),fl=fa*fb/9;if(fl<0.02)continue;
    cam.project(pos[a][0]+off,pos[a][1],pos[a][2],Pp);cam.project(pos[b][0]+off,pos[b][1],pos[b][2],P2);
    ctx.globalAlpha=Math.min(1,0.05+0.55*fl);ctx.strokeStyle=`rgb(${acc[0]*255|0},${acc[1]*255|0},${acc[2]*255|0})`;ctx.beginPath();ctx.moveTo(Pp[0],Pp[1]);ctx.lineTo(P2[0],P2[1]);ctx.stroke()}
  for(let i=0;i<N;i++){const p=pos[i];cam.project(p[0]+off,p[1],p[2],Pp);const f=G.clamp(0.5+0.3*x[i]/SD[i],0,1);
    G.glow(ctx,Pp[0],Pp[1],Pp[2]*0.3*(0.3+0.9*f),acc,0.05+0.4*f*f);G.glow(ctx,Pp[0],Pp[1],Pp[2]*0.09*(0.5+1.0*f),core,0.12+0.88*f)}
  const p=pos[sel];cam.project(p[0]+off,p[1],p[2],Pp);ctx.globalAlpha=0.9;ctx.strokeStyle='#ffd36b';ctx.lineWidth=1.5*cam.dpr;ctx.beginPath();ctx.arc(Pp[0],Pp[1],Pp[2]*0.12,0,7);ctx.stroke()}
function drawScene(){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;ctx.fillStyle='#05060c';ctx.fillRect(0,0,cam.w,cam.h);
  ctx.globalCompositeOperation='lighter';drawBrain(0);drawBrain(1);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  for(const s of [0,1]){cam.project(s?1.9:-1.9,1.25,0,Pp);document.documentElement.style.setProperty('--sl'+s,(Pp[0]/cam.dpr)+'px')}}
cam.onClick=e=>{const r=canvas.getBoundingClientRect(),mx=(e.clientX-r.left)*cam.dpr,my=(e.clientY-r.top)*cam.dpr;let best=-1,bd=(26*cam.dpr)**2;
  for(const s of [0,1])for(let i=0;i<N;i++){const p=pos[i];cam.project(p[0]+(s?1.9:-1.9),p[1],p[2],Pp);const dd=(Pp[0]-mx)**2+(Pp[1]-my)**2;if(dd<bd){bd=dd;best=i}}
  if(best>=0){sel=best;hist.length=0}};

/* ------------------------------------------------------------------ panels */
const hist=[],tr=$('trace'),tx=tr.getContext('2d');
function drawTrace(){const d=G.fitCanvas(tr),w=tr.width,h=tr.height,span=150,t0=Math.max(0,simT-span),xo=tt=>(tt-t0)/span*w,yo=v=>h/2-G.clamp(v/3,-1,1)*(h/2-6*d);
  tx.clearRect(0,0,w,h);tx.strokeStyle='rgba(160,175,215,.14)';tx.lineWidth=1;tx.beginPath();tx.moveTo(0,h/2);tx.lineTo(w,h/2);tx.stroke();
  [['a','#5cc8ff'],['b','#ff5fb2']].forEach(([k,col])=>{tx.strokeStyle=col;tx.lineWidth=2*d;tx.beginPath();let first=true;
    for(const q of hist){if(q.t<t0)continue;const X_=xo(q.t),Y_=yo(q[k]);if(first){tx.moveTo(X_,Y_);first=false}else tx.lineTo(X_,Y_)}tx.stroke()});
  tx.fillStyle='rgba(138,147,171,.9)';tx.font=`${10*d}px IBM Plex Mono, monospace`;tx.textAlign='right';tx.fillText('150 s',w-2*d,h-3*d)}
const br=$('bars'),bx=br.getContext('2d');
function drawBars(){const d=G.fitCanvas(br),w=br.width,h=br.height,c=S[ctxName].bands,top=8*d,bot=34*d,mx=1.7,yo=v=>h-bot-(v/mx)*(h-bot-top);
  bx.clearRect(0,0,w,h);bx.font=`${10.5*d}px IBM Plex Mono, monospace`;bx.textAlign='center';
  bx.strokeStyle='rgba(160,175,215,.2)';bx.setLineDash([3*d,3*d]);bx.beginPath();bx.moveTo(0,yo(1));bx.lineTo(w,yo(1));bx.stroke();bx.setLineDash([]);
  [['slow',0],['fast',1]].forEach(([k,g])=>{const gx=w*(0.25+0.5*g),bw=w*0.13,b=c[k];
    [[1,'#5cc8ff',null],[b.ratio,'#ff5fb2',b.ci]].forEach(([v,col,ci],s)=>{const x=gx+(s?0.08*w:-0.08*w)-bw/2;bx.fillStyle=col;bx.globalAlpha=0.85;bx.fillRect(x,yo(v),bw,yo(0)-yo(v));bx.globalAlpha=1;
      if(ci){bx.strokeStyle='#e8ecf6';bx.lineWidth=1.2*d;bx.beginPath();bx.moveTo(x+bw/2,yo(ci[0]));bx.lineTo(x+bw/2,yo(Math.min(mx,ci[1])));bx.stroke();
        bx.fillStyle='#e8ecf6';bx.fillText('×'+num(v,2),x+bw/2,yo(Math.min(mx,ci[1]))-4*d)}});
    bx.fillStyle='#e8ecf6';bx.fillText(t(k),gx,h-bot+14*d);bx.fillStyle='rgba(138,147,171,.9)';bx.fillText(t(k+'Sub'),gx,h-bot+27*d)})}
function textUpdates(){const c=S[ctxName],k=Math.round(c.frac_shorter*c.n),fit=ctxName==='movie'?c.fits.both:c.fits.faster,tau=1/(2*Math.PI*c.base.fk);
  $('people').innerHTML=t('people',k,c.n);$('tau').innerHTML=t('tau',num(tau,1),num(tau/fit.c,1));
  /* closest distance each slider alone can reach (same distance as the bar) */
  const ga0=ga,gc0=gc;let bq=1e9,bf=1e9;
  for(let k=0;k<=200;k++){ga=1/(1+2*k/200);gc=1;bq=Math.min(bq,rms());ga=1;gc=1+1.5*k/200;bf=Math.min(bf,rms())}
  ga=ga0;gc=gc0;$('bestTxt').innerHTML=t('bestTxt',num(bq,3),num(bf,3))}

/* the game: weaker (a) and faster (c) applied to the baseline fit */
let ga=1,gc=1;
const sp=$('spec'),sx=sp.getContext('2d');
function curve(a,c){const b=S[ctxName].base,fl=S[ctxName].fits.both.floor;return S[ctxName].f.map(f=>Math.log(a*b.D/((c*b.fk)**2+f*f)+fl))}
function rms(){const cu=curve(ga,gc),m=S[ctxName].mean[1];let s=0;for(let k=0;k<m.length;k++)s+=(cu[k]-m[k])**2;return Math.sqrt(s/m.length)}
function drawSpec(){const d=G.fitCanvas(sp),w=sp.width,h=sp.height,c=S[ctxName],f=c.f;sx.clearRect(0,0,w,h);
  const l=30*d,r=8*d,tp=8*d,bt=24*d,fx=v=>l+(Math.log(v)-Math.log(0.012))/(Math.log(0.5)-Math.log(0.012))*(w-l-r);
  const cu=curve(ga,gc),all=[...c.mean[0],...c.mean[1]],lo=Math.min(...all)-0.4,hi=Math.max(...all)+0.3,fy=v=>tp+(1-(G.clamp(v,lo,hi)-lo)/(hi-lo))*(h-tp-bt);
  sx.strokeStyle='rgba(160,175,215,.14)';sx.lineWidth=1;sx.fillStyle='rgba(138,147,171,.9)';sx.font=`${10*d}px IBM Plex Mono, monospace`;sx.textAlign='center';
  for(const v of [0.02,0.05,0.1,0.2,0.4]){sx.beginPath();sx.moveTo(fx(v),tp);sx.lineTo(fx(v),h-bt);sx.stroke();sx.fillText(num(v,2).replace(/0$/,''),fx(v),h-bt+11*d)}
  sx.fillText(t('fAx'),(l+w-r)/2,h-2*d);sx.save();sx.translate(10*d,(tp+h-bt)/2);sx.rotate(-Math.PI/2);sx.fillText(t('pAx')+' (log)',0,0);sx.restore();
  const line=(arr,col,wd,dash,al)=>{sx.setLineDash(dash||[]);sx.strokeStyle=col;sx.lineWidth=wd*d;sx.globalAlpha=al||1;sx.beginPath();arr.forEach((v,k)=>{const X_=fx(f[k]),Y_=fy(v);k?sx.lineTo(X_,Y_):sx.moveTo(X_,Y_)});sx.stroke();sx.setLineDash([]);sx.globalAlpha=1};
  line(cu,'rgba(255,211,107,.3)',5);line(cu,'#ffd36b',1.8);
  [[0,'#5cc8ff'],[1,'#ff5fb2']].forEach(([s,col])=>{sx.fillStyle=col;sx.strokeStyle=col;c.mean[s].forEach((v,j)=>{const X_=fx(f[j]);
    sx.globalAlpha=.6;sx.beginPath();sx.moveTo(X_,fy(v-1.96*c.se[s][j]));sx.lineTo(X_,fy(v+1.96*c.se[s][j]));sx.stroke();sx.globalAlpha=1;sx.beginPath();sx.arc(X_,fy(v),2.4*d,0,7);sx.fill()})});
  sx.textAlign='right';sx.fillStyle='#5cc8ff';sx.fillText('● '+t('dB'),w-r,tp+10*d);sx.fillStyle='#ff5fb2';sx.fillText('● '+t('dP'),w-r,tp+23*d);sx.fillStyle='#ffd36b';sx.fillText('— '+t('mC'),w-r,tp+36*d);
  const v=rms(),worst=0.45;$('misVal').textContent=num(v,3);$('misBar').style.width=(100*G.clamp(1-(v-0.05)/(worst-0.05),0,1)).toFixed(1)+'%'}
function setQ(v){ga=1/v;$('qIn').value=v;$('qOut').textContent='÷'+num(v,2)}
function setF(v){gc=v;$('fIn').value=v;$('fOut').textContent='×'+num(v,2)}
$('qIn').addEventListener('input',e=>setQ(+e.target.value));$('fIn').addEventListener('input',e=>setF(+e.target.value));
$('gReset').addEventListener('click',()=>{setQ(1);setF(1)});

/* ------------------------------------------------------------------ controls */
const segC=[...document.querySelectorAll('#ctxSeg button')];
function setCtx(c){ctxName=c;segC.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.c===c)));P_=params();SD=sd();textUpdates()}
segC.forEach(b=>b.addEventListener('click',()=>setCtx(b.dataset.c)));
$('spIn').addEventListener('input',e=>{speed=+e.target.value;$('spOut').textContent=speed.toFixed(0)+'×'});
$('bPause').addEventListener('click',togglePause);
$('bFull').addEventListener('click',()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()});
function togglePause(){paused=!paused;$('pauseTxt').textContent=t(paused?'resume':'pause')}
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=['1','2','3','4'].indexOf(e.key);
  if(k>=0)setCtx(S.contexts[k]);else if(e.key===' '){e.preventDefault();togglePause()}else if(e.key==='f'||e.key==='F')$('bFull').click()});
document.documentElement.classList.add('split');

/* ------------------------------------------------------------------ story */
let cycle=null;
const story=G.storyteller(I18N[L].s.map((s,k)=>({text:s,enter:()=>{
  clearInterval(cycle);cycle=null;
  if(k<4)setCtx('rest');if(k===3){setQ(1);setF(1)}
  if(k===4){let i=0;setCtx(S.contexts[0]);cycle=setInterval(()=>{i=(i+1)%4;setCtx(S.contexts[i])},4500)}
  document.querySelectorAll('.hl').forEach(e=>e.classList.remove('hl'));
  const target={1:'pTrace',2:'pBars',3:'pGame',4:'ctxSeg'}[k];if(target)$(target).classList.add('hl');
  cam.goTo([0,0,0,0,0,0][k],0.22,9.4)}})),{text:$('sTxt'),count:$('sCount'),dots:$('sDots'),prev:$('sPrev'),next:$('sNext')});
segC.forEach(b=>b.addEventListener('click',()=>{clearInterval(cycle);cycle=null}));
G.sheet($('bLimits'),$('sheet'));
setCtx('rest');setQ(1);setF(1);restart();story.show(0);

/* ------------------------------------------------------------------ loop */
let last=performance.now(),uiAcc=0,hAcc=0;
function frame(now){const dt=Math.min(0.05,(now-last)/1000);last=now;cam.step(dt);
  if(!paused){let simDt=dt*speed;while(simDt>1e-9){const h=Math.min(0.25,simDt);step(h);simDt-=h;simT+=h;hAcc+=h;
    if(hAcc>=0.5){hAcc=0;hist.push({t:simT,a:x0[sel]/SD[sel],b:x1[sel]/SD[sel]});if(hist.length>400)hist.shift()}}}
  drawScene();uiAcc+=dt;if(uiAcc>0.08){uiAcc=0;drawTrace();drawBars();drawSpec()}
  requestAnimationFrame(frame)}
requestAnimationFrame(frame);
})();
