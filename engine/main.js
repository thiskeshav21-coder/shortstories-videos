import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
const TL=await (await fetch('tl.json')).json();
await document.fonts.load('80px Cap');
const W=1080,H=1920,PI=Math.PI,{sin,cos,abs,min,max,floor}=Math;
const R=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.setSize(W,H,false);
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),cam=new T.PerspectiveCamera(42,W/H,.1,400);
S.fog=new T.Fog('#bfe6ff',55,260);
const hemi=new T.HemisphereLight('#dff2ff','#d89a5c',1.7);S.add(hemi);
const sun=new T.DirectionalLight('#fff0cf',2.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-20,right:20,top:22,bottom:-20,near:1,far:90});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
const cl=(x,a=0,b=1)=>min(b,max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ez=t=>{t=cl(t);return t*t*(3-2*t)},back=t=>{t=cl(t);const c=1.9;return 1+(c+1)*(t-1)**3+c*(t-1)**2};
const rnd=i=>{const x=sin(i*127.1+11.7)*43758.5453;return x-floor(x)};
// geometry helpers
function bx(w,h,d,x,y,z,col,r=.05,rx=0,rz=0){const g=new RoundedBoxGeometry(w,h,d,2,min(r,w/2.1,h/2.1,d/2.1));g.rotateX(rx);g.rotateZ(rz);g.translate(x,y,z);
 const c=new T.Color(col),n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([c.r,c.g,c.b],i*3);g.setAttribute('color',new T.BufferAttribute(a,3));g.deleteAttribute('uv');return g}
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.62});
const mk=(...g)=>{const m=new T.Mesh(mergeGeometries(g),mat);m.castShadow=m.receiveShadow=true;return m};
const grp=(p,...c)=>{const g=new T.Group();g.position.set(...p);g.add(...c);return g};
// sky
const sky=new T.Mesh(new T.SphereGeometry(300,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color('#2f9bff')},b:{value:new T.Color('#c9ecff')}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying vec3 p;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(0.,.55,p.y)),1.);\n#include <colorspace_fragment>\n}'}));S.add(sky);
const ground=new T.Mesh(new T.PlaneGeometry(600,600),new T.MeshStandardMaterial({color:'#e58a45',roughness:.95}));ground.rotation.x=-PI/2;ground.receiveShadow=true;S.add(ground);
// generic instancer
const D=new T.Object3D();
function inst(geo,list){const m=new T.InstancedMesh(geo,mat,list.length);list.forEach((p,i)=>{D.position.set(p[0],p[1]||0,p[2]);D.rotation.set(0,p[3]||0,0);D.scale.setScalar(p[4]||1);D.updateMatrix();m.setMatrixAt(i,D.matrix)});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;return m}
const tiles=[];for(let i=0;i<150;i++)tiles.push([(rnd(i)-.5)*90,-.06,(rnd(i+500)-.5)*100,0,.6+rnd(i+90)*1.6]);
S.add(inst(bx(1.6,.16,1.6,0,0,0,'#d67a38',.04),tiles));
const treeG=mergeGeometries([bx(.7,4,.7,0,2,0,'#c9b299',.08),bx(.4,1.8,.4,.8,3.6,0,'#c9b299',.08,0,-.7),bx(3.4,1.5,3,0,4.9,0,'#5fa646',.2),bx(2.2,1.3,2.2,.5,6.1,.2,'#76bd55',.2),bx(1.7,1.1,1.6,1.9,4.7,.2,'#6db24d',.2)]);
const tr=[];for(let i=0;i<46;i++){const a=i/46*2*PI+rnd(i)*.1,r=36+rnd(i+7)*26;tr.push([cos(a)*r,0,sin(a)*r,rnd(i)*6,.9+rnd(i+3)*.7])}S.add(inst(treeG,tr));
const hillG=mergeGeometries([bx(26,7,16,0,2,0,'#cf6f3a',.8),bx(15,6,11,-2,6,0,'#dd8147',.8)]);const hl=[];for(let i=0;i<14;i++){const a=i/14*2*PI;hl.push([cos(a)*98,0,sin(a)*98,-a+PI/2,1+rnd(i)*.7])}S.add(inst(hillG,hl));
const clG=mergeGeometries([bx(9,2,4,0,0,0,'#ffffff',.6),bx(5,2.6,3.4,.6,1.3,0,'#ffffff',.6)]);const clouds=new T.InstancedMesh(clG,new T.MeshStandardMaterial({vertexColors:true,emissive:'#9ec4dd',emissiveIntensity:.55,fog:false}),22);for(let i=0;i<22;i++){const a=i/22*2*PI;D.position.set(cos(a)*110,30+rnd(i)*34,sin(a)*110);D.rotation.set(0,-a+PI/2,0);D.scale.setScalar(.9+rnd(i+4)*1.1);D.updateMatrix();clouds.setMatrixAt(i,D.matrix)}clouds.frustumCulled=false;S.add(clouds);
const wheatG=mergeGeometries([bx(.09,1.1,.09,0,.55,0,'#e0b23c',.02),bx(.09,.95,.09,.2,.45,.13,'#d3a22f',.02),bx(.2,.45,.2,0,1.2,0,'#ffd75e',.05),bx(.18,.4,.18,.2,1,.13,'#ffcf4a',.05)]);
function wheat(x0,x1,z0,z1,st=.62){const l=[];let i=0;for(let x=x0;x<=x1;x+=st)for(let z=z0;z<=z1;z+=st)l.push([x+(rnd(++i)-.5)*.4,0,z+(rnd(i+999)-.5)*.4,rnd(i)*6,.8+rnd(i+5)*.35]);return inst(wheatG,l)}
const barn=mk(bx(9,5,7,0,2.5,0,'#c93a32',.1),bx(5.4,.5,7.8,-2.35,6.2,0,'#f3f0e8',.08,0,.62),bx(5.4,.5,7.8,2.35,6.2,0,'#f3f0e8',.08,0,-.62),bx(4.4,2.6,6.8,0,5.3,0,'#c93a32',.1),bx(3,3.6,.3,0,1.8,3.5,'#f3f0e8',.05),bx(2.5,3.2,.35,0,1.6,3.55,'#8e2520',.05));
const mill=new T.Group();mill.add(mk(bx(.3,9,.3,.8,4.5,.8,'#8d99a6'),bx(.3,9,.3,-.8,4.5,.8,'#8d99a6'),bx(.3,9,.3,.8,4.5,-.8,'#8d99a6'),bx(.3,9,.3,-.8,4.5,-.8,'#8d99a6'),bx(2,.2,2,0,3,0,'#a9b4bf'),bx(2,.2,2,0,6,0,'#a9b4bf'),bx(.8,.8,1.8,0,9.2,0,'#e8483f')));
const bl=[];for(let i=0;i<8;i++){const g=bx(.7,2.3,.1,0,1.5,0,'#fbfbfb',.04);g.rotateZ(i*PI/4);bl.push(g)}const fan=mk(...bl);fan.position.set(0,9.2,1);mill.add(fan);
const fenceG=mergeGeometries([bx(.25,1.6,.25,0,.8,0,'#a9794d'),bx(3,.2,.12,1.5,1.2,0,'#c08d5d'),bx(3,.2,.12,1.5,.65,0,'#c08d5d')]);
// people
function person(o){const g=new T.Group(),sk=o.skin||'#f2b98a',sh=o.shirt||'#a8935a',pt=o.pants||'#8a7746';
 const torso=grp([0,1.05,0],mk(bx(.95,1.05,.52,0,.52,0,sh,.09),bx(.99,.14,.56,0,.08,0,'#5a3b22',.03),bx(.2,.16,.6,0,.08,0,'#ffd34d',.03),...(o.strap?[bx(.16,1.2,.58,0,.55,0,'#6d4a2b',.03,0,.6)]:[]),bx(.28,.22,.06,-.24,.72,.26,o.pocket||'#8f7c48',.02)));
 const arm=s=>grp([s*.63,.95,0],mk(bx(.3,.55,.34,0,-.2,0,sh,.08),bx(.27,.45,.3,0,-.62,0,sk,.08)));
 const aL=arm(-1),aR=arm(1);const leg=s=>grp([s*.25,1.05,0],mk(bx(.42,.75,.44,0,-.36,0,pt,.07),bx(.45,.32,.6,0,-.89,.06,'#4a2f1d',.07)));
 const lL=leg(-1),lR=leg(1);
 const hat=o.hat==='straw'?[bx(1.5,.12,1.5,0,.98,0,'#f4cf6a',.05),bx(.85,.4,.85,0,1.2,0,'#f7d87e',.12),bx(.89,.12,.89,0,1.08,0,'#d9423a',.03)]:[bx(1.45,.12,1.35,0,.96,0,'#8c7440',.05),bx(.84,.42,.84,0,1.2,0,'#97804a',.12),bx(.88,.13,.88,0,1.07,0,'#5a3b22',.03),bx(.12,.55,.9,-.74,1.2,0,'#8c7440',.05)];
 const face=[bx(.92,.88,.86,0,.48,0,sk,.14),bx(.17,.24,.06,-.2,.55,.42,'#fff',.03),bx(.17,.24,.06,.2,.55,.42,'#fff',.03),bx(.09,.14,.06,-.18,.53,.45,'#1b1b22',.02),bx(.09,.14,.06,.18,.53,.45,'#1b1b22',.02)];
 if(o.stache)face.push(bx(.5,.13,.1,0,.32,.45,'#6b3d1e',.04),bx(.12,.14,.1,-.27,.36,.44,'#6b3d1e',.04),bx(.12,.14,.1,.27,.36,.44,'#6b3d1e',.04));
 const head=grp([0,1.08,0],mk(...face,...hat));
 const bL=mk(bx(.24,.07,.06,0,0,0,'#5a3418',.02)),bR=bL.clone();bL.position.set(-.2,.75,.44);bR.position.set(.2,.75,.44);
 const mouth=mk(bx(.24,.16,.05,0,0,0,'#7a1f1f',.03));mouth.position.set(0,.2,.43);head.add(bL,bR,mouth);
 torso.add(aL,aR,head);g.add(torso,lL,lR);Object.assign(g,{torso,aL,aR,lL,lR,head,bL,bR,mouth});
 g.reset=()=>{for(const p of [torso,aL,aR,lL,lR,head])p.rotation.set(0,0,0);torso.position.y=1.05;g.rotation.set(0,0,0);g.scale.setScalar(1);g.brow(0);g.say(.4)};
 g.brow=v=>{bL.rotation.z=-v;bR.rotation.z=v;const y=.75+(v<0?.05:0);bL.position.y=bR.position.y=y};
 g.say=v=>{mouth.scale.set(1,.3+v*1.5,1)};
 g.walk=(p,a=.7)=>{lL.rotation.x=sin(p)*a;lR.rotation.x=-sin(p)*a;aL.rotation.x=-sin(p)*a;aR.rotation.x=sin(p)*a;torso.position.y=1.05+abs(cos(p))*.08};
 g.panic=t=>{aL.rotation.set(0,0,-2.6+sin(t*26)*.35);aR.rotation.set(0,0,2.6+cos(t*26)*.35);head.rotation.y=sin(t*14)*.4;g.brow(-.35);g.say(1)};
 S.add(g);return g}
