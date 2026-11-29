/* ---------- the islanders' rooms, drawn properly ----------
   Each room is a little stage in one-point perspective: ceiling, back wall, two side walls and a floor that recede to
   a vanishing point, so it reads as a space you're standing in rather than a strip. Walls and floors have real
   materials (plaster, wallpaper, boards, stone, corrugated tin, tile), side walls carry a window or a door, light from
   the window falls across the floor, and the person who lives there stands in their own room. Furniture is drawn
   with a light from the upper left: a bright top edge, a dark underside and a soft contact shadow, plus small clutter
   that isn't tappable but makes the place feel lived in. A light ordered dither over the whole picture ties it
   together like the rest of the game. Tappable things keep their sparkle until you've asked about them. */
const BW0=44,BW1=276,BT=18,BB=116,VPX=160;   // back wall left/right/top/bottom, vanishing point x
const K_='#241c2e';
/* ---- small drawing helpers (all integer pixels) ---- */
function rctx(x){const R=(c,a,b,w,h)=>{if(w<=0||h<=0)return;x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h));};
  /* a solid block lit from the upper left: outline, bright top and left edges, darker right edge and underside */
  const box=(a,b,w,h,c,o={})=>{R(K_,a,b,w,h);R(c,a+1,b+1,w-2,h-2);R(rshade(c,1.18),a+1,b+1,w-2,1);R(rshade(c,1.08),a+1,b+2,1,h-3);R(rshade(c,.84),a+w-2,b+2,1,h-3);R(rshade(c,.72),a+1,b+h-2,w-2,1);};
  const grain=(a,b,w,h,c,seed)=>{const r=rseed(seed);for(let k=0;k<w*h/28;k++){const gx=a+r()*w,gy=b+r()*h;R(rshade(c,r()<.5?.88:1.08),gx,gy,2+r()*5|0,1);}};
  const disc=(cx,cy,rad,c)=>{for(let j=-rad;j<=rad;j++){const w=Math.round(Math.sqrt(Math.max(0,rad*rad-j*j)));R(c,cx-w,cy+j,w*2+1,1);}};
  const shadow=(a,b,w,h=3)=>{x.fillStyle='rgba(20,10,30,.28)';x.fillRect(a,b,w,h);x.fillStyle='rgba(20,10,30,.14)';x.fillRect(a-2,b+h,w+4,2);};
  return {R,box,grain,disc,shadow};}
/* ---- wall and floor materials, drawn into flat swatches that the perspective code wraps onto the room ---- */
function wallSwatch(L,w,h,seed){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),{R,grain}=rctx(x),r=rseed(seed),W=L.wall,m=L.mat||'plaster';
  R(W,0,0,w,h);
  if(m==='plaster'){for(let k=0;k<w*h/9;k++)R(rshade(W,r()<.5?.965:1.035),r()*w,r()*h,1+r()*2|0,1);}
  else if(m==='stripes'){for(let i=0;i<w;i+=10){R(rshade(W,.92),i,0,4,h);R(rshade(W,1.06),i+5,0,1,h);}}
  else if(m==='flowers'){for(let j=4;j<h;j+=12)for(let i=(j/12|0)%2*6;i<w;i+=12){R(rshade(W,.86),i,j,3,3);R(L.accent||rshade(W,.7),i+1,j+1,1,1);R(rshade(W,.92),i+1,j+3,1,2);}}
  else if(m==='boards'){for(let j=0;j<h;j+=9){R(rshade(W,.8),0,j,w,1);R(rshade(W,1.1),0,j+1,w,1);}grain(0,0,w,h,W,seed+'g');for(let j=0;j<h;j+=9)for(let i=(j*7)%37;i<w;i+=37)R(rshade(W,.7),i,j+1,1,8);}
  else if(m==='planks'){for(let i=0;i<w;i+=11){R(rshade(W,.78),i,0,1,h);R(rshade(W,1.08),i+1,0,1,h);}grain(0,0,w,h,W,seed+'g');}
  else if(m==='stone'){for(let j=0,row=0;j<h;j+=10,row++)for(let i=-(row%2)*9;i<w;i+=18){const s=rshade(W,.9+r()*.2);R(rshade(W,.72),i,j,18,10);R(s,i+1,j+1,16,8);R(rshade(s,1.12),i+1,j+1,16,1);}}
  else if(m==='tin'){for(let i=0;i<w;i+=6){R(rshade(W,.82),i,0,2,h);R(rshade(W,1.12),i+3,0,1,h);}for(let j=0;j<h;j+=34)R(rshade(W,.7),0,j,w,1);for(let k=0;k<12;k++)R('#8a5a3a55',r()*w,r()*h,2,4+r()*8);}
  else if(m==='tile'){for(let j=0;j<h;j+=8)for(let i=0;i<w;i+=8){R(rshade(W,.85),i,j,8,1);R(rshade(W,.85),i,j,1,8);}}
  // a wainscot or a skirting board at the foot
  if(L.wain){const wy=h-L.wainH;R(L.wain,0,wy,w,L.wainH);for(let i=0;i<w;i+=14){R(rshade(L.wain,.85),i,wy+3,1,L.wainH-4);R(rshade(L.wain,1.1),i+1,wy+3,1,L.wainH-4);}R(rshade(L.wain,1.25),0,wy,w,1);R(rshade(L.wain,.7),0,wy+2,w,1);}
  R(rshade(L.skirt||'#5a3a2a',1),0,h-4,w,4);R(rshade(L.skirt||'#5a3a2a',1.25),0,h-4,w,1);return c;}
function floorSwatch(L,w,h,seed){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),{R,grain}=rctx(x),r=rseed(seed),F=L.floor,m=L.fl||'planks';
  R(F,0,0,w,h);
  if(m==='planks'){for(let i=0;i<w;i+=14){R(rshade(F,.75),i,0,1,h);R(rshade(F,1.1),i+1,0,1,h);for(let j=(i*13)%60;j<h;j+=60)R(rshade(F,.72),i,j,14,1);}grain(0,0,w,h,F,seed+'f');}
  else if(m==='stone'){for(let j=0,row=0;j<h;j+=16,row++)for(let i=-(row%2)*14;i<w;i+=28){const s=rshade(F,.88+r()*.22);R(rshade(F,.7),i,j,28,16);R(s,i+1,j+1,26,14);}}
  else if(m==='tile'){for(let j=0;j<h;j+=16)for(let i=0;i<w;i+=16){R((i/16+j/16)%2?rshade(F,.9):F,i,j,16,16);R(rshade(F,.75),i,j,16,1);R(rshade(F,.75),i,j,1,16);}}
  else if(m==='concrete'){for(let k=0;k<w*h/6;k++)R(rshade(F,r()<.5?.94:1.05),r()*w,r()*h,1,1);for(let k=0;k<5;k++){const ox=r()*w,oy=r()*h;for(let j=0;j<10;j++)R('#20182a22',ox+r()*16,oy+r()*8,4,2);}for(let i=0;i<w;i+=64)R(rshade(F,.82),i,0,1,h);}
  else if(m==='sand'||m==='straw'){for(let k=0;k<w*h/4;k++)R(rshade(F,r()<.5?.86:1.12),r()*w,r()*h,m==='straw'?3+r()*3|0:1,1);}
  // a rug in the middle of the room, if there is one (pattern bands)
  if(L.rug){const rw=w*.46,rh=h*.5,rx=(w-rw)/2,ry=h*.3,C=L.rug;R(rshade(C,.7),rx-1,ry-1,rw+2,rh+2);R(C,rx,ry,rw,rh);R(rshade(C,1.25),rx+4,ry+4,rw-8,2);R(rshade(C,1.25),rx+4,ry+rh-6,rw-8,2);
    R(rshade(C,.8),rx+8,ry+9,rw-16,rh-18);for(let i=rx+12;i<rx+rw-12;i+=10){R(L.rug2||rshade(C,1.35),i,ry+rh/2-2,4,4);}for(let i=rx;i<rx+rw;i+=4){R(rshade(C,1.3),i,ry-3,1,2);R(rshade(C,1.3),i,ry+rh+1,1,2);}}
  return c;}
/* wrap a swatch onto a side wall (column by column) or the floor/ceiling (row by row) so it recedes properly */
function sideWall(x,src,left){const n=BW0;for(let i=0;i<n;i++){const t=i/n,col=left?i:RW-1-i,yt=t*BT,yb=RH-(RH-BB)*t,u=left?Math.pow(t,1.6)*.999:Math.pow(t,1.6)*.999;
    x.drawImage(src,Math.floor((left?u:1-u)*(src.width-1)),0,1,src.height,col,yt,1,yb-yt+1);}}
function floorWrap(x,src){for(let y=BB;y<RH;y++){const t=(y-BB)/(RH-BB),xl=BW0*(1-t),xr=BW1+(RW-BW1)*t,v=Math.pow(t,.75);x.drawImage(src,0,Math.floor(v*(src.height-1)),src.width,1,xl,y,xr-xl,1);}}
function ceilWrap(x,L){for(let y=0;y<BT;y++){const t=1-y/BT,xl=BW0*(1-t),xr=BW1+(RW-BW1)*t;x.fillStyle=rshade(L.ceil||rshade(L.wall,.85),.82+.18*(1-t));x.fillRect(xl,y,xr-xl,1);}
  if(L.beams!==false){x.fillStyle=rshade(L.beam||'#5a3a2a',1);for(let k=0;k<4;k++){const y=BT*(k/4)*(.6+.1*k);x.fillRect(BW0*(1-(1-y/BT)),Math.round(y),BW1-BW0+2*BW0*(1-y/BT),2);}
    x.fillStyle=rshade(L.beam||'#5a3a2a',.7);x.fillRect(BW0,BT-1,BW1-BW0,1);}}
/* a window or a door painted onto a side-wall swatch (before it is wrapped) */
function sideFeature(sw,kind,L){const x=sw.getContext('2d'),{R,box}=rctx(x),h=sw.height,w=sw.width;
  if(kind==='window'){const a=Math.round(w*.25),b=Math.round(h*.22),ww=Math.round(w*.5),wh=Math.round(h*.36);R(K_,a-2,b-2,ww+4,wh+4);R(L.frame||'#e8dcc8',a-1,b-1,ww+2,wh+2);
    R(L.sky||'#a8d0ec',a+1,b+1,ww-2,wh*.55);R(rshade(L.sky||'#a8d0ec',1.12),a+1,b+1+wh*.55,ww-2,wh*.15);R(L.sea||'#3f7fb0',a+1,b+1+wh*.7,ww-2,wh*.3-2);R(L.frame||'#e8dcc8',a+ww/2-1,b,3,wh);R(L.frame||'#e8dcc8',a,b+wh/2-1,ww,3);
    R(rshade(L.frame||'#e8dcc8',.75),a-4,b+wh+1,ww+8,4);R('#ffffff',a+5,b+8,10,3);R('#ffffff',a+7,b+6,5,2);
    if(L.curtain){R(L.curtain,a-6,b-4,7,wh+8);R(L.curtain,a+ww-1,b-4,7,wh+8);for(let k=0;k<wh+8;k+=4){R(rshade(L.curtain,.8),a-4,b-4+k,1,2);R(rshade(L.curtain,.8),a+ww+2,b-4+k,1,2);}}}
  else if(kind==='door'){const a=Math.round(w*.3),dw=Math.round(w*.42),dh=Math.round(h*.6),b=h-4-dh;R(K_,a-3,b-3,dw+6,dh+3);R(rshade(L.wain||'#7a4a2a',1.1),a-2,b-2,dw+4,dh+2);
    box(a,b,dw,dh,L.door||'#8a5a34');R(rshade(L.door||'#8a5a34',.85),a+4,b+5,dw-8,dh*.38);R(rshade(L.door||'#8a5a34',.85),a+4,b+dh*.5,dw-8,dh*.42);R('#e0b24a',a+dw-8,b+dh*.5,3,3);}
  else if(kind==='shelf'){const a=Math.round(w*.2),b=Math.round(h*.3);for(let k=0;k<3;k++){R(K_,a,b+k*26,w*.6,3);R('#8a5a34',a,b+k*26,w*.6,2);const r=rseed('ss'+k);let xx=a+3;while(xx<a+w*.6-6){const bh=8+r()*8|0,bw=3+r()*3|0;R(K_,xx,b+k*26-bh,bw,bh);R(['#c2453a','#3f6f8f','#e8a33a','#5b7f3a','#e8dcc0'][r()*5|0],xx,b+k*26-bh+1,bw-1,bh-1);xx+=bw+(r()<.2?4:0);}}}}
