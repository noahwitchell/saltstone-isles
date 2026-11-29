/* ---------- visits up close: the islander from the waist up, in front of the wall that matters to them ----------
   Instead of the whole room, a visit is a close shot: the person large in the foreground (their portrait art, drawn at
   twice the room's scale and carried on down to the waist, holding something that's theirs), and behind them a few of
   their things, close enough to read: shelves, pictures, the window, the workbench. Tap the person to chat, tap their
   things to ask about them. Only the things in the shot count towards finishing the visit. */
const HELD={mabel:'letter',gus:'wrench',bea:'logbook',tomas:'mug',nell:'wool',ada:'binocs',hank:'thermos',ollie:'paperplane',rosa:'drink',ines:'rock',otto:'ladle',
  fen:'lantern',ivy:'teacup',wren:'rope',tam:'cheese',hattie:'apple',desmond:'saltjar',lio:'brush',odile:'chart',kit:'map',lu:'plantern',bram:'hammer',agnes:'bread'};
const _figCache={},_closeBase={};
/* the figure grid: the portrait's 48 rows, carried on 28 more rows to the waist, arms folded forward to hold something */
function closeFig(id){if(_figCache[id])return _figCache[id];const P=portrait(id,true),N=48,H=76,G=new Array(N*H).fill(null);
  for(let i=0;i<N*N;i++)G[i]=P.F[i];
  const put=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<N&&y<H)G[y*N+x]=c;};
  const S=P.SHIRT,SH=P.SH,CX=P.CX,sp=P.sp,skin=P.skin,plaid=sp.plaid&&!P.fc.noPlaid;
  const sleeve=shade(S,-.12),sleeveD=shade(S,-.28),seam=Math.round(15*SH)-2;
  for(let y=N;y<H;y++){const el=N+9,w=y<el?23*SH-(y-N)*.15*SH:Math.max(15.5*SH,23*SH-1.35*SH-(y-el)*1.6*SH);for(let x=Math.ceil(CX-w);x<=Math.floor(CX+w);x++){const e=(x-CX)/w;let c=S;
      if(Math.abs(x-CX)>seam)c=e>0?sleeveD:sleeve;else{if(e>.45)c=shade(S,-.16);if(e<-.4)c=shade(S,.06);}
      if(e>.86)c=shade(S,-.32);if(plaid&&((x%5===0)||(y%5===2)))c=shade(c,-.32);put(x,y,c);}
    put(CX-seam,y,shade(S,-.22));put(CX+seam,y,shade(S,-.3));}
  // a belt just above the bottom
  for(let x=Math.ceil(CX-21*SH);x<=Math.floor(CX+21*SH);x++){put(x,H-4,'#2a2228');put(x,H-3,'#3a3036');}put(CX-1,H-4,'#d8b04a');put(CX,H-4,'#d8b04a');put(CX-1,H-3,'#b08a2a');put(CX,H-3,'#b08a2a');
  // buttons down the middle, unless it's a jumper or plaid
  if(!plaid)for(let y=N+1;y<H-6;y+=5)put(CX,y,shade(S,.3));
  // forearms come forward from the elbows to the hands, which meet in front holding their thing
  const hy=N+16;for(const s of [-1,1])for(let k=0;k<=10;k++){const t=k/10,x=CX+s*(seam+3-t*(seam-2)),y=N+9+t*(hy-N-10);for(let d=-2;d<=2;d++)put(x,y+d,d===2?sleeveD:(d===-2?shade(sleeve,.12):sleeve));}
  const sk=d=>shade(skin,d);for(const s of [-1,1]){const hx=CX+s*4;for(let j=-2;j<=2;j++)for(let i=-3;i<=3;i++)if(i*i/10+j*j/5<=1)put(hx+i,hy+j,j>=1?sk(-.16):(i*s>1?sk(-.1):sk(.04)));put(hx-s*2,hy-2,sk(.12));}
  heldItem(HELD[id],put,CX,hy-3);
  const c=document.createElement('canvas');c.width=N+2;c.height=H;const x=c.getContext('2d');
  for(let y=0;y<H;y++)for(let i=0;i<N;i++){const v=G[y*N+i];if(v){x.fillStyle=v;x.fillRect(i+1,y,1,1);}else{let nb=false;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=i+a,yy=y+b;if(xx>=0&&xx<N&&yy>=0&&yy<H&&G[yy*N+xx]){nb=true;break;}}if(nb){x.fillStyle='rgba(28,18,34,.8)';x.fillRect(i+1,y,1,1);}}}
  return _figCache[id]={c,eyes:P.eyes,CX:P.CX+1,skin,top:(()=>{for(let y=0;y<H;y++)for(let i=0;i<N;i++)if(G[y*N+i])return y;return 0;})()};}
