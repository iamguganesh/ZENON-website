/* NOVAZONE add-on: game-style inspect screen + interactive 3D background.
   Load AFTER the page's main <script>. */
(function(){
const css=document.createElement('style');
css.textContent=`
#iv{perspective:1400px;position:fixed;inset:0;z-index:100;display:grid;grid-template-columns:1.1fr 1fr;gap:4vw;padding:6vh 5vw;background:radial-gradient(70% 70% at 28% 50%,color-mix(in srgb,var(--c) 22%,transparent),transparent),rgba(2,3,10,.9);animation:lbIn .3s}
#iv .stage{position:relative;min-height:0;transform-origin:center}
#iv .stage img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 0 30px color-mix(in srgb,var(--c) 55%,transparent))}
#iv .info{align-self:center;max-height:100%;overflow:auto;padding:24px;border-left:2px solid var(--c);background:linear-gradient(100deg,color-mix(in srgb,var(--c) 14%,rgba(5,8,22,.9)),rgba(5,8,22,.55));clip-path:polygon(0 0,calc(100% - 26px) 0,100% 26px,100% 100%,0 100%)}
#iv .info>*{animation:ivIn .5s var(--ease) backwards;animation-delay:calc(var(--d)*.1s + var(--wait));margin-bottom:14px}
@keyframes ivIn{from{opacity:0;transform:translateX(40px)}}
#iv h2{font:900 clamp(1.4rem,3.4vw,2.6rem)/1.15 var(--display)}
#iv .role{color:var(--c);font:700 .75rem/1.5 var(--display)}
#iv .about{font-size:.95rem;line-height:1.75}
#iv ul{display:flex;flex-wrap:wrap;gap:8px;list-style:none}
#iv li{padding:7px 12px;font-size:.78rem;border:1px solid var(--c);background:color-mix(in srgb,var(--c) 16%,transparent)}
#iv button{cursor:pointer;border:1px solid rgba(255,255,255,.25);background:rgba(3,4,14,.75);color:#fff;border-radius:8px;min-width:42px;min-height:40px;padding:0 12px}
#iv button:hover{border-color:var(--c);background:color-mix(in srgb,var(--c) 30%,#03040e)}
#iv .x{position:absolute;z-index:2;top:calc(env(safe-area-inset-top,0px) + 14px);right:16px}
#iv .pics{position:absolute;bottom:0;left:0;right:0;display:flex;gap:12px;justify-content:center;align-items:center}
#iv .files{display:flex;justify-content:space-between}
/* the page's own canvas stays on: it draws each world's atmosphere */
.card,.card *,body.space,body.space .topbar,body.space .tools{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
body.space input,#iv .info{-webkit-user-select:text;user-select:text}
body.space{overflow:hidden}
body.space .hero,body.space .banner{display:none}
body.space .tools{position:fixed;top:calc(env(safe-area-inset-top,0px) + 62px);left:0;right:0;margin:0;z-index:31;pointer-events:none}
body.space .tools>*{pointer-events:auto}
body.space .grid{position:fixed;inset:0;display:block;max-width:none;margin:0;padding:0;transform-style:preserve-3d;touch-action:none;--cw:210px}
body.space .card{position:absolute;left:50%;top:50%;width:var(--cw);margin:calc(var(--cw)*-.683) 0 0 calc(var(--cw)/-2);animation:none}
body.flying .face{box-shadow:none!important}
body.flying .card .art,body.flying .tilt{transition:none!important}
@keyframes bob{50%{translate:0 -16px}}
#sig{display:none;position:fixed;left:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 12px);z-index:31;align-items:center;gap:10px;pointer-events:none;font:700 .62rem/1.3 var(--display);letter-spacing:.16em;color:#dfeaff;text-shadow:0 0 12px var(--a)}
#sig img{width:34px;height:34px;border-radius:50%;box-shadow:0 0 16px rgba(255,190,90,.35)}
#sig small{display:block;font-weight:400;color:var(--muted);letter-spacing:.2em}
body.space #sig{display:flex}
@media(max-width:640px){#sig span{display:none}}
#hint{display:none;position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);z-index:31;text-align:center;pointer-events:none;font:400 .6rem/1.4 var(--display);letter-spacing:.2em;color:var(--muted);text-transform:uppercase}
body.space #hint{display:block;bottom:calc(env(safe-area-inset-bottom,0px) + 8px)}
.card.locked .art,.card.locked .cap,.card.locked .zoom,.card.locked .nav,.card.locked .count{display:none}
.card.locked .face.front{border-style:dashed;background:repeating-linear-gradient(0deg,rgba(255,255,255,.04) 0 1px,transparent 1px 4px),radial-gradient(circle at 50% 40%,color-mix(in srgb,var(--c) 22%,#070a18),#04050e 75%)}
.lk{display:none}
.card.locked .lk{display:flex;position:absolute;inset:0;z-index:5;flex-direction:column;align-items:center;justify-content:center;gap:12px}
.lk b{font:900 4rem/1 var(--display);color:var(--c);opacity:.75;text-shadow:0 0 24px var(--c)}
.lk small{font:700 .58rem/1 var(--display);letter-spacing:.22em;color:#9fb3d4}
.lk i{width:62%;height:4px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden}
.lk u{display:block;height:100%;width:calc(var(--sp,0)*100%);background:var(--c);box-shadow:0 0 10px var(--c)}
.card.pop .tilt{animation:popS .8s var(--ease)}
.card.pop .face{box-shadow:0 0 60px var(--c)!important}
@keyframes popS{from{scale:1.3}}
#readout{display:none;position:fixed;left:calc(50% + 105px);top:50%;transform:translateY(-50%) translateX(-14px);width:min(270px,40vw);z-index:30;padding:14px 16px;border-left:2px solid var(--c,var(--a));background:linear-gradient(100deg,color-mix(in srgb,var(--c,var(--a)) 16%,rgba(5,8,22,.9)),rgba(5,8,22,.55));clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,0 100%);opacity:0;pointer-events:none;transition:opacity .25s,transform .25s}
#readout.on{opacity:1;transform:translateY(-50%)}
body.space #readout{display:block}
#readout h4{font:700 .84rem/1.3 var(--display);margin-bottom:6px}
#readout p{font:700 .6rem/1.4 var(--display);letter-spacing:.12em;color:var(--c)}
#readout ul{display:flex;flex-wrap:wrap;gap:5px;list-style:none;margin:8px 0}
#readout li{padding:3px 8px;font-size:.66rem;border:1px solid var(--c);background:color-mix(in srgb,var(--c) 16%,transparent)}
#readout small{font:400 .55rem/1.4 var(--display);letter-spacing:.14em;color:var(--muted);text-transform:uppercase}
.ok{display:none;position:absolute;top:12px;left:50%;transform:translateX(-50%);z-index:5;padding:4px 9px;border-radius:999px;background:rgba(3,4,14,.7);font:700 .5rem/1 var(--display);letter-spacing:.16em;color:var(--c);font-style:normal;white-space:nowrap}
.card.seen .ok{display:block}
@media(max-width:640px){#readout{left:50%;top:calc(50% + 118px);width:84vw;transform:translate(-50%,0)}#readout.on{transform:translate(-50%,0)}}
#radarbox{display:none;position:fixed;left:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 64px);z-index:31}
#radar{display:block;border-radius:50%;border:1px solid var(--a);background:rgba(3,4,14,.62);box-shadow:0 0 22px color-mix(in srgb,var(--a) 30%,transparent);cursor:pointer}
body.space #radarbox{display:block}
#tour{display:none;position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 40px);transform:translate(-50%,14px);width:min(560px,92vw);z-index:32;padding:16px 20px;border-left:2px solid var(--c,var(--a));background:linear-gradient(100deg,color-mix(in srgb,var(--c,var(--a)) 16%,rgba(5,8,22,.92)),rgba(5,8,22,.6));clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,0 100%);opacity:0;pointer-events:none;transition:opacity .4s,transform .4s}
#tour.on{opacity:1;transform:translate(-50%,0)}
body.space #tour{display:block}
#tour small{font:400 .56rem/1 var(--display);letter-spacing:.2em;color:var(--c);text-transform:uppercase}
#tour h4{font:900 1.05rem/1.3 var(--display);margin:7px 0}
#tour p{font-size:.86rem;line-height:1.6;color:#dfeaff}
@media(max-width:640px){#radarbox{bottom:calc(env(safe-area-inset-bottom,0px) + 60px)}}
#ret{display:none;position:fixed;left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -75px;z-index:30;pointer-events:none;border-radius:50%;border:1px dashed rgba(255,255,255,.3);transition:border-color .2s,transform .2s}
#ret::before{content:"";position:absolute;inset:-6px;border-radius:50%;background:conic-gradient(var(--a) calc(var(--p,0)*360deg),transparent 0);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 0);mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 0)}
#ret::after{content:"";position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px;border-radius:50%;background:var(--a);box-shadow:0 0 10px var(--a)}
#ret.lock{border-color:var(--a);transform:scale(.88)}
#ret span{position:absolute;top:100%;left:50%;transform:translateX(-50%);margin-top:14px;white-space:nowrap;font:700 .6rem/1 var(--display);letter-spacing:.2em;color:var(--a)}
body.space #ret{display:block}
#hud{display:none;position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 34px);transform:translateX(-50%);z-index:31;text-align:center;pointer-events:none;font:700 .66rem/1 var(--display);letter-spacing:.2em;color:#dfeaff}
#hud b{color:var(--a)}
#hud i{display:block;width:240px;height:4px;margin:9px auto 0;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden}
#hud u{display:block;height:100%;width:0;background:var(--a);box-shadow:0 0 10px var(--a);transition:width .6s}
body.space #hud{display:block}
#toast{position:fixed;left:50%;top:calc(env(safe-area-inset-top,0px) + 128px);transform:translate(-50%,-10px);z-index:40;padding:10px 18px;border:1px solid var(--a);border-radius:999px;background:rgba(3,4,14,.85);font:700 .62rem/1.3 var(--display);letter-spacing:.14em;color:#fff;opacity:0;pointer-events:none;transition:opacity .3s,transform .3s;text-align:center;max-width:90vw}
#toast.on{opacity:1;transform:translate(-50%,0)}
.planet{position:absolute;left:50%;top:50%;--pw:340px;width:var(--pw);height:var(--pw);margin:calc(var(--pw)/-2) 0 0 calc(var(--pw)/-2);border-radius:50%;background-size:auto 100%;animation:pspin 90s linear infinite;pointer-events:none;
  box-shadow:0 0 60px 8px color-mix(in srgb,var(--a) 45%,transparent),0 0 220px 50px color-mix(in srgb,var(--a) 18%,transparent)}
.planet::after{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 32% 30%,transparent 28%,rgba(0,0,12,.55) 62%,rgba(0,0,12,.96) 100%);box-shadow:inset 0 0 36px color-mix(in srgb,var(--a) 65%,transparent)}
@keyframes pspin{to{background-position-x:-680px}}
@media(max-width:640px){.planet{--pw:200px}@keyframes pspin{to{background-position-x:-400px}}}
#pad{display:none;position:fixed;right:14px;bottom:calc(env(safe-area-inset-bottom,0px) + 56px);z-index:31;flex-direction:column;gap:10px}
#pad button{width:54px;height:54px;border-radius:50%;border:1px solid var(--a);background:rgba(3,4,14,.7);color:#fff;font-size:20px;cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none}
body.space #pad{display:flex}
body.space .grid{cursor:grab}
.mode{display:none}body.space .mode{display:inline-flex}
@media(max-width:640px){body.space .grid{--cw:150px}}
.card{perspective:700px}
.tilt{transform:translateZ(var(--lift,0px)) rotateX(var(--tx,0deg)) rotateY(var(--ty,0deg))!important;transition:transform .15s ease-out!important}
.card.hot .tilt{--lift:26px}
.card .face{transition:box-shadow .3s,border-color .3s}
.card.hot .face{border-color:var(--c);box-shadow:0 22px 44px rgba(0,0,0,.6),0 0 38px color-mix(in srgb,var(--c) 55%,transparent)}
.card .art{transform:scale(1.14) translate(var(--px,0px),var(--py,0px))!important;transition:transform .2s ease-out!important}
.front::before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;opacity:0;transition:opacity .25s;  background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),rgba(255,255,255,.3),transparent 55%)}
.card.hot .front::before{opacity:1}
.card .cap{transition:transform .2s ease-out;transform:translate(calc(var(--px,0px)*-.6),calc(var(--py,0px)*-.6))}
.card::after{content:"";position:absolute;left:8%;right:8%;bottom:-14px;height:18px;border-radius:50%;background:radial-gradient(closest-side,var(--c),transparent);opacity:0;transition:opacity .3s;pointer-events:none}
.card.hot::after{opacity:.45}
#space3d{position:fixed;inset:0;z-index:-3;pointer-events:none}
@media(max-width:760px){#iv{grid-template-columns:1fr;grid-template-rows:46% 1fr;gap:12px;padding:64px 14px 14px}#iv .info{align-self:stretch;padding:16px}}
`;
document.head.appendChild(css);

let box=null, idx=0, back=null;
function fill(wait){
  const it=view[idx], W=WORLDS[it._w];
  box.style.setProperty('--c',W.color);
  const info=box.querySelector('.info');
  const rows=[`<h2>${esc(it.name)}</h2>`,
    it.role?`<p class="role">${esc(cap(it.role))}</p>`:'',
    it.about?`<p class="about">${esc(it.about)}</p>`:'',
    it._pw.length?`<ul>${it._pw.map(p=>`<li>${esc(cap(p))}</li>`).join('')}</ul>`:'',
    `<p class="role">${esc(it.zone?cap(it.zone):W.label)}</p>`,
    `<div class="files"><button data-f="-1">‹ Previous file</button><button data-f="1">Next file ›</button></div>`];
  info.innerHTML=rows.filter(Boolean).map((h,d)=>h.replace('>',` style="--d:${d}">`)).join('');
  info.style.setProperty('--wait',wait+'s'); info.scrollTop=0;
  lbList=it._imgs.map(s=>s.trim()); lbI=Math.min(it._cur,lbList.length-1);
  pic();
}
function pic(){
  const img=box.querySelector('.stage img'); img.src=lbList[lbI]; img.alt=view[idx].name;
  if(!reduce) img.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'none'}],450);
  const p=box.querySelector('.pics'); p.hidden=lbList.length<2;
  p.querySelector('span').textContent=(lbI+1)+' / '+lbList.length;
}
function open(it,card){
  if(box) return;
  idx=view.indexOf(it); back=document.activeElement;
  box=document.createElement('div'); box.id='iv';
  box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true');
  box.innerHTML='<button class="x" aria-label="Close">✕</button><div class="stage"><img alt=""><div class="pics"><button data-p="-1" aria-label="Previous image">‹</button><span></span><button data-p="1" aria-label="Next image">›</button></div></div><div class="info"></div>';
  document.body.appendChild(box); document.body.classList.add('lb-open'); lbOpen=true;
  fill(.3);
  const st=box.querySelector('.stage');
  /* image swings in from the left, text slides in from the right */
  const reveal=(dir)=>{ if(reduce) return;
    st.animate([{opacity:0,transform:`translateX(${-90*dir}px) rotateY(${40*dir}deg) scale(.9)`},{opacity:1,transform:'none'}],{duration:800,easing:'cubic-bezier(.16,.84,.24,1)'});
  };
  reveal(1);
  box.addEventListener('click',e=>{
    const b=e.target.closest('button'); if(!b) return;
    if(b.dataset.p) lbStep(+b.dataset.p);
    else if(b.dataset.f){idx=(idx+ +b.dataset.f+view.length)%view.length; fill(.15); reveal(+b.dataset.f);}
    else closeZoom();
  });
  box.querySelector('.x').focus();
}
/* replace the old zoom viewer (Esc and arrow keys keep working) */
openZoom=it=>open(it,grid.querySelector(`.card[data-i="${view.indexOf(it)}"]`));
lbStep=d=>{lbI=(lbI+d+lbList.length)%lbList.length; pic();};
closeZoom=()=>{if(!box)return; box.remove(); box=null; lbOpen=false; document.body.classList.remove('lb-open'); if(back) back.focus({preventScroll:true});};
/* clicking a card opens the inspect screen instead of flipping */
let toastT=0;
function toast(m){ const t=document.getElementById('toast'); if(!t) return; t.textContent=m; t.classList.add('on'); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove('on'),2600); }
window.nzToast=toast;
let dragged=0;
function pick(e){
  if(e.type==='click'&&dragged>6){dragged=0; e.preventDefault(); e.stopPropagation(); return;}
  const card=e.target.closest&&e.target.closest('#grid .card');
  if(!card||e.target.closest('.nav')) return;
  if(e.type==='keydown'&&((e.key!=='Enter'&&e.key!==' ')||e.target!==card)) return;
  e.preventDefault(); e.stopPropagation();
  open(view[+card.dataset.i],card);
}
document.addEventListener('click',pick,true);
document.addEventListener('keydown',pick,true);