/* ---- the prop kit. Each has a size; floor things stand on the floor in front of the back wall ---- */
const RP={
  window:{w:46,h:40,d(k,x,y,o){const {R}=k,fr=o.frame||'#e8dcc8';R(K_,x,y,46,40);R(fr,x+1,y+1,44,38);R(o.sky||'#9cc8e8',x+4,y+4,38,14);R(rshade(o.sky||'#9cc8e8',1.12),x+4,y+18,38,6);
    if(o.hills)R(o.hills,x+4,y+20,38,4);R(o.sea||'#3f7fb0',x+4,y+24,38,12);for(let i=0;i<38;i+=5)R(rshade(o.sea||'#3f7fb0',1.25),x+4+i,y+27+(i%3),3,1);if(o.land!==false){R(o.land||'#5f9a4a',x+24,y+21,12,4);R(rshade(o.land||'#5f9a4a',1.2),x+26,y+20,6,1);}
    R('#ffffff',x+8,y+8,9,3);R('#ffffff',x+10,y+6,5,2);R('#ffffffaa',x+30,y+10,6,2);R(fr,x+22,y+3,3,34);R(fr,x+3,y+18,40,3);R(rshade(fr,1.15),x+1,y+1,44,1);
    R(K_,x-3,y+38,52,4);R(rshade(fr,.85),x-2,y+38,50,3);R(rshade(fr,1.1),x-2,y+38,50,1);if(o.pot){R(K_,x+4,y+31,8,7);R('#c2553f',x+5,y+32,6,6);R('#4f9a44',x+3,y+26,10,6);R(o.pot,x+6,y+26,2,2);}
    if(o.curtain){for(const cx of [x-6,x+42]){R(K_,cx,y-3,10,44);R(o.curtain,cx+1,y-2,8,42);for(let j=0;j<42;j+=3)R(rshade(o.curtain,.82),cx+3+(j%6?2:0),y-2+j,1,2);}R(K_,x-8,y-5,62,2);}}},
  bookcase:{w:36,h:70,floor:1,d(k,x,y,o){const {R,box}=k,wd=o.wood||'#7a4a2a',r=rseed(o.seed||'bc'),C=o.cols||['#c2453a','#3f6f8f','#e8a33a','#5b7f3a','#6a5a8c','#e8dcc0','#8a4a2a','#2f6a5a'];
    box(x,y,36,70,wd);R(rshade(wd,.55),x+3,y+3,30,64);for(let s=0;s<4;s++){const sy=y+3+s*16;R(wd,x+2,sy+14,32,2);R(rshade(wd,1.25),x+2,sy+14,32,1);
      let xx=x+4;const kind=o.items||'books';while(xx<x+31){const t=kind==='mixed'?(r()<.35?'j':r()<.15?'o':'b'):kind==='jars'?'j':kind==='bottles'?'q':'b',c=C[r()*C.length|0];
        if(t==='b'){const bw=2+(r()*2|0),bh=9+(r()*4|0);if(xx+bw>x+32)break;R(K_,xx,sy+14-bh,bw+1,bh);R(c,xx,sy+15-bh,bw,bh-1);R(rshade(c,1.3),xx,sy+15-bh,1,bh-1);R(rshade(c,.7),xx,sy+11-bh+bh/2,bw,1);if(r()<.12){R(K_,xx+bw+1,sy+5,9,2);R(c,xx+bw+1,sy+6,9,1);xx+=10;}xx+=bw+1+(r()<.15?2:0);}
        else if(t==='j'){if(xx+6>x+32)break;R(K_,xx,sy+5,6,9);R(c,xx+1,sy+7,4,6);R('#ffffff88',xx+1,sy+7,1,4);R(rshade(wd,1.3),xx,sy+4,6,2);xx+=7;}
        else if(t==='q'){if(xx+4>x+32)break;R(K_,xx,sy+3,4,11);R(c,xx+1,sy+7,2,6);R(c,xx+1,sy+3,2,3);R('#ffffff77',xx+1,sy+8,1,3);xx+=5;}
        else {if(xx+7>x+32)break;R(K_,xx,sy+8,7,6);R('#c8ccd2',xx+1,sy+9,5,4);xx+=8;}}}}},
  shelf:{w:40,h:26,d(k,x,y,o){RP.bookcase.d(k,x,y-44,{...o,wall:1});}},
  wallshelf:{w:44,h:22,d(k,x,y,o){const {R}=k,wd=o.wood||'#8a5a34',r=rseed(o.seed||'ws'),C=o.cols||['#e8dcc0','#c8904a','#3f8f8a','#c2453a'];
    for(const sy of [y+10,y+21]){R(K_,x,sy,44,3);R(wd,x,sy,44,2);R(rshade(wd,1.25),x,sy,44,1);R(K_,x+4,sy+2,2,3);R(K_,x+38,sy+2,2,3);let xx=x+2;
      while(xx<x+40){const c=C[r()*C.length|0],t=o.items||'jars';if(t==='jars'){R(K_,xx,sy-8,6,8);R(c,xx+1,sy-7,4,7);R('#ffffff88',xx+1,sy-6,1,4);R(rshade(c,.7),xx,sy-9,6,2);xx+=7;}
        else if(t==='parcels'){const pw=7+(r()*4|0),ph=5+(r()*4|0);R(K_,xx,sy-ph,pw,ph);R('#c8904a',xx+1,sy-ph+1,pw-2,ph-1);R('#8a5a28',xx+pw/2|0,sy-ph+1,1,ph-1);R('#f4ead6',xx+2,sy-ph+2,3,2);xx+=pw+1;}
        else {const bh=6+(r()*3|0);R(K_,xx,sy-bh,3,bh);R(c,xx,sy-bh+1,2,bh-1);xx+=3;}}}}},
  peg:{w:50,h:34,d(k,x,y,o){const {R}=k;R(K_,x,y,50,34);R('#c8a070',x+1,y+1,48,32);for(let j=3;j<33;j+=4)for(let i=3;i<49;i+=4)R('#9a7448',x+i,y+j,1,1);R('#d8b888',x+1,y+1,48,1);
    const t=o.tools||'shop',G='#a8aeb6',GD='#5a6068',GL='#d8dce2',W='#7a4a2a';
    if(t==='shop'){R(K_,x+4,y+4,4,22);R(G,x+5,y+5,2,20);R(K_,x+2,y+3,8,4);R(G,x+3,y+4,6,2);R(GL,x+3,y+4,6,1);R(K_,x+12,y+11,4,17);R(W,x+13,y+12,2,15);R(K_,x+10,y+6,9,6);R(G,x+11,y+7,7,4);R(GL,x+11,y+7,7,1);
      for(const [i,c] of [[21,'#d2493c'],[26,'#3f6f8f'],[31,'#e8a33a']]){R(K_,i,y,0,0);R(K_,x+i,y+14,4,13);R(c,x+i+1,y+15,2,11);R(G,x+i+1,y+5,2,9);}
      R(K_,x+37,y+4,11,14);R(G,x+38,y+5,9,12);for(let i=0;i<9;i+=2)R(GD,x+38+i,y+16,1,2);R(K_,x+40,y+18,5,9);R(W,x+41,y+19,3,7);
      R(K_,x+3,y+28,44,1);for(let i=0;i<6;i++){R(K_,x+4+i*7,y+29,5,4);R(['#c8ccd2','#e8a33a','#d2493c'][i%3],x+5+i*7,y+30,3,2);}}
    else if(t==='garden'){R(K_,x+4,y+4,7,11);R(G,x+5,y+5,5,9);R(K_,x+6,y+15,3,14);R(W,x+7,y+16,1,12);R(K_,x+15,y+4,3,16);R(K_,x+19,y+4,3,16);R(G,x+16,y+5,1,14);R(G,x+20,y+5,1,14);R(K_,x+14,y+19,9,9);R('#3f8f4a',x+15,y+20,7,7);
      R(K_,x+27,y+4,14,10);R('#e8a33a',x+28,y+5,12,8);R(K_,x+33,y+14,3,16);R(W,x+34,y+14,1,15);R(K_,x+42,y+12,6,16);R('#5b7f3a',x+43,y+13,4,14);R(K_,x+4,y+29,42,1);}
    else if(t==='climb'){for(const [i,c] of [[3,'#3f8fc0'],[17,'#e2703f']]){R(K_,x+i,y+4,13,14);R(c,x+i+1,y+5,11,12);R('#f4ead6',x+i+4,y+8,5,6);R(c,x+i+5,y+9,3,4);R(rshade(c,1.3),x+i+1,y+5,11,1);R(K_,x+i+5,y+18,3,12);R(c,x+i+6,y+18,1,11);}
      for(let n=0;n<5;n++){R(K_,x+33+n*3,y+4,2,9);R(G,x+33+n*3,y+5,1,7);R(GL,x+33+n*3,y+12,2,2);}R(K_,x+32,y+18,16,12);R('#d2493c',x+33,y+19,14,10);R('#f4f0e6',x+38,y+21,4,6);R('#f4f0e6',x+36,y+23,8,2);}
    else if(t==='kitchen'){R(K_,x+3,y+4,14,14);R('#3a3440',x+4,y+5,12,12);R('#5a5462',x+5,y+6,10,2);R(K_,x+9,y+18,3,12);R('#5a3a2a',x+10,y+18,1,11);R(K_,x+21,y+3,4,18);R(G,x+22,y+4,2,16);R(K_,x+19,y+20,8,6);R(G,x+20,y+21,6,4);
      R(K_,x+30,y+3,4,22);R('#c8904a',x+31,y+4,2,20);R(K_,x+28,y+24,8,5);R('#c8904a',x+29,y+25,6,3);R(K_,x+38,y+5,10,10);R('#b87a3a',x+39,y+6,8,8);R(rshade('#b87a3a',1.3),x+40,y+7,3,2);R(K_,x+42,y+15,3,14);R('#c8904a',x+43,y+15,1,13);}}},
  bench:{w:70,h:36,floor:1,d(k,x,y,o){const {R,box,grain}=k,wd=o.wood||'#8a5a34';box(x,y+10,70,6,wd);grain(x+1,y+11,68,4,wd,'bn');R(K_,x+3,y+16,5,20);R(rshade(wd,.8),x+4,y+16,3,19);R(K_,x+62,y+16,5,20);R(rshade(wd,.8),x+63,y+16,3,19);
    R(K_,x+3,y+28,64,3);R(rshade(wd,.85),x+4,y+29,62,1);R(K_,x+12,y+21,12,8);R('#8a5a28',x+13,y+22,10,6);R(K_,x+30,y+23,10,6);R('#5a6068',x+31,y+24,8,4);
    const t=o.top||'papers',G='#a8aeb6';
    if(t==='engine'){R(K_,x+8,y-3,22,14);R('#8a9098',x+9,y-2,20,12);for(let i=0;i<6;i++)R('#5a6068',x+10+i*3,y-2,1,12);R('#c8ccd2',x+9,y-2,20,1);R(K_,x+31,y+3,7,8);R('#d2493c',x+32,y+4,5,6);R(K_,x+42,y+5,12,4);R(G,x+43,y+6,10,2);R(K_,x+57,y+1,7,9);R('#e8a33a',x+58,y+2,5,7);R('#3a3440',x+59,y,3,2);}
    else if(t==='papers'){R(K_,x+8,y+5,18,6);R('#f4ead6',x+9,y+5,16,4);R('#e8dcc0',x+11,y+3,14,3);R(K_,x+32,y+1,14,10);R('#e8dcc0',x+33,y+2,12,8);R('#3f6f8f',x+35,y+4,8,1);R('#3f6f8f',x+35,y+6,6,1);R(K_,x+51,y+2,7,9);R('#3f6f8f',x+52,y+3,5,7);R('#ffffff',x+53,y+4,2,2);}
    else if(t==='rocks'){for(const [a,c,s] of [[6,'#8a8a92',8],[17,'#c2553f',7],[27,'#3a3434',9],[39,'#d8c8a8',6],[48,'#6a7a54',8],[59,'#e8a33a',5]]){R(K_,x+a,y+10-s,s+2,s);R(c,x+a+1,y+11-s,s,s-1);R(rshade(c,1.3),x+a+1,y+11-s,s/2|0,1);R('#f4ead6',x+a+2,y+9,3,1);}}
    else if(t==='lantern'){for(const [a,c] of [[6,'#ff9a3a'],[22,'#ffd36b'],[38,'#d2493c']]){R(K_,x+a,y-4,13,15);R(c,x+a+1,y-3,11,13);R(rshade(c,1.25),x+a+3,y-2,3,11);R(rshade(c,.75),x+a+1,y+2,11,1);R(rshade(c,.75),x+a+1,y+6,11,1);R(K_,x+a+4,y-6,5,2);}
      R(K_,x+54,y+2,12,9);R('#f4ead6',x+55,y+3,10,7);R('#e8dcc0',x+57,y+5,6,1);R(K_,x+50,y+6,2,4);}
    else if(t==='apples'){R(K_,x+8,y-1,30,12);R('#a8743e',x+9,y,28,10);R(rshade('#a8743e',1.2),x+9,y,28,1);R('#7a4a28',x+9,y+5,28,1);for(let i=0;i<8;i++){R(K_,x+10+i*3.4,y-4,5,5);R(i%3?'#d2493c':'#e8a33a',x+11+i*3.4,y-3,3,3);R('#ffffff',x+11+i*3.4,y-3,1,1);}
      R(K_,x+44,y+2,18,9);R('#f4ead6',x+45,y+3,16,7);R('#e8a33a',x+47,y+4,12,4);R('#c8803a',x+48,y+5,10,1);}
    else if(t==='bottles'){for(let i=0;i<8;i++){const c=['#5b7f3a','#c2453a','#e8a33a','#3f8fc0','#f4ead6','#8a4a2a','#6a5a8c','#5b7f3a'][i];R(K_,x+5+i*8,y-2,5,12);R(c,x+6+i*8,y+2,3,7);R(c,x+7+i*8,y-2,1,4);R('#ffffff77',x+6+i*8,y+3,1,4);}}
    else if(t==='bowls'){R(K_,x+6,y+4,20,7);R('#f4ead6',x+7,y+5,18,4);R(rshade('#f4ead6',.85),x+9,y+5,14,1);R(K_,x+30,y+2,18,9);R('#c8904a',x+31,y+3,16,7);R('#e8dcc0',x+33,y+3,12,2);R(K_,x+52,y-2,10,13);R('#e8dcc0',x+53,y-1,8,11);R('#c8a070',x+54,y-3,6,2);}
    else if(t==='paint'){for(let i=0;i<6;i++){const c=['#3f6fb0','#2f4f9a','#6a8ab8','#e8a33a','#c2453a','#f4ead6'][i];R(K_,x+5+i*7,y+2,6,9);R(c,x+6+i*7,y+3,4,7);R(rshade(c,1.3),x+6+i*7,y+3,4,1);}
      R(K_,x+50,y-6,2,17);R(K_,x+55,y-8,2,19);R(K_,x+60,y-5,2,16);R('#3f6fb0',x+55,y-9,2,3);R('#e8a33a',x+50,y-7,2,2);R(K_,x+47,y+8,18,3);R('#c8a070',x+48,y+8,16,2);}
    else if(t==='cheese'){for(const [a,s] of [[8,10],[22,13],[40,9]]){R(K_,x+a,y+10-s/2,s+2,s/2+1);R('#f4e8b8',x+a+1,y+11-s/2,s,s/2);R('#e8d088',x+a+1,y+10,s,1);}R(K_,x+54,y+4,10,7);R('#c8ccd2',x+55,y+5,8,1);R('#8a5a34',x+55,y+6,3,4);}}},
  desk:{w:56,h:34,floor:1,d(k,x,y,o){const {R,box,grain}=k,wd=o.wood||'#7a4a2a';box(x,y+12,56,5,wd);grain(x+1,y+13,54,3,wd,'dk');box(x+2,y+17,18,17,rshade(wd,.92));R(K_,x+6,y+22,10,1);R(K_,x+6,y+28,10,1);R('#e0b24a',x+10,y+21,2,2);R('#e0b24a',x+10,y+27,2,2);
    R(K_,x+50,y+17,4,17);R(rshade(wd,.8),x+51,y+17,2,17);
    R(K_,x+30,y+2,2,11);R(K_,x+26,y-3,11,6);R(o.lamp||'#3f8f4a',x+27,y-2,9,4);R(rshade(o.lamp||'#3f8f4a',1.3),x+27,y-2,9,1);R('#fff2b0',x+28,y+2,7,1);R(K_,x+27,y+11,7,2);
    R(K_,x+38,y+8,15,5);R('#f4ead6',x+39,y+8,13,3);R(K_,x+40,y+9,9,1);R(K_,x+6,y+3,7,10);R(o.mug||'#d2493c',x+7,y+4,5,8);R(rshade(o.mug||'#d2493c',1.3),x+7,y+4,1,7);R(K_,x+12,y+6,2,4);
    R(K_,x+15,y+7,9,6);R('#3f6f8f',x+16,y+8,7,4);R('#e8dcc0',x+16,y+8,7,1);}},
  chair:{w:30,h:36,floor:1,d(k,x,y,o){const {R}=k,c=o.col||'#8a5434';R(K_,x+3,y,24,22);R(c,x+4,y+1,22,20);R(rshade(c,1.2),x+5,y+2,8,10);R(rshade(c,.82),x+20,y+3,5,17);for(const bx of [x+8,x+15,x+22])R(rshade(c,.85),bx,y+6,1,1);
    R(K_,x,y+14,30,12);R(c,x+1,y+15,28,10);R(rshade(c,1.15),x+1,y+15,28,2);R(rshade(c,.75),x+1,y+23,28,2);R(K_,x,y+10,6,16);R(c,x+1,y+11,4,14);R(K_,x+24,y+10,6,16);R(c,x+25,y+11,4,14);
    R(K_,x+3,y+26,4,10);R(K_,x+23,y+26,4,10);R('#5a3a2a',x+4,y+26,2,9);R('#5a3a2a',x+24,y+26,2,9);if(o.throw){R(o.throw,x+2,y+16,12,9);for(let i=0;i<12;i+=3)R(rshade(o.throw,.75),x+2+i,y+24,1,3);}}},
  plant:{w:22,h:34,floor:1,d(k,x,y,o){const {R}=k,g=o.leaf||'#4f9a44';R(K_,x+4,y+20,14,14);R('#c2553f',x+5,y+21,12,12);R('#e2703f',x+5,y+21,3,12);R(rshade('#c2553f',.75),x+5,y+31,12,2);R(K_,x+3,y+19,16,3);R('#d8704a',x+4,y+20,14,1);
    const r=rseed('pl'+x);for(let i=0;i<16;i++){const a=-Math.PI*(.1+.8*r()),L=6+r()*12,bx=x+11+Math.cos(a)*L,by=y+20+Math.sin(a)*L;R(K_,bx-2,by-1,5,4);R(r()<.5?g:rshade(g,1.25),bx-1,by,3,2);}
    if(o.flower)for(let i=0;i<5;i++){const fx=x+3+r()*16,fy=y+r()*12;R(K_,fx-1,fy-1,4,4);R(o.flower,fx,fy,2,2);}}},
  stove:{w:32,h:40,floor:1,d(k,x,y,o){const {R,box}=k;R(K_,x+20,y-90,6,92);R('#3a3440',x+21,y-90,4,92);R('#5a5462',x+21,y-90,1,92);R(K_,x+18,y-30,10,3);
    box(x,y+10,32,30,'#3a3440');R('#2a2430',x+5,y+20,22,12);R('#ff8a2a',x+7,y+23,18,8);R('#ffd36b',x+10,y+25,12,4);R('#fff2b0',x+13,y+26,6,2);for(let i=7;i<25;i+=3)R('#2a2430',x+i,y+22,1,10);R(K_,x-1,y+9,34,3);R('#5a5462',x,y+10,32,1);
    R(K_,x+2,y+38,4,3);R(K_,x+26,y+38,4,3);const P=o.pot||'#8a9098';R(K_,x+4,y,15,10);R(P,x+5,y+1,13,8);R(rshade(P,1.3),x+6,y+2,4,6);R(K_,x+9,y-2,5,2);R(K_,x+18,y+3,4,2);
    R('#ffffff88',x+8,y-7,2,4);R('#ffffff66',x+11,y-12,2,4);R('#ffffff44',x+9,y-16,2,3);}},
  display:{w:44,h:34,d(k,x,y,o){const {R}=k,wd=o.wood||'#7a4a2a',C=o.items||['#8a8a92','#c2553f','#d8c8a8','#3a3434','#e8a33a','#6a7a54'];R(K_,x,y,44,34);R(wd,x+1,y+1,42,32);R(rshade(wd,1.2),x+1,y+1,42,1);
    R('#bcd8e2',x+4,y+4,36,26);R('#d8ecf2',x+4,y+4,36,2);R(wd,x+4,y+16,36,2);
    for(let row=0;row<2;row++)for(let i=0;i<6;i++){const c=C[(i+row*3)%C.length],ix=x+6+i*6,iy=y+6+row*12,s=o.shape||'rock';
      if(s==='rock'){R(K_,ix,iy+5,5,5);R(c,ix+1,iy+6,3,3);R(rshade(c,1.3),ix+1,iy+6,2,1);}else if(s==='shell'){R(K_,ix,iy+5,6,5);R(c,ix+1,iy+6,4,3);R(rshade(c,1.3),ix+2,iy+5,2,1);R(rshade(c,.75),ix+2,iy+8,1,1);}
      else if(s==='bottle'){R(K_,ix+1,iy+1,4,9);R(c,ix+2,iy+4,2,5);}else if(s==='egg'){R(K_,ix,iy+3,5,7);R(c,ix+1,iy+4,3,5);R('#ffffff',ix+1,iy+4,1,2);}
      else if(s==='bell'){R(K_,ix,iy+3,5,7);R(c,ix+1,iy+4,3,5);R(rshade(c,1.3),ix+1,iy+4,1,4);R(K_,ix+1,iy+1,3,2);}else if(s==='badge'){R(K_,ix,iy+3,5,7);R(c,ix+1,iy+4,3,3);R('#e8dcc0',ix+1,iy+7,3,2);R(K_,ix+2,iy+2,1,1);}
      else if(s==='model'){R(K_,ix-1,iy+5,7,3);R(c,ix,iy+6,5,1);R(K_,ix+2,iy+2,1,7);R('#f4ead6',ix+3,iy+3,2,3);}}
    R('#ffffffaa',x+6,y+5,1,9);R('#ffffffaa',x+6,y+19,1,8);R('#ffffff66',x+8,y+5,1,4);R('#e0b24a',x+21,y+31,3,2);}},
  map:{w:50,h:34,d(k,x,y,o){const {R}=k;R(K_,x,y,50,34);R('#e8dcb8',x+1,y+1,48,32);R('#b8d4dc',x+4,y+4,42,26);for(let i=0;i<42;i+=6)R('#a8c8d4',x+4+i,y+4,1,26);for(let j=0;j<26;j+=6)R('#a8c8d4',x+4,y+4+j,42,1);
    for(const [a,b,w,h] of [[7,7,8,5],[18,15,5,4],[27,6,9,6],[37,17,5,5],[10,20,7,4],[29,22,4,3],[41,8,3,3]]){R('#c8b078',x+a,y+b,w,h);R('#8a7a48',x+a,y+b+h-1,w,1);R('#d8c088',x+a,y+b,w,1);}
    for(let i=0;i<9;i++)R('#d2493c',x+12+i*3,y+12+(i%2)*2,2,1);R(K_,x+11,y+8,3,3);R('#d2493c',x+12,y+9,1,1);R(K_,x+39,y+18,3,3);R('#3f6f8f',x+40,y+19,1,1);
    R(K_,x+41,y+24,6,6);R('#e8dcb8',x+42,y+25,4,4);R('#d2493c',x+44,y+25,1,2);R('#c8b888',x+1,y+32,48,1);for(const [a,b] of [[1,1],[47,1],[1,31],[47,31]])R('#c8c2cc',x+a,y+b,2,2);}},
  scope:{w:26,h:56,floor:1,d(k,x,y,o){const {R}=k,c=o.col||'#c8904a';R(K_,x+12,y+22,3,34);R(K_,x+3,y+50,4,6);R(K_,x+20,y+50,4,6);R(K_,x+6,y+38,3,14);R(K_,x+17,y+38,3,14);R('#5a3a2a',x+13,y+23,1,32);
    for(let i=0;i<7;i++){const s=7-i*.5|0;R(K_,x+2+i*3.4,y+18-i*3.6,s+2,s+2);R(c,x+3+i*3.4,y+19-i*3.6,s,s);R(rshade(c,1.3),x+3+i*3.4,y+19-i*3.6,s,1);}R(K_,x+22,y-6,6,6);R('#cfe6ee',x+23,y-5,4,4);R(K_,x+10,y+16,7,4);R('#c8ccd2',x+11,y+17,5,2);}},
  easel:{w:34,h:62,floor:1,d(k,x,y,o){const {R}=k;R(K_,x+16,y,3,62);R(K_,x+4,y+20,3,42);R(K_,x+27,y+20,3,42);R('#8a5a34',x+17,y+1,1,60);R('#8a5a34',x+5,y+21,1,40);R('#8a5a34',x+28,y+21,1,40);R(K_,x+1,y+44,32,3);R('#a8743e',x+2,y+44,30,2);
    R(K_,x+2,y+6,30,30);R('#f4ead6',x+3,y+7,28,28);const p=o.pic||'lake';
    if(p==='lake'){R('#9cc8e8',x+4,y+8,26,10);R('#ffffff',x+8,y+10,7,2);R('#5f9a4a',x+4,y+18,26,4);R('#3a6a3a',x+18,y+13,3,6);R('#3a6a3a',x+22,y+15,2,4);R('#3f6fb0',x+4,y+22,26,12);R('#6a8ab8',x+6,y+24,9,1);R('#9cc8e8',x+8,y+28,14,1);R('#ffffff',x+16,y+26,6,1);}
    else{R('#e8a0b0',x+4,y+8,26,12);R('#ffd36b',x+14,y+12,7,7);R('#3f7fb0',x+4,y+20,26,14);R('#ffd36b',x+15,y+22,5,1);R('#ffd36b',x+14,y+25,7,1);R('#ffd36b',x+16,y+28,3,1);}
    R(K_,x+30,y+40,4,3);R('#e8a33a',x+31,y+38,2,2);}},
  radio:{w:36,h:26,d(k,x,y,o){const {R,box}=k,c=o.col||'#5a4a3a';R(K_,x+2,y+24,32,3);R('#8a5a34',x+3,y+24,30,2);R(K_,x+4,y+26,2,5);R(K_,x+30,y+26,2,5);box(x+1,y,34,24,c);R('#e8dcc0',x+5,y+4,16,7);for(let i=0;i<16;i+=3)R('#a8987a',x+5+i,y+9,1,2);R('#d2493c',x+12,y+4,1,7);
    R(K_,x+25,y+4,7,7);R('#c8ccd2',x+26,y+5,5,5);R(K_,x+28,y+5,1,3);R(K_,x+5,y+14,5,5);R(K_,x+12,y+14,5,5);R('#c8ccd2',x+6,y+15,3,3);R('#c8ccd2',x+13,y+15,3,3);R('#6fe08a',x+20,y+15,3,3);R('#c8ffd8',x+21,y+15,1,1);
    for(let j=0;j<4;j++)R(rshade(c,.65),x+25,y+13+j*2,8,1);R(K_,x+29,y-6,1,6);R('#c8ccd2',x+29,y-7,1,1);}},
  lanterns:{w:90,h:22,d(k,x,y,o){const {R}=k;for(let i=0;i<90;i++)R('#3a3440',x+i,y+2+Math.round(Math.sin(i/90*Math.PI)*6),1,1);const C=o.cols||['#ff9a3a','#ffd36b','#d2493c','#ff7a8a','#ffd36b','#ff9a3a'];
    for(let i=0;i<6;i++){const lx=x+5+i*15,ly=y+3+Math.round(Math.sin((lx-x)/90*Math.PI)*6);R(K_,lx,ly,9,12);R(C[i],lx+1,ly+1,7,10);R(rshade(C[i],1.3),lx+2,ly+2,2,8);R(rshade(C[i],.7),lx+1,ly+4,7,1);R(rshade(C[i],.7),lx+1,ly+8,7,1);R('#3a3440',lx+3,ly+12,3,2);
      x0glow(k,lx+4,ly+6,C[i]);}}},
  barrels:{w:36,h:32,floor:1,d(k,x,y,o){const {R}=k;for(const a of [0,18]){if(o.sacks){R(K_,x+a,y+8,17,24);R('#f0ece0',x+a+1,y+9,15,22);R(rshade('#f0ece0',.86),x+a+1,y+25,15,6);R(rshade('#f0ece0',1.05),x+a+2,y+9,4,16);R(K_,x+a+5,y+6,7,3);R('#c2453a',x+a+4,y+16,9,3);R('#f4f0e6',x+a+6,y+17,5,1);}
    else{R(K_,x+a,y+6,17,26);R('#8a5a34',x+a+1,y+7,15,24);R(rshade('#8a5a34',1.25),x+a+3,y+7,3,24);R(rshade('#8a5a34',.8),x+a+12,y+7,3,24);for(const by of [10,19,27])R('#5a6068',x+a+1,y+by,15,2);R('#7a4a28',x+a+1,y+6,15,2);}}}},
  coat:{w:24,h:50,d(k,x,y,o){const {R}=k,c=o.col||'#5b6e86',cx=x+12;R(K_,cx-3,y,6,3);R('#c8ccd2',cx-1,y+1,2,4);R(K_,cx-1,y+4,2,3);
    for(let j=0;j<44;j++){const w=j<4?8+j*2:j<10?16:16+Math.floor((j-10)/10);R(K_,cx-w/2-1,y+6+j,w+2,1);R(c,cx-w/2,y+6+j,w,1);R(rshade(c,1.15),cx-w/2,y+6+j,2,1);R(rshade(c,.78),cx+w/2-2,y+6+j,2,1);}
    R(K_,cx-11,y+12,4,30);R(c,cx-10,y+13,2,28);R(rshade(c,.8),cx-10,y+38,2,3);R(K_,cx+7,y+12,4,30);R(c,cx+8,y+13,2,28);R(rshade(c,.7),cx+8,y+13,1,28);
    R(rshade(c,.7),cx,y+12,1,36);R(K_,cx-4,y+6,3,6);R(K_,cx+1,y+6,3,6);R(rshade(c,1.25),cx-3,y+7,1,4);R(rshade(c,1.25),cx+2,y+7,1,4);
    for(const by of [16,23,30,37])R('#e0b24a',cx-2,y+by,1,1);R(rshade(c,.72),cx-7,y+32,5,1);R(rshade(c,.72),cx+3,y+32,5,1);R(rshade(c,.7),cx-8,y+48,16,2);
    if(o.hat){R(K_,cx-9,y-7,18,8);R(o.hat,cx-8,y-6,16,6);R(rshade(o.hat,1.2),cx-7,y-6,6,2);R(K_,cx-11,y,22,2);R(rshade(o.hat,.75),cx-10,y,20,1);}
    if(o.scarf){R(K_,cx-6,y+7,12,5);R(o.scarf,cx-5,y+8,10,3);R(K_,cx+2,y+10,5,18);R(o.scarf,cx+3,y+11,3,16);for(let i=0;i<3;i++)R(rshade(o.scarf,.7),cx+3+i,y+25,1,3);}}},
  calendar:{w:16,h:22,d(k,x,y,o){const {R}=k;R(K_,x+7,y,2,2);R(K_,x,y+2,16,20);R('#f4ead6',x+1,y+3,14,18);R(o.col||'#d2493c',x+1,y+3,14,5);R('#f4ead6',x+5,y+4,6,1);for(let j=0;j<3;j++)for(let i=0;i<4;i++)R(i===2&&j===1?'#d2493c':'#a8987a',x+2+i*3,y+10+j*3,2,2);}},
  pennants:{w:40,h:12,d(k,x,y,o){const {R}=k;for(let i=0;i<40;i++)R('#5a4a40',x+i,y+Math.round(Math.sin(i/40*Math.PI)*3),1,1);const C=o.cols||['#d2493c','#e8a33a','#3f8fc0','#5b7f3a','#f4ead6'];
    for(let i=0;i<5;i++){const px=x+2+i*8,py=y+1+Math.round(Math.sin((px-x)/40*Math.PI)*3);for(let j=0;j<7;j++)R(C[i],px+Math.floor(j/2),py+j,6-j,1);}}},
  mugs:{w:34,h:14,d(k,x,y,o){const {R}=k;R(K_,x,y,34,3);R('#8a5a34',x,y,34,2);for(let i=0;i<4;i++){R('#c8ccd2',x+4+i*8,y+3,1,2);const c=['#d2493c','#3f8f8a','#e8a33a','#f4ead6'][i];R(K_,x+1+i*8,y+5,7,8);R(c,x+2+i*8,y+6,5,6);R(rshade(c,1.25),x+2+i*8,y+6,1,6);R(K_,x+7+i*8,y+7,2,3);}}},
  smallframe:{w:14,h:16,d(k,x,y,o){RP.frame.d(k,x-3,y-5,o);}},
  pendant:{w:24,h:30,d(k,x,y,o){const {R}=k;R(K_,x+11,0,2,y+8);R(K_,x+2,y+8,20,10);R(o.col||'#3a5a3a',x+3,y+9,18,8);R(rshade(o.col||'#3a5a3a',1.3),x+4,y+9,6,2);R(K_,x,y+16,24,3);R(rshade(o.col||'#3a5a3a',.8),x+1,y+16,22,2);R('#fff2b0',x+8,y+18,8,2);
    const g=k.ctx.createRadialGradient(x+12,y+22,0,x+12,y+40,60);g.addColorStop(0,'rgba(255,230,160,.30)');g.addColorStop(1,'rgba(255,230,160,0)');k.ctx.fillStyle=g;k.ctx.fillRect(x-60,y+18,144,110);}},
  chalk:{w:50,h:36,d(k,x,y,o){const {R}=k;R(K_,x,y,50,36);R('#8a5a34',x+1,y+1,48,34);R(rshade('#8a5a34',1.2),x+1,y+1,48,1);R('#2f4a3a',x+4,y+4,42,27);R('#3a5848',x+4,y+4,42,1);const c='#e8ecdc',t=o.chalk||'math';
    if(t==='math'){for(let i=0;i<5;i++){R(c,x+7,y+7+i*5,12+((i*7)%11),1);R(c,x+24,y+7+i*5,5,1);}R(c,x+34,y+8,9,9);R('#2f4a3a',x+35,y+9,7,7);R(c,x+38,y+12,1,1);R(c,x+32,y+21,11,1);R('#e8d07a',x+34,y+24,6,1);}
    else if(t==='wave'){for(let i=0;i<40;i++)R(c,x+5+i,y+17+Math.round(Math.sin(i*.55)*(3+i/9)),1,1);R(c,x+7,y+7,14,1);R(c,x+7,y+9,9,1);R('#e8a0a0',x+36,y+7,6,1);R('#e8a0a0',x+38,y+6,1,3);}
    else{for(let i=0;i<5;i++){R(c,x+7,y+7+i*5,3,1);R(c,x+12,y+7+i*5,14+((i*5)%12),1);}R('#e8d07a',x+36,y+8,6,6);R('#2f4a3a',x+37,y+9,4,4);R(c,x+38,y+10,2,2);}
    R(K_,x+4,y+31,42,3);R('#a8743e',x+5,y+31,40,2);R('#f4f4ec',x+10,y+31,5,1);R('#e8a0a0',x+18,y+31,3,1);}},
  poboxes:{w:58,h:40,d(k,x,y,o){const {R}=k;R(K_,x,y,58,40);R('#7a4a2a',x+1,y+1,56,38);R(rshade('#7a4a2a',1.2),x+1,y+1,56,1);for(let j=0;j<4;j++)for(let i=0;i<6;i++){const bx=x+3+i*9,by=y+3+j*9;R(K_,bx,by,8,8);R('#c8904a',bx+1,by+1,6,6);R('#e8b868',bx+1,by+1,6,1);R('#8a5a28',bx+1,by+6,6,1);R(K_,bx+5,by+3,1,2);R('#f4ead6',bx+2,by+2,2,1);
    if((i*3+j*5)%7===2){R('#f4ead6',bx+1,by+5,6,1);R('#d2493c',bx+5,by+5,1,1);}}}},
  guitar:{w:16,h:44,floor:1,d(k,x,y,o){const {R}=k,c=o.col||'#c8803a';R(K_,x+6,y,4,22);R('#5a3a2a',x+7,y+1,2,21);for(let i=0;i<5;i++)R('#c8ccd2',x+7,y+3+i*4,2,1);R(K_,x+4,y-4,8,5);R('#5a3a2a',x+5,y-3,6,3);
    R(K_,x+1,y+19,14,25);R(c,x+2,y+20,12,23);R(rshade(c,1.25),x+3,y+21,3,10);R(rshade(c,.8),x+11,y+22,2,20);R(K_,x+6,y+27,4,4);R('#3a2a20',x+7,y+28,2,2);R('#5a3a2a',x+4,y+37,8,2);for(let i=0;i<3;i++)R('#e8dcc0',x+7+i*0,y+31,1,6);}},
  net:{w:48,h:32,d(k,x,y,o){const {R}=k;for(let i=0;i<48;i+=5)for(let j=0;j<32;j++)R('#a89a7a',x+i+((j/5|0)%2?2:0),y+j,1,1);for(let j=0;j<32;j+=5)R('#a89a7a',x,y+j,48,1);
    for(const [a,b] of [[5,7],[20,15],[34,5],[13,24],[40,22]]){R(K_,x+a,y+b,7,7);R(o.float||'#e2703f',x+a+1,y+b+1,5,5);R(rshade(o.float||'#e2703f',1.3),x+a+1,y+b+1,2,2);}R(K_,x-2,y-2,52,3);R('#8a5a34',x-1,y-2,50,2);}},
  model:{w:44,h:30,d(k,x,y,o){const {R}=k,B=o.body||'#f3e7cf',T=o.trim||'#d2493c';R('#3a3440',x+21,y-14,1,16);R(K_,x+3,y+10,38,7);R(B,x+4,y+11,36,4);R(T,x+4,y+13,36,2);R(rshade(B,1.15),x+4,y+11,36,1);
    R(K_,x+10,y+5,22,6);R(B,x+11,y+6,20,3);R(T,x+11,y+8,20,1);R('#7fb8e8',x+30,y+11,4,2);R(K_,x,y+7,4,10);R(T,x+1,y+8,2,8);R(K_,x+40,y+8,4,12);R('#c8ccd2',x+42,y+6,1,16);R(K_,x+14,y+17,2,5);R(K_,x+28,y+17,2,5);R(K_,x+13,y+21,4,3);R(K_,x+27,y+21,4,3);}},
  clock:{w:18,h:18,d(k,x,y,o){const {R,disc}=k;disc(x+9,y+9,9,K_);disc(x+9,y+9,8,'#8a5a34');disc(x+9,y+9,6,'#f4ead6');R(K_,x+9,y+4,1,6);R(K_,x+9,y+9,4,1);R('#d2493c',x+9,y+9,1,1);for(const [a,b] of [[9,3],[15,9],[9,15],[3,9]])R(K_,x+a,y+b,1,1);}},
  frame:{w:20,h:26,d(k,x,y,o){const {R}=k,fr=o.frame||'#c8904a';R(K_,x,y,20,26);R(fr,x+1,y+1,18,24);R(rshade(fr,1.25),x+1,y+1,18,1);R(rshade(fr,.75),x+1,y+24,18,1);R(K_,x+3,y+3,14,20);const bg=o.bg||'#e8dcc0';R(bg,x+4,y+4,12,18);const p=o.pic||'two',S=(c,a,b,w,h)=>R(c,x+4+a,y+4+b,w,h);
    if(p==='two'){S('#9cc8e8',0,0,12,9);S('#c98c5e',1,6,4,4);S('#3a3434',1,5,4,1);S('#3f6f8f',1,10,4,8);S('#e8b896',7,5,4,4);S('#cfc8c0',7,4,4,2);S('#d2493c',7,9,4,9);}
    else if(p==='kid'){S('#9cc8e8',0,0,12,18);S('#5f9a4a',0,14,12,4);S('#c98c5e',4,5,5,5);S('#2a2020',4,4,5,2);S('#3f8fc0',3,10,7,6);S('#ff7a2e',4,3,5,1);}
    else if(p==='bird'||p==='owl'){S('#9cc8e8',0,0,12,18);S('#6a5030',0,13,12,5);S(p==='owl'?'#8a6a48':'#f4f0e6',3,4,7,10);S(p==='owl'?'#c8a070':'#5a4030',3,8,7,5);S(K_,4,6,2,2);S(K_,7,6,2,2);S('#ffd36b',4,6,1,1);S('#ffd36b',7,6,1,1);S('#e8a33a',5,8,2,2);}
    else if(p==='plane'){S('#9cc8e8',0,0,12,18);S('#ffffff',1,3,5,2);S('#f3e7cf',1,9,10,3);S('#d2493c',1,11,10,1);S('#d2493c',3,7,6,1);S(K_,0,9,1,2);}
    else if(p==='sea'){S('#9cc8e8',0,0,12,9);S('#3f7fb0',0,9,12,9);S('#f4f0e6',4,6,4,3);S('#8a5a34',5,2,1,5);S('#ffffff',3,11,6,1);}
    else if(p==='mount'){S('#9cc8e8',0,0,12,18);S('#6a7a54',0,11,12,7);S('#8a8a92',3,5,6,7);S('#ffffff',5,5,2,2);S('#f4f0e6',7,13,3,2);S(K_,7,13,1,1);}
    else if(p==='star'){S('#1e2a4a',0,0,12,18);for(const [a,b] of [[2,3],[8,6],[4,12],[10,14],[6,2],[1,16]])S('#fff2b0',a,b,1,1);S('#e8c070',4,7,4,4);S('#c89050',2,9,8,1);}
    else if(p==='light'){S('#9cc8e8',0,0,12,18);S('#3f7fb0',0,14,12,4);S('#8a8a92',3,13,6,2);S('#f4f0e6',5,4,3,10);S('#d2493c',5,7,3,2);S('#ffd36b',5,3,3,1);S('#fff2b0',8,3,4,1);}
    else if(p==='ship'){S('#9cc8e8',0,0,12,18);S('#3f7fb0',0,13,12,5);S('#5a4030',1,11,10,3);S('#f4f0e6',4,2,4,9);S('#f4f0e6',8,4,2,6);}
    R('#ffffff33',x+4,y+4,2,6);}},
  mill:{w:30,h:44,floor:1,d(k,x,y,o){const {R}=k;R(K_,x+5,y+34,20,10);R('#8a5a34',x+6,y+35,18,8);R(rshade('#8a5a34',1.2),x+6,y+35,18,1);R(K_,x+9,y+14,12,21);R('#e8dcc0',x+10,y+15,10,20);R(rshade('#e8dcc0',.85),x+16,y+15,4,20);R(K_,x+12,y+26,5,9);R('#8a5a34',x+13,y+27,3,8);
    R(K_,x+9,y+10,12,5);R('#c2453a',x+10,y+11,10,3);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])for(let i=2;i<14;i++)R(i>4?'#f4ead6':K_,x+15+a*i,y+12+b*i,2,2);R(K_,x+14,y+11,3,3);}},
  bed:{w:70,h:30,floor:1,d(k,x,y,o){const {R}=k,c=o.col||'#c2453a';R(K_,x,y,6,30);R('#7a4a2a',x+1,y+1,4,29);R(K_,x+64,y+10,6,20);R('#7a4a2a',x+65,y+11,4,19);R(K_,x+2,y+12,66,10);R('#f4ead6',x+6,y+9,16,7);R(K_,x+5,y+8,18,1);
    R(c,x+3,y+14,64,7);R(rshade(c,1.2),x+22,y+13,44,2);R(rshade(c,.8),x+3,y+19,64,2);for(let i=0;i<6;i++)R(rshade(c,1.35),x+26+i*7,y+15,3,3);R(K_,x+2,y+22,66,3);R('#7a4a2a',x+3,y+22,64,2);R(K_,x+3,y+25,3,5);R(K_,x+64,y+25,3,5);}},
  rope:{w:28,h:14,floor:1,d(k,x,y,o){const {R}=k,c=o.col||'#c8a070';for(let r=0;r<5;r++){const rx=13-r*2.4,ry=6-r*1.1;for(let a=0;a<64;a++){const t=a/64*Math.PI*2,px=x+14+Math.cos(t)*rx,py=y+7+Math.sin(t)*ry;R(Math.sin(t)<0?rshade(c,1.2):c,px,py,1,1);}}
    for(let a=0;a<64;a++){const t=a/64*Math.PI*2;R(K_,x+14+Math.cos(t)*14,y+7+Math.sin(t)*7,1,1);}R(c,x+24,y+10,6,2);R(K_,x+29,y+10,2,2);}},
  counter:{w:66,h:44,floor:1,d(k,x,y,o){const {R,box,grain}=k;box(x,y+12,66,32,'#8a5a34');grain(x+1,y+13,64,30,'#8a5a34','ct');for(let i=0;i<3;i++){R(rshade('#8a5a34',.8),x+5+i*20,y+18,17,22);R(rshade('#8a5a34',1.1),x+5+i*20,y+18,17,1);}
    R(K_,x-2,y+10,70,4);R('#a8743e',x-1,y+11,68,2);R(K_,x+6,y-2,20,13);R('#5a6068',x+7,y-1,18,11);R('#e8dcc0',x+9,y+1,10,3);for(let i=0;i<4;i++)R('#c8ccd2',x+9+i*4,y+6,3,2);R('#d2493c',x+22,y+1,2,2);
    R(K_,x+36,y-1,13,12);R('#cfe6ee',x+37,y,11,10);R('#f1c84a',x+38,y+4,9,6);R('#fff2b0',x+39,y+4,2,1);R(K_,x+36,y-2,13,2);R(K_,x+53,y+4,10,7);R('#e8dcc0',x+54,y+5,8,5);R('#3f6f8f',x+55,y+6,6,1);}},
  lampF:{w:16,h:56,floor:1,d(k,x,y,o){const {R}=k;R(K_,x+7,y+12,2,42);R('#c8ccd2',x+7,y+12,1,42);R(K_,x+3,y+53,10,3);R(K_,x+1,y,14,13);R(o.shade||'#e8d098',x+2,y+1,12,11);R(rshade(o.shade||'#e8d098',1.2),x+3,y+1,4,11);x0glow(k,x+8,y+14,'#ffe8a0',22);}},
  sconce:{w:10,h:14,d(k,x,y,o){const {R}=k;R(K_,x+3,y+6,4,8);R('#c8904a',x+4,y+7,2,6);R(K_,x+1,y,8,7);R('#f4e8c0',x+2,y+1,6,5);x0glow(k,x+5,y+3,'#ffe8a0',18);}},
  books:{w:20,h:10,floor:1,d(k,x,y,o){const {R}=k;for(const [a,b,w,c] of [[0,6,18,'#3f6f8f'],[2,3,15,'#c2453a'],[1,0,17,'#e8a33a']]){R(K_,x+a,y+b,w,4);R(c,x+a+1,y+b+1,w-2,2);R('#f4ead6',x+a+w-3,y+b+1,2,2);}}},
  boots:{w:18,h:12,floor:1,d(k,x,y,o){const {R}=k;for(const a of [0,9]){R(K_,x+a,y,7,12);R(o.col||'#4a3a2a',x+a+1,y+1,5,10);R(K_,x+a+1,y+9,8,3);R(o.col||'#4a3a2a',x+a+2,y+10,6,1);}}},
  basket:{w:22,h:16,floor:1,d(k,x,y,o){const {R}=k;R(K_,x,y+4,22,12);R('#c8a070',x+1,y+5,20,10);for(let i=1;i<21;i+=3)R('#a07a48',x+i,y+5,1,10);for(let j=6;j<15;j+=3)R('#a07a48',x+1,y+j,20,1);R(K_,x+4,y,14,2);R(K_,x+4,y,2,5);R(K_,x+16,y,2,5);
    if(o.fill)for(let i=0;i<5;i++){R(K_,x+2+i*4,y+1,4,4);R(o.fill,x+3+i*4,y+2,2,2);}}},
  crate:{w:24,h:20,floor:1,d(k,x,y,o){const {R,box}=k;box(x,y,24,20,'#a8743e');R('#7a4a28',x+2,y+2,20,1);R('#7a4a28',x+2,y+17,20,1);R('#7a4a28',x+3,y+3,1,14);R('#7a4a28',x+20,y+3,1,14);R('#7a4a28',x+5,y+9,14,2);if(o.label)R(o.label,x+8,y+5,8,3);}},
  rugF:{w:1,h:1,floor:1,d(){}}};
