/* ---------- gadgets from Gus's back room: things that change how you fly ----------
   Soft-touch gear (kinder landings), a lucky horseshoe (one crash a flight turns into a near miss), hover fans (stop
   in mid-air and set down anywhere flat), a paint cannon (splat color on the world), deluxe horns that do something
   to the world when you honk, and extra radio stations. All bought at the garage and saved in log.shop. */
if(typeof SH.paint!=='object'||!SH.paint)SH.paint={owned:['classic'],sel:'classic'};   // paint = the plane's colors; the cannon is 'cannon'
for(const k of ['gear','charm','hover','cannon'])if(SH[k]==null)SH[k]=0;
if(!SH.horn)SH.horn={owned:['air'],sel:'air'};if(!SH.radio)SH.radio={owned:[]};
const GADGETS=[
  {id:'gear',name:'Soft-touch gear',desc:'Oil-damped legs that soak up a firm arrival. Landings feel softer, score better and bounce less.',max:2,cost:[400,900]},
  {id:'charm',name:'Lucky horseshoe',desc:'Bolted to the firewall. Once a flight, a crash becomes a very near miss. It recharges every time you land.',max:1,cost:[1500]},
  {id:'cannon',name:'Paint cannon',desc:'Fires balloons of paint, fast and straight. Tap PAINT to splat color on hills, beaches and the sea. Comes with five target ranges Gus puts up round the islands (they\'re on Bea\'s chart): paint all five targets in a range on one pass for a bonus.',max:1,cost:[800]},
  {id:'hover',name:'Hover fans',desc:'Four lift fans in the wings. Switch on HOVER to stop dead in the air, turn on the spot, and set down on any flat ground. The battery lasts about forty-five seconds and charges on the ground.',max:1,cost:[6000]},
];
/* ---- soft-touch gear: the legs take some of the sink out of every arrival ---- */
const GEAR_K=()=>[1,.8,.64][SH.gear||0];
{const td=touchdown;touchdown=function(low){const k=GEAR_K();if(k<1&&!ac.td)ac.vel.y*=k;return td(low);};}
/* ---- the lucky horseshoe ---- */
let charmLeft=0,charmGrace=0;
{const cr=crash;crash=function(why,v){if(mode!=='fly'||!SH.charm||(charmLeft<=0&&simT>charmGrace)||ac.ground&&why!=='hard')return cr(why,v);
  if(simT>charmGrace)charmLeft--;charmGrace=simT+2.5;axes();const agl=ac.pos.y-surfH(ac.pos.x,ac.pos.z);
  if(['hard','bank','nose'].includes(why)&&agl<6){   // a bad arrival: bounce back into the air, wings level
    const yaw=Math.atan2(-_f.x,-_f.z);ac.q.setFromEuler(_e.set(4*DEG,yaw,0,'YXZ'));ac.vel.y=4;ac.pos.y=surfH(ac.pos.x,ac.pos.z)+AC.gearH+2.5;ac.w.set(0,0,0);ac.td=null;}
  else{   // flying into something: back off, climb clear and turn round
    const sp=Math.max(36,ac.vel.length()),d=_cv.copy(ac.vel);d.y=0;if(d.lengthSq()<1)d.set(-_f.x,0,-_f.z);d.normalize();
    ac.pos.addScaledVector(d,-60);ac.pos.y=Math.max(ac.pos.y+20,surfH(ac.pos.x,ac.pos.z)+AC.gearH+45);
    ac.vel.copy(d).multiplyScalar(-sp);ac.vel.y=7;ac.q.setFromEuler(_e.set(5*DEG,Math.atan2(d.x,d.z),0,'YXZ'));ac.w.set(0,0,0);}
  snd.beep(1568);setTimeout(()=>snd.beep(2093),120);hearts(VW()/2,VH()*.45,3,'★');
  toast('The lucky horseshoe! That was close.\nIt\'ll be ready again after you land.',3);};}
const _cv=new V3();
/* ---- hover fans ---- */
let hoverOn=false,hoverE=1,hoverWarn=false;
const hoverReady=()=>SH.hover>0&&hoverOn&&hoverE>0;
function setHover(on){if(on&&!SH.hover)return;if(on&&hoverE<.05){toast('The hover battery is flat. It charges on the ground.',2);on=false;}
  hoverOn=on;hoverWarn=false;snd.flick();if(on){snd.hiss(.6);tip('hover','HOVER: the fans hold you in the air. Stick left and right turns you on the spot, stick down climbs, up sinks. Throttle creeps you forward. Set down on any flat ground. Watch the battery!');}updGadgetUI();}
{const sa=stepAir;stepAir=function(dt){if(!hoverReady())return sa(dt);hoverStep(dt);};}
function hoverStep(dt){axes();const yaw0=Math.atan2(-_f.x,-_f.z);
  hoverE=Math.max(0,hoverE-dt/45);if(hoverE<.2&&!hoverWarn){hoverWarn=true;toast('Hover battery low. Get some speed up or set down!',2.4);snd.beep(880);}
  if(hoverE<=0){hoverOn=false;updGadgetUI();toast('Hover battery flat. Fly it!',2);}
  const yawRate=-(inp.roll+inp.yaw*.6)*.85,yaw=yaw0+yawRate*dt,fwd=ac.throttle*18,vy=clamp(inp.pitch,-1,1)*7;
  const fh=_cv.set(-Math.sin(yaw),0,-Math.cos(yaw)),k=1-Math.exp(-dt*1.1),kv=1-Math.exp(-dt*2.2);
  const hv=ac.vel.x*fh.x+ac.vel.z*fh.z;ac.vel.x=lerp(ac.vel.x,fh.x*fwd,k);ac.vel.z=lerp(ac.vel.z,fh.z*fwd,k);ac.vel.y=lerp(ac.vel.y,vy,kv);
  ac.pos.addScaledVector(ac.vel,dt);
  const tilt=clamp((fwd-hv)*.02,-.15,.15),bank=clamp(yawRate*.25,-.25,.25);ac.q.setFromEuler(_e.set(-tilt+.03,yaw,-bank,'YXZ'));ac.w.set(0,0,0);
  ac.alpha=.03;ac.beta=0;ac.stall=false;ac.stallWarn=false;ac.ias=Math.max(0,Math.hypot(ac.vel.x,ac.vel.z));
  {const agl=ac.pos.y-AC.gearH-surfH(ac.pos.x,ac.pos.z),mn=agl>25?-7:agl>8?-3.5:-1.2;if(ac.vel.y<mn)ac.vel.y=lerp(ac.vel.y,mn,.35);}   // the fans slow you right down near the ground
  airContact();}
