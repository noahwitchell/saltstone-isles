/* ---------- spoiling your co-pilot: hats, treats and a scratch behind the ears ----------
   Gus keeps a tin of treats and a box of silly hats behind the counter. Hats sit on your companion's head in both
   views; treats are fed with the bone button up top. In the cockpit, tap your companion to give them a pat. */
if(SH.treats==null)SH.treats=0;if(!SH.hat)SH.hat={owned:['none'],sel:'none'};if(!log.petLove)log.petLove={pats:0,treats:0};
const PET_TREAT={dog:'biscuit',cat:'sardine',frog:'cricket',bird:'seed cake',axolotl:'bloodworm',bunny:'carrot'};
const treatName=()=>PET_TREAT[settings.pet.sp]||'treat';
const HATS=[['none','No hat',0],['party','Party hat',40],['beanie','Bobble beanie',50],['aviator','Flying cap and goggles',90],['flower','Flower crown',60],
  ['tophat','Top hat',80],['pirate','Pirate hat',100],['crown','Little gold crown',180]];
/* hats are built for a 0.34-wide head with its top at y=0, front toward -z; applyHat scales and seats them */
function hatParts(id){const C=(rt,rb,h,p,c,r,n=14)=>({geo:new THREE.CylinderGeometry(rt,rb,h,n),m:M(p,r||[0,0,0]),color:c}),S=(p,s,c)=>({geo:_SG,m:M(p,[0,0,0],s),color:c});
  const dome=(r,c,y=0)=>({geo:new THREE.SphereGeometry(r,14,8,0,TAU,0,Math.PI/2),m:M([0,y,0],[0,0,0],[1,.85,1.05]),color:c});
  if(id==='party')return [C(0,.075,.2,[0,.1,0],0xf06a9a,0,12),C(.052,.06,.03,[0,.06,0],0xffe070,0,12),C(.026,.034,.03,[0,.135,0],0x6ac8f0,0,12),S([0,.21,0],[.028,.028,.028],0xffe070)];
  if(id==='beanie')return [dome(.15,0xd2493c,-.02),{geo:new THREE.TorusGeometry(.145,.03,8,20).rotateX(Math.PI/2),m:M([0,-.005,0]),color:0xf4f0e6},S([0,.13,0],[.045,.045,.045],0xf4f0e6)];
  if(id==='aviator')return [dome(.158,0x7a4a2a,-.03),S([0,-.02,.0],[.16,.02,.16],0x5e3622),...[-1,1].flatMap(e=>[{geo:new THREE.TorusGeometry(.04,.014,6,14),m:M([e*.055,.035,-.135],[.35,0,0]),color:0xc8c2cc},S([e*.055,.035,-.138],[.032,.032,.01],0x9ad8f0)]),
    {geo:BOX(.03,.012,.02),m:M([0,.035,-.15]),color:0xc8c2cc},...[-1,1].map(e=>({geo:BOX(.025,.09,.05),m:M([e*.15,-.06,0]),color:0x7a4a2a}))];
  if(id==='flower'){const out=[{geo:new THREE.TorusGeometry(.14,.016,6,22).rotateX(Math.PI/2),m:M([0,0,0]),color:0x4f9a44}];const fc=[0xf06a9a,0xffe070,0xf4f0e6,0xb88af0,0xff9a4a,0x6ac8f0];
    for(let k=0;k<7;k++){const a=k/7*TAU;out.push(S([Math.cos(a)*.14,.012,Math.sin(a)*.14],[.034,.022,.034],fc[k%6]),S([Math.cos(a)*.14,.03,Math.sin(a)*.14],[.012,.012,.012],0xffd36b));}return out;}
  if(id==='tophat')return [C(.16,.16,.014,[0,.005,0],0x241c2a,0,18),C(.09,.095,.17,[0,.09,0],0x2e2834,0,16),C(.097,.097,.03,[0,.03,0],0xd2493c,0,16)];
  if(id==='pirate')return [{geo:new THREE.CylinderGeometry(.19,.19,.02,3),m:M([0,.01,.02],[0,Math.PI,0]),color:0x241c2a},dome(.12,0x2e2834,0),...[0,1,2].map(k=>{const a=k/3*TAU+Math.PI/2;return {geo:BOX(.16,.07,.02),m:M([Math.cos(a)*.11,.04,Math.sin(a)*.11+.02],[0,-a+Math.PI/2,0]),color:0x241c2a};}),
    S([0,.07,-.12],[.026,.024,.01],0xf4f0e6),{geo:BOX(.05,.008,.01),m:M([0,.045,-.122],[0,0,.6]),color:0xf4f0e6},{geo:BOX(.05,.008,.01),m:M([0,.045,-.122],[0,0,-.6]),color:0xf4f0e6}];
  if(id==='crown'){const out=[C(.1,.1,.06,[0,.03,0],0xf1c84a,0,16),C(.104,.104,.014,[0,.005,0],0xd8a43a,0,16)];for(let k=0;k<6;k++){const a=k/6*TAU;out.push(C(0,.022,.06,[Math.cos(a)*.092,.085,Math.sin(a)*.092],0xf1c84a,0,6));}
    out.push(S([0,.04,-.1],[.018,.018,.01],0xd2493c),S([.07,.04,-.07],[.013,.013,.008],0x3f8fd0),S([-.07,.04,-.07],[.013,.013,.008],0x4f9a44));return out;}
  return SPECK;}
