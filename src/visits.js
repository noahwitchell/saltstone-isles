/* ---------- dropping in on the islanders ----------
   From a landing card you can drop in on whoever lives at that field. Their place is a little pixel room, drawn here
   from a kit of props (shelves, windows, workbenches, collections...). Tap things to hear about them, or tap Chat to
   get to know the person: what they dream about, their family, what they do for fun. Look at everything in a room and
   you know them a bit better (a few coins and a stamp). */
if(!log.visits)log.visits={};
const RW=220,RH=110,FY=78,FB=92;   // room canvas, top of the floor, where floor things stand
const RINK='#241c2e';
/* a tiny seeded random so each shelf of books looks the same every visit */
const rseed=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return ()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);return ((h^=h>>>16)>>>0)/4294967296;};};
const rshade=(hex,k)=>{const v=parseInt(hex.slice(1),16),f=c=>Math.max(0,Math.min(255,Math.round(c*k)));return '#'+[(v>>16)&255,(v>>8)&255,v&255].map(c=>f(c).toString(16).padStart(2,'0')).join('');};
/* the prop kit. w,h = size; floor = stands on the floor (y comes from FB). Each draws with R(color,x,y,w,h) */
const PROP={
  window:{w:30,h:26,d(R,x,y,o){const fr=o.frame||'#e8dcc8';R(RINK,x,y,30,26);R(fr,x+1,y+1,28,24);R(o.sky||'#9cc8e8',x+3,y+3,24,9);R(o.sky2||'#c4e0f0',x+3,y+12,24,4);R(o.sea||'#3f7fb0',x+3,y+16,24,6);
    if(o.land!==false)R(o.land||'#5f9a4a',x+15,y+14,8,2);R('#ffffff',x+6,y+6,6,2);R('#ffffff',x+7,y+5,3,1);R(fr,x+14,y+3,2,19);R(fr,x+3,y+11,24,2);R(rshade(fr,.75),x-2,y+25,34,3);}},
  shelf:{w:36,h:34,d(R,x,y,o){const wd=o.wood||'#8a5a34',r=rseed(o.seed||'s'),C=o.cols||['#c2453a','#3f6f8f','#e8a33a','#5b7f3a','#6a5a8c','#e8dcc0','#8a4a2a'];
    R(RINK,x,y,36,34);R(rshade(wd,.7),x+1,y+1,34,32);for(const yy of [0,11,22,32])R(wd,x,y+yy,36,2);R(wd,x,y,2,34);R(wd,x+34,y,2,34);
    for(let row=0;row<3;row++){let xx=x+3;const by=y+2+row*11;while(xx<x+32){const kind=o.items==='jars'?'j':o.items==='bottles'?'b':o.items==='mixed'&&r()<.4?'j':'k';const c=C[Math.floor(r()*C.length)];
      if(kind==='k'){const w=2+Math.floor(r()*2),h=6+Math.floor(r()*3);if(xx+w>x+33)break;R(RINK,xx,by+9-h,w,h);R(c,xx,by+9-h,w-1,h-1);R(rshade(c,1.3),xx,by+10-h,1,1);xx+=w+(r()<.2?2:0);}
      else if(kind==='j'){if(xx+5>x+33)break;R(RINK,xx,by+3,5,6);R(c,xx+1,by+4,3,4);R('#ffffff88',xx+1,by+4,1,2);R(rshade(wd,1.2),xx,by+2,5,1);xx+=6;}
      else {if(xx+3>x+33)break;R(RINK,xx,by+2,3,7);R(c,xx,by+4,2,4);R(c,xx+1,by+1,1,2);xx+=4;}}}}},
  peg:{w:42,h:28,d(R,x,y,o){R(RINK,x,y,42,28);R('#c8a070',x+1,y+1,40,26);for(let j=3;j<27;j+=4)for(let i=3;i<41;i+=4)R('#a07a48',x+i,y+j,1,1);const t=o.tools||'shop',G='#9aa0a8',GD='#5a6068';
    if(t==='shop'){R(G,x+5,y+4,2,14);R(G,x+3,y+3,6,3);R(GD,x+5,y+18,2,2);R('#7a4a2a',x+12,y+10,2,12);R(G,x+9,y+6,8,4);R('#d2493c',x+20,y+12,3,10);R(G,x+21,y+4,1,8);R('#3f6f8f',x+25,y+12,3,10);R(G,x+26,y+5,1,7);R(G,x+31,y+4,8,10);R(GD,x+31,y+14,8,1);R('#7a4a2a',x+33,y+15,4,6);}
    else if(t==='garden'){R(G,x+5,y+4,4,8);R('#7a4a2a',x+6,y+12,2,10);R(G,x+14,y+5,2,10);R(G,x+17,y+5,2,10);R('#3f8f4a',x+13,y+15,7,6);R('#e8a33a',x+25,y+4,10,7);R('#8a5a34',x+29,y+11,2,11);R('#5b7f3a',x+34,y+14,4,8);}
    else if(t==='climb'){R('#3f8fc0',x+4,y+5,10,10);R('#c8ccd2',x+6,y+7,6,6);R('#3f8fc0',x+7,y+8,4,4);R('#e2703f',x+18,y+5,9,12);R('#f4ead6',x+20,y+8,5,6);R('#e2703f',x+21,y+9,3,4);for(let k=0;k<4;k++){R(G,x+30+k*2,y+5,1,6);R(G,x+30+k*2,y+11,2,1);}R('#d2493c',x+30,y+16,8,8);}
    else if(t==='kitchen'){R(GD,x+4,y+4,10,10);R(RINK,x+8,y+14,2,8);R(G,x+17,y+4,2,14);R(G,x+15,y+17,6,4);R('#c8904a',x+24,y+4,2,16);R('#c8904a',x+23,y+19,4,3);R('#b87a3a',x+31,y+6,8,8);R('#c8904a',x+34,y+14,2,8);}}},
  bench:{w:52,h:24,floor:1,d(R,x,y,o){const wd=o.wood||'#8a5a34';R(RINK,x,y+8,52,4);R(wd,x+1,y+9,50,2);R(RINK,x+3,y+12,4,12);R(RINK,x+45,y+12,4,12);R(rshade(wd,.8),x+4,y+12,2,12);R(rshade(wd,.8),x+46,y+12,2,12);R(RINK,x+3,y+18,46,2);
    const t=o.top||'papers';
    if(t==='engine'){R(RINK,x+8,y,16,9);R('#8a9098',x+9,y+1,14,7);for(let k=0;k<4;k++)R('#5a6068',x+10+k*3,y+1,1,7);R('#d2493c',x+27,y+5,4,4);R('#c8ccd2',x+34,y+6,8,2);R('#e8a33a',x+44,y+4,4,5);}
    else if(t==='papers'){R(RINK,x+8,y+5,14,4);R('#f4ead6',x+9,y+5,12,3);R(RINK,x+26,y+2,10,7);R('#e8dcc0',x+27,y+3,8,5);R('#3f6f8f',x+38,y+3,4,6);R('#ffffff',x+39,y+4,2,1);}
    else if(t==='rocks'){for(const [a,c] of [[8,'#8a8a92'],[16,'#c2553f'],[24,'#3a3434'],[32,'#d8c8a8'],[40,'#6a7a54']]){R(RINK,x+a,y+4,6,5);R(c,x+a+1,y+5,4,3);R(rshade(c,1.3),x+a+1,y+5,2,1);}}
    else if(t==='lantern'){for(const [a,c] of [[8,'#ff9a3a'],[20,'#ffd36b'],[32,'#d2493c']]){R(RINK,x+a,y,9,9);R(c,x+a+1,y+1,7,7);R(rshade(c,1.25),x+a+2,y+2,2,5);R(RINK,x+a+1,y+4,7,1);}R('#f4ead6',x+43,y+3,6,6);}
    else if(t==='apples'){R(RINK,x+10,y+1,22,8);R('#a8743e',x+11,y+2,20,6);for(let k=0;k<6;k++)R(k%2?'#d2493c':'#e8a33a',x+12+k*3,y,3,3);R('#f4ead6',x+36,y+4,10,5);R('#e8a33a',x+38,y+5,6,3);}
    else if(t==='bottles'){for(let k=0;k<6;k++){const c=['#5b7f3a','#c2453a','#e8a33a','#3f8fc0','#f4ead6','#8a4a2a'][k];R(RINK,x+6+k*7,y+1,4,8);R(c,x+7+k*7,y+3,2,5);R(c,x+7+k*7,y,1,2);}}
    else if(t==='bowls'){R(RINK,x+8,y+4,14,5);R('#f4ead6',x+9,y+5,12,3);R(RINK,x+26,y+3,12,6);R('#c8904a',x+27,y+4,10,4);R('#e8dcc0',x+41,y+1,6,8);R('#c8a070',x+42,y,4,1);}
    else if(t==='paint'){for(let k=0;k<5;k++){const c=['#3f6fb0','#2f4f9a','#6a8ab8','#e8a33a','#c2453a'][k];R(RINK,x+6+k*6,y+3,4,6);R(c,x+7+k*6,y+4,2,4);}R('#8a5a34',x+38,y+2,1,7);R('#8a5a34',x+42,y+1,1,8);R('#3f6fb0',x+42,y,1,2);}}},
  desk:{w:46,h:24,floor:1,d(R,x,y,o){const wd=o.wood||'#7a4a2a';R(RINK,x,y+8,46,4);R(wd,x+1,y+9,44,2);R(RINK,x+2,y+12,14,12);R(rshade(wd,.85),x+3,y+12,12,12);R(RINK,x+5,y+16,6,1);R(RINK,x+42,y+12,3,12);
    R(RINK,x+22,y,2,9);R(RINK,x+19,y-2,8,4);R(o.lamp||'#3f8f4a',x+20,y-1,6,2);R('#fff2b0',x+21,y+1,4,1);R('#f4ead6',x+28,y+6,12,3);R(RINK,x+29,y+7,8,1);R(RINK,x+6,y+3,5,6);R(o.mug||'#d2493c',x+7,y+4,3,4);}},
  chair:{w:20,h:24,floor:1,d(R,x,y,o){const c=o.col||'#8a5434';R(RINK,x+2,y,16,16);R(c,x+3,y+1,14,14);R(rshade(c,1.2),x+4,y+2,4,6);R(RINK,x,y+10,20,8);R(c,x+1,y+11,18,6);R(rshade(c,.8),x+1,y+15,18,2);R(RINK,x+2,y+18,3,6);R(RINK,x+15,y+18,3,6);}},
  plant:{w:14,h:22,floor:1,d(R,x,y,o){R(RINK,x+3,y+13,8,9);R('#c2553f',x+4,y+14,6,7);R('#e2703f',x+4,y+14,2,7);const g=o.leaf||'#4f9a44';R(RINK,x+1,y+2,12,12);R(g,x+2,y+3,10,10);R(rshade(g,1.3),x+3,y+3,3,4);R(g,x+5,y,3,3);R(rshade(g,.75),x+8,y+8,3,4);if(o.flower)for(const [a,b] of [[3,4],[8,3],[6,8]])R(o.flower,x+a,y+b,2,2);}},
  stove:{w:24,h:30,floor:1,d(R,x,y,o){R(RINK,x+15,y-24,4,26);R('#3a3440',x+16,y-24,2,26);R(RINK,x,y+8,24,22);R('#3a3440',x+1,y+9,22,20);R('#ff9a3a',x+5,y+16,14,6);R('#ffd36b',x+7,y+18,10,3);R(RINK,x+5,y+15,14,1);R('#5a5462',x+1,y+9,22,2);
    R(RINK,x+3,y+1,12,8);R(o.pot||'#8a9098',x+4,y+2,10,6);R(rshade(o.pot||'#8a9098',1.3),x+5,y+2,3,2);R(RINK,x+7,y,4,1);R('#ffffff99',x+6,y-5,2,3);R('#ffffff66',x+9,y-8,2,3);}},
  display:{w:34,h:26,d(R,x,y,o){const wd=o.wood||'#7a4a2a',C=o.items||['#8a8a92','#c2553f','#d8c8a8','#3a3434','#e8a33a','#6a7a54'];R(RINK,x,y,34,26);R(wd,x+1,y+1,32,24);R('#cfe6ee',x+3,y+3,28,20);R(wd,x+3,y+12,28,2);
    for(let row=0;row<2;row++)for(let k=0;k<5;k++){const c=C[(k+row*3)%C.length],ix=x+5+k*5,iy=y+5+row*10,s=o.shape||'rock';
      if(s==='rock'){R(RINK,ix,iy+3,4,4);R(c,ix+1,iy+4,2,2);}else if(s==='shell'){R(RINK,ix,iy+3,5,4);R(c,ix+1,iy+4,3,2);R(rshade(c,1.3),ix+2,iy+3,1,1);}
      else if(s==='bottle'){R(RINK,ix+1,iy+1,3,6);R(c,ix+2,iy+2,1,4);}else if(s==='egg'){R(RINK,ix,iy+2,4,5);R(c,ix+1,iy+3,2,3);R('#ffffff',ix+1,iy+3,1,1);}
      else if(s==='bell'){R(RINK,ix,iy+2,4,5);R(c,ix+1,iy+3,2,3);R(RINK,ix+1,iy+1,2,1);}else if(s==='badge'){R(RINK,ix,iy+2,4,4);R(c,ix+1,iy+3,2,2);R('#c2453a',ix+1,iy+6,1,1);}
      else if(s==='model'){R(RINK,ix-1,iy+3,5,2);R(c,ix,iy+3,3,1);R(RINK,ix+1,iy+1,1,5);}}
    R('#ffffff99',x+4,y+4,1,7);R('#ffffff99',x+4,y+15,1,6);}},
  map:{w:40,h:26,d(R,x,y,o){R(RINK,x,y,40,26);R('#f0e4c4',x+1,y+1,38,24);R('#b8d4dc',x+3,y+3,34,20);for(const [a,b,w,h] of [[6,6,6,4],[15,12,4,3],[22,5,7,5],[30,14,4,4],[9,16,5,3],[24,17,3,2]]){R('#c8b078',x+a,y+b,w,h);R('#8a7a48',x+a,y+b+h-1,w,1);}
    for(let k=0;k<6;k++)R('#d2493c',x+10+k*3,y+10+(k%2),1,1);R('#d2493c',x+8,y+6,2,2);R('#3f6f8f',x+31,y+13,2,2);R(RINK,x+33,y+4,3,3);R('#f0e4c4',x+34,y+4,1,1);}},
  scope:{w:20,h:34,floor:1,d(R,x,y,o){R(RINK,x+9,y+14,2,20);R(RINK,x+3,y+30,3,4);R(RINK,x+14,y+30,3,4);R(RINK,x+5,y+24,2,8);R(RINK,x+13,y+24,2,8);
    for(let k=0;k<5;k++){R(RINK,x+2+k*3,y+12-k*3,6,6);R(o.col||'#c8904a',x+3+k*3,y+13-k*3,4,4);}R('#e8b868',x+4,y+13,2,1);R(RINK,x+16,y-1,4,4);R('#cfe6ee',x+17,y,2,2);}},
  easel:{w:26,h:38,floor:1,d(R,x,y,o){R(RINK,x+12,y,2,38);R(RINK,x+3,y+12,2,26);R(RINK,x+21,y+12,2,26);R('#8a5a34',x+4,y+13,1,24);R('#8a5a34',x+22,y+13,1,24);R(RINK,x+1,y+28,24,2);
    R(RINK,x+2,y+6,22,22);R('#f4ead6',x+3,y+7,20,20);const p=o.pic||'lake';
    if(p==='lake'){R('#9cc8e8',x+4,y+8,18,7);R('#4f9a44',x+4,y+15,18,3);R('#3f6fb0',x+4,y+18,18,6);R('#6a8ab8',x+6,y+19,6,1);R('#ffffff',x+12,y+20,5,1);R('#3a6a3a',x+15,y+11,3,4);}
    else{R('#e8a0b0',x+4,y+8,18,9);R('#ffd36b',x+11,y+11,5,5);R('#3f7fb0',x+4,y+17,18,7);R('#ffd36b',x+12,y+18,3,1);R('#ffd36b',x+11,y+20,5,1);}}},
  radio:{w:28,h:18,d(R,x,y,o){R(RINK,x,y+16,28,2);R('#8a5a34',x+2,y+16,2,4);R('#8a5a34',x+24,y+16,2,4);R(RINK,x+1,y,26,16);R(o.col||'#5a4a3a',x+2,y+1,24,14);R('#e8dcc0',x+4,y+3,12,5);R('#d2493c',x+9,y+3,1,5);
    R(RINK,x+19,y+3,4,4);R('#c8ccd2',x+20,y+4,2,2);R(RINK,x+4,y+10,3,3);R(RINK,x+9,y+10,3,3);R('#c8ccd2',x+5,y+11,1,1);R('#c8ccd2',x+10,y+11,1,1);R('#6fe08a',x+15,y+10,2,2);for(let k=0;k<3;k++)R(rshade(o.col||'#5a4a3a',.7),x+19,y+9+k*2,6,1);}},
  lanterns:{w:66,h:14,d(R,x,y,o){for(let k=0;k<66;k++)R('#3a3440',x+k,y+2+Math.round(Math.sin(k/66*Math.PI)*4),1,1);const C=o.cols||['#ff9a3a','#ffd36b','#d2493c','#ff7a8a','#ffd36b'];
    for(let k=0;k<5;k++){const lx=x+5+k*13,ly=y+3+Math.round(Math.sin((lx-x)/66*Math.PI)*4);R(RINK,lx,ly,7,9);R(C[k],lx+1,ly+1,5,7);R(rshade(C[k],1.3),lx+2,ly+2,1,5);R(RINK,lx+1,ly+4,5,1);}}},
  barrels:{w:28,h:22,floor:1,d(R,x,y,o){const sk=o.sacks;for(const a of [0,14]){if(sk){R(RINK,x+a,y+6,13,16);R('#f0ece0',x+a+1,y+7,11,14);R('#d8d0c0',x+a+1,y+17,11,4);R(RINK,x+a+4,y+5,5,2);R('#c2453a',x+a+3,y+12,7,2);}
    else{R(RINK,x+a,y+4,13,18);R('#8a5a34',x+a+1,y+5,11,16);R(rshade('#8a5a34',1.2),x+a+2,y+5,3,16);R('#5a6068',x+a+1,y+8,11,1);R('#5a6068',x+a+1,y+17,11,1);}}}},
  coat:{w:16,h:34,d(R,x,y,o){R(RINK,x+5,y,6,3);R('#c8ccd2',x+7,y+1,2,4);R(RINK,x+1,y+4,14,30);R(o.col||'#5b6e86',x+2,y+5,12,28);R(rshade(o.col||'#5b6e86',.75),x+7,y+8,1,24);R(RINK,x+4,y+12,2,2);R(RINK,x+4,y+20,2,2);
    if(o.hat){R(RINK,x+1,y-6,14,7);R(o.hat,x+2,y-5,12,5);R(rshade(o.hat,.7),x,y,16,1);}if(o.scarf){R(o.scarf,x+3,y+5,10,3);R(o.scarf,x+9,y+8,3,9);}}},
  chalk:{w:40,h:26,d(R,x,y,o){R(RINK,x,y,40,26);R('#8a5a34',x+1,y+1,38,24);R('#2f4a3a',x+3,y+3,34,20);const c='#e8ecdc';const t=o.chalk||'math';
    if(t==='math'){for(let k=0;k<4;k++){R(c,x+5,y+5+k*4,10+((k*7)%9),1);R(c,x+20,y+5+k*4,4,1);}R(c,x+28,y+6,6,6);R('#2f4a3a',x+29,y+7,4,4);R(c,x+26,y+16,9,1);}
    else if(t==='wave'){for(let k=0;k<32;k++)R(c,x+4+k,y+12+Math.round(Math.sin(k*.6)*(3+k/8)),1,1);R(c,x+5,y+5,12,1);R('#e8a0a0',x+30,y+5,4,1);}
    else {for(let k=0;k<5;k++){R(c,x+5,y+5+k*3.5|0,2,1);R(c,x+9,y+5+k*3.5|0,12+((k*5)%10),1);}R('#e8d07a',x+30,y+6,4,4);}}},
  poboxes:{w:44,h:30,d(R,x,y,o){R(RINK,x,y,44,30);R('#7a4a2a',x+1,y+1,42,28);for(let j=0;j<4;j++)for(let i=0;i<6;i++){const bx=x+3+i*7,by=y+3+j*7;R(RINK,bx,by,6,6);R('#c8904a',bx+1,by+1,4,4);R('#e8b868',bx+1,by+1,4,1);R(RINK,bx+3,by+3,1,1);if((i*3+j*5)%7===2)R('#f4ead6',bx+1,by+4,4,1);}}},
  guitar:{w:12,h:32,floor:1,d(R,x,y,o){R(RINK,x+5,y,3,16);R('#5a3a2a',x+6,y+1,1,15);R(RINK,x+4,y-2,5,3);R(RINK,x+1,y+14,11,18);R(o.col||'#c8803a',x+2,y+15,9,16);R(rshade(o.col||'#c8803a',1.2),x+3,y+16,2,6);R(RINK,x+5,y+21,3,3);R('#5a3a2a',x+3,y+27,7,1);}},
  net:{w:34,h:22,d(R,x,y,o){for(let k=0;k<34;k+=4)for(let j=0;j<22;j++)R('#a89a7a',x+k+(j%4<2?0:1),y+j,1,1);for(let j=0;j<22;j+=4)R('#a89a7a',x,y+j,34,1);for(const [a,b] of [[4,6],[16,12],[26,4],[10,17]]){R(RINK,x+a,y+b,5,5);R(o.float||'#e2703f',x+a+1,y+b+1,3,3);}}},
  model:{w:34,h:14,d(R,x,y,o){R(RINK,x+16,y,1,4);R(RINK,x+2,y+6,30,4);R(o.body||'#f3e7cf',x+3,y+7,28,2);R(o.trim||'#d2493c',x+3,y+8,28,1);R(RINK,x+8,y+3,14,3);R(o.trim||'#d2493c',x+9,y+4,12,1);R(RINK,x,y+4,3,6);R(o.trim||'#d2493c',x+1,y+5,1,4);R(RINK,x+32,y+5,2,6);R('#c8ccd2',x+33,y+4,1,8);}},
  clock:{w:14,h:14,d(R,x,y,o){R(RINK,x+2,y,10,14);R(RINK,x,y+2,14,10);R('#8a5a34',x+3,y+1,8,12);R('#8a5a34',x+1,y+3,12,8);R('#f4ead6',x+3,y+3,8,8);R(RINK,x+7,y+4,1,4);R(RINK,x+7,y+7,3,1);}},
  frame:{w:16,h:20,d(R,x,y,o){const fr=o.frame||'#c8904a';R(RINK,x,y,16,20);R(fr,x+1,y+1,14,18);R(o.bg||'#e8dcc0',x+3,y+3,10,14);const p=o.pic||'two',K=RINK;
    if(p==='two'){R('#c98c5e',x+4,y+7,3,3);R('#3a3434',x+4,y+6,3,1);R('#3f6f8f',x+4,y+10,3,6);R('#e8b896',x+9,y+6,3,3);R('#cfc8c0',x+9,y+5,3,1);R('#d2493c',x+9,y+9,3,7);}
    else if(p==='kid'){R('#c98c5e',x+6,y+8,4,4);R('#2a2020',x+6,y+7,4,1);R('#3f8fc0',x+5,y+12,6,5);R('#ff7a2e',x+6,y+6,4,1);}
    else if(p==='bird'||p==='owl'){R('#9cc8e8',x+3,y+3,10,14);R(p==='owl'?'#8a6a48':'#f4f0e6',x+5,y+7,6,8);R(p==='owl'?'#c8a070':'#5a4030',x+5,y+10,6,4);R(K,x+6,y+8,1,1);R(K,x+9,y+8,1,1);R('#e8a33a',x+7,y+9,2,1);}
    else if(p==='plane'){R('#9cc8e8',x+3,y+3,10,14);R('#f3e7cf',x+4,y+9,8,2);R('#d2493c',x+4,y+10,8,1);R('#d2493c',x+5,y+7,5,1);R('#ffffff',x+5,y+5,3,1);}
    else if(p==='sea'){R('#9cc8e8',x+3,y+3,10,7);R('#3f7fb0',x+3,y+10,10,7);R('#f4f0e6',x+6,y+8,4,2);R('#8a5a34',x+7,y+5,1,4);}
    else if(p==='mount'){R('#9cc8e8',x+3,y+3,10,14);R('#6a7a54',x+3,y+10,10,7);R('#8a8a92',x+6,y+6,4,5);R('#ffffff',x+7,y+6,2,1);}
    else if(p==='star'){R('#1e2a4a',x+3,y+3,10,14);for(const [a,b] of [[2,3],[7,6],[4,11],[9,12],[6,2]])R('#fff2b0',x+3+a,y+3+b,1,1);R('#e8c070',x+5,y+8,3,3);}
    else if(p==='light'){R('#9cc8e8',x+3,y+3,10,14);R('#3f7fb0',x+3,y+14,10,3);R('#f4f0e6',x+7,y+6,3,8);R('#d2493c',x+7,y+9,3,2);R('#ffd36b',x+7,y+5,3,1);}
    else if(p==='ship'){R('#9cc8e8',x+3,y+3,10,14);R('#3f7fb0',x+3,y+13,10,4);R('#5a4030',x+4,y+11,8,2);R('#f4f0e6',x+7,y+5,3,6);}}},
  mill:{w:22,h:30,floor:1,d(R,x,y,o){R(RINK,x+4,y+24,14,6);R('#8a5a34',x+5,y+25,12,4);R(RINK,x+7,y+10,8,14);R('#e8dcc0',x+8,y+11,6,13);R(RINK,x+8,y+8,6,3);R('#c2453a',x+9,y+9,4,1);
    for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])for(let k=1;k<9;k++)R(k>3?'#f4ead6':RINK,x+11+a*k,y+10+b*k,1,1);R(RINK,x+10,y+9,2,2);}},
  bed:{w:48,h:18,floor:1,d(R,x,y,o){R(RINK,x,y,4,18);R(RINK,x,y+8,48,6);R(o.col||'#c2453a',x+4,y+8,44,5);R('#f4ead6',x+4,y+5,10,4);R(rshade(o.col||'#c2453a',1.2),x+16,y+8,30,1);R(RINK,x+44,y+12,4,6);for(let k=0;k<4;k++)R('#f4ead6',x+18+k*7,y+10,3,2);}},
  counter:{w:40,h:28,floor:1,d(R,x,y,o){R(RINK,x,y+8,40,20);R('#8a5a34',x+1,y+9,38,18);R(rshade('#8a5a34',1.2),x+1,y+9,38,2);for(let k=0;k<3;k++)R(rshade('#8a5a34',.8),x+4+k*12,y+13,9,11);
    R(RINK,x+4,y,14,9);R('#5a6068',x+5,y+1,12,7);R('#e8dcc0',x+6,y+2,6,2);for(let k=0;k<3;k++)R('#c8ccd2',x+6+k*3,y+5,2,1);R(RINK,x+25,y+1,9,8);R('#cfe6ee',x+26,y+2,7,6);R('#f1c84a',x+27,y+5,5,3);R('#fff2b0',x+28,y+5,1,1);}},
  rope:{w:18,h:20,floor:1,d(R,x,y,o){for(let k=0;k<4;k++){R(RINK,x+1+k,y+4+k*4,16-k*2,4);R(o.col||'#c8a070',x+2+k,y+5+k*4,14-k*2,2);}R(RINK,x,y+18,18,2);}},
};
/* each islander's place: wall and floor colors, and the things in it [kind, x, y (wall things), options, title, what they say] */
const ROOMS={
  gus:{place:"Gus's garage",wall:'#8a9aa8',wain:'#5a6878',floor:'#6a6470',fl:'concrete',hi:'Mind the oil. Have a look round.',props:[
    ['peg',8,10,{tools:'shop'},'Tool wall',"Every tool has its outline drawn on the board, so I know who's borrowed what. The empty one's the big wrench. That's Hank. It's always Hank."],
    ['window',60,10,{},'Window',"Best view on the island. I can see every landing from here, so don't think I can't."],
    ['model',100,4,{},'Model plane',"Ollie gave me that. Sent forty-two questions with it, too. Numbered. I'm on number nine."],
    ['display',140,12,{shape:'badge',items:['#e8a33a','#3f8fc0','#d2493c','#f4ead6','#5b7f3a']},'Spark plug collection',"Spark plugs. Three hundred and eleven. Every engine I've ever fixed gives me one. My wife says it's a museum of other people's mistakes."],
    ['bench',8,0,{top:'engine'},'Workbench',"That's a cylinder off the Bluebird. Pretty engine. Fussy as a cat. I love it."],
    ['chair',178,0,{col:'#6a5a4a'},'Old car seat',"Came out of the first truck on Ferrow. Comfiest chair I own. Don't tell the truck."],
    ['barrels',118,0,{},'Fuel drums',"Avgas. Smell that? No? You've been flying too long."],
    ['counter',62,0,{},'Parts counter',"The parts counter. Coins in the jar, upgrades on the plane. Want to see what I've got?",'shop']],
    talk:[["What do you dream about?","Racing. Properly, at the mainland air races. I built an engine for one once and it won. My name's not on the cup, but I know."],
      ["Family?","My wife, Pria, runs the school. Two boys, both grown, both on the mainland. One of them sends me photos of engines he thinks I'd like. He's right every time."],
      ["What do you do for fun?","Fishing. I'm terrible at it. That's the fun part. Nothing to fix, nothing to break, just a line in the water."]]},
  mabel:{place:'The post office',wall:'#d8c8a8',wain:'#7a4a2a',floor:'#8a6a48',fl:'planks',hi:'Come in, dear. Wipe your feet.',props:[
    ['poboxes',8,10,{},'Post boxes',"Seventy-two boxes. Every soul on Ferrow has one, and I know what's in all of them. Professionally, I mean."],
    ['clock',60,8,{},'The clock',"It's four minutes fast. On purpose. Nobody's ever been late for the boat since I set it."],
    ['frame',82,14,{pic:'two',bg:'#f0e4c4'},'Photograph',"Me and my brother, Walt, the year the post office opened. He ran it before me. I'm better at it. He'd say so too."],
    ['shelf',108,10,{items:'mixed',seed:'mabel',cols:['#f4ead6','#e8dcc0','#c8904a','#3f8f8a']},'Parcel shelf',"Undelivered parcels. Some since 1979. I keep hoping."],
    ['desk',150,0,{lamp:'#3f8f8a',mug:'#3f8f8a'},'The counter',"Stamps, scales, ink. And the tin of mints. The mints are for good pilots only."],
    ['plant',202,0,{flower:'#d2493c'},'Geranium',"Thirty years old, that geranium. Older than half my customers."]],
    talk:[["What do you dream about?","Seeing every island I've ever sent a letter to. I've never been further than Gull Point. Isn't that something, for a postmistress?"],
      ["Family?","Walt's in the city now, with his grandchildren. He writes every week. I check the stamp is straight before I read it. Habit."],
      ["What do you do for fun?","Crosswords. In ink. And I knit scarves for everyone on the chain whether they want one or not."]]},
  bea:{place:"Bea's hangar",wall:'#a8b8c0',wain:'#6a7a84',floor:'#6a6470',fl:'concrete',hi:'Kettle\'s on. Sit, sit.',props:[
    ['map',8,10,{},"Bea's old chart","My chart from the mail years. Every pencil line is a flight. Some of those lines were very frightening at the time."],
    ['frame',56,12,{pic:'plane'},'First flight',"Me at nineteen, the day I soloed. Look at that grin. I didn't stop grinning for a month."],
    ['frame',76,12,{pic:'two',frame:'#8a5a34'},'Two pilots',"Ivy and me, the summer we learned to fly. ...She's the one laughing. She was always the one laughing."],
    ['coat',100,22,{col:'#7a4a2a',scarf:'#c2453a'},'Flying jacket',"Forty years old and it still smells of engine oil. I wouldn't wash it for the world."],
    ['shelf',124,10,{seed:'bea'},'Logbooks',"Every flight I ever made. Eleven logbooks. The one under your seat is the twelfth, and it's yours now."],
    ['chair',170,0,{col:'#8a5434'},'Armchair',"I sit here and listen for your engine. Don't tell anyone. They'll think I've gone soft."],
    ['radio',192,40,{},'Old radio',"Still picks up the Harbor frequency. I hear every call you make. You're getting better."]],
    talk:[["What do you dream about?","One more flight, just one, over the whole chain at sunset. These hands aren't steady enough now. That's why I'm glad it's you up there."],
      ["Family?","Never married. My mother planted the first apple tree on Applecross, did you know? And there was Ivy. There was always Ivy."],
      ["What do you do for fun?","Crosswords with Mabel. She cheats. I let her."]]},
  tomas:{place:"The keeper's cottage",wall:'#c8d8e8',wain:'#2c3a5a',floor:'#8a6a48',fl:'planks',hi:'Tea? There\'s always tea.',props:[
    ['window',8,10,{},'The sea window',"I've watched this window for twenty-six years. Never the same sea twice."],
    ['frame',48,12,{pic:'light'},'The light',"Lio painted it. From your plane, apparently. It's never looked so brave."],
    ['frame',68,12,{pic:'kid',frame:'#8a5a34'},'Lucía',"My daughter, Lucía, at eight. She used to wind the light with me. Now she's at university, studying engines. Engines! She'll make Gus nervous."],
    ['stove',96,0,{pot:'#3f6f8f'},'Kettle',"It never really goes off. A keeper's kettle is a bit like the light."],
    ['shelf',130,10,{seed:'tomas',items:'mixed'},'Seed tins',"The gulls eat my lettuce, so I'm testing what they hate. So far: nothing. Gulls eat everything."],
    ['clock',176,10,{},'The log clock',"Wound at dusk, every day. Soon a clock will do the whole job. It won't make anyone tea."],
    ['chair',190,0,{col:'#2c3a5a'},"Keeper's chair","Lucía's old chair. I can't move it."]],
    talk:[["What do you dream about?","That the board changes its mind about the clock. It won't. So now I dream about a little garden the gulls can't find."],
      ["Family?","Lucía. Her mother passed when she was small, so it's been the two of us and the light. She's coming home this summer. I've painted her room twice."],
      ["What do you do for fun?","I carve little boats out of driftwood and set them off on the tide. A few have been found as far as Lantern Key. Lu keeps them."]]},
  nell:{place:"Nell's croft",wall:'#d8e0b8',wain:'#5b7f3a',floor:'#8a6a48',fl:'planks',hi:'Shoes off, there\'s wool everywhere.',props:[
    ['shelf',8,10,{items:'jars',seed:'nell',cols:['#c0582e','#e8a33a','#5b7f3a','#3f6f8f','#c2456a','#f4ead6']},'Wool jars',"Every color I've ever dyed. Onion skins make that gold. Blackberries make the purple. The sheep make a mess."],
    ['frame',52,12,{pic:'mount',frame:'#5b7f3a'},'Barnaby',"That's Barnaby, my ram. Not in the picture, he ate the picture. That's where he was standing."],
    ['window',74,10,{land:'#7aa84a'},'Window',"I count them from here every morning. Forty-one. Forty-two if Barnaby's on the runway."],
    ['bench',112,0,{top:'bowls'},'Spinning table',"I spin in the evenings. You'd be amazed how much thinking you can do while your hands are busy."],
    ['chair',172,0,{col:'#c0582e'},'Rocking chair',"Gran's chair. She kept the sheep before me, and her mother before her."],
    ['coat',200,22,{col:'#5b7f3a',hat:'#c0582e'},'Oilskin',"For lambing nights. Lambs only arrive in the rain. It's a rule."]],
    talk:[["What do you dream about?","A proper wool shop on Ferrow, with my name over the door. Talley's Yarns. I've already drawn the sign."],
      ["Family?","Gran raised me on this croft. My mum's on the mainland. She says I smell of sheep. She's right."],
      ["What do you do for fun?","I sing to the flock. Badly. They don't seem to mind. Barnaby joins in."]]},
  ada:{place:"The ranger's office",wall:'#b8d4a8',wain:'#6b7a3a',floor:'#7a5a40',fl:'planks',hi:'Oh! A visitor. Mind the binoculars.',props:[
    ['shelf',8,10,{seed:'ada',cols:['#6b7a3a','#a89060','#3f6f8f','#8a5a34','#e8dcc0']},'Bird books',"Every bird book ever written about these islands. All four of them. I'm writing the fifth."],
    ['frame',50,10,{pic:'owl'},'Owl sketch',"A long-eared owl. I drew him from the window at three in the morning. He stared at me the whole time."],
    ['frame',70,10,{pic:'kid',frame:'#a89060'},'The kids',"My two, Kofi and Esi. They live with their dad in the city now, for school. They send me drawings of pigeons. City birds. I love them."],
    ['scope',100,0,{col:'#a89060'},'Telescope',"The new lens you brought. I can count owls across the whole valley now. Three. Still three."],
    ['desk',128,0,{lamp:'#6b7a3a',mug:'#e8a33a'},'Survey desk',"Survey forms for the bird society. They want numbers. Owls don't do numbers."],
    ['display',178,12,{shape:'egg',items:['#e8e0c8','#c8d8b0','#d8c0a0','#f4f0e6','#b8c8d8']},'Feathers and shells',"Old shells, found under nests, never taken from them. That pale blue one's a song thrush."]],
    talk:[["What do you dream about?","I'd like to see a snowy owl. Just once. They come south in hard winters. I check every hard winter. Nothing yet."],
      ["Family?","Kofi's nine, Esi's twelve. I miss them every day. They come for the summer, and Esi climbs every tree on Tallpine looking for nests. She's a better ranger than me."],
      ["Are you living your dream?","Mostly. I used to teach biology on the mainland. Now I live on a mountain with owls. Some days I'm lonely. Most days I'm exactly where I should be."]]},
  hank:{place:"The crew hut",wall:'#c8a888',wain:'#8a4a2a',floor:'#6a4a30',fl:'planks',hi:'Wipe your boots. Actually, don\'t bother.',props:[
    ['peg',8,10,{tools:'shop'},'Saw wall',"Every saw on the ridge, and their spare parts. Gus fixes them, I break them. It's a system."],
    ['window',58,10,{land:'#3a6a3a'},'Window',"We plant two for every one we take. That hillside there, I planted myself, twenty years back."],
    ['stove',96,0,{},'Stove',"The thermos you brought lives on here now. No more fighting. Well. Less fighting."],
    ['frame',128,14,{pic:'two',frame:'#8a4a2a'},'Crew photo',"The whole crew, the year we won the log-rolling at the Ferrow fair. I'm the wet one."],
    ['bed',150,0,{col:'#b8443a'},'Bunk',"Four bunks, five men. Someone always sleeps on the floor. Usually it's me. Boss's privilege."],
    ['guitar',204,0,{},'Guitar',"Three chords and a lot of confidence. The crew sings along whether they want to or not."]],
    talk:[["What do you dream about?","A little boat. Nothing fancy. Just me and a line in the water off Marram, and nobody shouting timber."],
      ["Family?","My dad was a logger, and his dad. My daughter wants to be a vet. Good. Someone in this family should be fixing things instead of cutting them down."],
      ["What do you do for fun?","Whittling. Little birds, mostly. Ada says they're anatomically hopeless. She keeps every one."]]},
  ollie:{place:"Ollie's den",wall:'#ffd9a0',wain:'#3f8fc0',floor:'#c8a070',fl:'planks',hi:'You came! Don\'t touch the model, the glue\'s wet.',props:[
    ['model',8,6,{body:'#f3e7cf',trim:'#d2493c'},'Model plane',"It's yours! I mean, it's like yours. Rubber band motor. It flew nine metres. Then it hit a crab."],
    ['frame',50,14,{pic:'plane',frame:'#3f8fc0'},'Drawing',"I drew you landing. That's you. That's the runway. That's a seagull who wasn't supposed to be there."],
    ['net',72,10,{},"Dad's old net","Dad's lobster net. When I'm twelve I'm allowed on the boat. That's in four months. Not that I'm counting."],
    ['chalk',112,10,{chalk:'list'},'Question list',"Questions for Gus. I've got forty-two. Number one: why do planes fly. He said 'because they're fast'. That is NOT an answer."],
    ['bed',150,0,{col:'#3f8fc0'},'Bed',"I can see the windsock from my bed. If it's pointing at the sea, I know you'll land from the east."],
    ['display',178,12,{shape:'shell',items:['#f4d0c0','#e8a33a','#f4ead6','#c8a070','#e86a7a']},'Shell collection',"Every shell on Marram. Well, a lot of them. That pink one's my best. Don't tell Rosa I took it off her bar."]],
    talk:[["What do you want to be?","A pilot! Obviously. Or a lobster fisherman. Or a pilot who catches lobsters from the plane. Is that allowed?"],
      ["Family?","Me and Dad. And Rosa sort of, she makes my lunch. Mum lives on the mainland, she sends me books about planes. I've read all of them twice."],
      ["What do you do for fun?","Wave the flag! And count the planes. You're number one. You're the only one. But you're still number one."]]},
  rosa:{place:"Rosa's beach bar",wall:'#f4c0c8',wain:'#e8a33a',floor:'#e8d4a8',fl:'sand',hi:'Sit anywhere. Lemonade\'s on me.',props:[
    ['shelf',8,10,{items:'bottles',seed:'rosa',cols:['#5b7f3a','#c2453a','#e8a33a','#3f8fc0','#f4ead6']},'Bottle shelf',"Every bottle's a story. That green one washed up from who knows where. I'm saving it for a message."],
    ['frame',50,12,{pic:'sea',frame:'#e8a33a'},'Postcard',"From my sister in Hawaii. She says Marram's beach is prettier. She's lying, but she's kind."],
    ['lanterns',72,4,{cols:['#ff7a8a','#ffd36b','#6ac8f0','#b88af0','#ff9a3a']},'Paper lanterns',"Lu made them for me. When they're lit, the whole bay goes pink."],
    ['bench',80,0,{top:'bottles'},'The bar',"Lemonade, coconut water, and tea for the serious customers. Ollie gets a paper umbrella in everything."],
    ['chalk',150,10,{chalk:'wave'},'Tide book',"The tide decides if you can land. I just write down what it decides."],
    ['guitar',204,0,{col:'#e8a33a'},'Ukulele',"Friday nights. All four of us on the island come. It's very exclusive."]],
    talk:[["What do you dream about?","Tourists! Just a few. Enough to fill the stools. The umbrellas are ready."],
      ["Family?","My sister Malia's in Hawaii, my parents too. They want me to come back. But somebody's got to look after Ollie's lunch."],
      ["What do you do for fun?","Surfing at dawn. The waves here are small and polite. Like the people."]]},
  ines:{place:'The volcano hut',wall:'#d8c8e8',wain:'#6a5a8c',floor:'#5a5462',fl:'stone',hi:'Come in, quickly, the mountain\'s talking.',props:[
    ['chalk',8,10,{chalk:'wave'},'Seismograph roll',"The mountain's heartbeat. That spike was Tuesday. That little wiggle was Otto dropping a pan."],
    ['display',56,12,{shape:'rock',items:['#3a3434','#c2553f','#8a8a92','#d8c8a8','#e8a33a']},'Rock samples',"Every rock tells you when it cooled. That black one is glass. Obsidian. Two thousand years old and still sharp."],
    ['frame',98,12,{pic:'two',frame:'#6a5a8c'},'University photo',"Odile and me, the year we graduated. She studied stars, I studied rocks. We both ended up on mountains."],
    ['bench',118,0,{top:'rocks'},'Sample bench',"The probe you brought goes in that vent tomorrow. Wish it luck. The last one melted."],
    ['radio',184,40,{col:'#3a3440'},'Radio',"I radio readings to the mainland every evening. They write back 'interesting'. Scientists."]],
    talk:[["What do you dream about?","To understand one mountain completely. Just one. Then I'll retire and grow tomatoes on its slopes. Volcanic soil is wonderful."],
      ["Family?","My brother sends me Hungarian paprika. That's the whole letter, usually. Paprika. It's how we say we love each other."],
      ["What do you do for fun?","Chess with Otto. He thinks very slowly and plays very well. I've won twice in four years."]]},
  otto:{place:"The observatory kitchen",wall:'#c8e0d8',wain:'#3a5a8c',floor:'#a8a0a8',fl:'tile',hi:'Coffee? Of course coffee.',props:[
    ['stove',10,0,{pot:'#3a3440'},'The coffee pot',"Never cold. The astronomers drink coffee like the stars depend on it. Maybe they do."],
    ['peg',40,10,{tools:'kitchen'},'Pans',"Each pan has a name. That one is Margit. Margit has seen things."],
    ['frame',92,12,{pic:'star',frame:'#3a5a8c'},'Saturn',"The night we saw Saturn, through the new eyepiece. I cried into my soup. Then I served the soup. Nobody noticed."],
    ['shelf',114,10,{items:'jars',seed:'otto',cols:['#c8904a','#e8dcc0','#5b7f3a','#c2453a','#8a5a34']},'Spice jars',"Dill, caraway, cardamom. My grandmother's cupboard, more or less, in a much smaller kitchen."],
    ['bench',150,0,{top:'bowls'},'Bread board',"I bake every morning at four. The mountain is quiet then, and so is everyone else."],
    ['radio',192,40,{},'Radio',"The Saturn recording. It sounds like a kettle. I play it when I'm making coffee. Kettle and kettle."]],
    talk:[["What do you dream about?","A little café on Ferrow. Ten tables. Cinnamon buns. A telescope on the roof for anyone who asks."],
      ["Family?","My grandmother taught me to bake in Stockholm. She's ninety-six. I send her photographs of my bread. She sends back corrections."],
      ["What do you do for fun?","I look through the big telescope after the scientists go to bed. Don't tell them. Saturn is my favourite. It looks like it's wearing a hat."]]},
  fen:{place:"The field keeper's hut",wall:'#c0c8d0',wain:'#4a4e5c',floor:'#5a5462',fl:'stone',hi:'Close the door, the fog gets in.',props:[
    ['shelf',8,10,{items:'jars',seed:'fen',cols:['#fff2b0','#f4ead6','#ffd36b','#e8dcc0']},'Bulbs',"Spare runway bulbs. Every one on that shelf is a pilot who found Farhold in the fog."],
    ['window',52,10,{sky:'#c8ccc6',sky2:'#d6d8d0',sea:'#8a9aa0',land:'#6a7062'},'Foggy window',"Farhold's fog comes in at four and leaves at ten. Like a lodger."],
    ['radio',92,40,{},'Field radio',"Three clicks, the lights come on. You'll have heard. I listen for the clicks all night."],
    ['frame',128,12,{pic:'plane',frame:'#4a4e5c'},'Last landing',"The last plane before you. 1998. A doctor, in a storm. She made it. I kept the lights on all night."],
    ['coat',150,22,{col:'#5b6e86',hat:'#4a4e5c',scarf:'#d8d2c8'},'Coat and cap',"The scarf's from Mabel. Everyone on the chain has one. It's the only uniform we've got."],
    ['chair',182,0,{col:'#4a4e5c'},'Chair by the stove',"Ivy comes over for cards on Thursdays. She wins. I don't mind."]],
    talk:[["What do you dream about?","Planes again. Proper traffic. A Farhold that's on everyone's chart, not just Bea's."],
      ["Family?","Just me, and the lights. My father kept the field before me. He used to say a runway is a promise. You have to keep it lit even if nobody comes."],
      ["What do you do for fun?","Puzzles. Thousand pieces. In this fog, you need something that comes together."]]},
  ivy:{place:'The house with the lamp',wall:'#f0e0b0',wain:'#6a5a8c',floor:'#8a6a48',fl:'planks',hi:'Come in, come in. Tell me about the flight.',props:[
    ['window',8,10,{sky:'#c8ccc6',sky2:'#d6d8d0',sea:'#8a9aa0'},'The lamp window',"I've kept a lamp in this window since 1986. For a pilot who said she'd come back in the spring."],
    ['frame',50,12,{pic:'two',frame:'#6a5a8c'},'Two pilots',"Bea and me. She was the brave one. I was the one who could navigate. Between us we were almost one decent pilot."],
    ['shelf',72,10,{seed:'ivy',items:'mixed',cols:['#6a5a8c','#d2493c','#e8dcc0','#c2456a']},'Letters',"Forty years of letters. I never sent most of them. Lately I've been sending them. You've been carrying them."],
    ['plant',116,0,{flower:'#c2456a',leaf:'#4f9a44'},'Sweet peas',"Bea said they'd never grow in fog. They did. I'm going to tell her."],
    ['chair',140,0,{col:'#6a5a8c'},'Two chairs',"I always set out two. Old habit."],
    ['chair',162,0,{col:'#d2493c'},'Second chair',"That's hers. Well. It's waiting to be."],
    ['map',178,10,{},'Old chart',"Our route, the summer we flew together. Farhold to Harbor, the long way, round every island. It took three days."]],
    talk:[["What do you dream about?","That she flies out here one more time. Or lets someone fly her. I'd settle for that."],
      ["Family?","I never married either. My nephew comes in the summer and fixes the roof. He's terrible at roofs."],
      ["What do you do for fun?","I keep bees. Farhold honey tastes of heather and fog. Take a jar for Bea. Don't say it's from me. She'll know."]]},
  wren:{place:"Wren's camp",wall:'#c8e0f0',wain:'#3f8fc0',floor:'#8a8a92',fl:'stone',hi:'Excuse the ropes.',props:[
    ['peg',8,10,{tools:'climb'},'Gear wall',"Sixty metres of new blue rope, thanks to you. The tall Sister won't know what's hit her."],
    ['map',58,10,{},'Route chart',"Every route I've done on the Sisters, in pencil. The tall one's still blank. Next summer."],
    ['frame',104,12,{pic:'ship',frame:'#3f8fc0'},'The Merrow',"My grandfather's ship. He sailed the Merrow before she ran onto the bars. You found her for me."],
    ['rope',126,0,{col:'#3f8fc0'},'Rope pile',"Never step on a rope. Climbers are very superstitious. And ropes are very expensive."],
    ['bed',150,0,{col:'#e2703f'},'Camp bed',"I sleep with the door open so I can see the Sisters at dawn. They go pink first."],
    ['plant',204,0,{leaf:'#6a7a54'},'Sea thrift',"Grows in cracks, on cliffs, in wind. My kind of plant."]],
    talk:[["What do you dream about?","Standing on top of the tall Sister. And then the mountains on the mainland. And then, who knows. Everest's very crowded."],
      ["Family?","My grandfather sailed. My mum says I got his feet: never happy on flat ground."],
      ["What do you do for fun?","Climbing is the fun. On rest days I swim between the Sisters. The seals think I'm slow."]]},
  tam:{place:"Tam's goat shed",wall:'#e8d0b0',wain:'#8a5a3a',floor:'#a88a60',fl:'straw',hi:'Mind the goats. The goats won\'t mind you.',props:[
    ['display',8,12,{shape:'bell',items:['#e8a33a','#c8ccd2','#c8904a','#e8b868']},'Goat bells',"Every goat gets a bell. Every bell sounds different. I can tell you where Clementine is from a mile off."],
    ['window',50,10,{land:'#a8804a'},'Canyon window',"That's the bridge. The goats cross it ten times a day. I cross it twice, holding on."],
    ['frame',90,12,{pic:'mount',frame:'#8a5a3a'},'Clementine',"The lead goat. Smarter than me. She knows it."],
    ['barrels',112,0,{sacks:true},'Feed sacks',"Oats. If you shake a sack, every goat on Cleft comes running. It's my only power."],
    ['bench',146,0,{top:'bowls'},'Cheese table',"Goat cheese, two weeks old. Hattie trades me apples for it. Best deal on the chain."],
    ['coat',200,22,{col:'#6b7a3a',hat:'#8a5a3a'},'Coat',"Goats have eaten both pockets. And a sleeve. I don't wear it, I just keep it."]],
    talk:[["What do you dream about?","A goat that stays where I put it. Never going to happen. So, a bigger shed."],
      ["Family?","My mum had goats on the mainland. She came out here once and said 'Tamsin, the goats have got you surrounded.' She wasn't wrong."],
      ["What do you do for fun?","Cheese, honestly. I'm trying to make one that tastes like the sea. Close. Very close."]]},
  hattie:{place:'The cider barn',wall:'#f4d0d8',wain:'#8a5a34',floor:'#a88a60',fl:'planks',hi:'Take an apple on your way in.',props:[
    ['barrels',8,0,{},'Cider barrels',"Last year's cider. Don't ask what year the one on the left is. I've forgotten and I'm scared to open it."],
    ['peg',40,10,{tools:'garden'},'Orchard tools',"Pruning saw, grafting knife, ladder hooks. The knife's the one you brought. Sharp as anything."],
    ['frame',90,12,{pic:'two',frame:'#8a5a34'},'The first tree',"Bea's mother, planting the first Saltstone Pippin. Every tree here comes from that one."],
    ['bench',112,0,{top:'apples'},'Apple crates',"Two hundred trees, twelve kinds. The small red ones are the best. Everyone picks the big green ones. More fool them."],
    ['chalk',170,10,{chalk:'list'},'School board',"The school comes up for kite day and apple day. The board says whose turn it is to climb. It is never Mr. Petrie's turn."]],
    talk:[["What do you dream about?","An apple named after me. Bloom's Delight. I'm crossing two trees right now. Ask me in ten years."],
      ["Family?","Three sisters, all on the mainland, all nurses. I'm the one who went odd and moved to an island with trees."],
      ["What do you do for fun?","Pie. Competitive pie. Agnes thinks hers is better. It is not."]]},
  desmond:{place:"The raker's hut",wall:'#f0ece0',wain:'#3f6f8f',floor:'#d8d0c0',fl:'tile',hi:'Come out of the glare. Sit.',props:[
    ['barrels',8,0,{sacks:true},'Salt sacks',"Saltstone salt. The pink comes from the little shrimp in the pans. Nobody believes me until they taste it."],
    ['frame',44,12,{pic:'kid',frame:'#3f6f8f'},'Ama',"My daughter, Ama, at six, with her first rake. She's a doctor now. She's coming home for the harvest. You brought the letter."],
    ['window',68,10,{sky:'#f0e8d0',sea:'#e8d0d8',land:'#f4f0e6'},'The pans',"White pans, pink pans. On a still day they're a mirror. On a windy day they're a song."],
    ['peg',108,10,{tools:'garden'},'Rakes',"Five rakes, all bald except the new one. The salt comes up white again."],
    ['shelf',156,10,{items:'jars',seed:'des',cols:['#f4f0e6','#f0c8d0','#e8e0d0','#d8c8a8']},'Salt jars',"A jar from every harvest since 1971. I can taste the difference. Ama says I'm making it up."]],
    talk:[["What do you dream about?","That Ama comes home for good. Not to rake salt. Just to be here. The island needs a doctor. Her father needs a doctor."],
      ["Family?","Ama, and her mother, who's gone now but walked these pans with me for thirty years. I still rake in the pattern she liked."],
      ["What do you do for fun?","I watch the flamingos when they come through in autumn. Pink on pink. They know where the good shrimp are."]]},
  lio:{place:"The painter's cottage",wall:'#c8e8e0',wain:'#6a8ab8',floor:'#8a6a48',fl:'planks',hi:'Hold still. No, come in. You\'re in the light.',props:[
    ['easel',10,0,{pic:'lake'},'Easel',"Today's lake. Tomorrow's lake will be different. I've painted it four hundred and eight times."],
    ['window',46,10,{sea:'#3f6fb0',land:'#4f9a44'},'Lake window',"Looking-Glass Lake. On a still morning, the sky's in it upside down. I paint both."],
    ['bench',86,0,{top:'paint'},'Paint table',"Cerulean, cobalt, ultramarine. You brought all three. The lake thanks you."],
    ['frame',148,10,{pic:'light',frame:'#6a8ab8'},'The lighthouse',"I painted Tomas's light from your plane. He cried. Then he made tea. In that order."],
    ['shelf',170,10,{seed:'lio',cols:['#3f6fb0','#e8a33a','#c2456a','#5b7f3a','#f4ead6']},'Sketchbooks',"Forty sketchbooks. Every island on the chain is in there somewhere. The heart-shaped one's my favourite."]],
    talk:[["What do you dream about?","A show in the city. One wall. Four hundred lakes. People would walk past and think it's the same painting. It isn't."],
      ["Family?","My parents run a bakery in Osaka. They wanted me to bake. I paint bread sometimes, to make them feel better."],
      ["What do you do for fun?","Painting is the fun. And swimming in the lake, which ruins the reflection for an hour. I always regret it. I always do it again."]]},
  odile:{place:'The dish control room',wall:'#9cb0d0',wain:'#3a3a5a',floor:'#5a5462',fl:'tile',hi:'Shh. Ah, it\'s you. Come in.',props:[
    ['radio',8,40,{col:'#3a3440'},'Receiver',"The new valves you brought. Last night we heard the whole sky. It hummed in a key. I think it was F sharp."],
    ['chalk',40,10,{chalk:'math'},'Blackboard',"Frequencies. Mostly hydrogen. Hydrogen is very chatty, if you know how to listen."],
    ['frame',86,12,{pic:'star',frame:'#e8a33a'},'Star chart',"I drew that for Ines, in green ink. She says I still write like a student. I am a student. Of the sky."],
    ['scope',108,0,{col:'#c8ccd2'},'Little telescope',"The dish listens. This little one looks. I'm one of those people who has to do both."],
    ['desk',134,0,{lamp:'#e8a33a',mug:'#e8a33a'},'Desk',"Letters to three universities about the fallen star you found. Two have written back. The third is thinking."],
    ['chair',190,0,{col:'#3a3a5a'},'The listening chair',"I sit here with headphones on at three in the morning. It's the most peaceful place on earth. Or off it."]],
    talk:[["What do you dream about?","To hear something nobody's heard before. A new hum. I'd name it after Ines. She'd pretend to hate that."],
      ["Family?","I grew up in Turin. My father fixed radios in a shop the size of a cupboard. I'm still fixing radios, really. Just very big ones."],
      ["What do you do for fun?","Opera. Loud. The dish doesn't mind and nobody else is up here."]]},
  kit:{place:"The warden's hut",wall:'#b8d8b0',wain:'#3f6b3a',floor:'#7a5a40',fl:'planks',hi:'Boots off. Kettle on. Welcome.',props:[
    ['map',8,10,{},'Trail map',"The high trail, with every cairn marked. All four standing, thanks to you."],
    ['window',54,10,{land:'#3f6b3a'},'Falls window',"You can hear the falls from here even on a still day. Like the island's always clearing its throat."],
    ['bed',92,0,{col:'#3f6b3a'},'Bunks',"Hikers sleep here when the weather turns. I've had nine at once. Someone always snores."],
    ['peg',146,10,{tools:'climb'},'Rescue kit',"Ropes, splints, flares and a chocolate bar. You put the chocolate in, didn't you?"],
    ['stove',190,0,{},'Stove',"There's always soup. Hikers come in wet and cross and leave warm and pleased. That's the whole job."]],
    talk:[["What do you dream about?","Walking the whole chain end to end. Every island, every trail. You'd have to fly me between them, mind."],
      ["Family?","My brother runs the hut on the other side of the mainland mountains. We write about weather. Competitively."],
      ["What do you do for fun?","Fell running. Up the trail, down the trail, before breakfast. The goats think I'm mad."]]},
  lu:{place:"Lu's lantern workshop",wall:'#f8d8a8',wain:'#d2493c',floor:'#8a6a48',fl:'planks',hi:'Come, sit, mind the paper.',props:[
    ['lanterns',8,4,{},'Drying lanterns',"These are drying. Rice paper and bamboo, and a little glue my mother taught me. The secret is patience. And more glue."],
    ['bench',18,0,{top:'lantern'},'Work table',"Every lantern has a picture inside. When it's lit, the picture glows on the paper. Yours has a little plane."],
    ['display',90,14,{shape:'model',items:['#c8a070','#8a5a34','#f4ead6','#a89a7a']},'Driftwood boats',"Little boats that wash up on the key. Somebody carves them and sets them on the tide. I've kept every one."],
    ['frame',134,12,{pic:'two',frame:'#d2493c'},'Festival night',"The first festival. Bea flew over the lanterns, very low. The whole key cheered."],
    ['shelf',158,10,{seed:'lu',cols:['#ffd36b','#d2493c','#ff9a3a','#f4ead6']},'Paper stacks',"Rice paper, from the box you brought. Enough for twenty lanterns. One for every island."]],
    talk:[["What do you dream about?","Twenty lanterns, one festival night, every island lit at once. Bea's idea. We're doing it. You're flying over them."],
      ["Family?","Everyone on the key calls me Auntie. I have one niece by blood and about forty by lantern."],
      ["What do you do for fun?","Mahjong with the stilt-house ladies. They cheat. I cheat better."]]},
  bram:{place:"The stone shed",wall:'#d0ccc4',wain:'#5a5a62',floor:'#8a8a92',fl:'stone',hi:'Dusty in here. That\'s the job.',props:[
    ['peg',8,10,{tools:'shop'},'Chisels',"Twelve chisels and the steel wedges you brought. Stone splits clean now. Ferrow's harbour wall is going up."],
    ['bench',58,0,{top:'rocks'},'Stone samples',"Every seam in Greystone. Grey, blue, and a pink one I've only found twice. That's the good stuff."],
    ['frame',122,12,{pic:'two',frame:'#5a5a62'},'Dad and me',"My father and me, the year I cut my first block. He's in the harbour wall. Well, his stone is."],
    ['window',144,10,{land:'#8a8a92'},'Pit window',"Forty metres deep, the pit. You can see the old lines my grandfather cut. Neater than mine."],
    ['clock',190,10,{},'Shift clock',"Dawn to noon in summer. The stone gets too hot to touch by afternoon."]],
    talk:[["What do you dream about?","A building made all of Greystone stone. A proper one. A library, maybe. Something that lasts a thousand years."],
      ["Family?","Three generations in this quarry. My son wants to be a dancer. Good. Stone can wait. Dancing can't."],
      ["What do you do for fun?","Choir. Bass. Very bass. They put me at the back so I don't shake the windows."]]},
  agnes:{place:"The mill house",wall:'#f0e4c0',wain:'#8a5a3a',floor:'#a88a60',fl:'planks',hi:'Flour on everything. Come in anyway.',props:[
    ['mill',8,0,{},'Mill model',"My grandfather built this model of the first mill. I've fixed every mill on Windward by looking at it first."],
    ['barrels',36,0,{sacks:true},'Flour sacks',"Wholemeal, white, and rye. Hattie gets the white for pies. She thinks hers are the best. She's wrong."],
    ['window',72,10,{land:'#c8b078'},'Ridge window',"Seven mills, all turning. When one stops, I hear it before I see it. Like a missing note."],
    ['peg',110,10,{tools:'shop'},'Millwright tools',"The millstone chisel you brought, finally. Thirty years I waited. You dress a stone or it grinds like gravel."],
    ['frame',160,12,{pic:'mount',frame:'#8a5a3a'},'The ewes',"My ewes. Marked red so I can find them. Not that it's helped."],
    ['stove',190,0,{},'Bread oven',"Bread, every morning. Proper bread. Hattie's pie crust is a war crime."]],
    talk:[["What do you dream about?","A still day. Just one. To see what Windward sounds like without wind. I don't think it's ever happened."],
      ["Family?","My husband, Jory, built the newest mill. He's been gone ten years now. When the wind's from the south, it creaks like he's still fiddling with it."],
      ["What do you do for fun?","Arguing with Hattie about pie. It's been going on for twenty years. I'm winning."]]},
};
const VISIT_ROLE={gus:'garage',mabel:'post office',bea:'hangar',tomas:'cottage',nell:'croft',ada:'office',hank:'crew hut',ollie:'den',rosa:'bar',ines:'hut',otto:'kitchen',fen:'hut',ivy:'house',wren:'camp',tam:'shed',hattie:'barn',desmond:'hut',lio:'cottage',odile:'control room',kit:'hut',lu:'workshop',bram:'shed',agnes:'mill house'};
const fname=id=>id==='lu'?'Auntie Lu':CHARS[id].name.replace(/^(Dr|Prof)\. /,'').split(' ')[0];
const residents=s=>Object.keys(CHARS).filter(id=>CHARS[id].home===s.id&&ROOMS[id]);
/* buttons for a field card: drop in on someone (a little picker when more than one person lives here) */
function visitBtns(s,back){const R_=residents(s);if(!R_.length)return [];
  if(R_.length===1){const id=R_[0];return [[`Visit ${fname(id)}'s ${VISIT_ROLE[id]}`,()=>visitRoom(id,s,back)]];}
  return [['Drop in on someone',()=>visitPicker(s,back)]];}