/* the thing each person holds, in the figure's own pixels, centred at (cx,cy) */
function heldItem(k,put,cx,cy){const P=(dx,dy,c)=>put(cx+dx,cy+dy,c),Rr=(x0,y0,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)P(x0+i,y0+j,c);},K='#241c2e';
  switch(k){
    case 'letter':Rr(-6,-3,12,8,K);Rr(-5,-2,10,6,'#f4ecd8');for(let i=0;i<5;i++){P(-5+i,-2+(i>>1),'#c8bca0');P(4-i,-2+(i>>1),'#c8bca0');}Rr(2,-2,3,3,'#d2493c');break;
    case 'wrench':for(let i=-7;i<=6;i++){P(i,Math.round(i*.35),'#9aa2ac');P(i,Math.round(i*.35)+1,'#6a727c');}Rr(-9,-5,3,3,'#9aa2ac');P(-8,-4,K);Rr(6,1,3,3,'#9aa2ac');P(7,2,K);break;
    case 'logbook':Rr(-6,-5,12,10,K);Rr(-5,-4,10,8,'#7a4a2a');Rr(-5,-4,1,8,'#5a3420');Rr(-3,-2,6,1,'#e8c86a');Rr(-3,0,4,1,'#e8c86a');break;
    case 'mug':Rr(-4,-4,8,9,K);Rr(-3,-3,6,7,'#2c3a5a');Rr(-3,-3,6,1,'#5a3a22');Rr(4,-2,2,1,K);Rr(5,-1,1,3,K);Rr(4,1,2,1,K);P(-2,-6,'#f4f0ec');P(0,-7,'#f4f0ec');P(1,-6,'#f4f0ec');break;
    case 'wool':for(let j=-4;j<=4;j++)for(let i=-5;i<=5;i++)if(i*i/25+j*j/16<=1)P(i,j,(i+j*2)%3===0?'#c2582e':(i*i/25+j*j/16>.7?'#9a3e1e':'#e2703f'));for(let i=0;i<5;i++)P(-6-i,3+(i>>1),'#e2703f');P(3,-5,'#d8d0c0');P(4,-6,'#d8d0c0');break;
    case 'binocs':for(const s of [-1,1]){Rr(s*3-2,-4,5,8,K);Rr(s*3-1,-3,3,6,'#3a4030');P(s*3,3,'#9ad8f0');}Rr(-1,-2,2,3,'#3a4030');break;
    case 'thermos':Rr(-3,-7,6,13,K);Rr(-2,-6,4,11,'#9aa2ac');Rr(-2,-6,1,11,'#c8d0d8');Rr(-2,-7,4,2,'#c2453a');break;
    case 'paperplane':P(-7,1,'#f4f0ec');for(let i=-6;i<=6;i++){P(i,Math.round(-i*.3),'#f4f0ec');P(i,Math.round(-i*.3)+1,i<0?'#d8d0c8':'#f4f0ec');}for(let i=0;i<5;i++)P(-2+i,2,'#c8c0b8');break;
    case 'drink':Rr(-3,-5,7,10,K);Rr(-2,-4,5,8,'#ffb86a');Rr(-2,-4,5,2,'#ffd8a0');P(2,-8,'#ff6f9a');P(3,-7,'#ff6f9a');P(2,-6,'#4f9a44');P(-1,-7,'#f4f0ec');P(-1,-6,'#f4f0ec');P(-1,-5,'#f4f0ec');break;
    case 'rock':for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++)if(i*i/16+j*j/9<=1)P(i,j,(i+j)%3===0?'#3a2e2e':(i>1?'#5a4a48':'#7a6a66'));P(-1,-1,'#e2703f');P(1,0,'#e2703f');break;
    case 'ladle':for(let i=0;i<9;i++)P(4-i,-6+i,'#9aa2ac');for(let j=-1;j<=2;j++)for(let i=-3;i<=3;i++)if(i*i/9+j*j/4<=1)P(-5+i,4+j,j<0?'#6a727c':'#9aa2ac');break;
    case 'lantern':Rr(-3,-7,6,2,K);Rr(-4,-5,8,9,K);Rr(-3,-4,6,7,'#ffd36b');Rr(-1,-3,2,4,'#fff2c0');Rr(-4,4,8,2,K);P(0,-8,K);P(-1,-9,K);P(1,-9,K);break;
    case 'teacup':Rr(-6,2,12,2,'#e8dcd0');Rr(-4,-2,8,5,K);Rr(-3,-1,6,3,'#f4ecf0');P(-2,0,'#c2456a');P(1,0,'#c2456a');Rr(4,-1,2,2,K);P(-1,-4,'#e8e8f0');P(1,-5,'#e8e8f0');break;
    case 'rope':for(let a=0;a<28;a++){const t=a/28*Math.PI*2;P(Math.round(Math.cos(t)*5),Math.round(Math.sin(t)*4),a%3?'#e2703f':'#b84e22');P(Math.round(Math.cos(t)*3),Math.round(Math.sin(t)*2.4),a%3?'#e2703f':'#b84e22');}Rr(4,-1,3,3,'#9aa2ac');break;
    case 'cheese':for(let j=0;j<6;j++)for(let i=-6+j;i<=5;i++)P(i,j-3,j===0?'#ffe48a':'#f2c84a');P(-1,0,'#d8a030');P(2,1,'#d8a030');P(0,2,'#d8a030');break;
    case 'apple':for(let j=-3;j<=4;j++)for(let i=-4;i<=4;i++)if(i*i/16+j*j/14<=1)P(i,j,i<-1&&j<0?'#ff6a5a':(i>2?'#a82a22':'#d2493c'));P(0,-4,'#5a3a22');P(0,-5,'#5a3a22');P(1,-5,'#4f9a44');P(2,-5,'#4f9a44');break;
    case 'saltjar':Rr(-4,-6,8,12,K);Rr(-3,-5,6,10,'#d8e8f0');Rr(-3,-1,6,6,'#f8f8f4');Rr(-3,-6,6,2,'#3f6f8f');break;
    case 'brush':for(let i=0;i<11;i++)P(-5+i,4-i*.8,'#c8904a');Rr(4,-5,2,2,'#9aa2ac');Rr(5,-7,2,3,'#c2456a');break;
    case 'chart':Rr(-7,-5,14,10,K);Rr(-6,-4,12,8,'#1e2a4a');for(const [a,b] of [[-4,-2],[-1,1],[2,-3],[4,2],[0,-1],[-3,2]])P(a,b,'#f4f0c0');P(-4,-2,'#ffffff');break;
    case 'map':Rr(-7,-5,14,10,K);Rr(-6,-4,12,8,'#e8dcb8');Rr(-4,-2,4,3,'#7aa64c');Rr(1,0,4,3,'#7aa64c');Rr(-6,-4,1,8,'#c8b890');P(3,-3,'#d2493c');P(-1,2,'#d2493c');break;
    case 'plantern':for(let j=-5;j<=5;j++)for(let i=-4;i<=4;i++)if(i*i/16+j*j/25<=1)P(i,j,j%3===0?'#b8402a':(i<-1?'#ff8a5a':'#e2582e'));Rr(-2,-7,4,2,K);Rr(-2,6,4,1,K);P(0,7,'#f1c84a');P(0,8,'#f1c84a');break;
    case 'hammer':for(let i=0;i<11;i++)P(-5+i,5-i,'#8a5a34');Rr(2,-8,8,4,K);Rr(3,-7,6,2,'#9aa2ac');break;
    case 'bread':for(let j=-3;j<=3;j++)for(let i=-7;i<=7;i++)if(i*i/49+j*j/9<=1)P(i,j,j<-1?'#e8b868':'#c8904a');for(const i of [-4,0,4]){P(i,-2,'#a8703a');P(i+1,-1,'#a8703a');}break;
  }}