const major=person({stache:1,strap:1}),gunner=person({skin:'#c98a5c',strap:1}),sarge=person({skin:'#ffd0a6',strap:1}),farmer=person({hat:'straw',shirt:'#3f7fd6',pants:'#2e4c8a',pocket:'#2f66b3'});
const men=[major,gunner,sarge];
// emus
const EM={body:mergeGeometries([bx(1,.9,1.45,0,1.55,0,'#7a5436',.2),bx(1.12,.5,1.2,0,1.42,-.12,'#67452c',.16),bx(.8,.62,.5,0,1.45,-.78,'#5a3b25',.14),bx(.6,.35,.4,0,1.25,-1.02,'#4c311f',.1)]),
 neck:mergeGeometries([bx(.36,.5,.36,0,.12,0,'#7a5436',.1),bx(.27,1.05,.27,0,.62,0,'#6f9fc4',.09),bx(.46,.44,.56,0,1.28,.06,'#3d2a1f',.12),bx(.24,.09,.42,0,1.25,.48,'#e9a13b',.03),bx(.2,.07,.32,0,1.16,.44,'#c47f25',.03),bx(.09,.24,.24,-.23,1.36,.14,'#fff',.03),bx(.09,.24,.24,.23,1.36,.14,'#fff',.03),bx(.09,.13,.13,-.26,1.36,.18,'#16161c',.02),bx(.09,.13,.13,.26,1.36,.18,'#16161c',.02),bx(.08,.26,.08,0,1.6,0,'#2a1c14',.02,-.3),bx(.08,.22,.08,.1,1.58,-.06,'#2a1c14',.02,-.4,-.3),bx(.08,.22,.08,-.1,1.58,-.06,'#2a1c14',.02,-.4,.3)]),
 leg:mergeGeometries([bx(.26,.5,.32,0,-.1,0,'#67452c',.08),bx(.13,1,.13,0,-.65,0,'#8b8577',.03),bx(.3,.1,.42,0,-1.15,.12,'#6f6a5e',.03)])};
