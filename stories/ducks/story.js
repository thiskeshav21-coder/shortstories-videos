import {T,S,cam,sun,hemi,sky,ground,cl,lerp,ez,back,rnd,bx,mat,mk,grp,inst,mergeGeometries,D3,person,quad,bit,burst,confetti,dust,treeG,env,look,at,lab,sign,start,setFocus,Y,G,RD,WH,PI,sin,cos,abs,min,max,floor} from 'kit';
env({ground:'#f0d9a0',trees:false,hills:null});
// blocky sea
const NX=46,NZ=46,ST=1.5;const seaM=new T.MeshStandardMaterial({color:'#2f8fd6',roughness:.45});
const sea=new T.InstancedMesh(bx(ST*.99,3,ST*.99,0,-1.5,0,'#ffffff',.12),seaM,NX*NZ);sea.receiveShadow=true;sea.frustumCulled=false;S.add(sea);
const M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),sc=new T.Vector3();
let amp=.35,T0=0;const h=(x,z,t=T0)=>amp*(sin(x*.42+t*1.7)+.7*sin(z*.55-t*1.4+x*.12));
let seaOn=false,edge=null;const cA=new T.Color(),cB=new T.Color();
function water(t,a,col,col2,o={}){seaOn=true;T0=t;amp=a;ground.position.y=o.edge===undefined?-3.5:0;let i=0;cA.set(col);cB.set(col2);for(let ix=0;ix<NX;ix++)for(let iz=0;iz<NZ;iz++){const x=(ix-NX/2)*ST+(o.cx||0),z=(iz-NZ+9)*ST+(o.cz||0);const on=!o.edge||z<o.edge+sin(t*1.8+x*.2)*.6;const y=on?h(x,z)+(o.y||0):-20;M.makeTranslation(x,y,z);sea.setMatrixAt(i,M);const k=cl(.5+h(x,z)/(a*3+.01));sea.setColorAt(i++,cT.copy(cA).lerp(cB,k))}sea.count=i;sea.instanceMatrix.needsUpdate=true;sea.instanceColor.needsUpdate=true}
const cT=new T.Color();seaM.color.set('#ffffff');
// toys (all face +z)
const eye=(x,y,z,s=1)=>[bx(.2*s,.26*s,.08,x,y,z,'#ffffff',.04),bx(.11*s,.15*s,.08,x*.96,y-.01,z+.03,'#16161c',.03)];
const duck=(c,c2,bk)=>mergeGeometries([bx(1.05,.7,1.35,0,.35,0,c,.24),bx(.55,.36,.4,0,.66,-.7,c,.12,-.5),bx(.24,.42,.8,-.56,.42,-.05,c2,.1),bx(.24,.42,.8,.56,.42,-.05,c2,.1),bx(.82,.74,.76,0,1.12,.3,c,.2),bx(.46,.16,.36,0,1.02,.78,bk,.06),...eye(-.24,1.24,.68),...eye(.24,1.24,.68)]);
const GEO=[duck('#ffd02e','#f5b90f','#ff8a1f'),
 mergeGeometries([bx(1.05,.8,1.2,0,.4,0,'#d8432f',.22),bx(.8,.16,.8,0,.35,-.9,'#a82f20',.07),bx(.9,.76,.76,0,1.1,.25,'#d8432f',.2),bx(.5,.3,.2,0,.95,.66,'#ffb8a0',.08),bx(.2,.12,.1,0,1.1,.76,'#3a1512',.04),bx(.22,.2,.08,0,.76,.7,'#ffffff',.03),bx(.22,.2,.16,-.38,1.5,.2,'#a82f20',.07),bx(.22,.2,.16,.38,1.5,.2,'#a82f20',.07),...eye(-.24,1.26,.62),...eye(.24,1.26,.62)]),
 mergeGeometries([bx(1.3,.7,1.3,0,.5,-.1,'#2f6fd6',.26),bx(.7,.2,.7,0,.86,-.1,'#5f9bf2',.08),bx(1.4,.2,1.4,0,.2,-.1,'#8fc0ff',.08),bx(.4,.16,.5,-.75,.16,.45,'#5f9bf2',.07),bx(.4,.16,.5,.75,.16,.45,'#5f9bf2',.07),bx(.74,.7,.66,0,.92,.75,'#5f9bf2',.18),bx(.3,.06,.06,0,.74,1.08,'#1f3f7a',.02),...eye(-.2,1.04,1.06,.9),...eye(.2,1.04,1.06,.9)]),
 mergeGeometries([bx(1.15,.7,1.15,0,.38,0,'#3fae49',.22),bx(.7,.4,.1,0,.36,.56,'#a6e08a',.05),bx(1.06,.6,.8,0,.96,.15,'#3fae49',.2),bx(.7,.07,.06,0,.8,.56,'#1d5a26',.02),bx(.36,.36,.36,-.3,1.34,.25,'#3fae49',.12),bx(.36,.36,.36,.3,1.34,.25,'#3fae49',.12),...eye(-.3,1.36,.42),...eye(.3,1.36,.42),bx(.34,.3,.6,-.68,.22,.1,'#339a3d',.1),bx(.34,.3,.6,.68,.22,.1,'#339a3d',.1)]),
 duck('#fbf7ea','#ece5d2','#e8c9a0')];
