/* ---------- clubs: three islanders who love something about flying out here, met on the first mail days ----------
   Tomas (Gull Point) runs the Arch Society: fly through the gaps in the rocks. Hank (Tallpine) keeps the ridge crew's
   stunt board: loops and barrel rolls. Ada (Tallpine) keeps a spotter's card: the wildlife of the crossings.
   Land at their field and report in: each milestone earns a prize you can't buy at Gus's. */
if(!log.clubs)log.clubs={};if(!log.spotted)log.spotted={};if(log.tricks==null)log.tricks=0;
/* the prizes that can only be won */
HATS.push(['sailor','Sailor\'s cap',-1],['stunt','Stunt helmet',-1],['ranger','Ranger hat',-1]);
PAINTS.push(['granite','Arch Society',0x8e8a8c,0x3fbfae,-1],['daredevil','Daredevil',0xf4f0e6,0xd81f3a,-1],['osprey','Osprey',0xf2ede2,0x5a3a26,-1]);
SMOKES.push(['rainbow','Rainbow',[1,1,1],-1]);
HORNS.push(['fog','Lighthouse foghorn','The great deep BEEE-OHHH of Gull Point light. Every bird for a mile takes off.',-1]);
{const hp=hatParts;hatParts=function(id){const C=(rt,rb,h,p,c,r,n=14)=>({geo:new THREE.CylinderGeometry(rt,rb,h,n),m:M(p,r||[0,0,0]),color:c}),S=(p,s,c)=>({geo:_SG,m:M(p,[0,0,0],s),color:c});
  const dome=(r,c,y=0,sy=.85)=>({geo:new THREE.SphereGeometry(r,14,8,0,TAU,0,Math.PI/2),m:M([0,y,0],[0,0,0],[1,sy,1.05]),color:c});
  if(id==='sailor')return [C(.15,.15,.05,[0,.02,0],0xf8f6f0,0,18),C(.152,.152,.022,[0,.012,0],0x23305a,0,18),{geo:new THREE.SphereGeometry(.15,16,6,0,TAU,0,Math.PI/2),m:M([0,.044,0],[0,0,0],[1,.32,1]),color:0xf8f6f0},
    {geo:BOX(.16,.012,.07),m:M([0,.004,-.16],[-.15,0,0]),color:0x161420},S([0,.025,-.152],[.02,.02,.008],0xf1c84a)];
  if(id==='stunt')return [dome(.165,0xd81f3a,-.03,.95),{geo:BOX(.05,.02,.34),m:M([0,.125,0]),color:0xf8f6f0},{geo:new THREE.TorusGeometry(.165,.012,6,22,Math.PI).rotateY(Math.PI/2),m:M([0,-.03,0]),color:0xf8f6f0},
    {geo:BOX(.2,.055,.03),m:M([0,.03,-.155],[-.2,0,0]),color:0x3a5a7a},...[-1,1].map(e=>S([e*.158,.05,0],[.01,.03,.03],0xf1c84a))];
  if(id==='ranger')return [C(.25,.25,.014,[0,.008,0],0xb89a62,0,22),C(.095,.12,.12,[0,.07,0],0xc4a670,0,14),C(.122,.122,.026,[0,.026,0],0x6a4a2a,0,14),{geo:BOX(.03,.03,.2),m:M([0,.13,0]),color:0xa88a52}];
  return hp(id);};}