/* on the ground with the fans on: pull back (stick down) to lift straight up */
{const sg=stepGround;stepGround=function(dt){if(SH.hover&&hoverOn&&hoverE>.05&&inp.pitch>.35&&ac.u<12){liftoff();ac.vel.set(0,2.5,0);return;}
  if(SH.hover&&ac.ground)hoverE=Math.min(1,hoverE+dt/14);return sg(dt);};}
/* ---- paint cannon ---- */
const PAINT_COLS=[0xff4f8a,0xffd23a,0x3ac8f0,0x7ae05a,0xb070ff];let paintI=0,paintCD=0;
const blobs=[],splats=[];
const splatGeo=(()=>{const out=[];for(let v=0;v<4;v++){const parts=[{geo:new THREE.CircleGeometry(1,16),m:M([0,0,0]),color:0xffffff}];const r=rseed('splat'+v);
  for(let k=0;k<9;k++){const a=r()*TAU,d=.8+r()*.7,s=.18+r()*.32;parts.push({geo:new THREE.CircleGeometry(s,10),m:M([Math.cos(a)*d,Math.sin(a)*d,0]),color:0xffffff});}
  for(let k=0;k<4;k++){const a=r()*TAU;parts.push({geo:new THREE.PlaneGeometry(.16,.9),m:M([Math.cos(a)*1.05,Math.sin(a)*1.05,0],[0,0,a-Math.PI/2]),color:0xffffff});}
  out.push(merge(parts).rotateX(-Math.PI/2));}return out;})();
const splatMat=c=>new THREE.MeshBasicMaterial({color:c,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.ZeroFactor,blendSrcAlpha:THREE.ZeroFactor,blendDstAlpha:THREE.OneFactor,transparent:true});
const blobGeo=new THREE.SphereGeometry(1.1,10,8);
let splatSeq=0;const _n=new V3(),_up=new V3(0,1,0),_q2=new Q(),_q3=new Q();
/* the paint leaves the cannon fast and flat (a pressurised balloon), so it goes where you point, not where it drops */
function firePaint(){if(!SH.cannon||mode!=='fly'||paintCD>0)return;paintCD=.22;axes();const c=PAINT_COLS[paintI++%PAINT_COLS.length];
  const m=new THREE.Mesh(blobGeo,new THREE.MeshBasicMaterial({color:c}));m.position.copy(ac.pos).addScaledVector(_f,5*PLANE_K).addScaledVector(_u,-1.2*PLANE_K);scene.add(m);
  blobs.push({m,c,v:ac.vel.clone().addScaledVector(_f,95),t:0});snd.burst(.25,900,.12);}
/* the ground's slope at a spot, as a normal */
function groundNormal(x,z){const e=3;return _n.set(surfH(x-e,z)-surfH(x+e,z),2*e,surfH(x,z-e)-surfH(x,z+e)).normalize();}
/* a splat lies on the surface it hits, and each new one sits a hair above the last so overlapping splats never flicker */
function splatAt(x,y,z,c,water,n,size){splatSeq++;const lift=.12+(splatSeq%48)*.018;const mat=splatMat(c);mat.polygonOffsetFactor=-2;mat.polygonOffsetUnits=-4-(splatSeq%48)*2;
  const s=new THREE.Mesh(splatGeo[(Math.random()*4)|0],mat);const k=size||5+Math.random()*5;s.scale.set(k,1,k);
  const N=n?n.clone():water?new V3(0,1,0):groundNormal(x,z).clone();s.quaternion.copy(_q2.setFromUnitVectors(_up,N)).multiply(_q3.setFromAxisAngle(_up,Math.random()*TAU));
  s.position.set(x,y,z).addScaledVector(N,lift);s.renderOrder=1+splatSeq%48;s.userData={water,age:0};scene.add(s);splats.push(s);
  while(splats.length>90){const ix=splats.findIndex(o=>!o.userData.keep);if(ix<0)break;const o=splats.splice(ix,1)[0];if(o.parent)o.parent.remove(o);o.material.dispose();}
  log.splats=(log.splats||0)+1;if(log.splats===1)toast('Splat!',1);if(log.splats>=25)goal('splat25',true);return s;}
