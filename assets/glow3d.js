/* glow3d.js – small Canvas-2D engine shared by the "valley" and "leaky bucket" pages.
   Glowing points with additive blending (the same core + halo profile as the WebGL
   shader of connectome.js), a rotatable perspective camera, and a few helpers.
   No external library: the pages work offline and from disk. */
const Glow3D=(function(){
  /* ---------- random numbers (same generator as connectome.js) ---------- */
  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function gaussFrom(rnd){let spare=null;return function(){if(spare!==null){const s=spare;spare=null;return s}
    let u=0,v=0;while(u===0)u=rnd();while(v===0)v=rnd();const m=Math.sqrt(-2*Math.log(u));spare=m*Math.sin(2*Math.PI*v);return m*Math.cos(2*Math.PI*v)}}

  /* ---------- glow sprites: core = smoothstep(.35,0,d), halo = (1-d)^2.2 * .55 ---------- */
  const cache=new Map(),S=64;
  const q8=v=>Math.max(0,Math.min(7,Math.round(v*7)));
  function sprite(r,g,b){
    const k=q8(r)*64+q8(g)*8+q8(b);let c=cache.get(k);if(c)return c;
    c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),im=x.createImageData(S,S);
    const R=q8(r)/7*255,G=q8(g)/7*255,B=q8(b)/7*255;
    for(let y=0;y<S;y++)for(let xx=0;xx<S;xx++){
      const d=Math.hypot(xx+.5-S/2,y+.5-S/2)/(S/2);if(d>=1)continue;
      const t=Math.min(1,Math.max(0,(.35-d)/.35)),core=t*t*(3-2*t),I=Math.min(1,core+Math.pow(1-d,2.2)*.55),o=(y*S+xx)*4;
      im.data[o]=R;im.data[o+1]=G;im.data[o+2]=B;im.data[o+3]=I*255}
    x.putImageData(im,0,0);cache.set(k,c);return c}
  /* draw a glow of diameter px at (x,y); colour rgb in 0..1 (may exceed 1: then brighter) */
  function glow(ctx,x,y,px,rgb,alpha){
    const m=Math.max(rgb[0],rgb[1],rgb[2],1e-6),k=Math.min(1,m);
    ctx.globalAlpha=Math.min(1,alpha*k);
    ctx.drawImage(sprite(rgb[0]/m,rgb[1]/m,rgb[2]/m),x-px/2,y-px/2,px,px)}

  /* ---------- cosine palettes (connectome.js: PAL[0] waking, PAL[1] psychedelic) ---------- */
  const PAL=[{a:[.30,.52,.78],b:[.22,.28,.22],d:[.00,.08,.16]},{a:[.55,.45,.55],b:[.45,.45,.45],d:[.00,.33,.67]}];
  function phaseCol(s,th,out){const P=PAL[s],t=th/(2*Math.PI);for(let c=0;c<3;c++)out[c]=P.a[c]+P.b[c]*Math.cos(2*Math.PI*(t+P.d[c]));return out}
  const hex=h=>[parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255];
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];

  /* ---------- camera ---------- */
  function Camera(canvas,opts){
    const o=Object.assign({yaw:-0.6,pitch:0.35,dist:7,fov:42,autoRotate:0.05},opts||{});
    const cam={yaw:o.yaw,pitch:o.pitch,dist:o.dist,tYaw:o.yaw,tPitch:o.pitch,tDist:o.dist,auto:o.autoRotate,
      w:1,h:1,dpr:1,f:1,idle:0,zoom:1,dragging:false,cx:0,cy:0,offX:0,tOffX:0,
      resize(){const d=Math.min(devicePixelRatio||1,o.maxDpr||2),r=canvas.getBoundingClientRect();cam.dpr=d;
        canvas.width=Math.max(1,Math.round(r.width*d));canvas.height=Math.max(1,Math.round(r.height*d));
        cam.w=canvas.width;cam.h=canvas.height;cam.f=0.5*cam.h/Math.tan(o.fov*Math.PI/360)},
      /* returns [sx, sy, scale, depth]; scale = pixels per world unit */
      project(x,y,z,out){
        x+=cam.offX;
        const cy=Math.cos(cam.yaw),sy=Math.sin(cam.yaw),cp=Math.cos(cam.pitch),sp=Math.sin(cam.pitch);
        const x1=cy*x+sy*z,z1=-sy*x+cy*z;const y2=cp*y-sp*z1,z2=sp*y+cp*z1;
        const zz=cam.dist*cam.zoom-z2,s=cam.f/Math.max(zz,0.1);
        out=out||[0,0,0,0];out[0]=cam.w/2+(x1)*s+cam.cx*cam.dpr;out[1]=cam.h/2-y2*s+cam.cy*cam.dpr;out[2]=s;out[3]=zz;return out},
      step(dt){
        if(!cam.dragging){cam.idle+=dt;if(cam.idle>2.5)cam.tYaw+=cam.auto*dt}
        const k=1-Math.exp(-dt*4);cam.yaw+=(cam.tYaw-cam.yaw)*k;cam.pitch+=(cam.tPitch-cam.pitch)*k;
        cam.dist+=(cam.tDist-cam.dist)*k;cam.offX+=(cam.tOffX-cam.offX)*k},
      goTo(yaw,pitch,dist){if(yaw!=null){/* shortest way round */const d=((yaw-cam.tYaw)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI;cam.tYaw+=d}
        if(pitch!=null)cam.tPitch=pitch;if(dist!=null)cam.tDist=dist;cam.idle=0}};
    let lx=0,ly=0,moved=0,pid=null;
    canvas.addEventListener('pointerdown',e=>{pid=e.pointerId;cam.dragging=true;lx=e.clientX;ly=e.clientY;moved=0;canvas.setPointerCapture(pid)});
    canvas.addEventListener('pointermove',e=>{if(!cam.dragging||e.pointerId!==pid)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
      cam.tYaw+=dx*0.006;cam.tPitch=Math.max(-1.2,Math.min(1.35,cam.tPitch+dy*0.005));cam.yaw=cam.tYaw;cam.pitch=cam.tPitch;cam.idle=0});
    const up=e=>{if(e.pointerId!==pid)return;cam.dragging=false;pid=null;if(moved<6&&cam.onClick)cam.onClick(e)};
    canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
    if(!o.noWheel)canvas.addEventListener('wheel',e=>{e.preventDefault();cam.tDist=Math.max(o.minDist||3,Math.min(o.maxDist||14,cam.tDist*Math.exp(e.deltaY*0.001)));cam.idle=0},{passive:false});
    addEventListener('resize',cam.resize);cam.resize();
    return cam}

  /* ---------- small helpers ---------- */
  function fitCanvas(c){const d=Math.min(devicePixelRatio||1,2),r=c.getBoundingClientRect();const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));
    if(c.width!==w||c.height!==h){c.width=w;c.height=h}return d}
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const fmt=(v,d=2)=>(v==null||!isFinite(v))?'–':Number(v).toFixed(d);
  function interp(xs,ys,x){/* piecewise-linear interpolation, xs increasing */
    if(x<=xs[0])return ys[0];if(x>=xs[xs.length-1])return ys[ys.length-1];
    let i=1;while(xs[i]<x)i++;const t=(x-xs[i-1])/(xs[i]-xs[i-1]);return ys[i-1]+(ys[i]-ys[i-1])*t}
  function i18n(dict){/* language from <html lang> (separate en/ and hu/ pages, as on connectome) */
    const L=document.documentElement.lang==='hu'?'hu':'en';
    const t=(k,...a)=>{const v=dict[L][k]!==undefined?dict[L][k]:dict.en[k];return typeof v==='function'?v(...a):v};
    document.querySelectorAll('[data-i18n]').forEach(e=>{const v=t(e.dataset.i18n);if(v!==undefined)e.innerHTML=v});
    document.querySelectorAll('[data-i18n-aria]').forEach(e=>e.setAttribute('aria-label',t(e.dataset.i18nAria)));
    return {L,t}}
  function storyteller(steps,els,onEnter){
    let k=-1;
    function show(i){i=clamp(i,0,steps.length-1);if(i===k)return;k=i;
      els.text.classList.remove('in');void els.text.offsetWidth;
      els.text.innerHTML=steps[i].text();els.text.classList.add('in');els.count.textContent=(i+1)+' / '+steps.length;
      els.prev.disabled=i===0;els.next.disabled=i===steps.length-1;
      els.dots.innerHTML=steps.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('');
      if(steps[i].enter)steps[i].enter();if(onEnter)onEnter(i)}
    els.prev.addEventListener('click',()=>show(k-1));els.next.addEventListener('click',()=>show(k+1));
    addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight'){show(k+1)}else if(e.key==='ArrowLeft'){show(k-1)}});
    return {show,get index(){return k},refresh(){const i=k;k=-1;show(i)}}}
  function sheet(btn,el){const close=()=>el.hidden=true;btn.addEventListener('click',()=>{el.hidden=!el.hidden});
    el.querySelector('.x').addEventListener('click',close);addEventListener('keydown',e=>{if(e.key==='Escape')close()});}

  return {mulberry32,gaussFrom,sprite,glow,PAL,phaseCol,hex,mix,Camera,fitCanvas,clamp,fmt,interp,i18n,storyteller,sheet};
})();