const petHat=(()=>{const m=new THREE.Mesh(merge(SPECK),litify(toon({},false)));dog.g.add(m);return m;})();
/* seat the hat on the crown of the head: find the head's highest points and how wide it is */
function applyHat(){const id=SH.hat.sel||'none',geo=dog.g.children[0].geometry;petHat.geometry.dispose();petHat.geometry=merge(hatParts(id));petHat.visible=id!=='none';if(!petHat.visible)return;
  const P=geo.attributes.position,bb=new THREE.Box3().setFromBufferAttribute(P);let zs=0,n=0;
  for(let i=0;i<P.count;i++)if(P.getY(i)>bb.max.y-.02){zs+=P.getZ(i);n++;}
  const w=(bb.max.x-bb.min.x)/.34,sp=settings.pet.sp;petHat.scale.setScalar(clamp(w,.6,1.4)*1.55);
  petHat.position.set(0,bb.max.y-.035*w,n?zs/n:0);petHat.rotation.set(sp==='bird'?-.15:0,0,id==='party'?.25:0);}
{const ap=applyPet;applyPet=function(){ap();applyHat();};}
applyHat();
/* little hearts float up from a spot on screen */
function hearts(x,y,n=5,ch='♥'){const ov=document.body;for(let i=0;i<n;i++){const h=document.createElement('div');h.className='heart';h.textContent=ch;
  h.style.left=(x+(Math.random()-.5)*50)+'px';h.style.top=(y+(Math.random()-.5)*20)+'px';h.style.animationDelay=(i*.09)+'s';h.style.color=['#ff6a8a','#ff8ab0','#ffb0c8'][i%3];ov.appendChild(h);setTimeout(()=>h.remove(),1700+i*90);}}
/* where your companion's head is on screen, in page pixels */
const _petV=new V3();
function petScreen(){dog.g.getWorldPosition(_petV);_petV.project(camera);return {x:(_petV.x+1)/2*VW(),y:(1-_petV.y)/2*VH(),on:_petV.z<1};}
const PAT_LINES=[n=>`${n} leans right into it.`,n=>`Good ${n}.`,n=>`${n} looks very pleased with life.`,n=>`${n} does a happy little wriggle.`,n=>`Best co-pilot on the chain, ${n}.`];
function patPet(x,y){dog.love=1.4;log.petLove.pats++;saveL();hearts(x,y,4);snd.petCall();
  if(log.petLove.pats===1||Math.random()<.35)toast(PAT_LINES[Math.floor(Math.random()*PAT_LINES.length)](petName()),1.6);}
function feedPet(){if(SH.treats<=0){toast(`Out of ${treatName()}s. Gus sells them at Harbor Field.`,2);return;}
  SH.treats--;log.petLove.treats++;saveL();updTreatUI();dog.munch=2.2;dog.love=2.2;snd.petCall();
  const p=camMode==='cockpit'&&dog.root.visible?petScreen():{x:VW()*.82,y:VH()*.7};hearts(p.x,p.y-20,6);
  toast(`${petName()} gobbles the ${treatName()}.${SH.treats?` ${SH.treats} left.`:` That was the last one.`}`,2);}
/* tap (no drag) on your companion in the cockpit = a pat. The stick still gets the touch; a tap barely moves it */
{let t0=0,p0=null;
  stickEl.addEventListener('pointerdown',e=>{t0=performance.now();p0=ptL(e);},true);
  stickEl.addEventListener('pointerup',e=>{if(!p0||camMode!=='cockpit'||mode!=='fly'||!dog.root.visible)return;const P=ptL(e);
    if(performance.now()-t0>350||Math.hypot(P.x-p0.x,P.y-p0.y)>12){p0=null;return;}
    const s=petScreen();if(s.on&&Math.hypot(P.x-s.x,P.y-s.y)<VH()*.2)patPet(P.x,P.y);p0=null;},true);}
/* the treat button sits beside the clue button and shows how many are left */
function updTreatUI(){let b=$('treatBtn');if(!b){const d=$('dogBtn');if(!d)return;b=document.createElement('button');b.id='treatBtn';b.addEventListener('click',e=>{e.stopPropagation();snd.click();feedPet();});d.after(b);}
  b.hidden=SH.treats<=0;b.innerHTML=`<img src="${TREAT_IMG}" alt=""><span>${SH.treats}</span>`;b.setAttribute('aria-label',`Give ${petName()} a ${treatName()} (${SH.treats} left)`);}