function updPaint(dt){paintCD=Math.max(0,paintCD-dt);
  for(let i=blobs.length-1;i>=0;i--){const b=blobs[i];b.t+=dt;b.v.y-=G*.35*dt;
    /* rocks first: arches, spires and sea stacks catch paint too. Three small steps a frame so fast paint can't skip a thin rock */
    let rk=null;for(let k=0;k<3&&!rk;k++){b.m.position.addScaledVector(b.v,dt/3);const q=b.m.position;rk=solidAt(q.x,q.y,q.z,.4);}
    if(rk){scene.remove(b.m);b.m.material.dispose();blobs.splice(i,1);splatAt(rk.p[0],rk.p[1],rk.p[2],b.c,false,new V3(...rk.n),3.5+Math.random()*3);if(Math.hypot(rk.p[0]-ac.pos.x,rk.p[2]-ac.pos.z)<600)snd.burst(.3,500,.25);continue;}
    const p=b.m.position,gh=surfH(p.x,p.z);
    const hitT=typeof targetHit==='function'?targetHit(b):false;
    if(hitT||p.y<=Math.max(gh,0)||b.t>10){scene.remove(b.m);b.m.material.dispose();blobs.splice(i,1);if(!hitT&&b.t<=10){const water=groundH(p.x,p.z)<.3;splatAt(p.x,water?0:gh,p.z,b.c,water);
      if(Math.hypot(p.x-ac.pos.x,p.z-ac.pos.z)<600)snd.burst(.3,500,.25);}}}
  for(const s of splats){if(!s.userData.water)continue;s.userData.age+=dt;const a=s.userData.age;s.scale.x=s.scale.z=Math.min(14,s.scale.x+dt*.15);if(a>25){s.visible=false;}}}
/* ---- target ranges: five bullseyes in a row on a few islands (and one floating off Marram). Paint them all on one
   pass for a bonus. Gus put them up when you bought the cannon; they're on Bea's chart. ---- */
if(!log.targets)log.targets={};if(!log.ranges)log.ranges={};
const RANGES=[{id:'ferrow',isle:'ferrow',name:'Ferrow Range'},{id:'tall',isle:'tall',name:'Tallpine Range'},{id:'apple',isle:'apple',name:'Orchard Range'},
  {id:'salt',isle:'salt',name:'Saltpan Range'},{id:'marram',sea:'marram',name:'Marram Sea Range'}];
const TARGETS=[];let targetsBuilt=false;const TGT_R=7;
function buildTargets(){if(targetsBuilt||!SH.cannon)return;targetsBuilt=true;const mat=litify(toon({},false));
  for(const R of RANGES){const pts=priv(()=>{const out=[];
      for(let tries=0;tries<40&&out.length<5;tries++){out.length=0;let a;
        if(R.sea)a=seaNear(R.sea);else{const I=ISLES[R.isle];a=findSpot(I.x,I.z,(I.r||900)*.8,(x,z,h)=>isleAt(x,z)===R.isle&&h>4&&slopeAt(x,z)<.25&&clearOf(x,z,90),()=>rnd(),400);}
        if(!a)continue;const ang=rnd()*TAU,dx=Math.cos(ang),dz=Math.sin(ang);
        for(let k=0;k<5;k++){const x=a.x+dx*k*120,z=a.z+dz*k*120,h=groundH(x,z);
          if(R.sea?h<-3:(h>3&&slopeAt(x,z)<.4&&clearOf(x,z,40)))out.push({x,z,h:R.sea?0:h,dx,dz});else break;}}
      return out.length===5?out:null;});
    if(!pts){R.off=true;continue;}R.x=pts[2].x;R.z=pts[2].z;
    pts.forEach((p,k)=>{const id=R.id+k,g=new THREE.Group(),face=new THREE.Group();
      const rings=[[TGT_R,0xd2493c],[TGT_R*.78,0xf4f0e6],[TGT_R*.56,0xd2493c],[TGT_R*.34,0xf4f0e6],[TGT_R*.16,0xd2493c]];
      face.add(new THREE.Mesh(merge([{geo:new THREE.CylinderGeometry(TGT_R+.4,TGT_R+.4,.5,28),m:M([0,-.2,0]),color:0x5a4030},...rings.map(([r,c],i)=>({geo:new THREE.CylinderGeometry(r,r,.12,28),m:M([0,.08+i*.05,0]),color:c}))]),mat));
      const tilt=R.sea?.35:.6;face.rotation.x=tilt;face.position.y=R.sea?2.2:TGT_R*Math.sin(tilt)+1.6;g.add(face);
      const legs=R.sea?[{geo:BOX(10,1.2,10),m:M([0,.2,0]),color:0x8a5a34},{geo:BOX(10.4,.4,.6),m:M([0,.9,-5]),color:0x6a4028},{geo:BOX(10.4,.4,.6),m:M([0,.9,5]),color:0x6a4028}]
        :[-1,1].flatMap(sx=>[{geo:BOX(.7,face.position.y+1,.7),m:M([sx*3.5,(face.position.y+1)/2-1,1.5],[-.2,0,0]),color:0x6a4028}]);
      g.add(new THREE.Mesh(merge(legs),mat));g.position.set(p.x,p.h,p.z);g.rotation.y=Math.atan2(p.dx,p.dz);scene.add(g);g.updateMatrixWorld(true);
      const T={id,range:R.id,g,face,x:p.x,y:p.h,z:p.z,spin:0};TARGETS.push(T);T.c=face.getWorldPosition(new V3());T.n=new V3(0,1,0).applyQuaternion(face.getWorldQuaternion(new Q()));
      if(log.targets[id])splatAt(T.c.x,T.c.y,T.c.z,log.targets[id],false,T.n,TGT_R*.45).userData.keep=1;});}}