/* which of the person's things fit in the shot, and where: a greedy packing round the figure */
function closeBase(id){if(_closeBase[id])return _closeBase[id];const L=LAYOUT[id],AW=RW/2,AH=RH/2,h=document.createElement('canvas');h.width=AW;h.height=AH;const x=h.getContext('2d');x.imageSmoothingEnabled=false;
  /* everything behind the person is drawn at the person's own scale (half the canvas, doubled up), so their things are
     big and close, the way they'd be in a close shot */
  const k={...rctx(x),ctx:x},{R}=k;let hs=0;for(const ch of id)hs=(hs*31+ch.charCodeAt(0))>>>0;
  const right=hs%2===0,fig=closeFig(id),FW=fig.c.width,pcx=right?112:48,px=pcx-fig.CX,py=AH-fig.c.height+2;
  x.drawImage(wallSwatch(L,AW,AH,id+'cw'),0,0);
  if(L.wain){const wy=AH-Math.round((L.wainH||24)*.75);R(L.wain,0,wy,AW,AH-wy);R(rshade(L.wain,1.2),0,wy,AW,1);R(rshade(L.wain,.7),0,wy+2,AW,1);for(let i=5;i<AW;i+=16)R(rshade(L.wain,.85),i,wy+5,1,AH-wy);}
  const person=[px+4,py+fig.top-3,FW-8,AH];
  const kinds=L.place.map((p,i)=>({p,i,P:RP[p[0]]})).filter(o=>o.P),isFloor=o=>!!o.P.floor;
  const order=[...kinds.filter(o=>!isFloor(o)).sort((a,b)=>b.P.w*b.P.h-a.P.w*a.P.h),...kinds.filter(isFloor).sort((a,b)=>a.P.w*a.P.h-b.P.w*b.P.h)];
  const placed=[],boxes=[],shown=[],over=(a,b,m=3)=>a[0]<b[0]+b[2]+m&&a[0]+a[2]+m>b[0]&&a[1]<b[1]+b[3]+m&&a[1]+a[3]+m>b[1];
  const freeX=right?(person[0])/2:(person[0]+person[2]+AW)/2;
  for(const o of order){if(shown.length>=4)break;const P=o.P,fl=isFloor(o);let best=null,bs=1e9;
    const ys=fl?[AH+Math.round(P.h*.35)-P.h]:(()=>{const a=[];for(let y=2;y<=AH-P.h-6;y+=1)a.push(y);return a;})();
    for(const y of ys)for(let xx=-Math.round(P.w*.25);xx<=AW-P.w*.75;xx+=1){const b=[xx,y,P.w,P.h];if(over(b,person,2)||placed.some(q=>over(b,q)))continue;
      const sc=Math.abs(xx+P.w/2-freeX)*.5+Math.abs(y+P.h/2-(fl?80:30))*.8;if(sc<bs){bs=sc;best=b;}}
    if(!best)continue;placed.push(best);shown.push(o.i);o.b=best;}
  for(const o of order.filter(o=>o.b).sort((a,b)=>(isFloor(b)?1:0)-(isFloor(a)?1:0))){const [,,,opt={}]=o.p;if(isFloor(o))k.shadow(o.b[0]+2,AH-2,o.b[2]-2,2);o.P.d(k,o.b[0],o.b[1],opt);
    const bx=Math.max(0,o.b[0]),by=Math.max(0,o.b[1]);boxes[o.i]=[bx*2,by*2,(Math.min(AW,o.b[0]+o.b[2])-bx)*2,(Math.min(AH,o.b[1]+o.b[3])-by)*2];}
  {const r=rseed(id+'cu'),fills=['smallframe','calendar','sconce'];let n=0;for(let t=0;t<80&&n<1;t++){const kd=fills[r()*fills.length|0],P=RP[kd],b=[Math.round(2+r()*(AW-P.w-4)),Math.round(3+r()*30),P.w,P.h];
    if(over(b,person,3)||placed.some(q=>over(b,q,4)))continue;placed.push(b);P.d(k,b[0],b[1],{pic:['bird','sea','plane','ship'][r()*4|0],frame:['#c8904a','#8a5a34','#5a5a62'][r()*3|0],col:L.wain||'#d2493c'});n++;}}
  x.fillStyle='rgba(30,18,40,.08)';x.fillRect(0,0,AW,AH);
  const gx=pcx,gy=py+fig.top+18,g=x.createRadialGradient(gx,gy,4,gx,gy,62);g.addColorStop(0,'rgba(255,238,200,.3)');g.addColorStop(1,'rgba(255,238,200,0)');x.fillStyle=g;x.fillRect(0,0,AW,AH);
  const vg=x.createRadialGradient(AW/2,AH*.5,AH*.4,AW/2,AH*.5,AW*.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(30,14,40,.36)');x.fillStyle=vg;x.fillRect(0,0,AW,AH);
  const im=x.getImageData(0,0,AW,AH),d=im.data,B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  for(let yy=0;yy<AH;yy++)for(let xx=0;xx<AW;xx++){const o=(yy*AW+xx)*4,t=(B4[(yy&3)*4+(xx&3)]/16-.5)*8;for(let ch=0;ch<3;ch++)d[o+ch]=Math.max(0,Math.min(255,Math.round((d[o+ch]+t)/6)*6));}
  x.putImageData(im,0,0);
  const c=document.createElement('canvas');c.width=RW;c.height=RH;const cx=c.getContext('2d');cx.imageSmoothingEnabled=false;cx.drawImage(h,0,0,RW,RH);
  return _closeBase[id]={c,boxes,shown,fig,px:px*2,py:py*2};}
function drawClose(cv,id,sel,t){const Rm=ROOMS[id],x=cv.getContext('2d');x.imageSmoothingEnabled=false;const v=log.visits[id]||{seen:[]};if(!LAYOUT[id])return;
  const B=closeBase(id),f=B.fig;x.drawImage(B.c,0,0);Rm._shown=B.shown;
  Rm.props.forEach((p,i)=>{p._b=B.boxes[i];});
  // the person: a slow breath (the shoulders rise a pixel) and a blink now and then
  const br=Math.sin(t*1.7)>.55?1:0,px=B.px,py=B.py+2-br;x.drawImage(f.c,px,py,f.c.width*2,f.c.height*2);
  if(Math.sin(t*1.3+id.length)>.97){const e=f.eyes;x.fillStyle=f.skin;for(const ex of [e.xl,e.xr])x.fillRect(px+(ex+1)*2,py+(e.y-1)*2,(e.w)*2,(e.h+1)*2);x.fillStyle='rgba(40,24,30,.6)';for(const ex of [e.xl,e.xr])x.fillRect(px+(ex+1)*2,py+(e.y+e.h-1)*2,e.w*2,2);}
  Rm._whoB=[px+8,py+f.top*2,f.c.width*2-16,RH-py-f.top*2];
  if(sel==='who'){x.strokeStyle='#ffd36b';x.lineWidth=1;const b=Rm._whoB;x.strokeRect(b[0]+.5,b[1]+.5,b[2]-1,b[3]-1);}
  Rm.props.forEach((p,i)=>{const b=p._b;if(!b)return;
    if(sel===i){x.strokeStyle='#ffd36b';x.lineWidth=1;x.strokeRect(b[0]-1.5,b[1]-1.5,b[2]+3,b[3]+3);}
    else if(!v.seen.includes(i)){const bl=(Math.sin(t*4+i*1.7)+1)/2,sx=b[0]+b[2]-3,sy=Math.max(4,b[1]-3-bl*2);x.fillStyle=K_;x.fillRect(sx-2,sy-2,7,7);x.fillStyle=bl>.5?'#fff2b0':'#ffd36b';x.fillRect(sx-1,sy+1,5,1);x.fillRect(sx+1,sy-1,1,5);}});}