/* ───── card: 3D tilt, moving light, parallax image ───── */
(function(){
  let cur=null;
  const off=c=>{c.classList.remove('hot'); ['--tx','--ty','--px','--py'].forEach(v=>c.style.removeProperty(v));};
  addEventListener('pointermove',e=>{
    if(lbOpen) return;
    const c=e.target.closest&&e.target.closest('#grid .card');
    if(cur&&cur!==c){off(cur); cur=null;}
    if(!c||c.classList.contains('flipped')) return;
    cur=c; const r=c.getBoundingClientRect(), x=(e.clientX-r.left)/r.width, y=(e.clientY-r.top)/r.height;
    c.classList.add('hot');
    c.style.setProperty('--tx',((.5-y)*20).toFixed(1)+'deg');
    c.style.setProperty('--ty',((x-.5)*24).toFixed(1)+'deg');
    c.style.setProperty('--px',((.5-x)*18).toFixed(1)+'px');
    c.style.setProperty('--py',((.5-y)*18).toFixed(1)+'px');
    c.style.setProperty('--gx',(x*100)+'%'); c.style.setProperty('--gy',(y*100)+'%');
  },{passive:true});
  addEventListener('pointerup',e=>{if(cur&&e.pointerType!=='mouse'){off(cur); cur=null;}});
  document.addEventListener('pointerleave',()=>{if(cur){off(cur); cur=null;}});
})();