const rangeRun={};
function targetHit(b){const p=b.m.position;for(const T of TARGETS){const dx=p.x-T.c.x,dz=p.z-T.c.z;if(dx*dx+dz*dz>(TGT_R+12)**2)continue;
    const rel=_cv.copy(p).sub(T.c),d=rel.dot(T.n);if(d>3.5||d<-2)continue;const rad=rel.addScaledVector(T.n,-d).length();if(rad>TGT_R+.6)continue;
    const hp=T.c.clone().add(rel);const sp=splatAt(hp.x,hp.y,hp.z,b.c,false,T.n,4+Math.random()*2);sp.userData.keep=1;T.spin=1;
    const first=!log.targets[T.id],bull=rad<TGT_R*.18;log.targets[T.id]=b.c;let coins=first?10:1,msg=bull?'BULLSEYE!':'Target!';if(bull)coins+=first?20:3;
    addCoins(coins);addScore(bull?60:25);snd.beep(bull?1760:1320);setTimeout(()=>snd.beep(bull?2349:1568),90);celebrate({x:T.c.x,y:T.c.y+3,z:T.c.z});
    const R=RANGES.find(q=>q.id===T.range),run=rangeRun[R.id]&&simT-rangeRun[R.id].t0<45?rangeRun[R.id]:(rangeRun[R.id]={t0:simT,hit:new Set()});run.hit.add(T.id);
    let extra='';if(run.hit.size===5){const firstClear=!log.ranges[R.id];log.ranges[R.id]=1;const bonus=firstClear?100:20;addCoins(bonus);addScore(300);extra=`\n${R.name} cleared! +${bonus} coins`;delete rangeRun[R.id];
      goal('range1',true);if(RANGES.every(q=>q.off||log.ranges[q.id]))goal('rangeall',true);}
    else extra=`  ${run.hit.size} of 5 on this pass`;
    saveL();toast(`${msg} +${coins} coins${extra}`,extra.startsWith('\n')?3:1.6);
    if(TARGETS.every(q=>log.targets[q.id]))goal('targetsall',true);return true;}
  return false;}
anims.push(t=>{for(const T of TARGETS){if(T.spin>0){T.spin=Math.max(0,T.spin-.02);T.face.rotation.y=(1-T.spin)*TAU;}}});
/* the ranges on Bea's chart: a little bullseye, filled in once you've cleared it */
{const dm=dropMarks;dropMarks=function(x,P,sc){dm(x,P,sc);if(!SH.cannon)return;buildTargets();for(const R of RANGES){if(R.off)continue;const [a,b]=P(R.x,R.z),done=log.ranges[R.id];
  for(const [r,c] of [[6,'#241c2e'],[5,done?'#7ae05a':'#d2493c'],[3.4,'#f4f0e6'],[1.8,done?'#7ae05a':'#d2493c']]){x.fillStyle=c;x.beginPath();x.arc(a,b,r*sc,0,TAU);x.fill();}}};}
/* ---- the extra cockpit switches: HOVER (toggle, with a battery bar) and PAINT (fire) ---- */
function buildGadgetUI(){let g=$('gad');if(!g){g=document.createElement('div');g.id='gad';$('rcol').insertBefore(g,$('dropUI'));
    g.innerHTML=`<button class="tsw" id="swHover"><b class="lab">HOVER</b><span class="nut"></span><span class="bat"></span><em class="u">ON</em><em class="d">OFF</em><i class="hbat"><i></i></i></button><button id="paintBtn" aria-label="Fire the paint cannon"><b class="lab">PAINT</b><span class="blob"></span></button>`;
    $('swHover').addEventListener('click',()=>setHover(!hoverOn));
    /* the paint button lives on the left, under the map, so the left thumb fires while the right one steers */
    $('pcol').parentNode.appendChild($('paintBtn'));$('paintBtn').addEventListener('pointerdown',e=>{e.preventDefault();firePaint();updGadgetUI();});}
  updGadgetUI();}