function visitPicker(s,back){const R_=residents(s);
  showCard(`<h2>Who's home on ${s.name}?</h2><div class="sub">TAP SOMEONE TO DROP IN</div><div class="list">${R_.map(id=>{const c=CHARS[id],v=log.visits[id];
    return `<div class="item" data-visit="${id}" style="cursor:pointer"><span style="display:flex;gap:10px;align-items:center"><img src="${portrait(id)}" alt="" style="width:44px;height:44px;image-rendering:pixelated"><span><b>${ROOMS[id].place}</b><span class="d">${c.name}${v&&v.done?' · YOU KNOW THEM WELL':''}</span></span></span></div>`;}).join('')}</div>`,[['Back',back,true]]);
  $('cardBody').querySelectorAll('[data-visit]').forEach(el=>el.addEventListener('click',()=>{snd.click();visitRoom(el.dataset.visit,s,back);}));}
/* draw the room, with a sparkle over anything you haven't asked about yet */
function drawRoom(cv,id,sel,t){const Rm=ROOMS[id],x=cv.getContext('2d'),R=(c,a,b,w,h)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h);},v=log.visits[id]||{seen:[]};
  R(Rm.wall,0,0,RW,FY);R(rshade(Rm.wall,1.06),0,0,RW,2);for(let k=0;k<RW;k+=8)R(rshade(Rm.wall,.96),k,0,1,FY-14);R(Rm.wain,0,FY-14,RW,14);R(rshade(Rm.wain,1.2),0,FY-14,RW,1);for(let k=4;k<RW;k+=12)R(rshade(Rm.wain,.85),k,FY-12,1,11);R(RINK,0,FY-1,RW,2);
  const f=Rm.floor;R(f,0,FY+1,RW,RH-FY);
  if(Rm.fl==='planks'){for(let j=FY+4;j<RH;j+=5)R(rshade(f,.85),0,j,RW,1);for(let j=0,k=0;j<RH-FY;j+=5,k++)for(let i=(k*17)%40;i<RW;i+=40)R(rshade(f,.8),i,FY+1+j,1,5);}
  else if(Rm.fl==='stone'||Rm.fl==='tile'){const s=Rm.fl==='tile'?10:14;for(let j=FY+1;j<RH;j+=s/2)R(rshade(f,.85),0,j,RW,1);for(let j=0,k=0;j<RH-FY;j+=s/2,k++)for(let i=(k%2)*s/2;i<RW;i+=s)R(rshade(f,.85),i,FY+1+j,1,s/2);}
  else if(Rm.fl==='sand'||Rm.fl==='straw'){const r=rseed(id);for(let k=0;k<220;k++)R(rshade(f,r()<.5?.88:1.1),r()*RW,FY+2+r()*(RH-FY-2),Rm.fl==='straw'?3:1,1);}
  else {const r=rseed(id);for(let k=0;k<90;k++)R(rshade(f,.9),r()*RW,FY+2+r()*(RH-FY-2),2,1);}
  R('#00000022',0,FY+1,RW,3);
  // a rug under the middle of the room
  if(Rm.rug!==false){const rc=Rm.wain;for(let j=0;j<8;j++){const w=70-Math.abs(j-3.5)*6;R(rshade(rc,1.15),RW/2-w/2,FB-4+j,w,1);}}
  Rm.props.forEach((p,i)=>{const P=PROP[p[0]],o=p[3]||{},px=p[1],py=P.floor?FB-P.h:p[2];x.save();
    if(P.floor){x.fillStyle='#00000030';x.fillRect(px+2,FB-1,P.w-2,3);}P.d(R,px,py,o);x.restore();p._b=[px,py,P.w,P.h];
    if(sel===i){x.strokeStyle='#ffd36b';x.lineWidth=1;x.strokeRect(px-1.5,py-1.5,P.w+3,P.h+3);}
    else if(!v.seen.includes(i)){const bl=(Math.sin(t*4+i*1.7)+1)/2,sx=px+P.w-2,sy=py-2-bl*2;R('#241c2e',sx-1,sy-1,5,5);R(bl>.5?'#fff2b0':'#ffd36b',sx,sy+1,3,1);R(bl>.5?'#fff2b0':'#ffd36b',sx+1,sy,1,3);}});}
