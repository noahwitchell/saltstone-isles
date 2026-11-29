/* ---------- wildlife on the crossings: gulls round every island, geese in long V's between them, gannets that
   plunge-dive for fish, and dolphins that come and race you when you fly low over open water ----------
   Each bird is a small body with two flapping wings. Anything more than ~3 km from the camera skips its update. */
(function wildlife(){let ws=31337;const wr=()=>{ws=(Math.imul(ws,1664525)+1013904223)>>>0;return ws/4294967296;};
  const mat=litify(toon({flatShading:false},false)),wingMat=litify(toon({side:THREE.DoubleSide},false));
  const SP={gull:{b:0xf6f4ef,w:0xb9bec6,tip:0x2a2830,bill:0xf2c23a,L:1,span:1.3},goose:{b:0x8a7a68,w:0x6e6254,tip:0x3a322c,neck:0x1e1a1a,bill:0x1e1a1a,L:1.25,span:1.55},
    gannet:{b:0xfbfaf6,w:0xf6f4ef,tip:0x1e1c22,head:0xf2d68a,bill:0x9aa4ac,L:1.15,span:1.7}};
  function bird(kind){const S=SP[kind],g=new THREE.Group(),L=S.L,it=[{geo:new THREE.SphereGeometry(.32,10,7),m:M([0,0,0],[0,0,0],[1,.9,2.4]),color:S.b},
      {geo:new THREE.SphereGeometry(.22,9,6),m:M([0,.12,kind==='goose'?1.25:.82]),color:S.head||S.neck||S.b},{geo:new THREE.ConeGeometry(.07,.34,5),m:M([0,.1,kind==='goose'?1.5:1.12],[Math.PI/2,0,0]),color:S.bill},
      {geo:new THREE.ConeGeometry(.22,.6,4),m:M([0,0,-.86],[-Math.PI/2,0,0],[1.3,1,.35]),color:S.tip===0x1e1c22?S.b:S.w}];
    if(kind==='goose')it.push({geo:new THREE.CylinderGeometry(.1,.14,.7,7),m:M([0,.08,.85],[Math.PI/2,0,0]),color:S.neck},{geo:new THREE.SphereGeometry(.08,6,5),m:M([.12,.13,1.25]),color:0xf4f0e6},{geo:new THREE.SphereGeometry(.08,6,5),m:M([-.12,.13,1.25]),color:0xf4f0e6});
    g.add(new THREE.Mesh(merge(it),mat));
    const wing=sx=>{const p=new THREE.Group(),s=S.span,sh=new THREE.Shape();sh.moveTo(0,.32);sh.lineTo(s*.9,.18);sh.lineTo(s*1.6,-.05);sh.lineTo(s*1.25,-.3);sh.lineTo(s*.5,-.38);sh.lineTo(0,-.3);
      const geo=new THREE.ShapeGeometry(sh).rotateX(-Math.PI/2),tip=new THREE.ShapeGeometry((()=>{const t=new THREE.Shape();t.moveTo(s*1.15,.1);t.lineTo(s*1.6,-.05);t.lineTo(s*1.25,-.3);t.lineTo(s*1.05,-.28);return t;})()).rotateX(-Math.PI/2).translate(0,.01,0);
      const m=new THREE.Mesh(merge([{geo,m:M([0,0,0]),color:S.w},{geo:tip,m:M([0,0,0]),color:S.tip}]),wingMat);if(sx<0)m.scale.x=-1;p.add(m);p.position.set(sx*.18,.12,.1);g.add(p);return p;};
    g.userData.wl=wing(-1);g.userData.wr=wing(1);g.rotation.order='YXZ';scene.add(g);return g;}
  const flap=(g,a)=>{g.userData.wl.rotation.z=-a;g.userData.wr.rotation.z=a;};
  const near=(x,z,R=3000)=>Math.abs(x-camera.position.x)<R&&Math.abs(z-camera.position.z)<R;
  const sea=(x,z,d=-4)=>groundH(x,z)<d;
  /* gulls: a loose flock wheeling off the shore of every island, scattering when you buzz them */
  for(const id in ISLES){const I=ISLES[id];if(!I.r)continue;let spot=null;for(let k=0;k<30&&!spot;k++){const a=wr()*TAU,r=(I.r||400)*(.8+wr()*.5),x=I.x+Math.cos(a)*r,z=I.z+Math.sin(a)*r;if(sea(x,z,-1))spot={x,z};}if(!spot)continue;
    const n=5+((wr()*4)|0),y0=Math.max(groundH(spot.x,spot.z),0)+25+wr()*30,sc=scareSpot(spot.x,y0,spot.z);
    for(let k=0;k<n;k++){const g=bird('gull'),ph=wr()*TAU,rr=30+wr()*60,sp=(.22+wr()*.12)*(wr()<.3?-1:1),da=wr()*TAU,glide=wr()*10,s=2.5+wr()*.6;g.scale.setScalar(s);
      anims.push(t=>{if(!near(spot.x,spot.z)){g.visible=false;return;}g.visible=true;const a=ph+t*sp,f=scareOf(sc,t),bx=Math.cos(a)*rr,bz=Math.sin(a)*rr;
        g.position.set(spot.x+bx+Math.cos(da)*f*80,y0+Math.sin(t*.5+k)*8+f*50,spot.z+bz+Math.sin(da)*f*80);g.rotation.set(0,-a+(sp>0?0:Math.PI),(sp>0?-.35:.35));
        if(f>.3&&k===0&&typeof spotSeen==='function')spotSeen('gulls');const gl=Math.sin(t*.4+glide)>.3&&f<.05;flap(g,gl?.08:Math.sin(t*(7+14*f)+k*2)*.55);});}}
  /* geese: V's of nine flying long, slow legs between far islands, honking softly. Fly alongside for a logbook entry */
  const ids=Object.keys(ISLES).filter(k=>ISLES[k].r);window.GEESE=[];
  for(let v=0;v<5;v++){const A=ISLES[ids[(wr()*ids.length)|0]];let B=A;for(let k=0;k<20&&(B===A||Math.hypot(B.x-A.x,B.z-A.z)<2500);k++)B=ISLES[ids[(wr()*ids.length)|0]];if(B===A)continue;
    const y=150+wr()*120,L=Math.hypot(B.x-A.x,B.z-A.z),T=L/16,ph=wr()*T*2,birds=[];for(let k=0;k<9;k++){const g=bird('goose');g.scale.setScalar(2.9);birds.push(g);}
    const G={x:A.x,z:A.z,y};window.GEESE.push(G);
    anims.push(t=>{let u=((t+ph)%(T*2))/T;const back=u>1;if(back)u=2-u;u=u*u*(3-2*u)*.9+.05;const hx=A.x+(B.x-A.x)*u,hz=A.z+(B.z-A.z)*u;G.x=hx;G.z=hz;
      const on=near(hx,hz,3500);const dx=(B.x-A.x)/L*(back?-1:1),dz=(B.z-A.z)/L*(back?-1:1),yaw=Math.atan2(dx,dz);
      birds.forEach((g,k)=>{g.visible=on;if(!on)return;const row=Math.ceil(k/2),side=k===0?0:(k%2?1:-1);g.position.set(hx-dx*row*7+dz*side*row*6,y+Math.sin(t*.6+k)*1.5,hz-dz*row*7-dx*side*row*6);g.rotation.set(0,yaw,Math.sin(t*.5+k)*.05);flap(g,Math.sin(t*4.2+k*.7)*.5);});});}
  /* gannets: circling high over the open sea, then folding up and plunging in with a splash */
  const splashM=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8,depthWrite:false});
  const spots=[];if(ISLES.gannet)spots.push(ISLES.gannet);for(let k=0;k<300&&spots.length<7;k++){const x=(wr()-.5)*18000,z=(wr()-.5)*16000;if(sea(x,z,-20)&&sea(x+120,z,-20)&&sea(x,z+120,-20))spots.push({x,z});}
  for(const S of spots){const cx=S.x+(S.r?S.r+150:0),cz=S.z;for(let k=0;k<5;k++){const g=bird('gannet');g.scale.setScalar(2.7);const sp=new THREE.Mesh(new THREE.ConeGeometry(1.2,5,7,1,true).rotateX(Math.PI),splashM);sp.visible=false;scene.add(sp);
      const P=11+wr()*6,ph=wr()*P,rr=25+wr()*40,a0=wr()*TAU;let dx=0,dz=0;
      anims.push(t=>{if(!near(cx,cz)){g.visible=sp.visible=false;return;}const T=(t+ph)%P;g.visible=true;sp.visible=false;
        if(T<P-3){const a=a0+t*.35;dx=cx+Math.cos(a)*rr;dz=cz+Math.sin(a)*rr;g.position.set(dx,45+Math.sin(t*.4+k)*6,dz);g.rotation.set(0,-a,-.4);flap(g,Math.sin(t*6+k)*.45);return;}
        const d=T-(P-3);if(d<1&&typeof spotSeen==='function'&&Math.hypot(dx-ac.pos.x,dz-ac.pos.z)<350&&mode==='fly')spotSeen('gannet');if(d<1){g.position.set(dx,45-d*d*45,dz);g.rotation.set(1.45,g.rotation.y,0);flap(g,-1.2);return;}
        g.visible=false;if(d<1.8){const u=(d-1)/.8;sp.visible=true;sp.position.set(dx,1+u*3,dz);sp.scale.set(1-u*.5,1.2-u,1-u*.5);}});}}
  /* dolphins: a pod comes to race your bow wave when you fly low and slow-ish over deep water */
  const dolMat=litify(toon({flatShading:false},false));
  function dolphin(){const prof=[[0,-2.4],[.18,-2.2],[.3,-1.6],[.55,-.6],[.62,.3],[.5,1.1],[.3,1.6],[.18,2.05],[.08,2.5],[0,2.55]],g=new THREE.Group();
    const lathe=k=>new THREE.LatheGeometry(prof.map(([r,y])=>new THREE.Vector2(r*k,y)),12).rotateX(Math.PI/2);
    const sh=new THREE.Shape();sh.moveTo(0,.1);sh.lineTo(.9,-.3);sh.lineTo(.6,-.45);sh.lineTo(0,-.2);sh.lineTo(-.6,-.45);sh.lineTo(-.9,-.3);sh.closePath();
    g.add(new THREE.Mesh(merge([{geo:lathe(1),m:M([0,0,0],[0,0,0],[1,.85,1]),color:0x6c7a88},{geo:lathe(.9),m:M([0,-.16,.2],[0,0,0],[1,.8,1]),color:0xd8dde2},
      {geo:new THREE.ConeGeometry(.28,.75,4),m:M([0,.62,-.3],[-.6,0,0],[.3,1,1.4]),color:0x5a6876},{geo:new THREE.ShapeGeometry(sh).rotateX(Math.PI/2),m:M([0,0,-2.35]),color:0x5a6876},
      {geo:BOX(.9,.06,.35),m:M([.42,-.3,.9],[0,.4,-.5]),color:0x5a6876},{geo:BOX(.9,.06,.35),m:M([-.42,-.3,.9],[0,-.4,.5]),color:0x5a6876},{geo:new THREE.SphereGeometry(.05,6,5),m:M([.27,.08,1.65]),color:0x111111},{geo:new THREE.SphereGeometry(.05,6,5),m:M([-.27,.08,1.65]),color:0x111111}]),dolMat));
    g.rotation.order='YXZ';g.scale.setScalar(2.6);g.visible=false;scene.add(g);return g;}
  const pod=[...Array(5)].map(dolphin),dsp=pod.map(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.6,1,16).rotateX(-Math.PI/2),splashM.clone());m.visible=false;scene.add(m);return m;});
  let podOn=false,podT=0,podCool=20,podX=0,podZ=0,podYaw=0,seen=false;
  anims.push(t=>{const dt=1/60;const P=ac.pos,spd=Math.hypot(ac.vel.x,ac.vel.z),low=mode==='fly'&&!ac.ground&&P.y<110&&spd>15&&spd<95&&sea(P.x,P.z,-25)&&sea(P.x+ac.vel.x*3,P.z+ac.vel.z*3,-25);
    if(!podOn){podCool-=dt;if(low&&podCool<=0){podOn=true;podT=0;const hd=Math.atan2(ac.vel.x,ac.vel.z);podYaw=hd;podX=P.x+Math.sin(hd)*90;podZ=P.z+Math.cos(hd)*90;}else{pod.forEach(d=>d.visible=false);dsp.forEach(s=>s.visible=false);return;}}
    podT+=dt;const hd=Math.atan2(ac.vel.x,ac.vel.z);podYaw=hd;podX+=ac.vel.x*dt;podZ+=ac.vel.z*dt;
    /* keep them just ahead and off to one side, so they're in view of the chase cam and the cockpit */
    const side=Math.sin(podT*.15)>-.2?1:-1,tx=P.x+Math.sin(hd)*34+Math.cos(hd)*26*side,tz=P.z+Math.cos(hd)*34-Math.sin(hd)*26*side;podX=lerp(podX,tx,dt*1.2);podZ=lerp(podZ,tz,dt*1.2);
    if(podT>24||!sea(podX,podZ,-12)||(!low&&podT>4)){podOn=false;podCool=40+Math.random()*40;}
    pod.forEach((d,k)=>{const side=(k%2?1:-1)*Math.ceil(k/2)*8,back=k*5,x=podX+Math.cos(hd)*side-Math.sin(hd)*back,z=podZ-Math.sin(hd)*side-Math.cos(hd)*back;
      const per=2.2+k*.17,ph=((t*1/per)+k*.37)%1,jump=ph<.42,u=ph/.42;d.visible=true;
      const y=jump?-2+Math.sin(u*Math.PI)*(8+(k%3)*2):-2.4+Math.sin(t*3+k)*.3;d.position.set(x,y,z);d.rotation.set(jump?-Math.cos(u*Math.PI)*.8:0,hd,0);
      const s=dsp[k];if(jump&&(u<.12||u>.88)){s.visible=true;s.position.set(x,.3,z);s.scale.setScalar(3+(u<.5?u:1-u)*24);}else s.visible=false;});
    if(!seen&&podT>2&&Math.hypot(podX-P.x,podZ-P.z)<160){seen=true;toast('Dolphins! They\'re racing you.',2.2);if(typeof goal==='function')goal('dolphins',true);}});
  /* fly alongside a V of geese */
  anims.push(t=>{if(mode!=='fly'||log.goals.geese)return;for(const G of window.GEESE)if(Math.hypot(G.x-ac.pos.x,G.z-ac.pos.z)<90&&Math.abs(G.y-ac.pos.y)<50){goal('geese',false);break;}});
})();
