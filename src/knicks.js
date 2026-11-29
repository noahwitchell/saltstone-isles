/* ---------- cabin knickknacks: little things for the dashboard, bought from Gus's CABIN tab ----------
   They sit on the glare shield (or hang from the windshield brace) in the cockpit view and react to how you fly:
   the hula dancer sways through turns, the puffin's head bobs, the dice swing, the snow globe swirls. */
if(!SH.knick)SH.knick={owned:[],on:[]};
const KNICKS=[
  {id:'hula',name:'Hula dancer',desc:'A little dancer for the dashboard. Her hips sway with every turn.',cost:60},
  {id:'puffin',name:'Puffin bobblehead',desc:'A puffin with a big head on a spring. Nods along to rough air.',cost:45},
  {id:'dice',name:'Fuzzy dice',desc:'A pair of fuzzy dice hanging from the windshield brace. They swing through loops.',cost:35},
  {id:'globe',name:'Snow globe',desc:'Harbor Field lighthouse in a snow globe. Throw the plane around and watch it snow.',cost:75},
  {id:'cat',name:'Lucky cat',desc:'A waving lucky cat with a gold bell. Waves all day, every day.',cost:55},
  {id:'duck',name:'Rubber duck',desc:'A yellow rubber duck. It wobbles. That\'s it. That\'s the duck.',cost:20},
  {id:'cactus',name:'Tiny cactus',desc:'A potted cactus with one pink flower. Needs no watering, even at 4,000 ft.',cost:30},
  {id:'owl',excl:true,name:'Ada\'s carved owl',desc:'A little wooden owl Ada carved for you. Its head turns to follow the horizon.',cost:0},
  {id:'photo',name:'Snapshot',desc:'A photo of the old Puddle Jumper over Harbor Field, tucked in the window frame.',cost:15},
];
const KN={};
(function buildKnicks(){const TOP=-.2525,Z=COCK_PZ+.055,mat=litify(toon({flatShading:false},false)),matF=litify(toon({},false)),HP=Math.PI/2;
  const mesh=(it,flat)=>new THREE.Mesh(merge(it),flat?matF:mat);
  const CY=(rt,rb,h,p,c,r,n=12)=>({geo:new THREE.CylinderGeometry(rt,rb,h,n),m:M(p,r),color:c}),SP=(r,p,c,s)=>({geo:new THREE.SphereGeometry(r,12,9),m:M(p,[0,0,0],s),color:c}),BX=(w,h,d,p,c,r)=>({geo:BOX(w,h,d),m:M(p,r),color:c});
  const KK=2.2,seat=(g,x,dz=0,ry=0)=>{g.position.set(x,TOP,Z+dz);g.rotation.y=ry;g.scale.multiplyScalar(KK);COCK.add(g);};
  const skin=0xc98a5e,grass=0x6aa84a,grassD=0x4f8a38;
  {/* hula: grass base, legs, then a hip pivot carrying the skirt, body, lei, head and raised arms */
    const g=new THREE.Group(),hip=new THREE.Group();g.add(mesh([CY(.024,.026,.008,[0,.004,0],0x3d7a34,null,16),CY(.006,.0045,.026,[-.005,.02,0],skin),CY(.006,.0045,.026,[.005,.02,0],skin)]));
    const it=[{geo:new THREE.ConeGeometry(.019,.026,14,1,true),m:M([0,-.004,0]),color:grass}];for(let k=0;k<14;k++){const a=k/14*TAU;it.push(BX(.0025,.026,.002,[Math.cos(a)*.012,-.005,Math.sin(a)*.012],k%2?grassD:0x8fc25a,[0,-a,0]));}
    it.push(CY(.0085,.0095,.022,[0,.016,0],skin),BX(.019,.007,.012,[0,.021,.0005],0xd2493c),{geo:new THREE.TorusGeometry(.009,.0028,6,14),m:M([0,.027,0],[HP,0,0]),color:0xff7fb0},SP(.0095,[0,.039,0],skin),SP(.0096,[0,.042,-.0045],0x241a18,[1.02,1.02,.8]),
      CY(.006,.004,.012,[0,.03,-.009],0x241a18),SP(.0035,[.008,.045,.002],0xffe36a),SP(.0024,[.0105,.044,.005],0xff7fb0));
    for(const sx of [-1,1])it.push(CY(.0026,.0026,.026,[sx*.016,.034,0],skin,[0,0,sx*.75]));
    hip.add(mesh(it));hip.position.y=.034;g.add(hip);g.scale.setScalar(1.15);seat(g,-.47);KN.hula={g,upd:(t,s)=>{hip.rotation.z=s.roll*.45+Math.sin(t*2.6)*.12;hip.rotation.x=s.pitch*.3+Math.sin(t*5.2)*.04;hip.position.x=Math.sin(t*2.6)*.002;}};}
  {/* puffin bobblehead: stubby body, big head on a spring */
    const g=new THREE.Group(),head=new THREE.Group();g.add(mesh([CY(.018,.02,.006,[0,.003,0],0x2a2430,null,14),SP(.014,[0,.018,0],0x1e1a24,[1,1.25,.9]),SP(.0115,[0,.017,.006],0xf5f0e6,[1,1.2,.7]),BX(.007,.004,.009,[-.006,.004,.006],0xf08a2a),BX(.007,.004,.009,[.006,.004,.006],0xf08a2a)]));
    head.add(mesh([CY(.0018,.0018,.012,[0,-.004,0],0xb8b0c0),SP(.016,[0,.01,0],0x1e1a24),SP(.012,[0,.008,.008],0xf5f0e6,[1.05,.95,.7]),{geo:new THREE.ConeGeometry(.007,.016,4),m:M([0,.006,.02],[HP,0,0],[1,1,1.5]),color:0xf06a2a},
      BX(.012,.003,.006,[0,.0085,.018],0xf5c84a),SP(.0026,[-.0065,.013,.0145],0x111111),SP(.0026,[.0065,.013,.0145],0x111111)]));
    head.position.y=.036;g.add(head);seat(g,-.27,0,-.25);KN.puffin={g,upd:(t,s)=>{head.rotation.x=s.bob;head.rotation.z=s.bob2;head.position.y=.036+s.bob*.004;}};}
  {/* snow globe: wooden base, glass dome, a lighthouse on a snowy mound, and flakes that swirl when you throw the plane about */
    const g=new THREE.Group(),R=.024;g.add(mesh([CY(.022,.026,.012,[0,.006,0],0x7a4a2a,null,18),CY(.023,.023,.003,[0,.0125,0],0xd8a43a,null,18),SP(.019,[0,.014,0],0xf2f6fa,[1,.35,1]),
      CY(.004,.0055,.026,[0,.028,0],0xf4f0e6,null,10),CY(.0056,.0056,.005,[0,.024,0],0xd2493c,null,10),CY(.0057,.0057,.004,[0,.034,0],0xd2493c,null,10),CY(.0048,.0048,.004,[0,.043,0],0xfff1a8,null,10),{geo:new THREE.ConeGeometry(.006,.006,10),m:M([0,.048,0]),color:0xd2493c}]));
    const glass=new THREE.Mesh(new THREE.SphereGeometry(R,18,14),new THREE.MeshBasicMaterial({color:0xdff0ff,transparent:true,opacity:.18,depthWrite:false}));glass.position.y=.012+R*.8;g.add(glass);
    const N=26,fp=new Float32Array(N*3),fv=[],geo=new THREE.BufferGeometry();for(let i=0;i<N;i++){fv.push({a:Math.random()*TAU,r:Math.random()*R*.8,y:Math.random()*R*1.3,v:0});}geo.setAttribute('position',new THREE.BufferAttribute(fp,3));
    const flakes=new THREE.Points(geo,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false}));g.add(flakes);g.scale.setScalar(1.15);seat(g,.22);
    KN.globe={g,upd:(t,s,dt)=>{const stir=Math.min(1,s.stir);for(let i=0;i<N;i++){const f=fv[i];f.v=lerp(f.v,stir*3,dt*2);f.a+=dt*(.3+f.v*2.5);f.y=f.y-dt*.006+f.v*dt*.03*(Math.random()-.3);if(f.y<0)f.y=R*1.3;if(f.y>R*1.4)f.y=R*1.4;
      const rr=Math.min(f.r,Math.sqrt(Math.max(0,R*R-(f.y-R*.6)**2))*.85);fp[i*3]=Math.cos(f.a)*rr;fp[i*3+1]=.016+f.y;fp[i*3+2]=Math.sin(f.a)*rr;}geo.attributes.position.needsUpdate=true;}};}
  {/* lucky cat: sitting, collar and bell, one paw waving */
    const g=new THREE.Group(),paw=new THREE.Group(),W=0xf6f1e8;g.add(mesh([BX(.03,.006,.022,[0,.003,0],0xd2493c),SP(.014,[0,.019,0],W,[1,1.05,.85]),SP(.013,[0,.042,0],W,[1.1,.95,.9]),
      {geo:new THREE.ConeGeometry(.005,.009,4),m:M([-.008,.054,0],[0,0,.2]),color:W},{geo:new THREE.ConeGeometry(.005,.009,4),m:M([.008,.054,0],[0,0,-.2]),color:W},{geo:new THREE.ConeGeometry(.003,.005,4),m:M([-.008,.054,.002],[0,0,.2]),color:0xff9fb8},{geo:new THREE.ConeGeometry(.003,.005,4),m:M([.008,.054,.002],[0,0,-.2]),color:0xff9fb8},
      {geo:new THREE.TorusGeometry(.0105,.0022,6,14),m:M([0,.031,0],[HP,0,0]),color:0xd2493c},SP(.0038,[0,.028,.011],0xe8b83a),BX(.004,.0016,.002,[-.0045,.043,.0118],0x111111),BX(.004,.0016,.002,[.0045,.043,.0118],0x111111),SP(.0018,[0,.039,.012],0xff8fa8),
      SP(.0055,[-.009,.02,.011],W),{geo:new THREE.TorusGeometry(.016,.0018,6,16,2.2),m:M([.004,.02,.01],[HP,0,0]),color:0xd8a43a}]));
    paw.add(mesh([CY(.0042,.0048,.018,[0,.009,0],W),SP(.0056,[0,.02,.001],W),SP(.0022,[0,.02,.006],0xff9fb8)]));paw.position.set(.011,.03,.004);g.add(paw);seat(g,.43,0,-.3);
    KN.cat={g,upd:t=>{paw.rotation.x=-.25+Math.sin(t*4.2)*.45;}};}
  {const g=new THREE.Group();g.add(mesh([SP(.012,[0,.009,0],0xf6d23a,[1.25,.8,1]),SP(.0085,[0,.022,.006],0xf6d23a),BX(.009,.003,.007,[0,.021,.015],0xf08a2a),SP(.0016,[-.004,.025,.012],0x111111),SP(.0016,[.004,.025,.012],0x111111),{geo:new THREE.ConeGeometry(.006,.01,6),m:M([0,.012,-.013],[-1.1,0,0]),color:0xf6d23a}]));
    seat(g,.08,.01,.5);KN.duck={g,upd:(t,s)=>{g.rotation.z=Math.sin(t*3.1)*.06+s.roll*.15;g.rotation.x=Math.sin(t*2.3)*.05;}};}
  {const g=new THREE.Group(),it=[CY(.011,.008,.016,[0,.008,0],0xc0603a,null,12),CY(.0118,.0118,.004,[0,.016,0],0xd2754a,null,12),CY(.0095,.0095,.002,[0,.0165,0],0x5a3a24,null,12),CY(.0055,.0062,.028,[0,.03,0],0x4f9a48,null,9),SP(.0058,[0,.044,0],0x4f9a48),
      CY(.0032,.0032,.01,[.009,.034,0],0x4f9a48,[0,0,HP],8),CY(.003,.003,.01,[.013,.038,0],0x4f9a48,null,8),SP(.003,[.013,.043,0],0x4f9a48),SP(.004,[0,.049,0],0xff6fae),SP(.0018,[0,.0515,0],0xffe36a)];
    for(let k=0;k<10;k++){const a=k*2.4,y=.02+k*.0026;it.push(BX(.0012,.0012,.004,[Math.cos(a)*.006,y,Math.sin(a)*.006],0xf4f0d8,[0,-a,0]));}
    g.add(mesh(it));seat(g,.36,.01);KN.cactus={g,upd:()=>{}};}
  {/* fuzzy dice: two cubes on a cord from the brace at the top of the windshield */
    const g=new THREE.Group(),sw=new THREE.Group(),it=[BX(.0012,.07,.0012,[0,-.035,0],0xf4f0e6)],pip=(x,y,z,r)=>it.push(BX(.0055,.0055,.0012,[x,y,z],0xffffff,r));
    for(const [dx,dy,c] of [[-.012,-.078,0xe8326a],[.012,-.09,0xe8326a]]){it.push(BX(.0012,.02,.0012,[dx*.6,dy+.02,0],0xf4f0e6),{geo:new THREE.BoxGeometry(.022,.022,.022,2,2,2),m:M([dx,dy,0],[.3,dx*20,.2]),color:c});
      for(const [px,py] of [[-.006,-.006],[0,0],[.006,.006]])pip(dx+px,dy+py,.0115,null);}
    sw.add(mesh(it,true));g.add(sw);g.scale.setScalar(1.8);g.position.set(-.34,.22,COCK_PZ+.06);COCK.add(g);let a=0,v=0,b=0,bv=0;
    KN.dice={g,upd:(t,s,dt)=>{v+=(-16*a-1.5*v-s.roll*9)*dt;a+=v*dt;bv+=(-16*b-1.5*bv+s.pitch*7)*dt;b+=bv*dt;sw.rotation.z=clamp(a,-.9,.9)+Math.sin(t*1.3)*.03;sw.rotation.x=clamp(b,-.9,.9);}};}
  {/* the snapshot: a pixel photo with a white border, tucked into the left window post */
    const c=document.createElement('canvas');c.width=36;c.height=30;const x=c.getContext('2d'),P=(col,a,b,w=1,h=1)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};
    P('#f8f4ec',0,0,36,30);P('#8fc6e8',2,2,32,22);P('#b8dcf0',2,2,32,8);P('#3f7fb0',2,17,32,7);P('#5f9a46',8,14,16,5);P('#7aa64c',11,12,9,3);P('#f4f0e6',15,8,2,6);P('#d2493c',15,8,2,1);P('#f3e7cf',22,6,7,2);P('#d2493c',24,5,1,4);P('#241c2e',29,6,1,2);P('#ffffff',6,4,4,1);P('#ffffff',26,12,3,1);
    x.fillStyle='#6a6070';x.font='5px monospace';x.fillText('HARBOR',4,28.5);
    const tx=new THREE.CanvasTexture(c);tx.magFilter=THREE.NearestFilter;tx.colorSpace=THREE.SRGBColorSpace;
    const g=new THREE.Group(),m=new THREE.Mesh(new THREE.PlaneGeometry(.072,.06),new THREE.MeshBasicMaterial({map:tx}));m.rotation.z=.22;g.add(m);g.scale.setScalar(1.8);g.position.set(-.66,.03,COCK_PZ+.09);g.rotation.y=.35;COCK.add(g);KN.photo={g,upd:()=>{}};}
  {/* Ada's owl: carved wood, big eyes, the head turns against your turns to keep looking at the horizon */
    const g=new THREE.Group(),head=new THREE.Group(),W=0x9a6a3e,Wd=0x6e4628;g.add(mesh([CY(.016,.018,.006,[0,.003,0],0x5a3a24,null,12),SP(.015,[0,.02,0],W,[1,1.2,.9]),SP(.011,[0,.019,.007],0xc89a6a,[1,1.2,.6]),SP(.008,[-.013,.02,0],Wd,[.5,1.3,1]),SP(.008,[.013,.02,0],Wd,[.5,1.3,1])]));
    head.add(mesh([SP(.014,[0,0,0],W,[1.05,.95,.95]),SP(.0065,[-.0065,.002,.011],0xf4e6c8),SP(.0065,[.0065,.002,.011],0xf4e6c8),SP(.0035,[-.0065,.002,.016],0x1a1410),SP(.0035,[.0065,.002,.016],0x1a1410),
      {geo:new THREE.ConeGeometry(.0025,.006,4),m:M([0,-.004,.015],[Math.PI/2+.3,0,0]),color:0xe8a33a},{geo:new THREE.ConeGeometry(.004,.008,4),m:M([-.009,.013,0],[0,0,.3]),color:Wd},{geo:new THREE.ConeGeometry(.004,.008,4),m:M([.009,.013,0],[0,0,-.3]),color:Wd}]));
    head.position.y=.044;g.add(head);seat(g,-.64,0,.3);KN.owl={g,upd:(t,s)=>{head.rotation.y=clamp(s.roll*1.6,-1.2,1.2)+Math.sin(t*.37)*.25;head.rotation.z=-s.roll*.3;}};}
  for(const k in KN)KN[k].g.visible=false;})();
