import {T,S,cam,sky,ground,cl,lerp,ez,back,rnd,bx,mk,grp,inst,D3,person,quad,bit,burst,confetti,dust,treeG,env,fenceG,look,at,lab,sign,start,setFocus,Y,G,RD,WH,PI,sin,cos,abs,min,max,floor} from 'kit';
env({ground:'#dcb273',hills:'#c98f55',trees:false});
const K='#9a8a55',K2='#7c6e42';
const sol=(o)=>person({hat:'cap',hatc:K2,shirt:K,pants:K2,pocket:K2,...o});
const A=sol({stache:1}),B=sol({skin:'#ffd0a6'}),C=sol({skin:'#e0a878'}),D=sol({skin:'#f2c49a'});
const off=person({hat:'cap',hatc:'#26365c',shirt:'#2f4373',pants:'#26365c',stache:1});
const civ=[['#3f7fd6','#d9423a'],['#4fae6a','#5a4a7a'],['#d98a3a','#3b3f52']].map(([s,h],i)=>person({hat:'cap',hatc:h,shirt:s,pants:'#3b3f52',stache:i==0,skin:['#f2b98a','#ffd0a6','#e0a878'][i]}));
// upright bear: person rig with a bear face
const F='#8a5a34',F2='#d9b27f';
const bearMk=(cap)=>{const b=person({hat:'hair',hair:F,skin:F,shirt:F,pants:F,shoes:'#5f3c22',nobelt:1});b.mouth.visible=false;b.bL.visible=b.bR.visible=false;
 b.head.add(mk(bx(.34,.34,.18,-.42,1.12,0,F,.1),bx(.34,.34,.18,.42,1.12,0,F,.1),bx(.18,.18,.06,-.42,1.12,.1,F2,.05),bx(.18,.18,.06,.42,1.12,.1,F2,.05),bx(.52,.36,.34,0,.24,.52,F2,.1),bx(.22,.15,.1,0,.36,.7,'#1b1b22',.04),bx(.2,.05,.05,0,.15,.69,'#5a2a1f',.02)));
 b.torso.add(mk(bx(1.12,1.05,.66,0,.5,0,F,.2),bx(.66,.72,.1,0,.45,.32,F2,.05)));
 b.hat=mk(bx(.8,.22,.8,0,1.28,-.02,K2,.08),bx(.6,.07,.36,0,1.2,.5,K2,.03),bx(.16,.14,.06,0,1.3,.4,'#ffd34d',.03));b.head.add(b.hat);
 b.stripes=mk(bx(.06,.09,.3,.18,-.12,0,'#ffd34d',.02),bx(.06,.09,.3,.18,-.28,0,'#ffd34d',.02));b.aL.add(b.stripes);b.stripes.position.x=-.36;return b};