const NE=150,ei={};for(const [k,g] of [['body',EM.body],['neck',EM.neck],['lL',EM.leg],['lR',EM.leg]]){const m=new T.InstancedMesh(g,mat,NE);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;S.add(m);ei[k]=m}
const M=()=>new T.Matrix4(),mB=M(),mP=M(),mQ=M(),eu=new T.Euler(),q=new T.Quaternion(),v3=new T.Vector3(),v1=new T.Vector3(1,1,1);
let ne=0;const heads=[];
function piv(k,i,x,y,z,rx,ry=0,rz=0){mP.compose(v3.set(x,y,z),q.setFromEuler(eu.set(rx,ry,rz)),v1);mQ.multiplyMatrices(mB,mP);ei[k].setMatrixAt(i,mQ);return mQ}
// p: phase, a: leg amp, n: neck pitch, ny: neck yaw
function emu(x,z,ry,{y=0,p=0,a=0,n=0,ny=0,nz=0,s=1,pitch=0,roll=0}={}){const i=ne++;if(i>=NE)return;const bob=a?abs(cos(p))*.16*a:0;
 mB.compose(v3.set(x,y+bob*s,z),q.setFromEuler(eu.set(pitch,ry,roll,'YXZ')),new T.Vector3(s,s,s));ei.body.setMatrixAt(i,mB);
 heads[i]=piv('neck',i,0,1.85,.55,n+(a?sin(p*2)*.1*a+.12*a:0),ny,nz).clone();piv('lL',i,-.27,1.2,0,sin(p)*a);piv('lR',i,.27,1.2,0,-sin(p)*a);return i}