function updGadgetUI(){const g=$('gad');if(!g)return;$('swHover').hidden=!SH.hover;$('paintBtn').hidden=!SH.cannon||!$('check').hidden;g.hidden=!SH.hover;
  $('swHover').classList.toggle('on',hoverOn);const hb=$('swHover').querySelector('.hbat i');if(hb){hb.style.height=Math.round(hoverE*100)+'%';hb.style.background=hoverE<.2?'#e5483b':'#6fe08a';}
  const bl=$('paintBtn').querySelector('.blob');if(bl)bl.style.background='#'+PAINT_COLS[paintI%PAINT_COLS.length].toString(16).padStart(6,'0');}
{const st=document.createElement('style');st.textContent=`#gad{display:flex;flex-direction:column;gap:5px}#gad[hidden],#gad [hidden]{display:none}
#paintBtn{position:fixed;z-index:2;left:calc(var(--sl) + 106px);top:calc(var(--st) + 182px);width:62px;height:56px;padding:0;border-radius:7px;background:rgba(28,24,34,.78);box-shadow:inset 0 0 0 1.5px #5a4a63,0 2px 0 #0008}
#paintBtn .lab,#swHover .lab{position:absolute;left:0;right:0;top:3px;font-family:var(--mono);font-size:11px;color:var(--paper);text-align:center;letter-spacing:.03em}
#paintBtn .blob{position:absolute;left:50%;top:33px;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:46% 54% 50% 50%;box-shadow:0 0 0 1.5px #15121a,0 3px 0 #000a}
#paintBtn:active .blob{transform:translateY(2px) scale(.9)}
#swHover .hbat{position:absolute;right:3px;top:18px;width:4px;height:34px;background:#15121a;border-radius:2px;display:flex;align-items:flex-end;overflow:hidden}#swHover .hbat i{display:block;width:100%}`;document.head.appendChild(st);}
let gadUiT=0;
function updGadgets(dt){if(SH.cannon)updPaint(dt);gadUiT+=dt;if(gadUiT>.25){gadUiT=0;if(SH.hover)updGadgetUI();}
  if(ac.ground&&mode==='fly'&&charmLeft<SH.charm)charmLeft=SH.charm;}
/* ---- deluxe horns: each sounds different and does something different when you honk ---- */
const HORNS=[['air','Semi air horn','The classic. Toot toot.',0],['clown','Clown horn','Honk-honk! Everyone who hears it spins round on the spot, and there\'s confetti.',300],
  ['fanfare','Brass fanfare','Ta-ta-taaa! Fireworks burst all round the plane and the whole island cheers.',700],['whale','Whale song','A long low call. Any whale for miles comes up and breaches, and boats toot back.',900]];
{const h0=snd.honk.bind(snd);snd.honk=function(){const k=SH.horn.sel;if(k==='air'||!this.ctx||!settings.sound)return h0();const c=this.ctx,t0=c.currentTime+.01;
  const tone=(t,f0,f1,dur,type,vol,lp,q)=>{const o=c.createOscillator(),g=c.createGain(),fl=c.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);fl.type='lowpass';fl.frequency.value=lp;fl.Q.value=q||.7;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.02);g.gain.setValueAtTime(vol,t+dur*.75);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(fl);fl.connect(g);g.connect(this.master);o.start(t);o.stop(t+dur+.05);};
  if(k==='clown'){for(const d of [0,.24]){tone(t0+d,640,520,.2,'square',.12,2400,4);tone(t0+d,960,780,.2,'sawtooth',.05,3000,2);}}
  else if(k==='fanfare'){const n=[[0,392,.14],[.16,392,.14],[.32,523,.5]];for(const [d,f,l] of n){for(const det of [1,1.005,.995])tone(t0+d,f*det,f*det,l,'sawtooth',.06,1800,1);tone(t0+d,f*1.5,f*1.5,l,'sawtooth',.025,1800,1);}}
  else if(k==='whale'){tone(t0,140,310,1.1,'sine',.22,900);tone(t0+1.0,300,120,1.3,'sine',.2,900);tone(t0+.1,280,620,1.0,'triangle',.05,1200);}};}
{const hk=honk;honk=function(){const was=honkT;hk();if(honkT!==0||was===0)return;const k=SH.horn.sel,P=ac.pos;
  if(k==='clown'){for(const h of honkers)h.spin=1;celebrate({x:P.x,y:P.y-6,z:P.z});}
  else if(k==='fanfare'){for(let i=0;i<6;i++){const a=i/6*TAU;setTimeout(()=>{if(mode==='fly')celebrate({x:P.x+Math.cos(a)*60,y:P.y+10+Math.random()*30,z:P.z+Math.sin(a)*60});},i*140);}if(honkers.length)setTimeout(()=>toast('Hooray! The whole island cheers.',1.8),700);}
  else if(k==='whale')callWhale();};}
/* clown horn: the hop gets a full twirl */
{const uh=updHonk;updHonk=function(dt){uh(dt);if(honkT<0)return;for(const h of honkers){if(!h.spin||h.sheep!=null||!h.o)continue;const t=honkT-h.ph;if(t>0&&t<1.8)h.o.rotation.y+=t*6;}};}
/* ---- extra radio stations ---- */
const BUY_STATIONS=[
  {id:'shanty',fq:'96.3',name:'Sea Shanty Hour',desc:'Squeezebox, stomps and claps. Everyone on the boat sings along.',bpm:100,sw:.1,lp:3000,minor:false,cost:250},
  {id:'chip',fq:'107.9',name:'8-Bit Skies',desc:'Bleepy square waves and a bouncy bass, like the arcade on the pier.',bpm:124,sw:0,lp:5200,minor:false,cost:350},
  {id:'uke',fq:'90.1',name:'Ukulele Breeze',desc:'A ukulele, a little whistle and waves on the sand. Very relaxed.',bpm:88,sw:.18,lp:3400,minor:false,cost:300}];
function syncStations(){for(const S of BUY_STATIONS){const has=STATIONS.some(q=>q.id===S.id);if(SH.radio.owned.includes(S.id)&&!has)STATIONS.push(S);}
  DIAL.length=0;DIAL.push(...STATIONS.map(s=>s.id),'off');DIAL_PICS.length=0;DIAL.forEach((_,i)=>DIAL_PICS.push(dialPic(i)));updRadioBtn();}