const bear=bearMk();const BS=1.28;
const cub=quad({c:F,c2:F2,face:'bear',s:.62});
const salute=(p,k=1)=>{p.aR.rotation.set(0,0,2.35*k);p.aR.rotation.x=-.75*k};
const crate=()=>D3(mk(bx(1.35,.75,.85,0,0,0,'#d9a441',.05),bx(1.4,.1,.9,0,.12,0,'#9a6a26',.02),bx(1.4,.1,.9,0,-.2,0,'#9a6a26',.02),bx(.4,.2,.05,0,-.03,.44,'#ffd34d',.02)));
const crs=[0,1,2,3,4].map(crate);
const bottle=D3(mk(bx(.22,.42,.22,0,0,0,'#ffffff',.06),bx(.12,.16,.12,0,.28,0,'#f0b08a',.04)));
const hearts=[0,1,2,3,4].map(()=>D3(mk(bx(.3,.3,.16,-.11,.1,0,'#ff5d7a',.06,0,.785),bx(.3,.3,.16,.11,.1,0,'#ff5d7a',.06,0,.785),bx(.3,.3,.16,0,-.02,0,'#ff5d7a',.04,0,.785))));
// truck
const truck=D3(new T.Group());truck.add(mk(bx(2.3,.35,6,0,1,0,'#4d5a35',.06),bx(2.3,.5,1.6,0,1.4,1.1,'#6f8148',.08),bx(.14,1.2,.14,-1,2.2,1.8,'#5d6c3b',.02),bx(.14,1.2,.14,1,2.2,1.8,'#5d6c3b',.02),bx(2.2,.14,.14,0,2.8,1.8,'#5d6c3b',.02),bx(1.9,.95,1.4,0,1.55,2.5,'#64753f',.1),bx(1.3,.6,.1,0,1.55,3.22,'#2d3324',.03),bx(.38,.38,.12,-.82,1.65,3.2,'#fff3b0',.08),bx(.38,.38,.12,.82,1.65,3.2,'#fff3b0',.08),bx(2.5,.25,.25,0,1.05,3.3,'#cfd4da',.05),bx(2.2,.8,.25,0,1.9,.25,'#5a4630',.06),bx(.12,.8,3.1,1.1,1.55,-1.5,'#6f8148',.03),bx(.12,.8,3.1,-1.1,1.55,-1.5,'#6f8148',.03),bx(2.3,.8,.12,0,1.55,-3,'#6f8148',.03)));
const wh=[[-1.1,2.1],[1.1,2.1],[-1.1,-1.9],[1.1,-1.9]].map(([x,z])=>{const g=new T.CylinderGeometry(.7,.7,.42,16);g.rotateZ(PI/2);const w=new T.Mesh(g,new T.MeshStandardMaterial({color:'#25262b'}));w.castShadow=true;w.position.set(x,.7,z);w.add(mk(bx(.46,.56,.56,0,0,0,'#d9c27a',.06)));truck.add(w);return w});
// ship
const ship=mk(bx(34,5,8,0,1.4,0,'#7f8c9a',.4),bx(34.4,.5,8.4,0,3.9,0,'#5d6874',.1),bx(34.2,1.2,8.2,0,-.5,0,'#b23a34',.1),bx(12,3,5,1,5.4,0,'#eef1f4',.15),bx(8,2.2,4,1,7.8,0,'#dfe5ea',.15),bx(1.8,4,1.8,-1.5,10,0,'#c93a32',.1),bx(1.9,.7,1.9,-1.5,11.6,0,'#23232c',.05),bx(1.8,4,1.8,3,10,0,'#c93a32',.1),bx(1.9,.7,1.9,3,11.6,0,'#23232c',.05),...[-13,-10,-7,7,10,13].map(x=>bx(.9,.9,.1,x,2.2,4.02,'#2f3a46',.1)));
const sgn=D3(new T.Group());{const a=sign('NO PETS!',2.5,1.1,'#ffffff','#d92f2f');a.position.z=.08;sgn.add(mk(bx(2.7,1.3,.1,0,0,0,'#d92f2f',.05),bx(.14,1.7,.14,0,-1.3,-.05,'#8a6242',.02)),a)}
const card=D3(new T.Group());{const a=sign('PRIVATE WOJTEK',4,.8,'#fff8e4','#14141f'),b=sign('POLISH ARMY',4,.55,'#fff8e4','#b23a34');a.position.set(0,-.15,.08);b.position.set(0,.55,.08);card.add(mk(bx(4.5,1.9,.12,0,0,0,'#fff8e4',.05),bx(4.7,2.1,.08,0,0,-.04,'#8a6242',.05)),a,b);}
const badge=D3(new T.Group());{const c=(r,h,col,z)=>{const g=new T.CylinderGeometry(r,r,h,40);g.rotateX(PI/2);const m=new T.Mesh(g,new T.MeshStandardMaterial({color:col,roughness:.5}));m.position.z=z;m.castShadow=true;return m};
 badge.add(c(1.75,.2,'#ffc928',0),c(1.5,.2,'#b23a34',.06),mk(bx(.62,.8,.2,-.25,-.1,.25,F,.1),bx(.55,.5,.24,-.2,.55,.27,F,.1),bx(.18,.18,.1,-.42,.83,.27,F,.04),bx(.18,.18,.1,0,.83,.27,F,.04),bx(.26,.2,.16,.08,.48,.34,F2,.05),bx(.24,.5,.2,-.45,-.7,.25,F,.05,0,-.2),bx(.24,.5,.2,.02,-.7,.25,F,.05,0,.2),bx(.6,.2,.16,.2,.12,.4,F,.05,0,.15),bx(.32,.95,.24,.62,.25,.32,'#ffd86a',.08),bx(.2,.3,.18,.62,.85,.32,'#f0f0f0',.06)))}
