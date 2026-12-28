import {T,S,cam,cl,lerp,ez,back,rnd,bx,mk,grp,inst,D3,person,quad,bit,burst,confetti,dust,smoke,treeG,env,fenceG,crowd,look,at,labels,lab,sign,start,setFocus,Y,G,RD,WH,PI,sin,cos,abs,min,max,floor} from 'kit';
env({ground:'#7fbb58',hills:'#6aa653',r0:40});
const fred=person({hat:'hair',hair:'#4a2c18',shirt:'#f4f4f0',pants:'#2f5fa8',shorts:1,nobelt:1,bib:1,shoes:'#2b2b33'});
const felix=person({hat:'cap',hatc:'#6f5136',skin:'#c98a5c',shirt:'#f7e3b0',pants:'#4c4a57',shorts:1,nobelt:1,bib:1,stache:1});
const len=person({hat:'hair',hair:'#17130f',skin:'#7a4a2c',shirt:'#f2b134',pants:'#c93a32',shorts:1,nobelt:1,bib:1});
const r1=person({hat:'hair',hair:'#c98b3a',shirt:'#d9423a',pants:'#ffffff',shorts:1,nobelt:1,bib:1}),r2=person({hat:'hair',hair:'#1f1a17',skin:'#d9a374',shirt:'#4fae6a',pants:'#22303f',shorts:1,nobelt:1,bib:1});
const drv=person({hat:'cap',hatc:'#3b3f52',shirt:'#6b7a8f',pants:'#3b3f52',stache:1}),off1=person({hat:'top',shirt:'#2c2c37',pants:'#23232c',stache:1}),off2=person({hat:'top',shirt:'#5a3a5f',pants:'#2f2433'});
const dogs=['#8a5f3c','#c99a5b','#5b5552','#b5733f','#3f3732','#d8c3a0'].map(c=>quad({c,face:'dog',s:1}));
// vintage open car
const car=D3(new T.Group());const cb=grp([0,0,0],mk(bx(1.9,.25,4.4,0,.95,0,'#5a1f1c',.05),bx(1.6,.85,1.3,0,1.4,1.45,'#c93a32',.12),bx(1.2,.6,.1,0,1.4,2.13,'#e6b84a',.04),bx(1.9,.7,.14,0,1.35,.65,'#c93a32',.04),bx(1.85,.55,.6,0,1.25,-.1,'#7a4a2b',.1),bx(1.85,.9,.25,0,1.6,-.45,'#7a4a2b',.1),bx(1.95,.8,1.5,0,1.3,-1.4,'#c93a32',.12),bx(1.6,.3,1,0,1.72,-1.35,'#7a4a2b',.08),bx(.3,.36,.24,-.72,1.75,1.95,'#ffd34d',.08),bx(.3,.36,.24,.72,1.75,1.95,'#ffd34d',.08),bx(.1,.7,.1,-.45,1.7,.45,'#23232c',.02,-.5),bx(.6,.6,.08,-.45,2,.28,'#23232c',.03,-.5)));car.add(cb);
const wh=[[-1.05,1.45],[1.05,1.45],[-1.05,-1.4],[1.05,-1.4]].map(([x,z])=>{const g=grp([x,.72,z]);const c=new T.CylinderGeometry(.72,.72,.2,18);c.rotateZ(PI/2);const m=new T.Mesh(c,new T.MeshStandardMaterial({color:'#2a2a30'}));m.castShadow=true;g.add(m,mk(bx(.26,1.05,.16,0,0,0,'#f0dca0',.03),bx(.26,.16,1.05,0,0,0,'#f0dca0',.03),bx(.3,.3,.3,0,0,0,'#e6b84a',.05)));car.add(g);return g});
car.reset=()=>{car.rotation.set(0,0,0);cb.rotation.set(0,0,0);cb.position.y=0;wh.forEach(w=>w.rotation.set(0,0,0))};
const drive=(t,x,z,ry,sp=1)=>{at(car,x,0,z,ry);cb.position.y=abs(sin(t*15))*.07*sp;cb.rotation.z=sin(t*11)*.025*sp;wh.forEach(w=>w.rotation.x=t*14*sp)};
const seat=(p,lx,ly,lz)=>{const v=new T.Vector3(lx,ly+cb.position.y,lz).applyAxisAngle(new T.Vector3(0,1,0),car.rotation.y);at(p,car.position.x+v.x,v.y,car.position.z+v.z,car.rotation.y);p.lL.rotation.x=p.lR.rotation.x=-1.5};
const wave=(p,t)=>{p.aR.rotation.set(0,0,2.7+sin(t*13)*.35);p.say(1);p.brow(-.1)};
// props
const roadM=(w,l,c='#e3bf8c')=>{const m=mk(bx(w,.06,l,0,.0,0,c,.02));m.castShadow=false;return m};
const arch=()=>{const g=new T.Group();g.add(mk(bx(.4,5.6,.4,-3.3,2.8,0,'#f3f0e8'),bx(.4,5.6,.4,3.3,2.8,0,'#f3f0e8'),bx(7.2,1.3,.3,0,5.4,0,'#d9423a',.08)));const s=sign('FINISH',6.4,1,'#d9423a','#ffffff');s.position.set(0,5.4,.17);g.add(s);return g};
const tape=[-1,1].map(s=>D3(mk(bx(3.1,.22,.05,s*1.55,0,0,'#ffffff',.01))));
const stand=()=>{const g=new T.Group(),p=[];g.add(mk(...[0,1,2,3].flatMap(k=>[bx(30,.9*(k+1),1.6,0,.45*(k+1),-9-k*1.6,k%2?'#e9e2d2':'#d8cfbb',.03)])));for(let k=0;k<4;k++)for(let i=0;i<19;i++)p.push([(i-9)*1.45+(k%2)*.6,.9*(k+1),-9-k*1.6,(rnd(i+k*20)-.5)*.5,.95+rnd(i*3+k)*.1]);const c=crowd(p);g.add(c);g.c=c;return g};
const tomb=D3(mk(bx(.5,.5,.5,0,0,0,'#d9302f',.14),bx(.08,.2,.08,0,.32,0,'#5a3b22',.02),bx(.26,.06,.16,.12,.36,0,'#4fae3a',.02)));
const bad=D3(mk(bx(.5,.5,.5,0,0,0,'#6d7a2c',.14),bx(.16,.16,.1,.1,.08,.24,'#3d3a1a',.03),bx(.12,.12,.1,-.12,-.1,.24,'#3d3a1a',.03),bx(.08,.2,.08,0,.32,0,'#5a3b22',.02)));
const four=D3(sign('4TH!',2.4,1.5,'#ffd23f'));const dq=D3(new T.Group());dq.add(mk(bx(1,5,.4,0,0,0,'#ff3b3b',.1,0,.785)),mk(bx(1,5,.4,0,0,0,'#ff3b3b',.1,0,-.785)));
const zs=[0,1,2].map(()=>{const z=D3(mk(bx(.7,.16,.14,0,.3,0,'#ffffff',.03),bx(.7,.16,.14,0,-.3,0,'#ffffff',.03),bx(.78,.16,.14,0,0,0,'#ffffff',.03,0,.72)));return z});
const cup=D3(mk(bx(.9,.8,.9,0,.6,0,'#ffc928',.2),bx(.24,.4,.24,0,.1,0,'#ffb300',.04),bx(.7,.18,.7,0,-.12,0,'#7a4a2b',.04),bx(.16,.5,.16,-.58,.65,0,'#ffb300',.05),bx(.16,.5,.16,.58,.65,0,'#ffb300',.05)));
const pod=()=>mk(bx(3,1.2,3,0,.6,0,'#ffc93c',.1),bx(3.2,.2,3.2,0,1.2,0,'#fff2c2',.06));
// statics
const st=Array.from({length:8},()=>new T.Group());const sts=[];
[0,2,6].forEach(i=>{const s=stand();st[i].add(s);sts[i]=s;st[i].add(roadM(8,60,'#c9704a'))});
[0,2].forEach(i=>{const a=arch();a.position.z=i?-1:-2;st[i].add(a)});
{const r=roadM(9,160);st[1].add(r);const f=inst(fenceG(),Array.from({length:50},(_,i)=>[-7,0,-75+i*3,-PI/2]));const tr=inst(treeG('#5fa646','#76bd55'),Array.from({length:26},(_,i)=>[-13-rnd(i)*9,0,-75+i*6,rnd(i)*6,.9+rnd(i+4)*.5]));st[1].add(f,tr)}
const appleT=()=>{const l=[];const g=new T.Group();g.add(mk(treeG('#4f9a3c','#67b34d').toNonIndexed?treeG('#4f9a3c','#67b34d'):treeG()));const ap=[];for(let i=0;i<16;i++)ap.push([(rnd(i)-.5)*3.4,3.8+rnd(i+5)*2.4,1.45+rnd(i+9)*.25,0,.8]);g.add(inst(bx(.42,.42,.42,0,0,0,'#e0302f',.12),ap));return g};
[3,4].forEach(i=>{[[-3.6,-2.6,1.15],[3.8,-4,1.1],[0,-9,1.2],[-7,-10,1.1],[7,-11,1.2]].forEach(([x,z,s])=>{const a=appleT();a.position.set(x,0,z);a.scale.setScalar(s);st[i].add(a)});st[i].add(inst(fenceG(),Array.from({length:12},(_,k)=>[-18+k*3,0,-13])))});
{const r=roadM(60,5);r.position.set(0,0,-6.5);st[4].add(r)}
st[5].add(inst(treeG(),Array.from({length:24},(_,i)=>[(i%2?1:-1)*(7+rnd(i)*6),0,8-i*4,rnd(i)*6,.9+rnd(i)*.4])));
st[7].add(inst(fenceG(),Array.from({length:14},(_,k)=>[-21+k*3,0,-8])));
const hop=(i,t)=>{sts[i].c.position.y=abs(sin(t*8))*.18};
const run=(p,t,a=.95)=>{p.walk(t*15,a);p.torso.rotation.x=.14};
start([
(t,[a,b],d)=>{hop(0,t);const u=t-b;if(u<0)look(lerp(1.8,-.6,ez(t/3.4)),2.7,lerp(13.5,11.8,ez(t/3.4)),0,2.5,0);else look(-3.4,3.3,15.6,0,2.6,0);
 if(u<0){const z=min(-13+t*4.4,3);at(fred,0,0,z,0);run(fred,t);fred.say(.9);if(z>-1.2){fred.aL.rotation.set(0,0,-2.6);fred.aR.rotation.set(0,0,2.6)}
  const k=cl((z+1.8)/3);tape.forEach((p,i)=>{at(p,0,1.7-k*1.2+sin(t*9)*.05*k,-1.8+k*1.4);p.rotation.y=(i?-1:1)*k*1.1});if(z>-1.5)burst((z+1.5)/4.4,0,2.5,-1.4,60);lab('1904',a,{c:Y,z:190,end:b})}
 else{const z=lerp(-9,2.2,back(u/.75));drive(t,0,z,0);seat(drv,-.45,1.0,-.1);drv.aL.rotation.x=drv.aR.rotation.x=-1.3;seat(fred,.35,1.35,-1.25);wave(fred,t);confetti(t,10,2);lab('IN A CAR?!',b,{c:RD,z:165})}},
(t,[a,b],d)=>{const Z=t*11-26;setFocus(0,Z);
 look(12.4-ez(t/d)*1.5,3.6,Z+7,0,2.2,Z+.5,44);
 if(t<b){at(fred,.6,0,Z*1+1.2,0);fred.walk(t*7,.35);fred.torso.rotation.x=.5;fred.aL.rotation.x=fred.aR.rotation.x=-.9;fred.brow(-.4);fred.say(.9);fred.head.rotation.y=.6;const q=Z+1.2;at(r1,-1.8,0,q+4.5-t,0);run(r1,t);at(r2,-1.6,0,q-2+t*1.3,0);run(r2,t+.2);lab('MILE 9',a+.7,{c:Y,z:160,end:b})
  for(let i=0;i<3;i++){const q=(t*1.6+i/3)%1;bit(i,.9,3.4+q*.9,Z+1.2-(i-1)*.9*q,.6*(1-q),3)}}
 else{const u=t-b;drive(t,-.3,Z-.2,0);seat(drv,-.45,1.0,-.1);drv.aL.rotation.x=drv.aR.rotation.x=-1.3;seat(fred,.35,1.35,-1.25);wave(fred,t);fred.rotation.y=.9*ez(u*2);
  [[r1,-2.6],[r2,-3.4],[len,-2.9]].forEach(([p,x],i)=>{at(p,x,0,Z+7.5+i*2.4-u*(3.6),0);run(p,t+i*.3);p.head.rotation.y=1.1;p.brow(.35)});dust(t,(i,q)=>[-.3+(i%2?1:-1)+(rnd(i)-.5),Z-2.5-q*4]);lab('BYE!',b+1.0,{c:G,z:200})}},
(t,[a,b],d)=>{const u=t-b;
 if(u<0){look(4.6,3.2,12.2,0,2,0,42);const br=t>.5;drive(br?0:t,0,br?0:lerp(-4,0,ez(t*2)),.55,br?0:1);if(br){cb.rotation.z=.09;cb.position.y=-.12;smoke(t,.8,1.7,1.4)}seat(drv,-.45,.95,-.1);seat(fred,.35,1.3,-1.25);if(br){drv.panic(t);drv.lL.rotation.x=drv.lR.rotation.x=-1.5;fred.aL.rotation.set(0,0,-1);fred.aR.rotation.set(0,0,1);fred.brow(-.4);fred.head.rotation.y=sin(t*5)*.4}lab('BROKE DOWN!',.5,{c:RD,z:160})}
 else{hop(2,t);look(lerp(-2,1,u/2.4),2.8,12.6,0,2.5,0);const z=min(-10+u*5.4,3.4);at(fred,0,0,z,0);run(fred,t);if(z>-1){fred.aL.rotation.set(0,0,-2.6);fred.aR.rotation.set(0,0,2.6);fred.say(1)}const k=cl((z+.8)/3);tape.forEach((p,i)=>{at(p,0,1.7-k*1.2,-.8+k*1.4);p.rotation.y=(i?-1:1)*k*1.1});if(z>-.8){burst((z+.8)/5.4,0,2.5,0,70);}lab('1ST?!',b+1.75,{c:Y,z:210})}},
(t,[a,b],d)=>{const u=t-b;look(lerp(1.8,.2,ez(t/2.5)),2.9,lerp(12.2,8.6,ez((t-.9)/1.4)),0,lerp(2.4,2.1,ez(t/2)),0);
 const x=lerp(-5,0,cl(t/1.1));at(felix,x,0,.6,t<1.1?PI/2*.8:0);if(t<1.1)run(felix,t,.8);else{const ch=t<b?abs(sin((t-1.5)*7)):0;felix.aR.rotation.set(-2.1+ch*.15,-.5,-.35);felix.say(t<b?ch:1);felix.brow(t<b?-.1:-.45);const ap=u>0?bad:tomb;at(ap,.38,lerp(5,1.75,ez((t-1.1)/.35)),1.45,t);if(u>0){ap.position.y=1.75-ez(u*3)*1.45;ap.position.z=1.45+ez(u*3)*.6;felix.torso.rotation.x=.25;felix.aL.rotation.set(-1,.4,.4);felix.aR.rotation.set(-1,-.4,-.4);felix.head.rotation.z=sin(t*20)*.08;for(let i=0;i<10;i++){const q=(t*.9+i/10)%1;bit(i,(rnd(i)-.5)*2.4,.6+q*3.6,1.4,.55*(1-q),8,q*4,i)}}
  else for(let i=0;i<8;i++){const q=(t*2.2+i/8)%1;bit(i,.2+(rnd(i)-.5)*1.2*q,2.3-q*2,1.5+q*.5,.35*(1-q),4)}}
 lab('YUM!',1.35,{c:G,z:190,end:b});lab('ROTTEN!',b+.2,{c:RD,z:190})},
(t,[a,b],d)=>{const u=t-b;look(lerp(-1,1,t/d),3,10.6,0,1.9,0);
 if(u<0){at(felix,1.5,.32,.4,0);felix.rotation.set(-PI/2,0,PI/2,'YXZ');felix.rotation.order='XYZ';felix.rotation.set(-PI/2,0,PI/2);felix.aL.rotation.z=-.4;felix.aR.rotation.z=.4;felix.say(.3+sin(t*5)*.3);const s=1+sin(t*5)*.03;felix.scale.set(s,1,s);zs.forEach((z,i)=>{const q=(t*.7+i/3)%1;at(z,-1.6+q*1.2+sin(q*6)*.2,1.3+q*3,1);z.scale.setScalar(.35+q*.9)});
  [[r1,0],[r2,2.6],[len,5]].forEach(([p,o])=>{at(p,-7+t*8-o,0,-6.2,PI/2);run(p,t+o);p.head.rotation.y=-1});lab('ZZZ...',.1,{c:WH,z:180})}
 else{at(felix,0,abs(sin(u*9))*.6,.6,0);felix.aL.rotation.set(0,0,-2.6);felix.aR.rotation.set(0,0,2.6);felix.say(1);at(four,0,4.75+felix.position.y*.6,.7);four.scale.setScalar(back(u*4));burst(u,0,3,0,70)}},
(t,[a,b],d)=>{const sw=sin(t*2.2)*1.5;look(sw*.3,2.9-ez((t-b)/1)*.5,12.2,0,2,-1,44);
 at(len,sw,0,3.2,cos(t*2.2)*.25);len.walk(t*20,1);len.panic(t);
 dogs.forEach((g,i)=>{const x=sin((t-.25-i*.05)*2.2)*1.5+((i%3)-1)*1.55,z=-.2-floor(i/3)*2.4-rnd(i)*.8+ez(t/3)*.9;at(g,x,0,z,cos(t*2.2)*.25);g.run(t*19+i,1);g.head.rotation.x=-.15+sin(t*22+i)*.12});
 st[5].children[0].position.z=(t*13)%8;dust(t,(i,q)=>[sw+(rnd(i)-.5)*4,2-q*8]);lab('1 MILE OFF COURSE',a+1.2,{c:Y,z:112,end:b});lab('WILD DOGS!',b,{c:RD,z:165})},
(t,[a,b],d)=>{const u=t-b;look(lerp(-.8,.8,t/d),3,u<0?13.4:14.4,0,u<0?2.6:3.6,0);
 if(u<0){at(fred,0,0,.4,0);fred.head.rotation.x=.35;fred.brow(-.45);fred.say(.1);fred.aL.rotation.z=-.1;at(off1,-2,0,.6,1.1);at(off2,2,0,.6,-1.1);[off1,off2].forEach((o,i)=>{o.aR.rotation.x=-1.55+sin(t*12+i)*.12;o.brow(.4);o.say(abs(sin(t*11+i)))});if(t>1.05){const k=back((t-1.05)*4);at(dq,0,2.1,2);dq.scale.setScalar(k*.42);dq.position.y=1.35}lab('DISQUALIFIED',1.05,{c:RD,z:140})}
 else{hop(6,t);podS.visible=true;at(fred,0,1.3+abs(sin(u*7))*.35,0,sin(u*3)*.3);fred.aL.rotation.set(0,0,-2.7);fred.aR.rotation.set(0,0,2.7);fred.say(1);at(cup,0,fred.position.y+3.75,0,u*2);confetti(t,11,0);lab('BOSTON 1905',b+.35,{c:G,z:150})}},
(t,[a,b],d)=>{look(0,lerp(5.6,6.4,t/d),lerp(16.4,17.6,t/d),0,.9,0,44);
 const v=(k,x)=>max(0,9*(1-(t-k)/.3));
 {drive(t,-2.7,-1.2,.35,.6);car.scale.setScalar(.72);car.position.y=v(.35);at(fred,-2.75,.95+car.position.y+cb.position.y*.7,-2.05,.35);fred.scale.setScalar(.8);fred.lL.rotation.x=fred.lR.rotation.x=-1.5;wave(fred,t)}
 {const k=v(.8);at(felix,1.05,.32+k,3.1,0);felix.rotation.set(-PI/2,0,PI/2);felix.scale.setScalar(.95);if(t>1.1)zs.forEach((z,i)=>{const q=(t*.7+i/3)%1;at(z,-1+q*.6,1+q*1.7,3.4);z.scale.setScalar(.25+q*.5)})}
 {const k=v(1.2);at(len,2.6,k,-1.2,0);len.panic(t);len.walk(t*16,.7);len.aL.rotation.set(0,0,-2.6+sin(t*26)*.35);len.aR.rotation.set(0,0,2.6);dogs.slice(0,4).forEach((g,i)=>{const an=t*2.6+i*PI/2;at(g,2.6+cos(an)*1.6,k,-1.2+sin(an)*1.6,-an);g.run(t*17+i);g.scale.setScalar(.75)})}
 lab('CAR, NAP, OR DOGS?',b,{c:Y,z:120})}
],st);
const podS=pod();st[6].add(podS);
const od=window.draw;window.draw=(s,f)=>{podS.visible=false;car.scale.setScalar(1);if(s==2){const g=f/30>=(window.B2??1.238);st[2].visible=true;st[2].children.forEach(c=>c.visible=g)}return od(s,f)};