const TREAT_IMG=(()=>{const c=document.createElement('canvas');c.width=c.height=12;const x=c.getContext('2d'),P=(col,a,b,w=1,h=1)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};
  P('#241c2e',1,3,3,3);P('#241c2e',8,3,3,3);P('#241c2e',1,6,3,3);P('#241c2e',8,6,3,3);P('#241c2e',3,4,6,4);P('#f4ead6',2,4,1,1);P('#f4ead6',9,4,1,1);P('#f4ead6',2,7,1,1);P('#f4ead6',9,7,1,1);P('#f4ead6',3,5,6,2);P('#d8c8a8',3,6,6,1);return c.toDataURL();})();
{const st=document.createElement('style');st.textContent=`#treatBtn{pointer-events:auto;padding:3px 6px;line-height:1;background:#fff0c4;box-shadow:inset -2px -2px 0 #b8902e, 0 2px 0 #0007;display:flex;align-items:center;gap:3px;font-family:var(--mono);font-size:15px}
#treatBtn img{width:22px;height:22px;image-rendering:pixelated}#treatBtn[hidden]{display:none}
.heart{position:fixed;z-index:27;pointer-events:none;font-size:26px;text-shadow:2px 2px 0 #241c2e;animation:heartUp 1.5s ease-out forwards;opacity:0}
@keyframes heartUp{0%{opacity:0;transform:translateY(0) scale(.6)}15%{opacity:1;transform:translateY(-10px) scale(1.1)}100%{opacity:0;transform:translateY(-90px) scale(.9)}}`;document.head.appendChild(st);}
setTimeout(updTreatUI,0);
/* the companion corner of Gus's counter */
function petShopHTML(){const n=petName();
  const hats=HATS.filter(h=>h[2]>=0||SH.hat.owned.includes(h[0])).map(([id,name,cost])=>{const own=SH.hat.owned.includes(id),sel=SH.hat.sel===id;
    return `<button data-hat="${id}" style="min-width:96px;padding:6px 8px;font-size:13px;${sel?'outline:3px solid #241c2e;outline-offset:1px;':''}${!own&&log.coins<cost?'opacity:.5;':''}">${name}${own?'':' · '+cost}</button>`;}).join('');
  return `<h3>FOR ${n.toUpperCase()}</h3><div class="tog"><img src="${TREAT_IMG}" alt="" style="width:44px;height:44px;image-rendering:pixelated;flex:none;background:#fff8ec;border:2px solid #241c2e;border-radius:4px;padding:2px"><div style="flex:1"><b>Tin of ${treatName()}s <span style="display:inline;font-family:var(--mono);font-size:13px;color:var(--ink2)">YOU HAVE ${SH.treats}</span></b><span>Five ${treatName()}s. Tap the tin button up top to give ${n} one. Tap ${n} in the cockpit for a pat.</span></div><button data-treats ${log.coins<25?'disabled style="opacity:.45"':''}>BUY 5 · ${coinTag(25)}</button></div>
    <div class="sub" style="margin-top:6px">HATS · ${n.toUpperCase()} WEARS IT IN BOTH VIEWS</div><div class="btns">${hats}</div>`;}
function wirePetShop(s,onBack,pay){const B=$('cardBody');
  const t=B.querySelector('[data-treats]');if(t)t.addEventListener('click',()=>{if(!pay(25))return;SH.treats+=5;saveL();updTreatUI();toast(`Five ${treatName()}s for ${petName()}.`,1.6);shopCard(s,onBack,'pet');});
  B.querySelectorAll('[data-hat]').forEach(b=>b.addEventListener('click',()=>{const h=HATS.find(q=>q[0]===b.dataset.hat);if(!SH.hat.owned.includes(h[0])){if(!pay(h[2]))return;SH.hat.owned.push(h[0]);}
    SH.hat.sel=h[0];saveL();applyHat();snd.click();shopCard(s,onBack,'pet');}));}
/* owned hats can be swapped in the Hangar too */
function hatRow(){if(SH.hat.owned.length<2)return '';return `<div class="btns" style="margin:4px 0">${HATS.filter(h=>SH.hat.owned.includes(h[0])).map(([id,name])=>`<button data-phat="${id}" style="min-width:44px;padding:6px 10px;font-size:14px;${SH.hat.sel===id?'outline:3px solid #241c2e;outline-offset:1px;':''}">${name}</button>`).join('')}</div>`;}
/* the happy wriggle after a pat, and the munch after a treat, on top of the usual animation (both views) */
{const u=updDog;updDog=function(dt,t){u(dt,t);if(!dog.root.visible)return;
  if(dog.munch>0){dog.munch-=dt;dog.g.rotation.x+=.18+Math.abs(Math.sin(t*16))*.22;}
  if(dog.love>0){dog.love-=dt;const k=Math.min(1,dog.love);dog.g.rotation.z+=Math.sin(t*9)*.2*k;dog.g.rotation.x-=.1*k;dog.tail.rotation.y=Math.sin(t*24)*.95;dog.eL.rotation.z-=.3*k;dog.eR.rotation.z+=.3*k;}};}