let roomAnim=0;
function visitRoom(id,s,back){const Rm=ROOMS[id],c=CHARS[id];if(!log.visits[id])log.visits[id]={seen:[],talk:0};const V=log.visits[id];goal('visit1',true);
  const meet=!log.met[id];if(meet){log.met[id]=1;saveL();}
  showCard(`<div class="room"><canvas id="roomCv" width="${RW}" height="${RH}"></canvas><div class="roomSide"><div class="who"><img src="${portrait(id)}" alt=""><div><b>${Rm.place}</b><span>${c.name}</span></div></div>
    <p class="say" id="roomSay">“${meet?MEET[id]:Rm.hi}”</p><div class="sub" id="roomHint" style="margin:0">TAP THINGS IN THE ROOM · ${Rm.props.length-V.seen.length} LEFT TO ASK ABOUT</div></div></div>`,
    [['Back',()=>{cancelAnimationFrame(roomAnim);back();},true],['Chat',()=>roomTalk(id)]]);
  $('cardBody').classList.add('wide');const cv=$('roomCv');let sel=-1,selT=0;
  const tick=()=>{if(!document.body.contains(cv))return;if(selT&&performance.now()>selT){sel=-1;selT=0;}drawRoom(cv,id,sel,performance.now()/1000);roomAnim=requestAnimationFrame(tick);};tick();
  cv.addEventListener('click',e=>{const r=rectL(cv),P=ptL(e),mx=(P.x-r.left)/r.width*RW,my=(P.y-r.top)/r.height*RH;let hit=-1;
    Rm.props.forEach((p,i)=>{const b=p._b;if(b&&mx>=b[0]-2&&mx<=b[0]+b[2]+2&&my>=b[1]-3&&my<=b[1]+b[3]+2)hit=i;});if(hit<0)return;
    const p=Rm.props[hit];sel=hit;selT=performance.now()+900;snd.click();
    if(p[6]==='shop'){cancelAnimationFrame(roomAnim);shopCard(s,()=>visitRoom(id,s,back));return;}
    $('roomSay').innerHTML=`<b style="display:block;font-size:14px;font-family:var(--mono);letter-spacing:.05em;color:var(--ink2)">${p[4].toUpperCase()}</b>“${p[5]}”`;
    if(!V.seen.includes(hit)){V.seen.push(hit);saveL();roomDone(id);}const left=Rm.props.length-V.seen.length;$('roomHint').textContent=left?`TAP THINGS IN THE ROOM · ${left} LEFT TO ASK ABOUT`:`YOU'VE SEEN EVERYTHING · TAP CHAT TO TALK`;});}