/* ───── ONE SPACE: files float in depth around you; fly through the middle of them ───── */
(function(){
  const tools=document.querySelector('.tools');
  const add=(id,html)=>{const d=document.createElement('div'); d.id=id; d.innerHTML=html; document.body.appendChild(d);};
  add('sig','<img src="logo.webp" alt="K.G.Z"><span>K.G.ZENON<small>ZENON FICTIONAL UNIVERSE</small></span>');
  add('hint','Scroll or W / S to fly · drag to look · click a radar dot to jump to a file · ▶ TOUR for a guided flight');
  add('tour',''); add('radarbox','<canvas id="radar"></canvas>');
  add('pad','<button data-d="1" aria-label="Fly forward">▲</button><button data-d="-1" aria-label="Fly back">▼</button>');
  const mk=(id,cls,html)=>{const d=document.createElement('div'); d.className=cls; d.id=id; d.setAttribute('role','group'); d.innerHTML=html; tools.prepend(d); return d;};
  const uni=mk('uniSeg','seg mode','<button data-u="novazone">NOVAZONE</button><button data-u="dragonworld">DRAGON WORLD</button>');
  const sync=()=>{
    uni.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.u===state.uni));};
  const sp={intro:0,on:false,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pit:0,raf:0};
  window.nzLook=sp; const keys={}, pad={d:0}; let cards=[];
  const rc=document.getElementById('radar'), tourEl=document.getElementById('tour');
  rc.width=rc.height=innerWidth<640?110:150;
  const tseg=mk('tourSeg','seg mode','<button id="tourBtn">▶ TOUR</button>'), tbtn=tseg.firstChild;
  function radar(){
    const g=rc.getContext('2d'), S=rc.width, h=S/2, k=h/1500, cy=Math.cos(sp.yaw), sy=Math.sin(sp.yaw), col=getComputedStyle(document.body).getPropertyValue('--a')||'#8fdcff';
    g.clearRect(0,0,S,S); g.globalAlpha=1;
    g.fillStyle='rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(h,h); g.arc(h,h,h,-1.57-.6,-1.57+.6); g.fill();
    g.strokeStyle='rgba(255,255,255,.14)'; g.beginPath(); g.arc(h,h,h*.5,0,6.283); g.stroke();
    cards.forEach(c=>{
      const dx=c._p[0]-sp.x, dz=c._p[2]-sp.z;
      let px=h+(dx*cy+dz*sy)*k, py=h+(-dx*sy+dz*cy)*k, a=1;
      const r=Math.hypot(px-h,py-h); if(r>h-6){ const q=(h-6)/r; px=h+(px-h)*q; py=h+(py-h)*q; a=.3; }
      c._rx=px; c._ry=py; g.globalAlpha=a; g.fillStyle=c._col; g.beginPath(); g.arc(px,py,c===rc._hot?4.5:2.8,0,6.283); g.fill();
    });
    g.globalAlpha=1; g.fillStyle='#fff'; g.beginPath(); g.moveTo(h,h-6); g.lineTo(h+4.5,h+4); g.lineTo(h-4.5,h+4); g.fill();
  }
  const near=e=>{ const b=rc.getBoundingClientRect(), x=(e.clientX-b.left)*rc.width/b.width, y=(e.clientY-b.top)*rc.height/b.height; let best=null,bd=100; cards.forEach(c=>{const d=(c._rx-x)**2+(c._ry-y)**2; if(d<bd){bd=d;best=c;}}); return best; };
  rc.addEventListener('pointermove',e=>{ const c=near(e); if(c!==rc._hot){rc._hot=c; rc.title=c?view[+c.dataset.i].name:''; radar();} });
  rc.addEventListener('click',e=>{ const c=near(e); if(c){ stopTour(); flyTo(c); } });
  function flyTo(c,done){
    sp.intro=0; const [x,y,z]=c._p; sp.yaw=((sp.yaw+Math.PI)%6.2832+6.2832)%6.2832-Math.PI;
    sp.fly={f:[sp.x,sp.y,sp.z,sp.yaw,sp.pit],t:[x,y,z+430,0,0],p:0,done}; sp.vx=sp.vy=sp.vz=0; kick();
  }
  let tour=0, tt=0;
  function stopTour(){ tour=0; clearTimeout(tt); sp.fly=null; tourEl.classList.remove('on'); tbtn.textContent='▶ TOUR'; }
  function startTour(){
    if(!cards.length) return; tour=1; tbtn.textContent='■ STOP'; let i=0;
    const next=()=>{
      if(!tour) return; if(i>=cards.length){ stopTour(); return; }
      const c=cards[i++], it=view[+c.dataset.i], W=WORLDS[it._w]; tourEl.classList.remove('on');
      flyTo(c,()=>{
        if(!tour) return;
        const t=(it.about||it.role||'').slice(0,190).replace(/\s+\S*$/,(m)=>it.about&&it.about.length>190?'…':m);
        tourEl.style.setProperty('--c',W.color);
        tourEl.innerHTML=`<small>${esc(W.label)} · ${i} / ${cards.length}</small><h4>${esc(it.name)}</h4><p>${esc(t)}</p>`;
        tourEl.classList.add('on'); tt=setTimeout(next,4800);
      });
    };
    next();
  }
  tbtn.addEventListener('click',()=>{ if(tour) stopTour(); else startTour(); });
  ['wheel','keydown'].forEach(t=>addEventListener(t,()=>{ if(tour) stopTour(); else sp.fly=null; },{passive:true}));
  addEventListener('pointerdown',e=>{ if(!e.target.closest('.tools,.topbar,#radarbox')){ if(tour) stopTour(); else sp.fly=null; } });
  function layout(){
    if(!sp.on) return;
    cards=[...grid.children].filter(c=>c.classList&&c.classList.contains('card'));
    const small=innerWidth<640;
    cards.forEach((c,i)=>{
      const a=i*2.399, r=(small?210:280)+((i*41)%6)*(small?45:75);
      c._p=[Math.cos(a)*r*(small?1:1.5), Math.sin(a)*r*.8, -i*190-250];});
    cards.forEach(c=>{c._col=WORLDS[view[+c.dataset.i]._w].color;}); sp.z=1500; sp.intro=1;
    draw();
  }
  function draw(){
    const cy=Math.cos(sp.yaw), sy=Math.sin(sp.yaw), cp=Math.cos(sp.pit), spn=Math.sin(sp.pit);
    grid.style.transform=`perspective(900px) rotateX(${sp.pit}rad) rotateY(${sp.yaw}rad) translate3d(${-sp.x}px,${-sp.y}px,${-sp.z}px)`;
    const bb=` rotateY(${-sp.yaw}rad) rotateX(${-sp.pit}rad)`;
    cards.forEach(c=>{
      const [x,y,z]=c._p, dx=x-sp.x, dy=y-sp.y, dz=z-sp.z;
      const z1=-dx*sy+dz*cy, z2=dy*spn+z1*cp, d=-z2; c._d=d; c._sr=z2<0?Math.hypot(dx*cy+dz*sy,dy*cp-z1*spn)*900/(900-z2):1e9;
      const o=z2>650?0:z2>450?(650-z2)/200:d>2600?0:d>1700?1-(d-1700)/900:1;
      c.style.visibility=o<.02?'hidden':'visible';
      if(o<.02) return;
      c.style.opacity=o.toFixed(2); c.style.pointerEvents=o<.35?'none':'';
      c.style.transform=`translate3d(${x}px,${y}px,${z}px)`+bb;
    });
  }
  function tick(){
    sp.raf=0; if(!sp.on) return;
    if(sp.intro){ sp.z+=(0-sp.z)*.045; if(sp.z<2){sp.z=0; sp.intro=0;} }
    const now=performance.now(), dt=Math.min((now-(sp.t0||now))/1000,.05); sp.t0=now;
    if(sp.fly){
      const f=sp.fly; f.p=Math.min(1,f.p+dt/1.7); const e=f.p<.5?2*f.p*f.p:1-Math.pow(-2*f.p+2,2)/2, L=(a,b)=>a+(b-a)*e;
      sp.x=L(f.f[0],f.t[0]); sp.y=L(f.f[1],f.t[1]); sp.z=L(f.f[2],f.t[2]); sp.yaw=L(f.f[3],f.t[3]); sp.pit=L(f.f[4],f.t[4]);
      draw(); radar(); sp.raf=requestAnimationFrame(tick);
      if(f.p>=1){ sp.fly=null; if(f.done) f.done(); }
      return;
    }
    document.body.classList.add('flying'); clearTimeout(sp.t);
    const cy=Math.cos(sp.yaw), sy=Math.sin(sp.yaw), cp=Math.cos(sp.pit), spn=Math.sin(sp.pit);
    const fwd=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)+pad.d;
    const str=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);
    const up=(keys[' ']?1:0)-(keys.shift?1:0);
    const F=[cp*sy,-spn,-cp*cy], Rt=[cy,0,sy];
    sp.vx+=(F[0]*fwd+Rt[0]*str)*1.4; sp.vy+=(F[1]*fwd-up)*1.4; sp.vz+=(F[2]*fwd+Rt[2]*str)*1.4;
    const m=Math.hypot(sp.vx,sp.vy,sp.vz), k=m>34?34/m:1;
    sp.x+=sp.vx*k; sp.y+=sp.vy*k; sp.z+=sp.vz*k;
    if(!sp.intro){ sp.z=Math.max(-(cards.length*190+500),Math.min(500,sp.z)); sp.x=Math.max(-1100,Math.min(1100,sp.x)); sp.y=Math.max(-800,Math.min(800,sp.y)); }
    sp.vx*=.92; sp.vy*=.92; sp.vz*=.92; draw(); radar();
    if(m>.15||fwd||str||up||sp.drag||sp.intro) sp.raf=requestAnimationFrame(tick);
    else sp.t=setTimeout(()=>document.body.classList.remove('flying'),200);
  }
  const kick=()=>{ if(sp.on&&!sp.raf&&!document.hidden) sp.raf=requestAnimationFrame(tick); };
  function setMode(m){
    sp.on=m==='space'; document.body.classList.toggle('space',sp.on);
    if(sp.on){ window.scrollTo(0,0); layout(); kick(); }
    else{ grid.style.transform=''; document.querySelectorAll('#grid .card').forEach(c=>{c.style.transform=c.style.opacity=c.style.visibility=c.style.pointerEvents='';}); }
    try{localStorage.setItem('nz-mode',m);}catch(_){}
    sync();
  }
  tools.addEventListener('click',e=>{
    const b=e.target.closest('#uniSeg button'); if(!b) return;
    if(b.dataset.m) setMode(b.dataset.m);
    else{ const t=unisEl.querySelector(`[data-u="${b.dataset.u}"]`); if(t) t.click(); }
  });
  new MutationObserver(()=>{sync(); if(sp.on){ sp.x=sp.y=sp.z=sp.vx=sp.vy=sp.vz=0; requestAnimationFrame(layout);} }).observe(grid,{childList:true});
  /* look: drag anywhere */
  let lx=0, ly=0;
  addEventListener('pointerdown',e=>{ if(!sp.on||e.target.closest('.tools,.topbar,#iv,#pad')) return; sp.drag=true; lx=e.clientX; ly=e.clientY; dragged=0; });
  const end=()=>{sp.drag=false;}; addEventListener('pointerup',end); addEventListener('pointercancel',end);
  addEventListener('pointermove',e=>{
    if(!sp.on||!sp.drag||lbOpen) return;
    const dx=e.clientX-lx, dy=e.clientY-ly; lx=e.clientX; ly=e.clientY; dragged+=Math.abs(dx)+Math.abs(dy);
    if(dragged<6) return;
    sp.yaw-=dx*.0045; sp.pit=Math.max(-1.3,Math.min(1.3,sp.pit+dy*.0045)); kick();
  },{passive:true});
  /* fly: keys, wheel, on-screen buttons */
  addEventListener('wheel',e=>{
    if(!sp.on||lbOpen) return; e.preventDefault();
    const a=Math.max(-3,Math.min(3,e.deltaY*.012)), cy=Math.cos(sp.yaw), sy=Math.sin(sp.yaw), cp=Math.cos(sp.pit);
    sp.vx+=cp*sy*a*4; sp.vy+=-Math.sin(sp.pit)*a*4; sp.vz+=-cp*cy*a*4; kick();
  },{passive:false});
  addEventListener('keydown',e=>{
    if(!sp.on||lbOpen||e.target.closest('input')) return;
    const k=e.key.toLowerCase(); if(!['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' ','shift'].includes(k)) return;
    e.preventDefault(); keys[k]=true; kick();
  });
  addEventListener('keyup',e=>{delete keys[e.key.toLowerCase()];});
  addEventListener('blur',()=>{for(const k in keys) delete keys[k]; pad.d=0;});
  const padEl=document.getElementById('pad');
  padEl.addEventListener('pointerdown',e=>{const b=e.target.closest('button'); if(b){pad.d=+b.dataset.d; kick();}});
  ['pointerup','pointercancel','pointerleave'].forEach(t=>padEl.addEventListener(t,()=>pad.d=0));
  addEventListener('resize',()=>{ if(sp.on) layout(); });
  document.addEventListener('visibilitychange',kick);
  sync(); setMode('space');
})();