/* how the plane is moving, smoothed into a few springs the knickknacks share */
const KS={roll:0,pitch:0,bob:0,bobV:0,bob2:0,bob2V:0,stir:0};let knLast=-1;
anims.push(t=>{const dt=knLast<0?0:clamp(t-knLast,0,.1);knLast=t;const any=SH.knick.on.length>0;for(const k in KN)KN[k].g.visible=SH.knick.on.includes(k);if(!any||!COCK.visible)return;
  const wz=ac.w?ac.w.z:0,wx=ac.w?ac.w.x:0,rough=(typeof turb!=='undefined'?0:0)+(ac.ground?Math.min(1,Math.hypot(ac.vel.x,ac.vel.z)/40)*.6:0);
  KS.roll=lerp(KS.roll,clamp(-wz*1.2,-1,1),1-Math.exp(-dt*4));KS.pitch=lerp(KS.pitch,clamp(wx*1.2,-1,1),1-Math.exp(-dt*4));
  KS.bobV+=(-60*KS.bob-3*KS.bobV+wx*14+(Math.random()-.5)*rough*40+(ac.throttle||0)*Math.sin(t*37)*1.2)*dt;KS.bob+=KS.bobV*dt;KS.bob=clamp(KS.bob,-.6,.6);
  KS.bob2V+=(-50*KS.bob2-3*KS.bob2V-wz*12)*dt;KS.bob2+=KS.bob2V*dt;KS.bob2=clamp(KS.bob2,-.6,.6);
  KS.stir=Math.max(KS.stir-dt*.35,0)+(Math.abs(wz)+Math.abs(wx))*dt*1.6;
  for(const k of SH.knick.on)if(KN[k])KN[k].upd(t,KS,dt);});