const TM=GEO.map(g=>{const m=new T.InstancedMesh(g,mat,170);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m);return m});const tn=[0,0,0,0,0];
function toy(k,x,y,z,ry=0,rx=0,rz=0,s=1){if(tn[k]>=170)return;M.compose(v.set(x,y,z),q.setFromEuler(e.set(rx,ry,rz,'YXZ')),sc.set(s,s,s));TM[k].setMatrixAt(tn[k]++,M)}
const flt=(k,x,z,ry,i=0,s=1,t=T0)=>toy(k,x,h(x,z)-.1*s,z,ry+sin(t*1.3+i)*.25,sin(t*2.1+i)*.13,sin(t*1.7+i*2)*.15,s);
// ship
const cc=['#d9423a','#3f7fd6','#f2b134','#4fae6a','#e8e4da','#8b5fc4'];
const ship=D3(mk(bx(7,4,22,0,.6,0,'#2d5a48',.5),bx(7.2,.5,22.2,0,2.5,0,'#c9cfd6',.1),bx(5.6,5,3,0,5,-8.5,'#eef1f4',.12),bx(6.6,1.4,2.6,0,7.6,-8.4,'#f7f9fb',.1),bx(5.8,.7,.1,0,7.7,-7.05,'#2f3a46',.03),bx(1.6,2.6,1.4,0,8.6,-9.8,'#d9423a',.08),...Array.from({length:24},(_,i)=>bx(2,1.9,4,((i%3)-1)*2.1,3.7+floor(i/12)*1.95,-3.9+(floor(i/3)%4)*4.1,cc[(i*5+floor(i/3))%6],.06))));
const box=[0,1,2,3].map(i=>D3(mk(bx(2,1.9,4,0,0,0,cc[i],.06),...[-1.2,-.4,.4,1.2].map(z=>bx(2.06,1.6,.12,0,0,z,'#ffffff',.02)))));
const rain=D3(new T.InstancedMesh(new T.BoxGeometry(.05,1.1,.05),new T.MeshBasicMaterial({color:'#cfe6ff',transparent:true,opacity:.55}),260));rain.frustumCulled=false;
const rn=t=>{rain.visible=true;for(let i=0;i<260;i++){const u=(t*1.7+rnd(i))%1;M.makeTranslation((rnd(i+3)-.5)*30-u*3,17-u*19,8-rnd(i+7)*26);rain.setMatrixAt(i,M)}rain.instanceMatrix.needsUpdate=true};
// people
const gal=person({hat:'hair',hair:'#8a3f1f',shirt:'#f2b134',pants:'#3f6fae',nobelt:1}),kid=person({hat:'straw',shirt:'#4fae6a',pants:'#d9a441',skin:'#c98a5c',nobelt:1}),old=person({hat:'cap',hatc:'#d9423a',shirt:'#3f7fd6',pants:'#4c4a57',stache:1});
const sciA=person({hat:'hair',hair:'#d8d8dc',shirt:'#f7f9fb',pants:'#4c5a73',nobelt:1,pocket:'#3f7fd6',stache:1}),sciB=person({hat:'hair',hair:'#4a2c18',shirt:'#f7f9fb',pants:'#6b5a48',nobelt:1,pocket:'#d9423a',skin:'#ffd0a6'});
const pb=quad({c:'#f4f6f8',c2:'#dfe6ec',face:'bear',s:1.25});
const bulb=D3(mk(bx(.8,.8,.8,0,.5,0,'#ffe35c',.25),bx(.4,.36,.4,0,-.05,0,'#9aa3ad',.06)));
const sunB=D3(new T.Group());{const mm=new T.MeshBasicMaterial({color:'#ffe14a'});const g=[bx(2.8,2.8,.6,0,0,0,'#ffffff',.5)];for(let i=0;i<8;i++){const r=bx(.5,1.1,.4,0,2.5,0,'#ffffff',.15);r.rotateZ(i*PI/4);g.push(r)}sunB.add(new T.Mesh(mergeGeometries(g),mm))}
const shade=D3(mk(bx(1.16,.34,.1,0,0,0,'#111118',.05),bx(.1,.1,.7,-.56,.05,-.35,'#111118',.02),bx(.1,.1,.7,.56,.05,-.35,'#111118',.02)));
const st=Array.from({length:8},()=>new T.Group());
// snowy mountains + pines for Alaska
const mt=()=>{const g=new T.Group();[[-13,-46,1.1],[2,-52,1.5],[17,-47,1.2],[-28,-50,1.3],[31,-50,1.3]].forEach(([x,z,s])=>{const m=mk(bx(17,8,9,0,3,0,'#6c8294',.6),bx(12,7,8,0,9,0,'#7d93a5',.6),bx(8,5,6.5,.4,14,0,'#eef4fa',.6),bx(4.4,3.4,4.6,.8,17.5,0,'#ffffff',.6));m.position.set(x,0,z);m.scale.setScalar(s*.8);g.add(m)});return g};
st[2].add(mt());st[4].add(mt());
const palm=(x,z,s)=>{const m=mk(bx(.5,2.4,.5,0,1.2,0,'#9a6c42',.06),bx(.45,2.4,.45,.2,3.4,0,'#a87a4c',.06),...[0,1,2,3,4,5].map(i=>{const g=bx(2.5,.16,.65,1.3,0,0,'#4fae3c',.05,0,-.35);g.rotateY(i*PI/3);g.translate(.2,4.7,0);return g}));m.position.set(x,0,z);m.scale.setScalar(s);return m};
st[7].add(palm(-5.2,-1,1.2),palm(5.4,-2.4,1.3));
// map board
const board=new T.Group();{board.add(mk(bx(9.6,6.6,.3,0,0,0,'#8a6242',.08),bx(9.1,6.1,.1,0,0,.14,'#3f9be0',.05),bx(1.9,3.4,.12,-3.6,.9,.2,'#7ccb5e',.3),bx(1.5,2.2,.12,-3.9,-1.4,.2,'#7ccb5e',.3),bx(3.2,1.3,.12,2.3,2.2,.2,'#7ccb5e',.3),bx(1.8,3.6,.12,3.6,-.4,.2,'#7ccb5e',.3),bx(.35,4,.35,-3,-4.6,-.1,'#6b4a30',.04),bx(.35,4,.35,3,-4.6,-.1,'#6b4a30',.04)))}board.position.set(0,6.2,-4);st[3].add(board);
const dots=Array.from({length:46},()=>D3(mk(bx(.2,.2,.12,0,0,0,'#ffffff',.05))));
const path=u=>{const a=lerp(PI*1.15,-PI*1.2,u);return[cos(a)*1.9+.1,sin(a)*1.35-.1]};
{const f=mk(...Array.from({length:64},(_,i)=>bx(3,.1,3,((i%8)-3.5)*3,0,(floor(i/8)-5)*3,(i+floor(i/8))%2?'#cfd8e3':'#b9c5d4',.03)));st[3].add(f,mk(bx(34,18,.5,0,8,-12,'#e9d9b8',.05)))}
const ice=(()=>{const l=[];for(let x=-11;x<=11;x++)for(let z=-16;z<=4;z++)if(rnd(x*31+z)>.13)l.push([x*2.1+rnd(x+z)*.3,-.5+rnd(x*7+z*3)*.35,z*2.1,0,1]);return inst(bx(2,1,2,0,0,0,'#e6f4ff',.12),l)})();st[5].add(ice);
const berg=(x,z,s)=>{const m=mk(bx(6,5,5,0,2,0,'#d3eaff',.5),bx(3.6,4,3.4,.6,6,0,'#eef8ff',.5));m.position.set(x,0,z);m.scale.setScalar(s);return m};st[5].add(berg(-10,-24,1.2),berg(9,-28,1.5),berg(0,-34,1.6),berg(-20,-32,1.6),berg(21,-34,1.7));
const cubeG=new T.Mesh(new T.BoxGeometry(1.9,1.9,1.9),new T.MeshStandardMaterial({color:'#aee0ff',transparent:true,opacity:.38,roughness:.1}));const cubes=[0,1,2,3].map(()=>D3(cubeG.clone()));
const peds=['#ffc93c','#ff8b7a','#7fb2ff','#8fdc7f'].map(c=>D3(mk(bx(1.5,.9,1.5,0,.45,0,c,.1),bx(1.6,.14,1.6,0,.9,0,'#ffffff',.04))));
const mood=(a,b,g,s=2.9,hm=1.7)=>{sky.material.uniforms.a.value.set(a);sky.material.uniforms.b.value.set(b);S.fog.color.set(b);ground.material.color.set(g);sun.intensity=s;hemi.intensity=hm};
const DAY=['#2f9bff','#c9ecff','#f0d9a0'];const SEA=['#1f7fcb','#5cc0f2'];
const carry=(p,k,i,t,up=1)=>{p.aL.rotation.set(-2.5*up,0,.25);p.aR.rotation.set(-2.5*up,0,-.25)};
start([
(t,[a,b],d)=>{const u=t-b;const fl=(t>.1&&t<.22)||(t>1.35&&t<1.45);
 if(u<0){mood(fl?'#cfe0ff':'#26344f',fl?'#e6f0ff':'#5b7391','#2b4a63',fl?4:1.5,fl?2.6:1.25);look(lerp(6,3,t/b),lerp(8.4,6.6,t/b),lerp(24,20,t/b),0,2.6,0,46);water(t*1.5,1.05,'#1b4a73','#4f8db3',{cz:11});at(ship,-2.2,.1+sin(t*2.2)*.6,-7,.95);ship.scale.setScalar(.72);ship.rotation.z=sin(t*2.2)*.2;ship.rotation.x=sin(t*1.7)*.09;rn(t);
  box.forEach((m,i)=>{const w=t-.5-i*.35,y=6-12*w*w+4*w;if(w<0)return;at(m,1+w*4.4,max(h(1+w*4.4,-2+i*2)-.2,y),-3+i*2.2,.4+w);if(y>0){m.rotation.z=-w*3;m.rotation.x=w*2}else m.rotation.z=.4});
  const w=t-1.25;if(w>0)for(let i=0;i<110;i++){const aa=rnd(i)*6.28,s=1+rnd(i+9)*5.5,x=2.8+cos(aa)*s*min(w,1.6),z=3.5+sin(aa)*s*min(w,1.6)*.8,y=1+(6+rnd(i+5)*6)*w-9*w*w,hh=h(x,z);if(y>hh)toy(i%4,x,y,z,i,w*6+i,w*5,.62);else flt(i%4,x,z,i,i,.62)}
  lab('1992',a,{c:Y,z:190})}
 else{mood(...DAY.slice(0,2),'#2b7fc0');look(0,2.6,8.8,0,1.5,0);water(t,.22,...SEA);const j=u<.5?lerp(-2.6,0,back(u/.45)):0;toy(0,0,h(0,1.5)-.25+j+abs(sin(max(0,u-.45)*7))*.12,1.5,sin(u*3)*.25,-.05,sin(u*5)*.1,1.55);for(let i=0;i<60;i++){const x=(rnd(i)-.5)*22,z=-3-rnd(i+4)*20;flt(i%4,x,z,rnd(i)*1-.5,i,.9)}for(let i=0;i<30;i++){const w=u-.1,an=i/30*6.28;if(w>0&&w<.9)bit(i,cos(an)*(1+w*3),.3+5*w-7*w*w,1.5+sin(an)*(1+w*3),.6,i%2?4:3,w*5,i)}lab('NOPE!',b+.15,{c:G,z:210})}},
(t,[a,b],d)=>{const u=t-b;mood(...DAY.slice(0,2),'#2b7fc0');water(t,.25,...SEA);const c=[.05,.42,.98,1.62];
 if(u<0){look(0,3,11.2,0,1.6,0);[['DUCKS',Y],['BEAVERS',RD],['TURTLES','#6fb0ff'],['FROGS',G]].forEach(([n,cl0],i)=>{const x=[-1.15,1.15,-1.15,1.15][i],z=i<2?-1.2:2,w=t-c[i];if(w<0)return;const s=back(w/.3)*1.2;toy(i,x,h(x,z)-.15+abs(sin(max(0,w-.2)*6))*.2+(i<2?.35:0),z,sin(t*2+i)*.2,0,sin(t*3+i)*.08,s);lab(n,c[i],{c:cl0,z:180,end:c[i+1]??b})})}
 else{look(sin(t*.5)*3,lerp(4,15,ez(u/1.8)),lerp(12,21,ez(u/1.8)),0,0,-4,44);for(let i=0;i<300;i++){const an=i*2.4,r=.9*Math.sqrt(i);flt(i%4,cos(an)*r,sin(an)*r-3,rnd(i)*6.28,i,.95)}lab('LOST AT SEA',b+.2,{c:WH,z:150})}},
(t,[a,b],d)=>{const u=t-b;st[2].visible=u>=0;
 if(u<0){mood(...DAY.slice(0,2),'#2b7fc0');water(t,.4,...SEA);look(lerp(-5,-1,t/b),2.9,11,0,1.3,-1);for(let i=0;i<46;i++){let x=((i*3.1+t*2.2)%26)-13,z=2.2-(i%7)*2.6-rnd(i);flt(i%4,x,z,PI/2*.6,i,1.05)}lab('STILL FLOATING',a+.4,{c:WH,z:125})}
 else{mood('#4fa3e8','#d8eefc','#d9cba6');look(lerp(1.5,-.5,u/4),4.2,16.5,0,3.1,-1);water(t,.2,'#2b7fb8','#7cc6e6',{edge:-3.2,y:.3});
  for(let i=0;i<64;i++){const w=u-.1-rnd(i)*1.7;if(w<0)continue;const x=(rnd(i+7)-.5)*13,z=lerp(-9,-2.5+rnd(i+3)*7,ez(w/.8)),hop=w<.8?abs(sin(w*8))*.5:0;toy(i%4,x,hop+.02,z,rnd(i)*2-1,0,0,.85)}
  at(gal,-1.6,0,1.6,.4);at(old,1.9,0,.9,-.4);[gal,old].forEach((p,i)=>{p.panic(t+i);p.brow(-.4)});lab('ALASKA!',b+.7,{c:Y,z:180})}},
(t,[a,b],d)=>{const u=t-b;mood(...DAY.slice(0,2),'#cfd8e3');look(lerp(-1,1,t/d),3.6,15.6,0,3.8,0);at(sciA,-1.75,0,.6,u<0?.6:PI-.5);at(sciB,1.75,0,.6,u<0?-.6:PI+.5);
 if(u<0){const w=t-1.5;[sciA,sciB].forEach((p,i)=>{p.aR.rotation.set(-2.2,-.4,-.3);p.head.rotation.x=w<0?.1:-.1;p.head.rotation.z=sin(t*3+i)*.08;p.brow(w<0?.2:-.3);p.say(w<0?.1:1);if(w>0){p.aL.rotation.set(0,0,-2.6);p.aR.rotation.set(0,0,2.6);p.position.y=abs(sin(w*9))*.3}});if(w>0){at(bulb,0,3.9+sin(t*5)*.1,1.2,t);bulb.scale.setScalar(back(w/.3)*1.1)}toy(0,0,.0,1.9,sin(t*2)*.4,0,0,1.1);lab('GENIUS!',1.5,{c:Y,z:180,end:b})}
 else{sciA.aR.rotation.set(-2.5+sin(t*4)*.1,0,-.2);sciB.aL.rotation.set(-2.5+sin(t*4+1)*.1,0,.2);const K=cl(u/1.8);dots.forEach((m,i)=>{const g=i/46;if(g>K)return;const[x,y]=path(g);at(m,x,6.2+y,-3.72,0)});[0,.12,.24,.36].forEach((o,i)=>{const[x,y]=path(cl(K-o*.7));if(K-o*.7>0)toy(i,x,6.2+y-.3,-3.4,0,0,sin(t*6+i)*.15,.62)});toy(0,0,0,1.9,PI+sin(t*2)*.3,0,0,1.1);lab('MAP THE OCEAN',b+.3,{c:G,z:125})}},
(t,[a],d)=>{mood('#4fa3e8','#d8eefc','#d9cba6');look(lerp(-1.2,1.2,t/d),3.2,14.6,0,2.6,0);water(t,.2,'#2b7fb8','#7cc6e6',{edge:-4,y:.3});[[gal,-2.05,0,.45],[kid,0,3,1.0],[old,2.05,2,1.5]].forEach(([p,x,k,t0],i)=>{const w=t-t0+.2;at(p,x,w>.2?abs(sin(w*8))*.22:0,.6+(i==1?.7:0),-x*.12);if(i==1)p.scale.setScalar(.85);if(w<0){p.torso.rotation.x=.5;p.head.rotation.x=.3}else{const r=ez(w/.2);p.aL.rotation.set(-2.75*r,0,.2);p.aR.rotation.set(-2.75*r,0,-.2);p.say(1);p.brow(-.15);const s=i==1?.85:1;toy(k,x,p.position.y+(3.55)*s*r+(1-r)*.2,p.position.z+.25,-x*.12,0,sin(t*7+i)*.12,.95)}});
 for(let i=0;i<20;i++)toy(i%4,(rnd(i)-.5)*16,0,-3+rnd(i+4)*2.2-(i%2)*.4,rnd(i)*6,0,0,.7);lab('FOUND ONE!',.6,{c:Y,z:155})},
(t,[a],d)=>{mood('#5a8fd8','#e3f2ff','#2f6f9f',2.6,1.9);look(lerp(2,-1,t/d),lerp(4.4,3.3,ez(t/2)),lerp(16.5,13,ez(t/2.4)),0,lerp(2.4,1.7,ez(t/2)),0);ground.material.color.set('#2f7fb5');const fz=t>1.6;
 [0,1,2,3].forEach(i=>{const x=[-2.3,-.75,.85,2.35][i],z=[1,2,1.3,.6][i],p=cl(t/1.5),X=x,Z=lerp(9+i,z,ez(p));const sh=fz&&t<2?sin(t*70)*.05:0;toy(i,X+sh,.22+(fz?.1:abs(sin(t*7+i))*.12),Z,(1-p)*PI,0,0,.95);if(fz){at(cubes[i],X+sh,1.05,Z+.05,0);cubes[i].scale.setScalar(back((t-1.6)/.25))}});
 const w=cl((t-1.7)/1.2);at(pb,lerp(-7,-1.2,ez(w)),0,-2,lerp(PI/2,.35,ez((t-2.5)*2)));if(w<1)pb.run(t*9,.5);pb.head.rotation.x=.2;pb.head.rotation.z=sin(t*3)*.12;
 for(let i=0;i<60;i++){const q=(t*.35+rnd(i))%1;bit(i,(rnd(i+2)-.5)*13+sin(q*8+i)*.4,9-q*9.5,(rnd(i+6)-.5)*9,.35,4,q*5,i)}lab('FROZEN!',1.6,{c:'#8fdcff',z:180})},
(t,[a,b],d)=>{const u=t-b;mood(...DAY.slice(0,2),'#2b7fc0',3.4);water(t,.18,...SEA);look(0,3,13,0,2.1,0);at(sunB,lerp(-1.9,1.9,t/d),6.1,-7,0);sunB.rotation.z=t*.6;
 if(u<0){const w=t>1.0;const s=1.6+(w?.35*sin(cl((t-1)/.35)*PI):0);toy(w?4:0,-.0,h(0,1)-.2,1,sin(t*2)*.3,0,sin(t*3)*.08,s);if(w)burst(t-1,0,1.6,1,40,4);[[-3.2,-4],[3.2,-5],[0,-7]].forEach(([x,z],i)=>flt(w?4:0,x,z,.2*i,i,1.1));lab('BLEACHED!',1.0,{c:WH,z:165,end:b})}
 else{const y=h(1.15,1.4)-.2;flt(4,-1.35,.6,.35,1,1.25);const hp=abs(sin(u*8))*.25;toy(3,1.15,y+hp,1.4,-.1,0,0,1.3);at(shade,1.15-.07,y+hp+1.36*1.3,1.4+.5*1.3+.06,-.1);shade.scale.setScalar(1.1);[[-3.2,-4],[3.2,-5],[0,-7]].forEach(([x,z],i)=>flt(i%2?3:4,x,z,.2*i,i,1.1));lab('STILL GREEN',b+.35,{c:G,z:150})}},
(t,[a,b],d)=>{const u=t-b;mood(...DAY);water(t,.2,...SEA,{edge:-6,y:.3});
 if(u<0){look(lerp(1.6,-.4,t/b),2.9,lerp(13.5,10.4,ez(t/2.6)),0,1.9,0);const w=cl(t/1.3);at(kid,lerp(-5,-1.15,ez(w)),0,.4,w<1?PI/2:.75);if(w<1)kid.walk(t*11,.7);else{kid.torso.rotation.x=.3;kid.head.rotation.x=.15;kid.aR.rotation.x=-1.3;kid.say(1);kid.brow(-.35)}toy(4,1.05,w<1?0:abs(sin((t-1.3)*7))*.25*cl(2.2-t),1.6,-.35,0,0,1.15);if(w>=1){for(let i=0;i<8;i++){const an=i/8*6.28+t*2;bit(i,1.05+cos(an)*1.4,.9+sin(t*3+i)*.3,1.6+sin(an)*1.2,.35,1,t*3,i)}}lab('WAIT...',1.35,{c:WH,z:170,end:b})}
 else{look(0,3.8,16.4,0,1.7,0);[0,1,2,3].forEach(i=>{const x=(i-1.5)*1.55,k=u-i*.1,y=max(0,7*(1-k/.25));at(peds[i],x,k>0?y-(i%3?0:0):-20,i%3?1.4:.4,0);peds[i].scale.set(.92,1,.92);const jp=abs(sin(t*7+i*1.1))*.35;if(k>0)toy(i,x,.97+y+jp,i%3?1.4:.4,sin(t*2+i)*.25,0,0,1)});at(kid,-1.5,0,-2.6,.1);kid.aL.rotation.set(0,0,-2.6);kid.aR.rotation.set(0,0,2.6+sin(t*10)*.2);kid.say(1);at(gal,1.5,0,-2.6,-.1);gal.aL.rotation.set(0,0,-2.6+sin(t*10)*.2);gal.aR.rotation.set(0,0,2.6);gal.say(1);confetti(t,11,-1);lab('PICK ONE!',b+.2,{c:Y,z:170})}}
],st);
const od=window.draw;window.draw=(s,f)=>{tn.fill(0);ground.position.y=0;sea.visible=true;sea.count=0;st.forEach(g=>g.children.forEach(c=>c.visible=true));const b2=window.TB;if(s==2){st[2].children[0].visible=f/30>=(window.B2||0)}
 // instance counts must be known before rendering: hook via onBeforeRender-free two-pass
 TM.forEach(m=>m.count=170);for(const m of TM)for(let i=0;i<170;i++)m.setMatrixAt(i,ZERO);const r=od(s,f);return r};
const ZERO=new T.Matrix4().makeTranslation(0,-60,0);
S.onBeforeRender=()=>{TM.forEach(m=>m.instanceMatrix.needsUpdate=true)};