/* ───── Dragon World magic: trail follows the pointer, tap bursts ───── */
(function(){
  if(reduce) return;
  const cv=document.createElement('canvas'), g=cv.getContext('2d');
  cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:50;pointer-events:none';
  document.body.appendChild(cv);
  const fit=()=>{cv.width=innerWidth; cv.height=innerHeight;}; fit(); addEventListener('resize',fit);
  const P=[], R=Math.random; let had=false;
  function add(x,y,n,speed,ring){
    if(state.uni!=='dragonworld'||lbOpen||P.length>220) return;
    const c=document.body.style.getPropertyValue('--a').trim()||'#ffd36a';
    for(let i=0;i<n;i++){const a=ring?i/n*6.283:R()*6.283, v=ring?speed:R()*speed;
      P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:1,r:1+R()*2.5,c});}
  }
  addEventListener('pointermove',e=>add(e.clientX,e.clientY,2,1.2));
  addEventListener('pointerdown',e=>{add(e.clientX,e.clientY,36,4,true); add(e.clientX,e.clientY,40,6);});
  (function loop(){
    requestAnimationFrame(loop);
    if(!P.length){ if(had){g.clearRect(0,0,cv.width,cv.height); had=false;} return; }
    had=true; g.clearRect(0,0,cv.width,cv.height);
    g.globalCompositeOperation='lighter';
    for(let i=P.length-1;i>=0;i--){
      const p=P[i]; p.x+=p.vx; p.y+=p.vy; p.vx*=.95; p.vy=p.vy*.95-.04; p.life-=.018;
      if(p.life<=0){P.splice(i,1); continue;}
      g.globalAlpha=p.life; g.fillStyle=p.c;
      g.beginPath(); g.arc(p.x,p.y,p.r*1.5,0,6.283); g.fill();
    }
  })();
})();