function knickHTML(row,buy){return `<p style="font-size:14px">Little things for your dashboard. You'll see them in the cockpit view. Tap SHOW or HIDE to swap them about.</p>`+KNICKS.filter(k=>!k.excl||SH.knick.owned.includes(k.id)).map(k=>{const own=SH.knick.owned.includes(k.id),on=SH.knick.on.includes(k.id);
  return row(k.name+(on?' <span style="display:inline;font-size:13px;color:#3f8f4a">ON THE DASH</span>':''),k.desc,own?`<button data-knick="${k.id}">${on?'HIDE':'SHOW'}</button>`:buy(`data-knick="${k.id}"`,k.cost),'kn_'+k.id);}).join('');}
function wireKnickShop(s,onBack,pay,tab){const B=$('cardBody');B.querySelectorAll('[data-knick]').forEach(b=>b.addEventListener('click',()=>{const k=KNICKS.find(q=>q.id===b.dataset.knick),K=SH.knick;
  if(!K.owned.includes(k.id)){if(!pay(k.cost))return;K.owned.push(k.id);K.on.push(k.id);toast(`${k.name}: on the dashboard. Have a look from the cockpit.`,2.2);}
  else if(K.on.includes(k.id))K.on=K.on.filter(q=>q!==k.id);else K.on.push(k.id);saveL();snd.click();shopCard(s,onBack,tab);}));}