syncStations();
{const pl=music.play.bind(music);music.play=function(st,t){const id=this.st.id;if(!['shanty','chip','uke'].includes(id))return pl(st,t);
  const ch=this.prog[this.bar%4],root=48+this.key+ch[0],iv=this.Q[ch[1]],beat=60/this.bpm,R=Math.random,maj=[0,2,4,5,7,9,11,12,14,16];const c=snd.ctx;
  const sq=(m,tt,len,v,type='square',lp=2600)=>{const o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();o.type=type;o.frequency.value=this.hz(m);f.type='lowpass';f.frequency.value=lp;
    g.gain.setValueAtTime(0,tt);g.gain.linearRampToValueAtTime(v,tt+.008);g.gain.setValueAtTime(v,tt+len*.7);g.gain.exponentialRampToValueAtTime(.0005,tt+len);o.connect(f);f.connect(g);g.connect(this.bus);o.start(tt);o.stop(tt+len+.05);};
  if(id==='shanty'){   // squeezebox chords on the off-beat, stomp on 1 and 3, claps on 2 and 4, a bouncing bass and a tune
    if(st%4===0)this.bass(root-12+(st%8?7:0),t,beat*.8,.24);if(st%4===2)iv.slice(0,3).forEach(x=>sq(root+12+x,t,beat*.4,.022,'sawtooth',1500));
    if(st===0||st===8)this.kick(t,.5);if(st===4||st===12){this.nz(t,'bandpass',1400,1.2,.14,.12);this.nz(t+.012,'bandpass',2100,1.2,.08,.1);}
    if(st%2===0&&R()<.55)sq(60+this.key+maj[(R()*8)|0],t,beat*(R()<.3?.9:.45),.04,'sawtooth',2000);}
  else if(id==='chip'){   // arpeggios, a pulse bass and noise drums
    sq(root+12+iv[st%4]+(st%8>3?12:0),t,beat*.22,.025,'square',4800);if(st%4===0)sq(root-12+(st%8?7:0),t,beat*.9,.07,'triangle',1200);
    if(st===0||st===8||st===10)this.kick(t,.35);if(st===4||st===12)this.nz(t,'highpass',2200,.7,.1,.09);if(st%2===1)this.hat(t,.018);
    if(st%4===0&&R()<.5)sq(72+this.key+maj[(R()*8)|0],t,beat*.9,.02,'square',5000);}
  else {   // ukulele strums, soft shaker, a whistled tune now and then
    if(st===0||st===6||st===8||st===12||st===14)iv.slice(0,4).forEach((x,i)=>this.pluck(root+12+x,t+i*.018,.25,.03));
    if(st===0||st===10)this.bass(root-12,t,beat*.9,.18);this.shaker(t,st%2?.012:.022);
    if(st%4===0&&R()<.35)sq(84+this.key+maj[(R()*8)|0],t,beat*(R()<.5?.6:1.4),.018,'sine',4000);}};}
/* ---- shop rows for gadgets and sounds ---- */
function gadgetsHTML(row,buy){return GADGETS.map(u=>{const lv=SH[u.id];return row(`${u.name} <span style="display:inline;font-family:var(--mono);font-size:13px;color:var(--ink2)">${'■'.repeat(lv)+'□'.repeat(u.max-lv)}</span>`,u.desc,lv>=u.max?'<button disabled style="opacity:.55">FITTED</button>':buy(`data-gad="${u.id}"`,u.cost[lv]),u.id);}).join('');}
function soundsHTML(row,buy){
  const horns=HORNS.filter(h=>h[3]>=0||SH.horn.owned.includes(h[0])).map(([id,name,desc,cost])=>{const own=SH.horn.owned.includes(id),sel=SH.horn.sel===id;return row(name+(sel?' <span style="display:inline;font-size:13px;color:#3f8f4a">FITTED</span>':''),desc,sel?'<button disabled style="opacity:.55">IN USE</button>':own?`<button data-horn="${id}">USE IT</button>`:buy(`data-horn="${id}"`,cost),'horn_'+id);}).join('');
  const st=BUY_STATIONS.map(S=>{const own=SH.radio.owned.includes(S.id);return row(`${S.fq} ${S.name}`,S.desc,own?`<button data-tune="${S.id}">TUNE IN</button>`:buy(`data-radio="${S.id}"`,S.cost),'radio');}).join('');
  return `<h3>HORNS</h3>${horns}<h3>RADIO STATIONS</h3><p style="font-size:13px;color:var(--ink2)">New stations join the dial up top, after the five you already get.</p>${st}`;}