/* a soft round glow of light (lamps, lanterns, sconces) */
function x0glow(k,cx,cy,c,r=14){const x=k.ctx;if(!x)return;const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,c+'55');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2);}
/* ---- the people: a standing figure in their colors, with their hair, hat, beard and glasses ---- */
const _spriteCache={};
function personSprite(id){if(_spriteCache[id])return _spriteCache[id];const C=CHARS[id],S=C.sp||{},F=(typeof FACES!=='undefined'&&FACES[id])||{};
  const kid=id==='ollie',H=kid?50:62,W=26,c=document.createElement('canvas');c.width=W;c.height=H+8;const x=c.getContext('2d'),{R}=rctx(x),oy=8;
  const skin=S.skin||'#e2a982',hair=S.hair||'#3a3434',shirt=F.shirt||S.shirt||'#5b6e86',sk2=rshade(skin,.82),hi=rshade(skin,1.08);
  const r=rseed(id),pants=['#3a4a6a','#5a4a3a','#4a4e5c','#6a5a48','#2e3a4a'][r()*5|0],shoes='#2c2430';
  const legY=kid?32:40,legH=H-legY-3,torY=kid?16:18,torH=legY-torY,coverall=F.outfit==='coveralls',apron=id==='otto'||id==='rosa'||id==='hattie';
  // legs and shoes
  for(const lx of [8,14]){R(K_,lx-1,oy+legY,6,legH+1);R(coverall?shirt:pants,lx,oy+legY,4,legH);R(rshade(coverall?shirt:pants,1.15),lx,oy+legY,1,legH);}
  R(K_,6,oy+H-4,7,4);R(K_,13,oy+H-4,7,4);R(shoes,7,oy+H-3,5,2);R(shoes,14,oy+H-3,5,2);
  // torso and arms
  R(K_,4,oy+torY,18,torH+1);R(shirt,5,oy+torY+1,16,torH);R(rshade(shirt,1.18),6,oy+torY+1,4,torH-2);R(rshade(shirt,.8),17,oy+torY+2,3,torH-2);
  if(S.plaid)for(let j=0;j<torH;j+=4){R(rshade(shirt,.75),5,oy+torY+1+j,16,1);}if(S.plaid)for(let i=0;i<16;i+=4)R(rshade(shirt,.75),5+i,oy+torY+1,1,torH);
  if(apron){R('#f4ead6',7,oy+torY+6,12,torH+6);R(rshade('#f4ead6',.85),7,oy+torY+6,12,1);}
  if(coverall){R(rshade(shirt,.75),12,oy+torY+2,1,torH+8);R('#d2493c',7,oy+torY+5,4,3);}
  if(F.outfit==='postal'){R('#e0b24a',8,oy+torY+4,2,2);R('#d2493c',5,oy+torY+torH-3,16,2);}
  if(F.outfit==='ranger'||F.outfit==='fieldvest'){R(rshade(shirt,.8),7,oy+torY+5,4,4);R(rshade(shirt,.8),15,oy+torY+5,4,4);}
  for(const [ax,dir] of [[1,-1],[21,1]]){R(K_,ax,oy+torY+1,5,torH-2);R(shirt,ax+1,oy+torY+2,3,torH-5);R(rshade(shirt,dir<0?1.12:.82),ax+1,oy+torY+2,1,torH-5);R(skin,ax+1,oy+torY+torH-4,3,3);R(sk2,ax+1,oy+torY+torH-2,3,1);}
  if(S.scarf){R(K_,7,oy+torY-1,12,5);R(S.scarf,8,oy+torY,10,3);R(S.scarf,15,oy+torY+3,3,8);}
  // neck and head
  R(K_,10,oy+torY-3,6,4);R(sk2,11,oy+torY-3,4,4);
  const hx=6,hy=oy+2,hw=14,hh=15;R(K_,hx-1,hy-1,hw+2,hh+2);R(skin,hx,hy,hw,hh);R(hi,hx+1,hy+1,4,hh-4);R(sk2,hx,hy+hh-2,hw,2);R(sk2,hx+hw-2,hy+2,2,hh-3);
  R(K_,hx-2,hy+6,2,4);R(skin,hx-1,hy+7,1,2);R(K_,hx+hw,hy+6,2,4);R(skin,hx+hw,hy+7,1,2);
  // face: eyes, brows, nose, mouth, cheeks
  const ey=hy+7;R(K_,hx+3,ey,2,2);R(K_,hx+9,ey,2,2);R('#ffffff',hx+3,ey,1,1);R('#ffffff',hx+9,ey,1,1);R(rshade(hair,.9),hx+3,ey-2,3,1);R(rshade(hair,.9),hx+8,ey-2,3,1);
  R(sk2,hx+6,ey+2,2,2);R(rshade(skin,.62),hx+5,ey+5,4,1);R('#e8808a66',hx+2,ey+3,2,1);R('#e8808a66',hx+10,ey+3,2,1);
  if(S.freckles)for(const [a,b] of [[2,3],[4,4],[10,3],[11,4]])R(rshade(skin,.75),hx+a,ey+b,1,1);
  if(S.glasses){R(K_,hx+2,ey-1,4,4);R(K_,hx+8,ey-1,4,4);R('#cfe6ee',hx+3,ey,2,2);R('#cfe6ee',hx+9,ey,2,2);R(K_,hx+3,ey,1,1);R(K_,hx+9,ey,1,1);R(K_,hx+6,ey,2,1);}
  if(S.beard){R(S.beard,hx,hy+10,hw,5);R(S.beard,hx+1,hy+15,hw-2,2);R(rshade(S.beard,1.2),hx+1,hy+10,3,4);R(rshade(skin,.62),hx+5,ey+5,4,1);}
  if(S.mustache||S.beard){R(S.mustache||S.beard,hx+3,ey+4,8,2);}
  // hair by style
  const st=F.hair||S.style||'short',HL=rshade(hair,1.25);
  R(K_,hx-1,hy-2,hw+2,4);R(hair,hx,hy-1,hw,4);R(HL,hx+2,hy-1,5,1);
  if(st==='long'||st==='wavy'||st==='braids'){R(K_,hx-2,hy,3,18);R(hair,hx-1,hy,2,17);R(K_,hx+hw-1,hy,3,18);R(hair,hx+hw-1,hy,2,17);if(st==='braids'){R(hair,hx-2,hy+17,3,8);R(hair,hx+hw-1,hy+17,3,8);R('#d2493c',hx-2,hy+24,3,1);R('#d2493c',hx+hw-1,hy+24,3,1);}}
  else if(st==='bun'||st==='pony'){R(K_,hx+4,hy-6,7,6);R(hair,hx+5,hy-5,5,5);R(HL,hx+5,hy-5,2,2);R(hair,hx-1,hy,2,6);R(hair,hx+hw-1,hy,2,6);}
  else if(st==='curly'){for(const [a,b] of [[-2,-2],[2,-4],[6,-4],[10,-3],[13,-1],[-2,3],[14,3]]){R(K_,hx+a,hy+b,5,5);R(hair,hx+a+1,hy+b+1,3,3);R(HL,hx+a+1,hy+b+1,1,1);}R(hair,hx-1,hy,2,8);R(hair,hx+hw-1,hy,2,8);}
  else {R(hair,hx-1,hy,2,5);R(hair,hx+hw-1,hy,2,5);}
  // hats
  const ht=S.hat,hc=S.hatc||'#5a4a3a';
  if(ht==='cap'){R(K_,hx-1,hy-4,hw+2,7);R(hc,hx,hy-3,hw,5);R(rshade(hc,1.2),hx+1,hy-3,5,1);R(K_,hx+hw-3,hy+1,8,2);R(rshade(hc,.8),hx+hw-2,hy+1,6,1);}
  else if(ht==='beanie'){R(K_,hx-1,hy-5,hw+2,9);R(hc,hx,hy-4,hw,7);R(rshade(hc,1.2),hx+1,hy-4,4,5);R(rshade(hc,.8),hx,hy+1,hw,2);for(let i=0;i<hw;i+=2)R(rshade(hc,.7),hx+i,hy+1,1,2);}
  else if(ht==='aviator'){R(K_,hx-2,hy-4,hw+4,12);R(hc,hx-1,hy-3,hw+2,10);R(rshade(hc,1.2),hx,hy-3,5,2);R(hc,hx-1,hy+7,3,7);R(hc,hx+hw-2,hy+7,3,7);R(K_,hx+1,hy+1,12,4);R('#c8ccd2',hx+2,hy+2,4,2);R('#c8ccd2',hx+8,hy+2,4,2);}
  else if(ht==='ranger'){R(K_,hx-5,hy+1,hw+10,3);R(hc,hx-4,hy+1,hw+8,2);R(K_,hx+1,hy-6,hw-2,8);R(hc,hx+2,hy-5,hw-4,7);R(rshade(hc,.75),hx+2,hy,hw-4,1);R(rshade(hc,1.2),hx+3,hy-5,3,1);}
  _spriteCache[id]=c;return c;}