// statics
const st=Array.from({length:8},()=>new T.Group());
const tent=(x,z,r=0,s=1)=>{const g=mk(bx(4.6,.25,5,-1.25,1.6,0,'#c9b98a',.05,0,.9),bx(4.6,.25,5,1.25,1.6,0,'#b8a878',.05,0,-.9),bx(.2,3.4,.2,0,1.7,2.4,'#7a5a3a',.03));g.position.set(x,0,z);g.rotation.y=r;g.scale.setScalar(s);return g};
const palms=(g,l)=>{const p=mergePalm();l.forEach(([x,z,s])=>{const m=mk(...p());m.position.set(x,0,z);m.scale.setScalar(s);m.rotation.y=x;g.add(m)})};
function mergePalm(){return()=>[bx(.5,2.4,.5,0,1.2,0,'#9a6c42',.06),bx(.45,2.2,.45,.15,3.3,0,'#a87a4c',.06),...[0,1,2,3,4,5].map(i=>{const g=bx(2.3,.16,.6,1.2,0,0,'#4f9a3c',.05,0,-.35);g.rotateY(i*PI/3);g.translate(.15,4.5,0);return g})]}
[0,1,2,4].forEach(i=>{if(i!=2){st[i].add(tent(-6,-9,.3),tent(.4,-12,0),tent(6.6,-9.5,-.3))}palms(st[i],[[-10,-16,1.2],[10,-15,1.3],[-4,-20,1.4],[5,-21,1.2]])});
{const r=mk(bx(9,.06,170,0,0,0,'#c99a5b',.02));r.castShadow=false;st[2].add(r)}
const p2=new T.Group();palms(p2,Array.from({length:22},(_,i)=>[-9-rnd(i)*12,-70+i*7,1+rnd(i+3)*.5]));st[2].add(p2);
{const sea=mk(bx(260,.2,120,0,-.02,-66,'#2f86c9',.02));sea.castShadow=false;const dock=mk(bx(60,.5,12,0,-.1,0,'#a9794d',.05),...Array.from({length:15},(_,i)=>bx(.6,1.1,.6,-28+i*4,.4,-5.4,'#7a5232',.06)));st[3].add(sea,dock,ship);ship.position.set(3,0,-14)}
{const g=mk(bx(40,3,18,0,.2,-24,'#8aa05a',1),bx(26,6,14,2,2,-30,'#7a9150',1),bx(14,11,10,4,3,-37,'#6d8347',1),bx(7,2.6,3.6,4,9.6,-37,'#eadfc6',.08),bx(1.6,4,1.6,1.4,10.6,-37,'#eadfc6',.08),bx(1.7,1.4,1.7,6.8,10.4,-37,'#dccfb0',.08));st[5].add(g);const r=mk(bx(170,.06,5.5,0,0,0,'#cdae7c',.02));r.castShadow=false;st[5].add(r);st[5].add(inst(treeG('#6f8f3f','#86a64c'),Array.from({length:20},(_,i)=>[-48+i*5+rnd(i)*2,0,-9-rnd(i+2)*4,rnd(i)*6,.7+rnd(i+4)*.35])))}
const pod=mk(bx(3.4,1.2,3.4,0,.6,0,'#ffc93c',.1),bx(3.6,.2,3.6,0,1.2,0,'#fff2c2',.06));st[6].add(pod,tent(-7,-10,.3),tent(7,-10,-.3));
st[7].add(inst(treeG(),Array.from({length:26},(_,i)=>[-32+i*2.6,0,-13-rnd(i)*9,rnd(i)*6,.9+rnd(i+4)*.5])));
{const f=inst(fenceG('#4a5568','#667388'),Array.from({length:14},(_,k)=>[-21+k*3,0,.9]));st[7].add(f);const rk=mk(bx(5.4,1,3.4,0,.5,-3,'#9aa3ad',.25),bx(2.4,1.8,2,-4.2,.9,-4.4,'#8a939e',.25),bx(2.2,1.3,2,4.3,.6,-4.2,'#a5aeb8',.25));st[7].add(rk);const z=sign('EDINBURGH ZOO',6.4,1.1,'#2f6b45','#ffffff');z.position.set(0,6.2,-6.4);st[7].add(z,mk(bx(6.8,1.5,.2,0,6.2,-6.55,'#ffffff',.05),bx(.35,6,.35,-3,3,-6.6,'#8a6242',.04),bx(.35,6,.35,3,3,-6.6,'#8a6242',.04)))}
const gc=(g,h)=>{ground.material.color.set(g);sky.material.uniforms.b.value.set(h||'#c9ecff');S.fog.color.set(h||'#c9ecff')};
const B2=(x,y,z,r=0,cap=0,str=0)=>{at(bear,x,y,z,r);bear.scale.setScalar(BS);bear.hat.visible=!!cap;bear.stripes.visible=!!str};
start([
(t,[a,b],d)=>{gc('#dcb273');const u=t-b;look(lerp(2,-.6,ez(t/3)),lerp(2,2.9,ez(t/3)),lerp(14.5,12.6,ez(t/3)),0,2.7,0);
 B2(0,u>0?abs(sin(u*8))*.35*cl(2-u):0,.3,0,1,0);bear.torso.rotation.z=sin(t*2.5)*.03;salute(bear,back((t-.5)/.35)*(t>.5));bear.head.rotation.y=sin(t*1.7)*.12;
 at(A,-2.05,0,-.4,.12);at(B,2.05,0,-.4,-.12);salute(A,cl((t-.9)*5));salute(B,cl((t-1)*5));[A,B].forEach(m=>{m.brow(.2);m.say(.1);m.head.rotation.y=u>0?(m==A?.5:-.5):0});
 if(u>0)burst(u-.1,0,3.4,0,70);lab('REAL SOLDIER',a+.4,{c:Y,z:140,end:b});lab('WITH A RANK!',b,{c:G,z:145})},
(t,[a,b],d)=>{gc('#dcb273');const u=t-b;look(lerp(-1.6,1,t/d),lerp(3.6,2.5,ez(t/3)),lerp(14.6,12.6,ez(t/3.4)),0,lerp(1.7,1.1,ez(t/3)),0);
 const z=lerp(-7,1.6,cl(t/1.6));at(cub,sin(t*3)*.3*(t<1.6),u>0?abs(sin(u*9))*.5:0,z,0);if(t<1.6)cub.run(t*15,.8);else{cub.head.rotation.z=sin(t*4)*.2;cub.head.rotation.x=-.25}
 [[A,-1.75],[B,1.75]].forEach(([m,x])=>{at(m,x,0,.6,x<0?.7:-.7);m.torso.position.y=.75;m.lL.rotation.x=-1.3;m.lR.rotation.x=.5;m.lL.position.y=.8;m.torso.rotation.x=.18;m.head.rotation.x=.2;m.brow(-.25);m.say(.7);m.aL.rotation.x=-.9;m.aR.rotation.x=-.9+sin(t*7)*.15});
 at(C,-.2,0,-2.4,0);C.aL.rotation.set(0,0,-2.5+sin(t*12)*.2);C.aR.rotation.set(0,0,2.5);C.say(1);
 if(t>1.6)hearts.forEach((h,i)=>{const q=(t*.6+i/5)%1;at(h,(i-2)*.7+sin(q*5+i)*.2,2+q*2.6,1.7);h.scale.setScalar(.9*sin(q*PI))});
 lab('1942',a,{c:Y,z:190,end:b});lab('WOJTEK',b+.2,{c:WH,z:185})},
(t,[a,b],d)=>{gc('#dcb273');const u=t-b;st[2].children[0].visible=u>=0;p2.visible=u>=0;
 if(u<0){look(sin(t)*1.2,2.8,11.4,0,2.1,0);const w=sin(t*6)*.16,x=sin(t*4)*.4;B2(-.95+x,0,0,PI/2,0,0);bear.torso.rotation.x=.22+w;bear.aL.rotation.x=bear.aR.rotation.x=-1.5;bear.walk;bear.lL.rotation.x=sin(t*11)*.4;bear.lR.rotation.x=-sin(t*11)*.4;
  at(A,1.05+x,.05+abs(sin(t*9))*.12,0,-PI/2);A.torso.rotation.x=.2-w;A.aL.rotation.x=A.aR.rotation.x=-1.6;A.lL.rotation.x=sin(t*13)*.5;A.lR.rotation.x=-sin(t*13)*.5;A.say(1);A.brow(-.3);
  [[B,-3],[C,0],[D,3]].forEach(([m,q],i)=>{at(m,q,abs(sin(t*9+i))*.25,-3.6,0);m.aL.rotation.set(0,0,-2.6);m.aR.rotation.set(0,0,2.6);m.say(1)});dust(t,i=>[(rnd(i)-.5)*4,(rnd(i+3)-.5)*2]);lab('WRESTLING!',a+.2,{c:Y,z:155})}
 else{const X=t*12-24,bn=abs(sin(t*13))*.1;setFocus(0,X);look(12.2,3.6,X+8.6,0,2.5,X+.7,46);at(truck,0,bn,X,0);wh.forEach(w=>w.rotation.x=t*18);
  at(A,-.55,.95+bn,X+.75,0);A.lL.rotation.x=A.lR.rotation.x=-1.5;A.aL.rotation.x=A.aR.rotation.x=-1.3;B2(.1,1.1+bn*1.5,X-1.5,.7,0,0);bear.aR.rotation.set(0,0,2.6+sin(t*12)*.35);bear.head.rotation.z=sin(t*6)*.1;dust(t,(i,q)=>[(i%2?1:-1)+(rnd(i)-.5),X-3-q*4]);lab('ROAD TRIP!',b+.15,{c:G,z:165})}},
(t,[a,b],d)=>{gc('#a9794d');const u=t-b;look(lerp(-2,1,t/d),lerp(4,3.1,ez(t/2)),lerp(17.5,15.4,ez(t/2.6)),0,lerp(3.6,2.5,ez(t/2.4)),0);
 const x=lerp(-4.6,-1.7,cl(t/1.5));B2(x,0,1.4,t<1.5?PI/2:lerp(PI/2,.5,ez((t-1.5)*4)),0,0);if(t<1.5)bear.walk(t*9,.5);at(A,x-2,0,.4,t<1.5?PI/2:.7);if(t<1.5)A.walk(t*10,.6);
 at(off,2.3,0,.6,-.6);off.brow(.4);off.say(u>0?abs(sin(t*12)):.1);off.aL.rotation.x=-.2;if(u>-.1){off.aR.rotation.set(-1.5,-.3,0);bear.head.rotation.x=.35;bear.head.rotation.y=.3;bear.torso.rotation.x=.1;A.aL.rotation.set(0,0,-1);A.aR.rotation.set(0,0,1);A.brow(-.4);A.say(.8);const k=back((u+.1)*4);at(sgn,1.1,2.9,2.2,0);sgn.scale.setScalar(k);sgn.rotation.z=sin(t*10)*.04}
 ship.position.y=sin(t*1.8)*.2;lab('NEXT STOP: ITALY',a+.3,{c:Y,z:115,end:b});lab('NO PETS?!',b+.2,{c:RD,z:170})},
(t,[a,b],d)=>{gc('#dcb273');const u=t-1.0;look(lerp(-1,1,t/d),2.9,14,0,1.9,0);
 B2(0,0,.2,0,u>0,0);const hy=u<0?0:0;if(u<=0){bear.head.rotation.z=sin(t*5)*.12}else salute(bear,back((u-.15)/.3)*(u>.15));
 at(A,-2.15,0,0,.7);at(B,2.15,0,0,-.7);A.aR.rotation.x=B.aL.rotation.x=-1.9+sin(t*9)*.15;A.say(.8);B.say(.8);if(u>.2){salute(A);salute(B);B.aL.rotation.x=0}
 if(u>0){const k=back(u/.3);at(card,0,1.75,2.3,0);card.scale.setScalar(k*.92);card.rotation.z=(1-k)*.8-.03;burst(u,0,2.4,1.5,60)}
 lab('YOU\'RE HIRED!',1.0,{c:G,z:150})},
(t,[a,b],d)=>{gc('#9fb565');const X=t*2.5-7;setFocus(X,0);look(X+.6,3.1,lerp(17,13.2,ez((t-b+.4)/1.4)),X+lerp(.4,-.2,ez((t-b)/1.2)),lerp(3.3,2.5,ez((t-b+.4)/1.4)),0);
 const row=[[A,3.6,0],[B,-2.9,2],[C,-5.4,3],[D,6.1,4]];const car=(m,x,cr,s,i)=>{at(m,X+x,0,0,PI/2);m.walk(t*8+i,.55);m.aL.rotation.set(-1.45,0,0);m.aR.rotation.set(-1.45,0,0);m.torso.rotation.x=-.08;if(s!=1){m.scale.setScalar(s)}at(cr,X+x+(s!=1?1.18:.92),(s!=1?2.2:1.75)+abs(cos(t*8+i))*.08,0,PI/2)};
 row.forEach(([m,x,k],i)=>car(m,x,crs[k],1,i));car(bear,.2,crs[1],BS,2);bear.hat.visible=true;bear.stripes.visible=false;bear.head.rotation.y=-.45;C.head.rotation.y=-.3;B.head.rotation.y=-.2;B.brow(-.3);B.say(.9);
 dust(t,(i,q)=>[X+(i%5-2)*2.6-q,(rnd(i)-.5)]);lab('MONTE CASSINO',a+.3,{c:Y,z:130,end:b});lab('HEAVY LIFTING!',b+.4,{c:G,z:135})},
(t,[a,b],d)=>{gc('#9fb565');const u=t-b;look(lerp(-1.2,1.2,t/d),3.2,15.6,0,2.7,0);
 B2(u>0?-0:0,1.3+(t>.6&&u<0?abs(sin((t-.6)*8))*.3:0),0,0,1,1);salute(bear,1);[[A,-2.9,.5],[B,2.9,-.5],[C,-3.9,.6],[D,3.9,-.6]].forEach(([m,x,r],i)=>{at(m,x,abs(sin(t*8+i))*.25,i>1?-1.6:.4,r);m.aL.rotation.set(0,0,-2.6);m.aR.rotation.set(0,0,2.6);m.say(1)});
 confetti(t,12,0);if(u>0){const k=back((u-.25)/.35)*(u>.25);at(badge,0,2.6,2.2,(1-cl((u-.25)*2))*4+sin(t*2)*.15);badge.scale.setScalar(max(.001,k)*.95)}
 lab('CORPORAL!',a+.7,{c:Y,z:170,end:b});lab('THE BADGE!',b+.3,{c:G,z:160})},
(t,[a,b],d)=>{gc('#7fbb58');const u=t-b;look(lerp(-1.4,.6,t/d),3.6,lerp(17.5,14,ez(t/3)),0,3.5,0);
 B2(0,1+(u>0?abs(sin(u*7))*.3:0),-2.6,0,0,0);bear.aR.rotation.set(0,0,2.6+sin(t*9)*.35);bear.head.rotation.z=sin(t*3)*.08;if(u>0)bear.aL.rotation.set(0,0,-2.6-sin(t*9)*.35);
 civ.forEach((m,i)=>{const x=[-2.6,2.6,-1.3][i]*(i==2?-0:1)+(i==2?-4.2:0),q=cl((t-.9-i*.25)/1.1);at(m,x-(1-q)*5*(i==1?-1:1),0,2.3,q<1?(i==1?-PI/2:PI/2):PI+(i==1?.35:-.35));if(q<1)m.walk(t*12,.7);else{m.aR.rotation.set(0,0,2.6+sin(t*11+i)*.35)}});
 if(t>2.4)hearts.forEach((h,i)=>{const q=(t*.5+i/5)%1;at(h,(i-2)*.8,3.6+q*2.4,-1.5);h.scale.setScalar(sin(q*PI))});
 lab('RETIRED!',a+1.0,{c:Y,z:165,end:b});lab('TEAM BEAR?',b+.3,{c:G,z:160})}
],st);