function wireGadgetShop(s,onBack,pay,tab){const B=$('cardBody'),again=()=>shopCard(s,onBack,tab);
  B.querySelectorAll('[data-gad]').forEach(b=>b.addEventListener('click',()=>{const u=GADGETS.find(q=>q.id===b.dataset.gad),lv=SH[u.id];if(lv>=u.max||!pay(u.cost[lv]))return;SH[u.id]++;saveL();
    if(u.id==='charm'){charmLeft=1;shoe.visible=true;}if(u.id==='hover')hoverE=1;if(u.id==='cannon'){buildTargets();setTimeout(()=>toast('Gus has put up five target ranges: Ferrow, Tallpine, Applecross, the Saltpans and off Marram. They\'re on Bea\'s chart.',4),400);}buildGadgetUI();toast(`${u.name}: fitted.`,1.6);again();}));
  B.querySelectorAll('[data-horn]').forEach(b=>b.addEventListener('click',()=>{const h=HORNS.find(q=>q[0]===b.dataset.horn);if(!SH.horn.owned.includes(h[0])){if(!pay(h[3]))return;SH.horn.owned.push(h[0]);}SH.horn.sel=h[0];saveL();
    const m=mode;mode='fly';snd.honk();mode=m;again();}));
  B.querySelectorAll('[data-radio]').forEach(b=>b.addEventListener('click',()=>{const S=BUY_STATIONS.find(q=>q.id===b.dataset.radio);if(!pay(S.cost))return;SH.radio.owned.push(S.id);saveL();syncStations();setStation(S.id,true);toast(`Now playing: ${S.fq} ${S.name}`,2);again();}));
  B.querySelectorAll('[data-tune]').forEach(b=>b.addEventListener('click',()=>{setStation(b.dataset.tune,true);toast('Tuned in.',1.2);}));}
setTimeout(buildGadgetUI,0);
{const u=updSwitchesFx;updSwitchesFx=function(dt){u(dt);updGadgets(dt);};}
/* shop icons for the new things: 16px pixel pictures like the rest of the counter */
{const I='#241c2e',draw=(k,fn)=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d'),P=(col,a,b,w=1,h=1)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};
    const disc=(cx,cy,r,col)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.6)P(col,cx+i,cy+j);};fn(P,disc);PART_IMG[k]=c.toDataURL();};
  // Albatross: twin booms and two engines, from above
  draw('boom',(P)=>{P(I,0,5,16,3);P('#f3e7cf',1,6,14,1);P(I,6,2,4,11);P('#f3e7cf',7,3,2,9);P('#d2493c',7,3,2,1);for(const x of [3,12]){P(I,x-1,4,3,11);P('#f3e7cf',x,5,1,9);P('#d2493c',x,14,1,1);P('#8a9098',x-1,3,3,1);}P(I,2,13,12,2);P('#f3e7cf',3,13,10,1);});
  // Grand Clipper: a flying boat side on, on the water
  draw('clipper',(P)=>{P('#4a90b8',0,14,16,2);P(I,1,7,14,6);P('#f3e7cf',2,8,12,2);P('#d2493c',2,10,12,2);P(I,13,4,3,4);P('#d2493c',14,5,1,3);P(I,3,5,9,2);P('#f3e7cf',4,5,7,1);for(const x of [4,6,9])P('#7fb8e8',x,8,1,1);P(I,0,9,2,2);P('#8a9098',4,4,2,1);P('#8a9098',8,4,2,1);});
  // soft-touch gear: a spring strut and a wheel
  draw('gear',(P,d)=>{P(I,7,0,3,4);for(let k=0;k<4;k++){P(I,5,4+k*2,7,1);P('#c8ccd2',6,4+k*2,5,1);}P(I,7,12,3,1);d(8,13,2,I);P('#5a6068',8,13,1,1);P('#3f8f4a',12,2,3,3);P('#ffffff',13,3,1,1);});
  // lucky horseshoe
  draw('charm',(P)=>{for(const [x,y] of [[3,3],[3,4],[3,5],[3,6],[3,7],[3,8],[4,9],[4,10],[5,11],[6,12],[7,12],[8,12],[9,12],[10,11],[11,10],[11,9],[12,8],[12,7],[12,6],[12,5],[12,4],[12,3]]){P(I,x-1,y-1,3,3);}
    for(const [x,y] of [[3,3],[3,5],[3,7],[4,9],[5,11],[7,12],[9,12],[10,11],[11,9],[12,7],[12,5],[12,3]])P('#c8ccd2',x,y,1,2);for(const [x,y] of [[2,5],[2,8],[13,5],[13,8]])P(I,x,y);P('#ffd36b',7,4,2,2);P('#fff2b0',7,4,1,1);});
  // paint cannon: a splat
  draw('cannon',(P,d)=>{d(8,9,5,I);d(8,9,4,'#ff4f8a');P(I,1,3,3,3);P('#ffd23a',2,4,1,1);P(I,12,2,3,3);P('#3ac8f0',13,3,1,1);P(I,13,12,3,3);P('#7ae05a',14,13,1,1);P('#ffb0c8',6,7,2,2);});
  // hover fans: a ducted fan from above
  draw('hover',(P,d)=>{d(8,8,7,I);d(8,8,6,'#8a9098');d(8,8,4,'#3a3440');P('#c8ccd2',8,4,1,9);P('#c8ccd2',4,8,9,1);d(8,8,1,'#6fe08a');});
  // horns
  draw('horn_air',(P)=>{P(I,1,5,4,6);P('#c8904a',2,6,2,4);P(I,5,4,10,8);P('#e8b868',6,5,8,6);P('#fff2b0',6,5,8,1);P(I,14,3,2,10);});
  draw('horn_clown',(P,d)=>{d(4,8,3,I);d(4,8,2,'#d2493c');P(I,7,7,4,3);P('#e8b868',8,8,2,1);P(I,10,5,5,7);P('#ffd36b',11,6,3,5);P('#fff2b0',11,6,1,5);});
  draw('horn_fanfare',(P)=>{P(I,0,7,9,3);P('#ffd36b',1,8,7,1);P(I,8,4,7,9);P('#e8b868',9,5,5,7);P('#fff2b0',9,5,1,7);P('#d2493c',3,10,3,4);P('#ffd36b',4,10,1,4);});
  draw('horn_whale',(P)=>{P('#4a90b8',0,12,16,4);P(I,2,7,11,6);P('#3a4a5a',3,8,9,4);P('#5a6a7a',3,8,6,1);P(I,12,5,3,4);P('#3a4a5a',13,6,1,2);P('#ffffff',5,9,1,1);P('#cfe6ee',6,2,1,4);P('#cfe6ee',4,3,1,2);P('#cfe6ee',8,3,1,2);});
  // radio
  draw('radio',(P)=>{P(I,1,4,14,10);P('#8a5a34',2,5,12,8);P('#e8dcc0',3,6,6,3);P('#d2493c',5,6,1,3);P(I,11,6,2,2);P(I,11,10,2,2);P('#6fe08a',4,11,2,1);P(I,10,1,1,3);P('#c8ccd2',11,0,1,1);});}