/* ---- per-room layout: materials, side walls, where each tappable thing stands, extra clutter, where the person stands ---- */
const LAYOUT={
  gus:{mat:'tin',wall:'#9aa8b4',floor:'#6e6874',fl:'concrete',skirt:'#3a3440',ceil:'#5a5e68',beam:'#3a3440',sideL:'door',sideR:'window',door:'#5b6e86',rug:null,
    place:[['peg',52,30],['window',112,30,{sky:'#b8d4ec'}],['model',166,22],['display',214,34,{shape:'badge',items:['#e8a33a','#3f8fc0','#d2493c','#f4ead6','#5b7f3a']}],['bench',48,0,{top:'engine'}],['chair',236,4,{col:'#6a5a4a'}],['barrels',182,2],['counter',112,2]],
    deco:[['crate',206,6,{label:'#d2493c'}],['boots',126,16],['sconce',100,40]],who:[150,40]},
  mabel:{mat:'stripes',wall:'#e8d8b8',wain:'#7a4a2a',wainH:30,floor:'#8a6a48',fl:'planks',rug:'#3f8f8a',rug2:'#e8dcc0',sideL:'window',sideR:'door',curtain:'#3f8f8a',
    place:[['poboxes',50,26],['clock',122,24],['frame',146,30,{pic:'two',bg:'#f0e4c4'}],['wallshelf',176,30,{items:'parcels',seed:'mabel'}],['desk',150,0,{lamp:'#3f8f8a',mug:'#3f8f8a'}],['plant',240,2,{flower:'#d2493c'}]],
    deco:[['basket',214,8,{fill:'#f4ead6'}],['sconce',112,40],['books',58,0]],who:[112,36]},
  bea:{mat:'boards',wall:'#a8b4bc',wain:'#6a7a84',wainH:20,floor:'#6e6874',fl:'concrete',rug:'#8a4a3a',rug2:'#e8b868',sideL:'shelf',sideR:'window',ceil:'#6a727a',
    place:[['map',50,26],['frame',110,28,{pic:'plane'}],['frame',134,28,{pic:'two',frame:'#8a5a34'}],['coat',160,30,{col:'#7a4a2a',scarf:'#c2453a'}],['bookcase',190,0,{seed:'bea'}],['chair',120,8,{col:'#8a5434',throw:'#c2453a'}],['radio',230,58]],
    deco:[['lampF',96,4],['boots',62,14,{col:'#5a3a2a'}],['crate',230,8]],who:[70,38]},
  tomas:{mat:'plaster',wall:'#dce6ee',wain:'#2c3a5a',wainH:26,floor:'#8a6a48',fl:'planks',rug:'#2c3a5a',rug2:'#e8dcc0',sideL:'window',sideR:'shelf',curtain:'#c2453a',
    place:[['window',52,28],['frame',110,28,{pic:'light'}],['frame',134,28,{pic:'kid',frame:'#8a5a34'}],['stove',162,0,{pot:'#3f6f8f'}],['bookcase',200,0,{seed:'tomas',items:'mixed'}],['clock',244,22],['chair',100,6,{col:'#2c3a5a',throw:'#e8dcc0'}]],
    deco:[['basket',62,10,{fill:'#c8a070'}],['boots',238,16,{col:'#2c3a5a'}]],who:[140,40]},
  nell:{mat:'flowers',wall:'#e0e8c4',accent:'#c0582e',wain:'#5b7f3a',wainH:24,floor:'#8a6a48',fl:'planks',rug:'#c0582e',rug2:'#f4ead6',sideL:'door',sideR:'window',curtain:'#5b7f3a',
    place:[['bookcase',50,0,{items:'jars',seed:'nell',cols:['#c0582e','#e8a33a','#5b7f3a','#3f6f8f','#c2456a','#f4ead6']}],['frame',96,28,{pic:'mount',frame:'#5b7f3a'}],['window',124,28,{land:'#7aa84a',curtain:'#c0582e'}],['bench',176,0,{top:'bowls'}],['chair',94,6,{col:'#c0582e',throw:'#5b7f3a'}],['coat',248,32,{col:'#5b7f3a',hat:'#c0582e'}]],
    deco:[['basket',150,12,{fill:'#c0582e'}],['basket',172,14,{fill:'#5b7f3a'}],['boots',236,16,{col:'#3a4a2a'}]],who:[150,38]},
  ada:{mat:'planks',wall:'#b8cca0',wain:'#6b7a3a',wainH:22,floor:'#7a5a40',fl:'planks',rug:'#a89060',rug2:'#6b7a3a',sideL:'window',sideR:'shelf',
    place:[['bookcase',50,0,{seed:'ada',cols:['#6b7a3a','#a89060','#3f6f8f','#8a5a34','#e8dcc0','#c2453a']}],['frame',96,26,{pic:'owl'}],['frame',120,26,{pic:'kid',frame:'#a89060'}],['scope',150,0,{col:'#a89060'}],['desk',180,0,{lamp:'#6b7a3a',mug:'#e8a33a'}],['display',176,24,{shape:'egg',items:['#e8e0c8','#c8d8b0','#d8c0a0','#f4f0e6','#b8c8d8','#a8c8e0']}]],
    deco:[['boots',100,16,{col:'#5a4030'}],['plant',240,2,{leaf:'#3f6b3a'}],['books',90,0]],who:[118,38]},
  hank:{mat:'boards',wall:'#b89878',wain:'#8a4a2a',wainH:18,floor:'#6a4a30',fl:'planks',rug:'#b8443a',rug2:'#3a3434',sideL:'door',sideR:'window',door:'#6a4a30',
    place:[['peg',52,28,{tools:'shop'}],['window',112,28,{land:'#3a6a3a'}],['stove',162,0],['frame',200,30,{pic:'two',frame:'#8a4a2a'}],['bed',196,0,{col:'#b8443a'}],['guitar',112,0]],
    deco:[['boots',130,16],['boots',148,18,{col:'#3a2a20'}],['crate',56,10],['sconce',100,42]],who:[80,40]},
  ollie:{mat:'stripes',wall:'#f8dca8',wain:'#3f8fc0',wainH:22,floor:'#c8a070',fl:'planks',rug:'#ff7a2e',rug2:'#f4ead6',sideL:'window',sideR:'door',door:'#3f8fc0',curtain:'#ff7a2e',
    place:[['model',58,20,{body:'#f3e7cf',trim:'#d2493c'}],['frame',112,30,{pic:'plane',frame:'#3f8fc0'}],['net',136,28],['chalk',190,26,{chalk:'list'}],['bed',176,0,{col:'#3f8fc0'}],['display',56,46,{shape:'shell',items:['#f4d0c0','#e8a33a','#f4ead6','#c8a070','#e86a7a','#9ad8f0']}]],
    deco:[['crate',60,8,{label:'#ff7a2e'}],['basket',96,12,{fill:'#e8a33a'}],['boots',150,16,{col:'#3f8fc0'}]],who:[118,32]},
  rosa:{mat:'planks',wall:'#f4c4c8',wain:'#e8a33a',wainH:22,floor:'#e8d4a8',fl:'sand',rug:null,sideL:'window',sideR:'window',sky:'#a8d8f0',sea:'#3f9fc0',beams:true,beam:'#c8904a',
    place:[['bookcase',50,0,{items:'bottles',seed:'rosa',cols:['#5b7f3a','#c2453a','#e8a33a','#3f8fc0','#f4ead6','#6a5a8c']}],['frame',96,30,{pic:'sea',frame:'#e8a33a'}],['lanterns',122,20,{cols:['#ff7a8a','#ffd36b','#6ac8f0','#b88af0','#ff9a3a','#7ae05a']}],['counter',124,2],['chalk',206,28,{chalk:'wave'}],['guitar',250,0,{col:'#e8a33a'}]],
    deco:[['plant',100,6,{leaf:'#3f8f4a',flower:'#ff7a8a'}],['crate',200,10,{label:'#3f9fc0'}],['basket',226,14,{fill:'#e8a33a'}]],who:[90,40]},
  ines:{mat:'stone',wall:'#c8bcd8',wain:null,floor:'#5a5462',fl:'stone',rug:'#6a5a8c',rug2:'#c2553f',sideL:'window',sideR:'shelf',sky:'#c8b8d8',sea:'#6a5a6a',ceil:'#5a5262',
    place:[['chalk',52,26,{chalk:'wave'}],['display',110,28,{shape:'rock',items:['#3a3434','#c2553f','#8a8a92','#d8c8a8','#e8a33a','#6a7a54']}],['frame',164,30,{pic:'two',frame:'#6a5a8c'}],['bench',176,0,{top:'rocks'}],['radio',194,32,{col:'#3a3440'}]],
    deco:[['crate',60,8,{label:'#c2553f'}],['boots',90,16,{col:'#5a4030'}],['lampF',152,4],['books',212,6]],who:[128,38]},
  otto:{mat:'tile',wall:'#d4e8e0',wain:'#3a5a8c',wainH:28,floor:'#a8a0a8',fl:'tile',rug:null,sideL:'window',sideR:'door',curtain:'#3a5a8c',
    place:[['stove',52,0,{pot:'#3a3440'}],['peg',90,26,{tools:'kitchen'}],['frame',150,28,{pic:'star',frame:'#3a5a8c'}],['wallshelf',176,30,{items:'jars',seed:'otto',cols:['#c8904a','#e8dcc0','#5b7f3a','#c2453a','#8a5a34']}],['bench',150,0,{top:'bowls'}],['radio',230,58]],
    deco:[['basket',96,12,{fill:'#e8b868'}],['crate',124,8,{label:'#3a5a8c'}],['sconce',140,42]],who:[112,38]},
  fen:{mat:'boards',wall:'#b4bcc4',wain:'#4a4e5c',wainH:20,floor:'#5a5462',fl:'stone',rug:'#5b6e86',rug2:'#d8d2c8',sideL:'door',sideR:'window',sky:'#c8ccc6',sea:'#8a9aa0',door:'#4a4e5c',
    place:[['wallshelf',52,30,{items:'jars',seed:'fen',cols:['#fff2b0','#f4ead6','#ffd36b','#e8dcc0']}],['window',104,28,{sky:'#c8ccc6',sky2:'#d6d8d0',sea:'#8a9aa0',land:'#6a7062'}],['radio',160,32],['frame',204,28,{pic:'plane',frame:'#4a4e5c'}],['coat',234,32,{col:'#5b6e86',hat:'#4a4e5c',scarf:'#d8d2c8'}],['chair',150,6,{col:'#4a4e5c',throw:'#d8d2c8'}]],
    deco:[['stove',60,0],['crate',100,10,{label:'#ffd36b'}],['boots',200,16]],who:[96,40]},
  ivy:{mat:'flowers',wall:'#f4e4b8',accent:'#6a5a8c',wain:'#6a5a8c',wainH:26,floor:'#8a6a48',fl:'planks',rug:'#6a5a8c',rug2:'#f4e4b8',sideL:'shelf',sideR:'window',sky:'#c8ccc6',sea:'#8a9aa0',curtain:'#d2493c',
    place:[['window',52,28,{sky:'#c8ccc6',sky2:'#d6d8d0',sea:'#8a9aa0',curtain:'#d2493c'}],['frame',112,28,{pic:'two',frame:'#6a5a8c'}],['bookcase',140,0,{seed:'ivy',items:'mixed',cols:['#6a5a8c','#d2493c','#e8dcc0','#c2456a','#f4ead6']}],['plant',60,4,{flower:'#c2456a',leaf:'#4f9a44'}],['chair',186,6,{col:'#6a5a8c',throw:'#f4e4b8'}],['chair',214,6,{col:'#d2493c'}],['map',200,24]],
    deco:[['lampF',96,2,{shade:'#f4d890'}],['basket',250,14,{fill:'#ffd36b'}]],who:[124,40]},
  wren:{mat:'planks',wall:'#c4dcec',wain:'#3f8fc0',wainH:18,floor:'#8a8a92',fl:'stone',rug:'#e2703f',rug2:'#3f8fc0',sideL:'door',sideR:'window',sky:'#b8dcf0',
    place:[['peg',50,26,{tools:'climb'}],['map',110,26],['frame',170,30,{pic:'ship',frame:'#3f8fc0'}],['rope',116,8,{col:'#3f8fc0'}],['bed',186,0,{col:'#e2703f'}],['plant',248,4,{leaf:'#6a7a54',flower:'#f0a8c0'}]],
    deco:[['rope',60,10,{col:'#e2703f'}],['boots',90,16,{col:'#e2703f'}],['crate',150,10]],who:[150,40]},
  tam:{mat:'boards',wall:'#d8bc98',wain:'#8a5a3a',wainH:16,floor:'#b89a68',fl:'straw',rug:null,sideL:'door',sideR:'window',door:'#8a5a3a',beam:'#6a4028',
    place:[['display',50,26,{shape:'bell',items:['#e8a33a','#c8ccd2','#c8904a','#e8b868','#a8aeb6']}],['window',106,28,{land:'#a8804a'}],['frame',164,30,{pic:'mount',frame:'#8a5a3a'}],['barrels',50,2,{sacks:true}],['bench',170,0,{top:'cheese'}],['coat',248,32,{col:'#6b7a3a',hat:'#8a5a3a'}]],
    deco:[['basket',100,12,{fill:'#f4e8b8'}],['crate',128,8],['boots',236,18,{col:'#5a4030'}]],who:[134,40]},
  hattie:{mat:'boards',wall:'#ecc8cc',wain:'#8a5a34',wainH:20,floor:'#a88a60',fl:'planks',rug:null,sideL:'window',sideR:'door',beam:'#6a4028',
    place:[['barrels',50,0],['peg',96,26,{tools:'garden'}],['frame',158,30,{pic:'two',frame:'#8a5a34'}],['bench',100,0,{top:'apples'}],['chalk',192,26,{chalk:'list'}]],
    deco:[['basket',176,10,{fill:'#d2493c'}],['basket',200,14,{fill:'#e8a33a'}],['crate',230,8,{label:'#d2493c'}],['crate',230,-8]],who:[180,40]},
  desmond:{mat:'plaster',wall:'#f2eee2',wain:'#3f6f8f',wainH:24,floor:'#d8d0c0',fl:'tile',rug:'#3f6f8f',rug2:'#f0c8d0',sideL:'window',sideR:'door',sky:'#f0e8d0',sea:'#e8d0d8',door:'#3f6f8f',
    place:[['barrels',50,0,{sacks:true}],['frame',94,30,{pic:'kid',frame:'#3f6f8f'}],['window',120,28,{sky:'#f0e8d0',sea:'#e8d0d8',land:'#f4f0e6'}],['peg',176,26,{tools:'garden'}],['wallshelf',176,64,{items:'jars',seed:'des',cols:['#f4f0e6','#f0c8d0','#e8e0d0','#d8c8a8']}]],
    deco:[['chair',100,6,{col:'#3f6f8f'}],['basket',130,12,{fill:'#f4f0e6'}],['boots',240,16]],who:[160,40]},
  lio:{mat:'planks',wall:'#cce8e0',wain:'#6a8ab8',wainH:18,floor:'#8a6a48',fl:'planks',rug:'#6a8ab8',rug2:'#e8a33a',sideL:'window',sideR:'shelf',
    place:[['easel',52,0,{pic:'lake'}],['window',96,28,{sea:'#3f6fb0',land:'#4f9a44'}],['bench',150,0,{top:'paint'}],['frame',158,26,{pic:'light',frame:'#6a8ab8'}],['bookcase',226,0,{seed:'lio',cols:['#3f6fb0','#e8a33a','#c2456a','#5b7f3a','#f4ead6']}]],
    deco:[['crate',100,10],['plant',130,4,{leaf:'#3f8f4a'}],['books',190,6]],who:[110,40]},
  odile:{mat:'tin',wall:'#9cb0cc',wain:'#3a3a5a',wainH:20,floor:'#5a5462',fl:'tile',rug:'#3a3a5a',rug2:'#e8a33a',sideL:'window',sideR:'door',sky:'#1e2a4a',sea:'#2a3a5a',ceil:'#4a5468',
    place:[['radio',52,52,{col:'#3a3440'}],['chalk',96,26,{chalk:'math'}],['frame',156,28,{pic:'star',frame:'#e8a33a'}],['scope',180,0,{col:'#c8ccd2'}],['desk',52,0,{lamp:'#e8a33a',mug:'#e8a33a'}],['chair',214,6,{col:'#3a3a5a'}]],
    deco:[['crate',110,10,{label:'#e8a33a'}],['books',140,6],['sconce',146,40]],who:[136,40]},
  kit:{mat:'boards',wall:'#b4d0ac',wain:'#3f6b3a',wainH:18,floor:'#7a5a40',fl:'planks',rug:'#3f6b3a',rug2:'#e8dcc0',sideL:'door',sideR:'window',
    place:[['map',50,26],['window',108,28,{land:'#3f6b3a'}],['bed',52,0,{col:'#3f6b3a'}],['peg',170,26,{tools:'climb'}],['stove',226,0]],
    deco:[['boots',130,16],['boots',148,18,{col:'#5a3a2a'}],['basket',190,12,{fill:'#d2493c'}],['rope',170,10]],who:[150,40]},
  lu:{mat:'flowers',wall:'#f8dcb0',accent:'#d2493c',wain:'#d2493c',wainH:22,floor:'#8a6a48',fl:'planks',rug:'#d2493c',rug2:'#ffd36b',sideL:'window',sideR:'shelf',
    place:[['lanterns',50,8],['bench',54,0,{top:'lantern'}],['display',148,30,{shape:'model',items:['#c8a070','#8a5a34','#f4ead6','#a89a7a']}],['frame',200,30,{pic:'two',frame:'#d2493c'}],['bookcase',228,0,{seed:'lu',cols:['#ffd36b','#d2493c','#ff9a3a','#f4ead6']}]],
    deco:[['basket',140,12,{fill:'#ffd36b'}],['chair',172,6,{col:'#d2493c'}]],who:[130,40]},
  bram:{mat:'stone',wall:'#c8c4bc',wain:null,floor:'#8a8a92',fl:'stone',rug:null,sideL:'door',sideR:'window',ceil:'#6a6870',
    place:[['peg',50,26,{tools:'shop'}],['bench',110,0,{top:'rocks'}],['frame',184,30,{pic:'two',frame:'#5a5a62'}],['window',210,28,{land:'#8a8a92'}],['clock',122,24]],
    deco:[['crate',64,8],['crate',64,-8],['barrels',196,2],['boots',90,16]],who:[86,40]},
  agnes:{mat:'plaster',wall:'#f2e6c4',wain:'#8a5a3a',wainH:24,floor:'#a88a60',fl:'planks',rug:'#3f8f8a',rug2:'#f2e6c4',sideL:'window',sideR:'door',curtain:'#3f8f8a',
    place:[['mill',52,0],['barrels',88,2,{sacks:true}],['window',130,28,{land:'#c8b078'}],['peg',184,26,{tools:'shop'}],['frame',100,30,{pic:'mount',frame:'#8a5a3a'}],['stove',232,0]],
    deco:[['basket',150,12,{fill:'#f4ead6'}],['chair',196,6,{col:'#8a5a3a',throw:'#3f8f8a'}]],who:[160,40]},
};
/* everything in the room, back to front: walls, floor, ceiling, light, furniture (wall things first), the person, sparkles */
const _roomBase={};
function roomBase(id){if(_roomBase[id])return _roomBase[id];const L=LAYOUT[id],c=document.createElement('canvas');c.width=RW;c.height=RH;const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  const k={...rctx(x),ctx:x};
  // back wall
  const bw=wallSwatch(L,BW1-BW0,BB-BT,id+'b');x.drawImage(bw,BW0,BT);
  // side walls, with a window, a door or a shelf on each
  for(const left of [true,false]){const sw=wallSwatch(L,90,RH,id+(left?'l':'r'));sideFeature(sw,left?L.sideL:L.sideR,L);sideWall(x,sw,left);
    x.fillStyle='rgba(20,10,30,'+(left?.16:.24)+')';x.beginPath();if(left){x.moveTo(0,0);x.lineTo(BW0,BT);x.lineTo(BW0,BB);x.lineTo(0,RH);}else{x.moveTo(RW,0);x.lineTo(BW1,BT);x.lineTo(BW1,BB);x.lineTo(RW,RH);}x.fill();}
  // floor and ceiling
  floorWrap(x,floorSwatch(L,BW1-BW0+40,90,id+'f'));ceilWrap(x,L);
  // corners where walls meet: a soft dark seam
  x.fillStyle='rgba(20,10,30,.35)';x.fillRect(BW0,BT,1,BB-BT);x.fillRect(BW1-1,BT,1,BB-BT);x.fillRect(BW0,BB,BW1-BW0,1);
  x.fillStyle='rgba(20,10,30,.12)';x.fillRect(BW0,BB-6,BW1-BW0,6);
  // light from the side window falls across the floor
  const winL=L.sideL==='window',winR=L.sideR==='window';
  for(const [on,left] of [[winL,true],[winR,false]]){if(!on)continue;const g=x.createLinearGradient(left?0:RW,0,left?RW*.7:RW*.3,0);g.addColorStop(0,'rgba(255,236,190,.16)');g.addColorStop(1,'rgba(255,236,190,0)');x.fillStyle=g;x.beginPath();
    if(left){x.moveTo(20,138);x.lineTo(150,124);x.lineTo(190,160);x.lineTo(30,176);}else{x.moveTo(RW-20,138);x.lineTo(RW-150,124);x.lineTo(RW-190,160);x.lineTo(RW-30,176);}x.fill();}
  // the furniture
  const items=[];L.place.forEach((p,i)=>items.push({p,i,deco:false}));(L.deco||[]).forEach(p=>items.push({p,i:-1,deco:true}));
  /* fill bare stretches of the back wall with small things: a calendar, bunting, a little picture, a row of mugs */
  {const taken=items.map(it=>{const P=RP[it.p[0]];if(!P)return null;const y=P.floor?BB+2+(it.p[2]||0)-P.h:it.p[2];return [it.p[1]-6,y-6,P.w+12,P.h+12];}).filter(Boolean);
    const r=rseed(id+'fill'),pics=['bird','sea','mount','plane','star','ship'],kinds=L.fill||['calendar','pennants','smallframe','mugs','smallframe'];let n=0;
    for(let tries=0;tries<60&&n<3;tries++){const kind=kinds[r()*kinds.length|0],P=RP[kind],px=Math.round(BW0+6+r()*(BW1-BW0-12-P.w)),py=Math.round(BT+8+r()*(52-P.h));
      if(taken.some(b=>px<b[0]+b[2]&&px+P.w>b[0]&&py<b[1]+b[3]&&py+P.h>b[1]))continue;taken.push([px-6,py-6,P.w+12,P.h+12]);
      items.push({p:[kind,px,py,{pic:pics[r()*pics.length|0],frame:['#c8904a','#8a5a34','#5a5a62'][r()*3|0],col:L.wain||'#d2493c'}],i:-1,deco:true});n++;}}
  /* the hanging lamp goes in the clearest spot near the middle, so it never hides anything you can tap */
  if(L.lamp!==false){const wallB=items.filter(it=>!RP[it.p[0]].floor).map(it=>[it.p[1],it.p[2],RP[it.p[0]].w,RP[it.p[0]].h]);let best=null;
    for(let d=0;d<90&&best==null;d+=3)for(const sx of [1,-1]){const lx=150+sx*d;if(lx<BW0+20||lx>BW1-44)continue;if(!wallB.some(b=>lx-2<b[0]+b[2]&&lx+26>b[0]&&b[1]<BT+52)){best=lx;break;}}
    if(best!=null)items.push({p:['pendant',best,BT+4,{col:L.lampC||rshade(L.wain||L.wall,.8)}],i:-1,deco:true});}
  const ord=it=>{const P=RP[it.p[0]];return it.p[0]==='pendant'?5000:P.floor?1000+(it.p[2]||0):it.p[2]||0;};items.sort((a,b)=>ord(a)-ord(b));
  const boxes=[];
  for(const it of items){const [kind,px,py,o={}]=it.p,P=RP[kind];if(!P)continue;const y=P.floor?BB+2+(py||0)-P.h:py;
    if(P.floor)k.shadow(px+2,y+P.h-2,P.w-2,3);P.d(k,px,y,o);if(!it.deco)boxes[it.i]=[px,y,P.w,P.h];}
  // a gentle vignette and a warm wash
  const vg=x.createRadialGradient(RW/2,RH*.55,RH*.35,RW/2,RH*.55,RW*.7);vg.addColorStop(0,'rgba(255,230,190,.05)');vg.addColorStop(1,'rgba(30,14,40,.32)');x.fillStyle=vg;x.fillRect(0,0,RW,RH);
  // an ordered dither over everything, quantising softly, so gradients read as pixel art
  const im=x.getImageData(0,0,RW,RH),d=im.data,B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  for(let yy=0;yy<RH;yy++)for(let xx=0;xx<RW;xx++){const o=(yy*RW+xx)*4,t=(B4[(yy&3)*4+(xx&3)]/16-.5)*10;for(let ch=0;ch<3;ch++){const v=d[o+ch]+t;d[o+ch]=Math.max(0,Math.min(255,Math.round(v/8)*8));}}
  x.putImageData(im,0,0);
  _roomBase[id]={c,boxes};return _roomBase[id];}