// props
const hatM=mk(bx(1,.1,1,0,1.52,0,'#8c7440',.04),bx(.55,.32,.55,0,1.7,0,'#97804a',.1),bx(.58,.1,.58,0,1.6,0,'#5a3b22',.03));
const crown=mk(bx(.62,.2,.62,0,1.58,.03,'#ffc928',.03),...[[-1,-1],[1,-1],[-1,1],[1,1],[0,1],[0,-1]].map(([a,b])=>bx(.14,.26,.14,a*.24,1.75,.03+b*.24,'#ffd84f',.03)),bx(.12,.12,.06,0,1.58,.36,'#e8324a',.02));
const shades=mk(bx(.62,.1,.1,0,1.44,.3,'#111118',.02),bx(.1,.24,.36,-.27,1.36,.16,'#111118',.03),bx(.1,.24,.36,.27,1.36,.16,'#111118',.03));
for(const m of [hatM,crown,shades]){m.matrixAutoUpdate=false;S.add(m)}
const gunMk=()=>{const g=new T.Group();const top=grp([0,1.1,0],mk(bx(.22,.26,1.1,0,0,0,'#4b525c',.05),bx(.3,.3,1.1,0,0,.95,'#6a7380',.13),bx(.14,.14,.3,0,0,1.6,'#363c45',.03),bx(.75,.12,.75,0,.2,.1,'#2f343c',.05),bx(.16,.34,.3,0,-.12,-.65,'#8a5a30',.05)));g.add(top,mk(bx(.1,1.2,.1,.3,.5,.3,'#5b4630',.02,-.35,.35),bx(.1,1.2,.1,-.3,.5,.3,'#5b4630',.02,-.35,-.35),bx(.1,1.2,.1,0,.5,-.35,'#5b4630',.02,.5)));g.top=top;S.add(g);return g};
const guns=[gunMk(),gunMk()];
const crateG=mergeGeometries([bx(1.3,.9,.9,0,.45,0,'#7d8f4c',.05),bx(1.36,.12,.96,0,.45,0,'#5f6e38',.02),bx(.5,.3,.05,0,.62,.46,'#ffd34d',.02)]);
const crates=[];for(let i=0;i<9;i++){const m=new T.Mesh(crateG,mat);m.castShadow=m.receiveShadow=true;S.add(m);crates.push(m)}
const bits=[];const bitG=bx(.3,.3,.3,0,0,0,'#ffffff',.05);const bitMs=['#ff4d5e','#ffd23f','#3fd07a','#3f9bff','#ffffff','#ff9d2e','#e2a567'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.6}));for(let i=0;i<90;i++){const m=new T.Mesh(bitG,bitMs[i%6]);S.add(m);bits.push(m)}
const smoke=[];for(let i=0;i<14;i++){const m=new T.Mesh(new RoundedBoxGeometry(1,1,1,2,.2),new T.MeshStandardMaterial({color:i%2?'#6b6f78':'#9a9ea8'}));S.add(m);smoke.push(m)}
const truck=new T.Group();truck.add(mk(bx(2.1,.35,5.2,0,.95,0,'#4d5a35',.06),bx(2.1,1.5,1.3,0,1.85,1,'#6f8148',.1),bx(1.8,.75,.08,0,2.1,1.66,'#bfe8ff',.03),bx(.06,.65,.8,1.06,2.1,1,'#bfe8ff',.03),bx(.06,.65,.8,-1.06,2.1,1,'#bfe8ff',.03),bx(1.7,.85,1.3,0,1.5,2.1,'#64753f',.1),bx(1.2,.55,.1,0,1.5,2.78,'#2d3324',.03),bx(.35,.35,.12,-.75,1.6,2.75,'#fff3b0',.08),bx(.35,.35,.12,.75,1.6,2.75,'#fff3b0',.08),bx(2.3,.25,.25,0,1,2.85,'#cfd4da',.05),bx(.12,.7,3,1,1.45,-1.2,'#6f8148',.03),bx(.12,.7,3,-1,1.45,-1.2,'#6f8148',.03),bx(2.1,.7,.12,0,1.45,-2.6,'#6f8148',.03)));
const wheels=[];for(const [x,z] of [[-1.05,1.8],[1.05,1.8],[-1.05,-1.6],[1.05,-1.6]]){const g=new T.CylinderGeometry(.62,.62,.4,14);g.rotateZ(PI/2);const w=new T.Mesh(g,new T.MeshStandardMaterial({color:'#25262b'}));w.castShadow=true;w.position.set(x,.62,z);w.add(mk(bx(.44,.5,.5,0,0,0,'#d9c27a',.06)));truck.add(w);wheels.push(w)}S.add(truck);
const flag=new T.Group();flag.add(mk(bx(.1,3,.1,0,1.5,0,'#a9794d',.02)));const cloth=[];for(let i=0;i<6;i++){const m=mk(bx(.27,1,.06,0,0,0,'#ffffff',.01));flag.add(m);cloth.push(m)}S.add(flag);
const podium=mk(bx(3.2,1.2,3.2,0,.6,0,'#ffc93c',.1),bx(3.4,.2,3.4,0,1.2,0,'#fff2c2',.06),bx(1,.8,.1,0,.6,1.62,'#fff',.05),bx(.22,.62,.12,.03,.6,1.66,'#e8483f',.03));S.add(podium);
// per-scene statics
const st=TL.map(()=>new T.Group());st.forEach(g=>S.add(g));
const add=(i,o,x=0,y=0,z=0,r=0)=>{o.position.set(x,y,z);o.rotation.y=r;st[i].add(o);return o};
const barnC=()=>{const b=barn.clone();return b},millC=()=>{const m=mill.clone(true);return m};
const millS=[];
const line=(x,z,n,dx=3)=>{const l=[];for(let i=0;i<n;i++)l.push([x+i*dx,0,z]);return inst(fenceG,l)};
add(0,barnC(),-8,0,-24,.4);millS.push(add(0,millC(),9,0,-22,-.3));st[0].add(wheat(-16,16,-17,-7,.75),line(-18,-6,13));
add(1,barnC(),9,0,-40,-.4);millS.push(add(1,millC(),-9,0,-34,.3));st[1].add(wheat(-9,9,-24,3.4,.68));
add(2,barnC(),-9,0,-20,.5);millS.push(add(2,millC(),9,0,-19,-.3));st[2].add(wheat(-16,16,-15,-8,.8),line(-18,-7,13));
st[3].add(wheat(-24,24,-26,-17,.9));
add(4,barnC(),10,0,-34,-.4);st[4].add(wheat(-18,18,-32,-24,.9));
st[5].add(inst(fenceG,Array.from({length:60},(_,i)=>[-13,0,-90+i*3,-PI/2])));
add(6,barnC(),-13,0,-30,.5);millS.push(add(6,millC(),11,0,-30,-.3));
add(7,barnC(),-9,0,-22,.4);millS.push(add(7,millC(),9,0,-20,-.3));st[7].add(wheat(-16,16,-17,-11,.8));
const look=(px,py,pz,tx,ty,tz,f=42)=>{cam.position.set(px,py,pz);cam.lookAt(tx,ty,tz);cam.fov=f;cam.updateProjectionMatrix()};
const at=(o,x,y,z,r=0)=>{o.visible=true;o.position.set(x,y,z);o.rotation.y=r;return o};
const stick=(o,i)=>{o.visible=true;o.matrix.copy(heads[i]);o.matrixWorldNeedsUpdate=true};
function burst(t,x,y,z,n=60,col){if(t<0)return;for(let i=0;i<n;i++){const m=bits[i],a=rnd(i)*6.28,s=2+rnd(i+40)*5,u=6+rnd(i+80)*7;m.visible=true;m.position.set(x+cos(a)*s*t,max(.1,y+u*t-7*t*t),z+sin(a)*s*t*.7);m.rotation.set(t*5+i,t*7,i);m.scale.setScalar(.7);m.material=bitMs[col??i%6]}}
function dust(t,f){for(let i=0;i<30;i++){const u=(t*1.6+i/30)%1,p=f(i),m=bits[89-i];m.visible=true;m.material=bitMs[6];m.position.set(p[0],.15+u*1.3,p[1]);m.rotation.set(u*3,i,u*2);m.scale.setScalar(.9*(1-u))}}
const labels=[];const lab=(s,t0,o={})=>labels.push({s,t0,...o});
const SC=[
(t,[a,b],d)=>{const u=t-b;look(lerp(1.4,0,ez(t/3)),lerp(1.7,2.3,ez(t/3)),lerp(12.4,10.8,ez(t/3))+ez(u*2)*1.2,.1,1.9,0);
 at(gunner,-1.55,0,0,1.25);gunner.brow(.3);gunner.say(.1);
 const lean=ez((t-1.3)/.5);gunner.head.rotation.x=-.12-lean*.18;gunner.torso.rotation.x=lean*.12*(u<0);
 const hop=u>0?abs(sin(u*9))*.55*cl(2-u):0;
 const honk=t>2.3&&t<2.75?sin((t-2.3)/.45*PI):0;
 const e=emu(1.75-honk*.25,0,-1.25+(u>0?ez(u*3)*.95:0),{y:hop,n:.05+lean*.28*(u<0)+honk*.35+(u>0?sin(u*18)*.15:0),nz:sin(t*2.4)*.05,a:u>0?.5:0,p:u*18});
 if(u>.05){stick(crown,e);gunner.rotation.set(-PI/2*back(u*2.6)*.97,1.25,0,'YXZ');gunner.position.set(-1.55+1.9*ez(u*3),.28*ez(u*3),1.1*ez(u*3));gunner.aL.rotation.z=-1.4*ez(u*3);gunner.aR.rotation.z=1.4*ez(u*3);gunner.say(1);gunner.brow(-.3)}else gunner.rotation.order='XYZ';
 for(let i=0;i<16;i++)emu(-9+i*1.25,-4.6-rnd(i)*1.6,rnd(i)*1-.5,{n:sin(t*3+i)*.18,y:u>0?abs(sin(u*8+i))*.5:0});
 burst(u,1.2,3,-.6);lab('1932',a,{c:'#ffd23f',z:190,end:b});lab('BIRDS WIN!',b,{c:'#5dff8f',z:150})},
(t,[a,b],d)=>{const zz=t*6.2;look(sin(t)*.4,3.1-ez(t/4)*.5,13.2,0,2.3,-6,46);
 for(let i=0;i<120;i++){const col=i%8,row=floor(i/8),x=(col-3.5)*1.75+(rnd(i)-.5)*.9+(row%2)*.6;let z=-6-row*2.6-rnd(i+30)*1.4+zz;const X=abs(x)<1.4&&z>1?x+Math.sign(x||1)*cl((z-1)/3)*1.3:x;emu(X,z,(rnd(i+9)-.5)*.25,{p:t*15+i*2,a:.95,n:.15+rnd(i)*.2})}
 at(farmer,0,0,4.6,0);farmer.panic(t);farmer.walk(t*20,.5);farmer.aL.rotation.set(0,0,-2.6+sin(t*26)*.35);farmer.aR.rotation.set(0,0,2.6+cos(t*26)*.35);
 if(t>b)for(let i=0;i<50;i++){const m=bits[i],q=(t*1.3+rnd(i))%1;m.visible=true;m.material=bitMs[1];m.position.set((rnd(i+3)-.5)*9,1+q*3.4-q*q*2.5,2-rnd(i+8)*9);m.rotation.set(q*6,i,0);m.scale.set(.35,1.1,.35)}
 lab('20,000+ EMUS',.35,{c:'#ffd23f',z:140})},
(t,[a,b,c],d)=>{look(lerp(-1.6,1.4,t/d),3.6,15.6-ez(t/d)*1,0,2.1,0);
 men.forEach((m,i)=>{const u=t-.1-i*.28,x=(i-1)*1.6;at(m,x,max(0,9*(1-u/.32)),0,0);m.visible=u>0;const sq=u>.32?sin(cl((u-.32)/.28)*PI)*.22:0;m.scale.set(1+sq,1-sq,1+sq);m.aR.rotation.set(0,0,0);if(t>b-.1){}else if(u>.5){m.aR.rotation.x=-2.5;m.aR.rotation.z=-.45}m.brow(.25);m.say(.15)});
 guns.forEach((g,i)=>{const u=t-b-i*.2;at(g,(i?1:-1)*.8,max(0,8*(1-u/.28)),1.7,i?.25:-.25);g.visible=u>0});
 crates.forEach((m,i)=>{const u=t-c-i*.05,s=i%2?1:-1,k=floor(i/2);at(m,s*(k==3?1.55:2.35),(k==3?0:k)*.92+max(0,8*(1-u/.25)),k==3?3.1:1.5,s*.12);m.visible=u>0&&i<8});
 dust(t,i=>[(i%3-1)*1.75+(rnd(i)-.5)*2,(rnd(i+3)-.5)*1.5+.6]);
 lab('3 SOLDIERS',a+.1,{c:'#ffffff',z:120,y:300});lab('2 GUNS',b,{c:'#ffffff',z:120,y:430});lab('10,000 BULLETS',c,{c:'#ffd23f',z:120,y:560})},
(t,[a,b],d)=>{const u=max(0,t-b-.35);look(sin(t*.4)*2,lerp(9,15,ez(u/2)),lerp(14,17,ez(u/2)),0,.8,-1,44);
 men.forEach((m,i)=>{const an=i*2.09+.5;at(m,cos(an)*1.05,0,sin(an)*1.05,t<b?0:t*7+an);if(t>b){m.panic(t+i)}else{m.brow(.3);m.aR.rotation.x=-1.4;m.aL.rotation.x=-1.4}});
 for(let i=0;i<96;i++){const g=i%8,an=g/8*6.283+.35,k=floor(i/8),r=5+rnd(i)*3.2+(u>0?u*u*1+u*1.7:0);const aa=an+(rnd(i+20)-.5)*lerp(.75,.32,ez(u));const x=cos(aa)*r,z=sin(aa)*r;const inw=Math.atan2(-x,-z);emu(x,z,inw+ez(u*4)*PI*(i%2?1:-1),{p:t*17+i,a:u>0?1:.08,n:u>0?.25:sin(t*3+i)*.15})}
 if(u>0)dust(t,i=>{const an=i/30*6.283,r=6+u*4;return[cos(an)*r,sin(an)*r]});
 lab('EASY WIN?',a,{c:'#ffffff',z:150,end:a+.72});lab('NOPE!',a+.72,{c:'#ff5a5a',z:210,end:b+.2})},
(t,[a,b],d)=>{const jam=b+1.7,u=t-jam,fire=t>b+.1&&t<jam;const sh=fire?sin(t*90)*.04:0;
 look(-3.4+sh,6+sh,14-ez(t/3)*1.2,0,1.5,-1.5,46);
 at(guns[0],-.2,0,2.4,PI);guns[0].top.rotation.x=u>0?.35:0;guns[0].top.position.z=fire?abs(sin(t*50))*.12:0;
 at(gunner,-.2,0,3.75,PI);gunner.aL.rotation.x=gunner.aR.rotation.x=-1.35;at(major,1.6,0,3.4,PI+.35);major.aR.rotation.x=t>b?-1.6:-.3;at(sarge,-2.1,0,3.5,PI-.35);
 crates.forEach((m,i)=>{if(i<4)at(m,-1.9+i*1.25,0,1.35,0)});
 if(t<b){const k=.28*ez(sin(t*1.6)**2);men.forEach(m=>{m.torso.position.y=1.05-.35;m.lL.rotation.x=-1.2;m.lR.rotation.x=-1.2;m.head.rotation.y=sin(t*2)*.2})}
 if(u>0){gunner.rotation.y=PI-ez(u*3)*2.7;gunner.panic(t);major.rotation.y=PI+.35+ez(u*3)*2;major.aL.rotation.set(-2.6,0,.5);major.aR.rotation.set(-2.6,0,-.5);sarge.rotation.y=PI-ez(u*3)*2.2;sarge.brow(-.3)}
 for(let i=0;i<110;i++){const x=((i%11)-5)*1.6+(rnd(i)-.5),r0=floor(i/11);let z=-9-r0*1.9-rnd(i+4)+min(t,b)*1.5;const s=t>b+.15?t-b-.15:0,go=s*(5+rnd(i)*3);emu(x*(1+s*.25),z-go*(s>0),s>0?PI+(rnd(i)-.5):(rnd(i)-.5)*.4,{p:t*(s>0?18:8)+i,a:s>0?1:.4,n:s>0?.25:.05})}
 if(fire)for(let i=0;i<5;i++){const m=bits[i],q=(t*7+i/5)%1;m.visible=true;m.material=bitMs[1];m.position.set(-.2+(i-2)*q*.7,1.25+q*1.6,.7-q*9);m.scale.set(.35,.35,1.5);m.rotation.set(0,0,0)}
 if(u>0)smoke.forEach((m,i)=>{const q=(u*.9+i/14)%1;m.visible=u>q*.4;m.position.set(-.2+(rnd(i)-.5)*q*2.4,1.3+q*3.4,2.2+(rnd(i+5)-.5)*q);m.rotation.set(q*3,i,q);m.scale.setScalar((.25+q*.75)*(1-q*.6))});
 lab('SHHH...',a+.1,{c:'#ffffff',z:150,end:b});lab('JAMMED!',jam,{c:'#ff5a5a',z:200})},
(t,[a,b],d)=>{const X=t*15-22,bn=abs(sin(t*13))*.22;look(12.6-ez(t/d)*.8,3.4,X+8.5,0,2.1,X+.8,46);
 truck.visible=true;truck.position.set(-1,bn,X);truck.rotation.set(sin(t*13)*.07,0,sin(t*9)*.05);wheels.forEach(w=>w.rotation.x=t*22);
 at(gunner,-1,1.05+bn*2.1,X-1.7,0);gunner.panic(t);gunner.rotation.z=sin(t*12)*.12;at(guns[0],-1,1+bn,X-.55,sin(t*9)*.5);
 at(major,-1,.55+bn,X+.75,0);major.visible=false;
 const o=ez((t-b+.35)/1.3);const e=emu(1.7,X-3.4+o*5.6,0,{p:t*24,a:1.15,n:.2,ny:o>.35&&o<.95?-1.1*sin((o-.35)/.6*PI):0});stick(shades,e);
 for(let i=0;i<14;i++)emu(-5-rnd(i)*5,X-9+i*1.6+o*5*rnd(i+2),0,{p:t*20+i,a:1,n:.25});
 dust(t,i=>[-1+(i%2?1:-1)*1.05+(rnd(i)-.5),X-2.6-((t*1.6+i/30)%1)*4]);
 lab('OUTRUN!',b,{c:'#5dff8f',z:190})},
(t,[a,b],d)=>{look(lerp(-1,1,t/d),3.4,13.5+t*.25,0,2.5,-2,44);const z=1.5-t*2.1;
 men.forEach((m,i)=>{at(m,(i-1)*1.7,0,z-(i==1?.8:0),PI);m.walk(t*7.5+i*.5,.5);m.head.rotation.x=.5;m.torso.rotation.x=.14});
 at(flag,1.7*0+ .75,1.3+abs(cos(t*7.5))*.08,z-.8,0);flag.rotation.z=.12;gunner.aL.rotation.x=0;gunner.aR.rotation.set(-1.7,0,0);cloth.forEach((c,i)=>c.position.set(.18+i*.25,2.45+sin(t*9-i*.9)*.07,sin(t*9-i*.9)*.1*i*.5));
 const u=t-b;[-3.6,-2.2,2.3,3.7].forEach((x,i)=>{const e=emu(x,4.2+(i%3)*.5,x<0?2.6:-2.6,{n:sin(t*4+i)*.12,ny:sin(t*1.7+i)*.4,y:u>0?abs(sin(u*8+i))*.4:0});if(i==1)stick(hatM,e)});
 for(let i=0;i<26;i++){const s=i%2?1:-1;emu(s*(4.6+rnd(i)*5),1-i*.95,-s*1.3,{n:sin(t*5+i)*.2,y:abs(sin(t*6+i))*.25*(u>0)})}
 lab('2,500 BULLETS',a+.9,{c:'#ffd23f',z:130,end:b});lab('THEY GAVE UP. TWICE.',b+.4,{c:'#ffffff',z:92})},
(t,[a,b],d)=>{const an=lerp(-.35,.3,t/d);look(sin(an)*14,3.6,cos(an)*14-ez((t-b)/1.5)*.8,0,3,0,44);podium.visible=true;
 const B=t*2*PI*1.05,e=emu(0,0,sin(B/2)*.35,{y:1.3+abs(sin(B))*.28,n:sin(B)*.2,nz:sin(B/2)*.18,s:1.05,a:.25,p:B/2});stick(crown,e);stick(shades,e);
 for(let i=0;i<34;i++){const aa=i/17*6.283+(i>16?.18:0),r=i>16?6.2:3.9;const x=cos(aa)*r,z=sin(aa)*r;if(z>2.6&&abs(x)<3.4)continue;emu(x,z,Math.atan2(-x,-z)+(z>-1?0:0),{y:abs(sin(B+i%2*1.57))*.5,n:sin(B+i)*.2,s:.85})}
 const q=(t*.5)%1;for(let i=0;i<80;i++){const m=bits[i],u=(t*.35+rnd(i))%1;m.visible=true;m.material=bitMs[i%6];m.position.set((rnd(i+2)-.5)*11,8.5-u*9,(rnd(i+6)-.5)*7-1);m.rotation.set(u*9+i,u*6,0);m.scale.setScalar(.55)}
 lab('EMUS 1 - 0 ARMY',a+.1,{c:'#ffd23f',z:130,end:b});lab('EMU OR ARMY?',b+.5,{c:'#5dff8f',z:145})}];