const CLUBS={
  gaps:{host:'tomas',name:'The Arch Society',unit:'gaps flown',count:()=>Object.keys(log.gates).length,
    intro:"Before you go: I'm secretary of the Arch Society. Membership, one. Every arch, gap and squeeze in these islands is on my list, and there are a lot of them. Fly through them and come tell me about it. I've got prizes in a box under the stairs.",
    how:'Fly through gaps in the rocks: arches, stacks, sea formations. New ones show as cyan diamonds on Bea\'s chart.',
    tiers:[{n:3,prize:'hat:sailor',coins:100,say:"Three! You're a proper member now. Here, a sailor's cap for your co-pilot. It was my father's, the small one."},
      {n:10,prize:'horn:fog',coins:250,say:"Ten gaps. I've wired a copy of the Gull Point foghorn into a horn for your plane. Give it a blast and watch the gulls go."},
      {n:20,prize:'paint:granite',coins:500,say:"Twenty! I've had Gus mix you the Society colors: granite and sea glass. Nobody else gets those. Nobody else is in the Society."}]},
  tricks:{host:'hank',name:'The Ridge Crew Stunt Board',unit:'stunts',count:()=>log.tricks,
    intro:"Hey, pilot. The crew's got a chalkboard in the cookhouse. Every loop and barrel roll we see over the ridge goes on it. Do some flying worth watching and come back for your prize. Get high first, mind.",
    how:'Loops and barrel rolls, anywhere. Use an updraft to get high first.',
    tiers:[{n:5,prize:'hat:stunt',coins:100,say:"Five on the board! The crew chipped in for a stunt helmet for your co-pilot. Red, like it should be."},
      {n:15,prize:'smoke:rainbow',coins:250,say:"Fifteen! I rigged rainbow smoke in the shed. Switch your smoke on and paint the sky."},
      {n:30,prize:'paint:daredevil',coins:500,say:"Thirty stunts. You're a legend in the cookhouse. Gus has the Daredevil paint job ready for you: white and racing red."}]},
  spot:{host:'ada',name:'Ada\'s Spotter\'s Card',unit:'kinds of wildlife spotted',count:()=>Object.keys(log.spotted).length,
    intro:"One more thing. From up there you'll see more wildlife than I do all year. Here's a spotter's card: gulls, puffins, seals, geese, gannets, dolphins and whales. Tick them off and bring it back. I'll make it worth your while.",
    how:'Buzz a flock of gulls, fly low past Puffin Rock and Seal Skerries, fly alongside a V of geese, watch a gannet dive, fly low over open water for dolphins, and blow a whale-song horn for whales.',
    tiers:[{n:2,prize:'hat:ranger',coins:100,say:"Two already! A ranger hat for your co-pilot. Now you're both official."},
      {n:4,prize:'knick:owl',coins:250,say:"Four kinds! I carved you an owl for your dashboard. Don't tell the real ones."},
      {n:7,prize:'paint:osprey',coins:600,say:"The whole card! Gus is painting your plane like an osprey, brown and white. Fly proud."}]},
};
const SPECIES={gulls:'gulls',puffins:'puffins',seals:'seals',geese:'geese',gannet:'a gannet diving',dolphins:'dolphins',whale:'a whale'};
DAYS[0].items[0].club='gaps';DAYS[1].items[1].club='tricks';DAYS[2].items[1].club='spot';
const prizeName=p=>{const [k,id]=p.split(':');if(k==='hat')return 'a '+HATS.find(h=>h[0]===id)[1].toLowerCase()+' for '+petName();if(k==='paint')return 'the '+PAINTS.find(q=>q[0]===id)[1]+' paint job';
  if(k==='smoke')return 'rainbow smoke';if(k==='horn')return 'the lighthouse foghorn';if(k==='knick')return 'a carved owl for the dashboard';return p;};
function givePrize(p){const [k,id]=p.split(':');
  if(k==='hat'){if(!SH.hat.owned.includes(id))SH.hat.owned.push(id);SH.hat.sel=id;applyHat();}
  else if(k==='paint'){if(!SH.paint.owned.includes(id))SH.paint.owned.push(id);SH.paint.sel=id;applyUpgrades();}
  else if(k==='smoke'){if(!SH.smoke.owned.includes(id))SH.smoke.owned.push(id);SH.smoke.sel=id;applyUpgrades();}
  else if(k==='horn'){if(!SH.horn.owned.includes(id))SH.horn.owned.push(id);SH.horn.sel=id;}
  else if(k==='knick'){if(!SH.knick.owned.includes(id))SH.knick.owned.push(id);if(!SH.knick.on.includes(id))SH.knick.on.push(id);}saveL();}
const clubOf=k=>log.clubs[k]||(log.clubs[k]={joined:0,got:0,told:0});
const ready=k=>{const C=CLUBS[k],c=clubOf(k),n=C.count();return C.tiers.filter((t,i)=>i>=c.got&&n>=t.n).length;};
const firstName=id=>CHARS[id].name.split(' ')[0];
function clubIntro(k,next){const C=CLUBS[k],c=clubOf(k),h=CHARS[C.host];c.joined=1;saveL();
  showCard(`<div class="who"><img src="${portrait(C.host)}" alt=""><div><b>${h.name}</b><span>${C.name.toUpperCase()}</span></div></div><p class="say">“${C.intro}”</p>${clubTable(k)}<p style="font-size:14px">${C.how}</p>`,[['I\'m in',next,true]]);}
function clubTable(k){const C=CLUBS[k],c=clubOf(k),n=C.count();
  return `<div class="sub">${n} ${C.unit.toUpperCase()}</div>`+C.tiers.map((t,i)=>`<div class="tog" style="padding:4px 0"><div style="flex:1"><b>${i<c.got?'✓ ':''}${t.n} ${C.unit.split(' ')[0]}</b><span>${i<c.got?prizeName(t.prize):'Prize: '+(i===c.got?prizeName(t.prize):'a surprise')} · ${coinTag(t.coins)}</span></div></div>`).join('')+
    (k==='spot'?`<p style="font-size:13px;color:var(--ink2)">SPOTTED: ${Object.keys(SPECIES).map(s=>log.spotted[s]?'<b>'+s+'</b>':'<span style="opacity:.5">'+s+'</span>').join(' · ')}</p>`:'');}