setTimeout(buildTargets,0);
/* ---- the horseshoe hangs in the cabin once you own it, top right of the windshield, swinging with the turns.
   Gold while it's ready; dull grey once it has saved you, until you land. ---- */
const shoe=(()=>{const g=new THREE.Group(),it=[],gold=0xe0b24a,K=0x241c2a;
  const arc=new THREE.TorusGeometry(.032,.009,6,18,Math.PI*1.62).rotateZ(Math.PI/2+Math.PI*.19);it.push({geo:arc,m:M([0,-.105,0]),color:gold});
  for(let k=0;k<6;k++){const a=Math.PI/2+Math.PI*.19+Math.PI*1.62*(k+.5)/6;it.push({geo:BOX(.006,.006,.022),m:M([Math.cos(a)*.032,-.105+Math.sin(a)*.032,0]),color:K});}
  for(const sx of [-1,1]){const tx=sx*.03,ty=-.105+.02;it.push({geo:BOX(.003,.11,.003),m:M([tx*.5,(ty+0)/2,0],[0,0,-sx*.27]),color:0xd2493c});}
  it.push({geo:new THREE.SphereGeometry(.009,8,6),m:M([0,0,0]),color:0xd2493c},{geo:BOX(.02,.01,.004),m:M([0,-.012,.004],[0,0,.5]),color:0xd2493c});
  const m=new THREE.Mesh(merge(it),new THREE.MeshBasicMaterial({vertexColors:true}));m.scale.setScalar(1.35);g.add(m);g.position.set(.3,.25,-.6);g.visible=!!SH.charm;COCK.add(g);g.userData.m=m;return g;})();
let shoeA=0,shoeV=0,shoeB=0,shoeBV=0,shoeLast=-1;
anims.push(t=>{const dt=shoeLast<0?0:clamp(t-shoeLast,0,.1);shoeLast=t;shoe.visible=!!SH.charm;if(!shoe.visible||!COCK.visible)return;
  const drive=-(ac.w?ac.w.z:0)*6+(ac.bst||0)*.0,driveB=(ac.w?ac.w.x:0)*4;
  shoeV+=(-14*shoeA-1.6*shoeV+drive)*dt;shoeA+=shoeV*dt;shoeBV+=(-14*shoeB-1.6*shoeBV+driveB)*dt;shoeB+=shoeBV*dt;
  shoe.rotation.set(clamp(shoeB,-.6,.6)+Math.sin(t*1.1)*.03,0,clamp(shoeA,-.8,.8)+Math.sin(t*.7)*.04);
  shoe.userData.m.material.color.setHex(charmLeft>0||simT<charmGrace?0xffffff:0x707070);});
/* the whale-song horn calls the nearest whale over to you: it swims up to open water just ahead (a dark shape under
   ten-odd seconds ahead of you, blows a tall spout you can see from afar, then breaches in front of you. You're told which way to look. */
function callWhale(){const P=ac.pos,W=window.WHALES||[];if(!W.length)return;axes();const hd=Math.atan2(_f.x,_f.z);let spot=null;
  const spd=Math.hypot(ac.vel.x,ac.vel.z),d0=clamp(spd*12,600,1400);
  find:for(const d of [d0,d0*1.25,d0*.8,d0*1.6,2000])for(const off of [0,.5,-.5,1,-1,1.6,-1.6]){const a=hd+off,x=P.x+Math.sin(a)*d,z=P.z+Math.cos(a)*d;
    if([0,1,2,3,4,5].every(k=>groundH(x+Math.cos(k)*50,z+Math.sin(k)*50)<-6)){spot={x,z};break find;}}
  for(const e of SCARE)if(e.kind!=='flock'&&Math.hypot(e.x-P.x,e.z-P.z)<2500)e.at=animNow+.8+Math.random()*.5;
  if(!spot){setTimeout(()=>toast('Somewhere far out, a whale answers.\nFly out over deep, open water and try again.',3),1200);return;}
  const w=W.reduce((a,b)=>Math.hypot(b.px-P.x,b.pz-P.z)<Math.hypot(a.px-P.x,a.pz-P.z)?b:a);
  w.bx=spot.x-Math.cos(w.q)*180;w.bz=spot.z-Math.sin(w.q)*180;w.breach=animNow+2.5;
  setTimeout(()=>{if(mode==='fly')toast(`A whale answers! Look ${dirWord(spot.x,spot.z)}.`,3);},1200);goal('whale',true);}