/* ───── 3D background ───── */
const s=document.createElement('script');
s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
s.onload=scene3d;
s.onerror=()=>{const o=document.getElementById('space'); o.style.display='block';};
document.head.appendChild(s);

function scene3d(){
  let r;
  try{r=new THREE.WebGLRenderer({alpha:true,antialias:innerWidth>760,powerPreference:'high-performance'});}catch(_){document.getElementById('space').style.display='block';return;}
  r.domElement.id='space3d'; document.body.prepend(r.domElement);
  const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(60,1,.1,400);
  cam.position.z=30;
  const small=innerWidth<760;
  const cloud=(n,size,place)=>{const a=new Float32Array(n*3);
    for(let i=0;i<n;i++) a.set(place(),i*3);
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(a,3));
    return new THREE.Points(g,new THREE.PointsMaterial({size,color:0xffffff,transparent:true,opacity:.85}));};
  const R=Math.random;
  const stars=cloud(small?500:1000,.3,()=>[(R()-.5)*180,(R()-.5)*120,(R()-.5)*160-30]);
  const planet=new THREE.Group();
  const globe=cloud(small?900:1800,.16,()=>{const v=new THREE.Vector3(R()-.5,R()-.5,R()-.5).normalize().multiplyScalar(7);return[v.x,v.y,v.z];});
  const wire=new THREE.Mesh(new THREE.IcosahedronGeometry(6.8,3),new THREE.MeshBasicMaterial({wireframe:true,transparent:true,opacity:.13}));
  const ring=cloud(small?600:1300,.14,()=>{const t=R()*6.283,d=9.5+R()*4;return[Math.cos(t)*d,(R()-.5)*.3,Math.sin(t)*d];});
  ring.rotation.z=.35;
  planet.add(globe,wire,ring);
  const rocks=Array.from({length:small?10:22},()=>{
    const m=new THREE.Mesh(new THREE.OctahedronGeometry(.3+R()*.8),new THREE.MeshBasicMaterial({wireframe:true,transparent:true,opacity:.45}));
    m.position.set((R()-.5)*60,(R()-.5)*36,(R()-.5)*30-5); m.userData.v=R()-.5; scene.add(m); return m;});
  const pulse=new THREE.Mesh(new THREE.RingGeometry(.92,1,64),new THREE.MeshBasicMaterial({transparent:true,opacity:0,side:THREE.DoubleSide}));
  scene.add(stars,planet,pulse);
  const sz0=Float32Array.from({length:stars.geometry.attributes.position.count},(_,i)=>stars.geometry.attributes.position.array[i*3+2]);

  /* ───── Dragon World: your artwork, mist and embers ───── */
  const magic=new THREE.Group(); scene.add(magic);
  const art=document.createElement('div'); art.id='dwbg';
  art.innerHTML='<div class="pic"></div><div class="pic"></div><div class="mist"></div>';
  document.body.prepend(art);
  const st=document.createElement('style');
  st.textContent=`
  #dwbg{position:fixed;inset:0;z-index:-4;overflow:hidden;opacity:0;transition:opacity 1.2s;pointer-events:none}
  #dwbg .pic{position:absolute;inset:-6%;background:center/cover;opacity:0;transition:opacity 2.5s,transform 14s linear;}
  #dwbg .pic.on{opacity:1}
  #dwbg::after{content:'';position:absolute;inset:0;background:rgba(2,3,10,.55)}
  #dwbg .mist{position:absolute;inset:40% -50% -10%;background:radial-gradient(30% 40% at 30% 60%,rgba(170,180,210,.22),transparent 70%),radial-gradient(35% 45% at 70% 70%,rgba(150,130,190,.2),transparent 70%);animation:mist 30s ease-in-out infinite alternate}
  @keyframes mist{from{transform:translateX(-12%)}to{transform:translateX(12%)}}`;
  document.head.appendChild(st);
  const pics=art.querySelectorAll('.pic'), list=dragonzone[0].images;
  let n=0, shown=0, next=0;
  function slide(){
    const src=list[n++%list.length], im=new Image();
    im.onload=()=>{const a=pics[shown], b=pics[shown^=1];
      b.style.backgroundImage=`url("${src}")`; b.style.transition='none'; b.style.transform='scale(1)'; void b.offsetWidth;
      b.style.transition=''; b.style.transform=reduce?'none':'scale(1.12)'; a.classList.remove('on'); b.classList.add('on');};
    im.src=src;
  }
  const flies=cloud(1,.22,()=>[(R()-.5)*60,(R()-.5)*40,(R()-.5)*30-4]);
  flies.material.blending=THREE.AdditiveBlending; flies.material.depthWrite=false;
  const dot=document.createElement('canvas'); dot.width=dot.height=32;
  const dg=dot.getContext('2d'), gr=dg.createRadialGradient(16,16,0,16,16,16);
  gr.addColorStop(0,'#fff'); gr.addColorStop(1,'rgba(255,255,255,0)'); dg.fillStyle=gr; dg.fillRect(0,0,32,32);
  flies.material.map=new THREE.CanvasTexture(dot); magic.add(flies);
  let time=0;

  function fit(){r.setPixelRatio(Math.min(devicePixelRatio,small?1:1.25)); r.setSize(innerWidth,innerHeight);
    cam.aspect=innerWidth/innerHeight; cam.updateProjectionMatrix();
    planet.position.set(cam.aspect>1?15:5,cam.aspect>1?2:8,-6);}
  addEventListener('resize',fit); fit();

  let px=0,py=0,drag=false,lx=0,ly=0,dx=0,dy=0,moved=0,warp=0;
  const free=e=>!e.target.closest('.card,button,a,input,label,#iv');
  addEventListener('pointerdown',e=>{if(!free(e))return; drag=true; moved=0; lx=e.clientX; ly=e.clientY;});
  addEventListener('pointermove',e=>{
    px=e.clientX/innerWidth-.5; py=e.clientY/innerHeight-.5;
    if(!drag)return; const x=e.clientX-lx, y=e.clientY-ly; lx=e.clientX; ly=e.clientY;
    moved+=Math.abs(x)+Math.abs(y); dx=x*.004; dy=y*.004;});
  addEventListener('pointercancel',()=>drag=false);
  addEventListener('pointerup',e=>{
    if(drag&&moved<6){ /* tap empty space: shockwave + warp */
      const v=new THREE.Vector3(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2,.5).unproject(cam).sub(cam.position).normalize();
      pulse.position.copy(cam.position).add(v.multiplyScalar(25)); pulse.scale.setScalar(.2); pulse.material.opacity=1; warp=1;}
    drag=false;});

  const col=new THREE.Color(), tint=[globe,ring,wire,pulse,flies,...rocks];
  (function loop(t){
    requestAnimationFrame(loop);
    if(lbOpen||document.hidden||t-(loop.l||0)<(small?30:22)) return; loop.l=t;
    col.set(document.body.style.getPropertyValue('--a').trim()||'#8fdcff');
    tint.forEach(o=>o.material.color.lerp(col,.04));
    const k=reduce?0:1;
    const fantasy=state.uni==='dragonworld';
    magic.visible=fantasy; planet.visible=!fantasy&&!document.body.classList.contains('space'); rocks.forEach(m=>m.visible=!fantasy);
    art.style.opacity=fantasy?1:0;
    art.style.translate=`${-px*24*k}px ${-py*16*k}px`;
    if(fantasy){
      time+=.016*k;
      if(performance.now()>next){next=performance.now()+11000; slide();}
    }
    planet.rotation.y+=.0015*k+dx; planet.rotation.x+=dy; dx*=.95; dy*=.95;
    rocks.forEach(m=>{m.rotation.x+=.004*k; m.rotation.y+=m.userData.v*.01*k;});
    warp*=.94;
    pulse.scale.multiplyScalar(1.07); pulse.material.opacity*=.93;
    cam.position.x+=((px*9+(window.nzLook?nzLook.yaw*30:0))*k-cam.position.x)*.05;
    cam.position.y+=(-py*6*k-scrollY*.002+(window.nzLook?nzLook.pit*14:0)-cam.position.y)*.05;
    const nz=window.nzLook, cz=30+(nz?nz.z*.05:0), sa=stars.geometry.attributes.position;
    cam.position.z=cz; cam.lookAt(0,cam.position.y*.4,cz-50);
    for(let i=0;i<sa.count;i++) sa.setZ(i,cz+30-((((cz+30-sz0[i])%160)+160)%160));
    sa.needsUpdate=true;
    if(nz) art.style.scale=1+Math.max(0,Math.min(.6,-nz.z*.00007));
    r.render(scene,cam);
  })();
}
})();