/* reporting in: hand over every prize you've earned since last time, one card each */
function clubCard(k,back){const C=CLUBS[k],c=clubOf(k),h=CHARS[C.host],who=`<div class="who"><img src="${portrait(C.host)}" alt=""><div><b>${h.name}</b><span>${C.name.toUpperCase()}</span></div></div>`;
  if(!c.joined){clubIntro(k,()=>clubCard(k,back));return;}
  if(ready(k)){const t=C.tiers[c.got];c.got++;c.told=0;givePrize(t.prize);addCoins(t.coins);stamp(1);saveL();snd.beep(1320);setTimeout(()=>snd.beep(1760),120);
    showCard(`${who}<p class="say">“${t.say}”</p><div class="got">PRIZE: ${prizeName(t.prize).toUpperCase()} · +${t.coins} COINS · +1 STAMP</div>`,[[ready(k)?'And there\'s more':'Thanks!',()=>clubCard(k,back),true]]);return;}
  const nx=C.tiers[c.got],n=C.count();
  const say=nx?`${n} so far. ${nx.n-n} more and there's something in it for you.`:`You've done the lot. ${n} ${C.unit}! I'm putting your name on the wall.`;
  showCard(`${who}<p class="say">“${say}”</p>${clubTable(k)}<p style="font-size:14px">${C.how}</p>`,[['Back',back,true]]);}
function clubBtns(s,back){const out=[];for(const k in CLUBS){const C=CLUBS[k],c=clubOf(k);if(CHARS[C.host].home!==s.id)continue;
  const r=ready(k);out.push([`${r?'★ ':''}Report to ${firstName(C.host)}${r?' (prize!)':''}`,()=>clubCard(k,back)]);}return out;}
/* the new trick and spotting counters, and a nudge in flight when a prize is waiting */
{const st=stunt;stunt=function(k){const cd=TR.cd;st(k);if(TR.cd===1&&!(cd>0&&k==='roll')){log.tricks++;saveL();}};}
function spotSeen(id){if(log.spotted[id]||mode!=='fly')return;log.spotted[id]=Date.now();saveL();if(clubOf('spot').joined)toast(`Spotter's card: ${SPECIES[id]}! (${Object.keys(log.spotted).length} of 7)`,2.2);}
let clubT=0;anims.push(t=>{if(mode!=='fly'||t<clubT)return;clubT=t+1.5;const P=ac.pos;
  if(log.goals.dolphins)spotSeen('dolphins');if(log.goals.geese)spotSeen('geese');if(log.goals.whale)spotSeen('whale');
  for(const [id,isl] of [['seals','seals'],['puffins','puffin']]){const I=ISLES[isl];if(I&&!log.spotted[id]&&P.y<160&&Math.hypot(P.x-I.x,P.z-I.z)<(I.r||400)+250)spotSeen(id);}
  for(const k in CLUBS){const c=clubOf(k);if(!c.joined||c.told)continue;if(ready(k)){c.told=1;saveL();const C=CLUBS[k];toast(`${C.count()} ${C.unit}! Land at ${stripById(CHARS[C.host].home).name} and tell ${firstName(C.host)}.`,3);}}});
/* rainbow smoke cycles through the colors */
anims.push(t=>{if(SH.smoke.sel==='rainbow')smokeMat.uniforms.uSmokeC.value.setHSL((t*.12)%1,.8,.72);});
/* the foghorn: a deep two-note diaphone, and every bird near you takes off */
{const sh=snd.honk;snd.honk=function(){if(SH.horn.sel!=='fog'||!this.ctx||!settings.sound)return sh.call(this);const c=this.ctx,t0=c.currentTime+.01;
  for(const [d,f,l] of [[0,92,1.3],[1.25,70,1.6]])for(const [type,mul,vol] of [['sawtooth',1,.16],['square',2,.05],['sine',.5,.2]]){const o=c.createOscillator(),g=c.createGain(),fl=c.createBiquadFilter();o.type=type;o.frequency.setValueAtTime(f*mul*1.04,t0+d);o.frequency.exponentialRampToValueAtTime(f*mul,t0+d+.25);
    fl.type='lowpass';fl.frequency.value=520;g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(vol,t0+d+.12);g.gain.setValueAtTime(vol,t0+d+l*.8);g.gain.exponentialRampToValueAtTime(.001,t0+d+l);o.connect(fl);fl.connect(g);g.connect(this.master);o.start(t0+d);o.stop(t0+d+l+.05);}};}
{const hk=honk;honk=function(){const was=honkT;hk();if(honkT!==0||was===0||SH.horn.sel!=='fog')return;const P=ac.pos;for(const e of SCARE)if(e.kind==='flock'&&Math.hypot(e.x-P.x,e.z-P.z)<1800)e.at=animNow+Math.random()*.6;};}
/* pilots already past the first three days never get the intros in the mail: tell them once where to find the clubs */
if(!log.clubNews&&(log.mail.day>3)&&!Object.values(log.clubs).some(c=>c.joined)){log.clubNews=1;setTimeout(()=>{saveL();toast('News on the islands: Tomas (Gull Point), Hank and Ada (Tallpine) have started clubs, with prizes.\nLand at their fields and tap REPORT to join.',5);},9000);}