function drawRoom(cv,id,sel,t){const Rm=ROOMS[id],L=LAYOUT[id],x=cv.getContext('2d');x.imageSmoothingEnabled=false;const v=log.visits[id]||{seen:[]};
  if(!L){return;}const base=roomBase(id);x.drawImage(base.c,0,0);
  Rm.props.forEach((p,i)=>{p._b=base.boxes[i];});
  // the person, breathing and blinking
  const sp=personSprite(id),[wx,wy]=L.who,bob=Math.sin(t*2.2)>.6?1:0,px=wx,py=BB+wy-sp.height+bob;
  x.fillStyle='rgba(20,10,30,.3)';x.fillRect(px+3,BB+wy-2,20,3);x.drawImage(sp,px,py);
  if(Math.sin(t*1.3+id.length)>.97){const S=CHARS[id].sp||{};x.fillStyle=S.skin||'#e2a982';x.fillRect(px+9,py+17,2,2);x.fillRect(px+15,py+17,2,2);}
  Rm._whoB=[px,py,sp.width,sp.height];
  if(sel==='who'){x.strokeStyle='#ffd36b';x.lineWidth=1;x.strokeRect(px+.5,py+.5,sp.width-1,sp.height-1);}
  Rm.props.forEach((p,i)=>{const b=p._b;if(!b)return;
    if(sel===i){x.strokeStyle='#ffd36b';x.lineWidth=1;x.strokeRect(b[0]-1.5,b[1]-1.5,b[2]+3,b[3]+3);}
    else if(!v.seen.includes(i)){const bl=(Math.sin(t*4+i*1.7)+1)/2,sx=b[0]+b[2]-3,sy=b[1]-3-bl*2;x.fillStyle=K_;x.fillRect(sx-2,sy-2,7,7);x.fillStyle=bl>.5?'#fff2b0':'#ffd36b';x.fillRect(sx-1,sy+1,5,1);x.fillRect(sx+1,sy-1,1,5);}});}