function roomTalk(id){const Rm=ROOMS[id],V=log.visits[id],q=Rm.talk[V.talk%Rm.talk.length];V.talk++;V.chats=Math.max(V.chats||0,Math.min(V.talk,Rm.talk.length));saveL();snd.click();
  const el=$('roomSay');if(el)el.innerHTML=`<b style="display:block;font-size:14px;font-family:var(--mono);letter-spacing:.05em;color:var(--ink2)">${q[0].toUpperCase()}</b>“${q[1]}”`;roomDone(id);}
/* everything looked at and every chat heard: you know them now */
function roomDone(id){const Rm=ROOMS[id],V=log.visits[id];if(V.done||V.seen.length<Rm.props.length||(V.chats||0)<Rm.talk.length)return;V.done=1;stamp(1);addCoins(20);saveL();
  toast(`You know ${fname(id)} a little better now. +1 stamp · +20 coins`,2.8);
  if(Object.keys(ROOMS).every(k=>log.visits[k]&&log.visits[k].done))goal('visitall');}
{const st=document.createElement('style');st.textContent=`.room{display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap}
#roomCv{flex:1 1 380px;width:100%;min-width:260px;image-rendering:pixelated;border:3px solid var(--ink);box-shadow:3px 3px 0 #0006;cursor:pointer;aspect-ratio:2/1;background:#000}
.roomSide{flex:1 1 200px;min-width:190px}.roomSide .who img{width:64px;height:64px}.roomSide .say{min-height:4.2em}`;document.head.appendChild(st);}
/* the field card you come back out to after a visit */
function fieldCard(s){const here=mail.active?bagFor(s.id):[],homeDone=mail.active&&s.id==='harbor'&&!mail.bag.length,fc=()=>fieldCard(s);
  const btns=here.length?[[`Deliver the mail (${here.length})`,()=>deliverAt(s),true]]:homeDone?[['Hand in the day',endDay,true]]:[['Take off',()=>spawnField(s),true]];
  btns.push(...errandBtns(s));if(s.id==='harbor')btns.push(["Gus's garage",()=>shopCard(s,fc)]);btns.push(...visitBtns(s,fc),['Keep taxiing',()=>{hideModal();mode='fly';}]);
  showCard(`<h2>${s.name}</h2><p>Back out on the field. The plane's where you left it.</p>`,btns);mode='card';}