const o=document.getElementById('o'),c=o.getContext('2d');
function txt(s,x,y,z,col,sc=1,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);c.font=z+'px Cap';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.fillStyle=c.strokeStyle='#14141f';c.lineWidth=z*.24;c.strokeText(s,0,z*.07);c.strokeText(s,0,0);c.fillStyle=col;c.fillText(s,0,0);c.restore()}
// caption groups
TL.forEach(s=>{const g=[];let k=[];s.words.forEach((w,i)=>{k.push(w);const L=k.map(x=>x[0]).join(' ').length;const nx=s.words[i+1];if(/[.,?!]$/.test(w[0])||!nx||k.length>=3||L+nx[0].length>15){g.push(k);k=[]}});s.g=g});
window.draw=(si,f)=>{const s=TL[si],t=f/30,d=s.n/30;ne=0;labels.length=0;
 st.forEach((g,i)=>g.visible=i==si);[...men,farmer].forEach(m=>{m.visible=false;m.rotation.order='XYZ';m.reset()});[hatM,crown,shades,truck,flag,podium,...guns,...crates,...bits,...smoke].forEach(m=>m.visible=false);guns.forEach(g=>{g.top.rotation.set(0,0,0);g.top.position.z=0});
 millS.forEach(m=>m.children[1].rotation.z=t*2);
 const dusk=si==6;hemi.intensity=dusk?1.35:1.7;hemi.color.set(dusk?'#ffd9c2':'#dff2ff');sun.color.set(dusk?'#ffb066':'#fff0cf');sky.material.uniforms.a.value.set(dusk?'#6f5fc9':'#2f9bff');sky.material.uniforms.b.value.set(dusk?'#ffb27a':'#c9ecff');S.fog.color.set(dusk?'#ffb98a':'#c9ecff');
 SC[si](t,s.marks,d);
 for(const k in ei){ei[k].count=min(ne,NE);ei[k].instanceMatrix.needsUpdate=true}
 const fx=si==5?cam.position.x-12:0,fz=si==5?t*15-22:si==3?0:-3;sun.target.position.set(fx,0,fz);sun.position.set(fx+(dusk?-16:12),dusk?16:26,fz+14);
 sky.position.copy(cam.position);
 // cut punch
 cam.fov*=1+.09*(1-ez(t/.22))*(si>0);cam.updateProjectionMatrix();
 R.render(S,cam);c.drawImage(R.domElement,0,0);
 for(const l of labels){const u=t-l.t0;if(u<0||(l.end&&t>=l.end))continue;c.font=l.z+'px Cap';const fit=min(1,940/c.measureText(l.s).width);txt(l.s,540,l.y||330,l.z,l.c,back(u/.22)*fit,sin(t*3)*.012-.02)}
 const g=s.g.filter(k=>k[0][1]<=t+.02).pop();if(g){const z=112;c.font=z+'px Cap';const sp=26,ws=g.map(w=>c.measureText(w[0].toUpperCase()).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(g.length-1),fit=min(1,900/tot);let x=540-tot*fit/2;const pop=lerp(.85,1,back((t-g[0][1])/.13));g.forEach((w,i)=>{const on=t>=w[1]-.02&&(t<w[2]||i==g.length-1);txt(w[0].toUpperCase(),x+ws[i]*fit/2,1330,z,on?'#ffe14a':'#ffffff',fit*pop*(on?1.06:1));x+=(ws[i]+sp)*fit})}
 return o.toDataURL('image/jpeg',.92)};
window.ready=1;