/* shop icons */
{const draw=(k,fn)=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d'),P=(col,a,b,w=1,h=1)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};fn(P);PART_IMG['kn_'+k]=c.toDataURL();},I='#241c2e';
  draw('hula',P=>{P('#3d7a34',3,14,10,2);P('#c98a5e',6,11,1,3);P('#c98a5e',9,11,1,3);P('#6aa84a',5,8,6,3);P('#8fc25a',6,8,1,3);P('#8fc25a',9,8,1,3);P('#c98a5e',6,4,4,4);P('#d2493c',6,6,4,1);P('#ff7fb0',5,5,6,1);P('#c98a5e',6,1,4,3);P(I,6,0,4,2);P('#ffe36a',10,1,2,2);P('#c98a5e',3,2,2,1);P('#c98a5e',2,1,1,1);P('#c98a5e',11,3,2,1);P('#c98a5e',13,2,1,1);});
  draw('puffin',P=>{P('#2a2430',3,14,10,2);P(I,5,8,6,6);P('#f5f0e6',6,9,4,4);P(I,3,1,10,7);P('#f5f0e6',4,2,6,5);P('#f06a2a',10,4,4,2);P('#f5c84a',10,4,3,1);P(I,6,3,1,1);P('#b8b0c0',7,7,2,1);});
  draw('dice',P=>{P('#f4f0e6',7,0,1,4);P('#f4f0e6',4,3,7,1);P('#e8326a',1,4,7,7);P('#e8326a',8,7,7,7);P('#fff',2,5,2,2);P('#fff',5,8,2,2);P('#fff',9,8,2,2);P('#fff',12,11,2,2);P('#fff',9,11,2,2);P('#fff',12,8,2,2);});
  draw('globe',P=>{P('#7a4a2a',2,12,12,4);P('#d8a43a',2,12,12,1);P('#cfe6f6',3,2,10,10);P('#e6f2fa',4,1,8,1);P('#f2f6fa',3,10,10,2);P('#f4f0e6',7,4,2,6);P('#d2493c',7,6,2,1);P('#d2493c',7,3,2,1);P('#fff',4,4,1,1);P('#fff',11,6,1,1);P('#fff',5,8,1,1);});
  draw('cat',P=>{P('#d2493c',2,14,12,2);P('#f6f1e8',3,8,9,6);P('#f6f1e8',3,2,9,6);P('#f6f1e8',3,1,2,1);P('#f6f1e8',10,1,2,1);P(I,5,4,2,1);P(I,8,4,2,1);P('#ff8fa8',7,5,1,1);P('#d2493c',3,8,9,1);P('#e8b83a',7,9,1,1);P('#f6f1e8',12,3,2,5);P('#ff9fb8',12,3,2,1);});
  draw('duck',P=>{P('#f6d23a',2,8,11,6);P('#f6d23a',8,3,5,5);P('#f08a2a',13,5,3,2);P(I,10,4,1,1);P('#e8b81e',3,12,9,2);P('#f6d23a',1,7,2,2);});
  draw('cactus',P=>{P('#c0603a',4,11,8,5);P('#d2754a',3,10,10,1);P('#4f9a48',6,3,4,7);P('#4f9a48',10,5,2,1);P('#4f9a48',11,3,1,3);P('#ff6fae',7,1,2,2);P('#3f7a3a',7,5,1,4);});
  draw('owl',P=>{P('#5a3a24',4,14,8,2);P('#9a6a3e',4,7,8,7);P('#c89a6a',6,9,4,4);P('#9a6a3e',3,1,10,7);P('#6e4628',3,0,2,2);P('#6e4628',11,0,2,2);P('#f4e6c8',4,3,3,3);P('#f4e6c8',9,3,3,3);P('#1a1410',5,4,1,1);P('#1a1410',10,4,1,1);P('#e8a33a',7,6,2,2);});
  draw('photo',P=>{P('#f8f4ec',1,2,14,12);P('#8fc6e8',2,3,12,8);P('#3f7fb0',2,9,12,2);P('#5f9a46',4,8,6,2);P('#f3e7cf',9,4,3,1);P('#d2493c',10,4,1,1);P('#6a6070',3,12,6,1);});}
