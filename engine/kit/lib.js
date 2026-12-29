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
const dyn=[];const D3=o=>{S.add(o);dyn.push(o);return o};
const mk=(...g)=>{const m=new T.Mesh(mergeGeometries(g),mat);m.castShadow=m.receiveShadow=true;return m};
const grp=(p,...c)=>{const g=new T.Group();g.position.set(...p);g.add(...c);return g};
// sky
const sky=new T.Mesh(new T.SphereGeometry(300,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color('#2f9bff')},b:{value:new T.Color('#c9ecff')}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying vec3 p;void main(){gl_FragColor=vec4(mix(b,a,smoothstep(0.,.55,p.y)),1.);\n#include <colorspace_fragment>\n}'}));S.add(sky);
const ground=new T.Mesh(new T.PlaneGeometry(600,600),new T.MeshStandardMaterial({color:'#e58a45',roughness:.95}));ground.rotation.x=-PI/2;ground.receiveShadow=true;S.add(ground);
// generic instancer
const D=new T.Object3D();
function inst(geo,list){const m=new T.InstancedMesh(geo,mat,list.length);list.forEach((p,i)=>{D.position.set(p[0],p[1]||0,p[2]);D.rotation.set(0,p[3]||0,0);D.scale.setScalar(p[4]||1);D.updateMatrix();m.setMatrixAt(i,D.matrix)});m.castShadow=m.receiveShadow=true;m.frustumCulled=false;return m}
// people
function person(o){const g=new T.Group(),sk=o.skin||'#f2b98a',sh=o.shirt||'#a8935a',pt=o.pants||'#8a7746';
 const torso=grp([0,1.05,0],mk(bx(.95,1.05,.52,0,.52,0,sh,.09),...(o.nobelt?[]:[bx(.99,.14,.56,0,.08,0,'#5a3b22',.03),bx(.2,.16,.6,0,.08,0,'#ffd34d',.03)]),...(o.bib?[bx(.6,.46,.05,0,.5,.26,'#ffffff',.03),bx(.34,.1,.04,0,.58,.29,'#22222c',.02),bx(.34,.1,.04,0,.42,.29,'#22222c',.02)]:[]),...(o.strap?[bx(.16,1.2,.58,0,.55,0,'#6d4a2b',.03,0,.6)]:[]),...(o.pocket?[bx(.28,.22,.06,-.24,.72,.26,o.pocket,.02)]:[])));
 const arm=s=>grp([s*.63,.95,0],mk(bx(.3,.55,.34,0,-.2,0,sh,.08),bx(.27,.45,.3,0,-.62,0,sk,.08)));
 const aL=arm(-1),aR=arm(1);const leg=s=>grp([s*.25,1.05,0],mk(bx(.42,o.shorts?.42:.75,.44,0,o.shorts?-.2:-.36,0,pt,.07),...(o.shorts?[bx(.36,.4,.38,0,-.56,0,sk,.06)]:[]),bx(.45,.32,.6,0,-.89,.06,o.shoes||'#4a2f1d',.07)));
 const lL=leg(-1),lR=leg(1);
 const hr=o.hair||'#5a3418';const hat=o.hat==='hair'?[bx(1,.3,.94,0,.98,-.02,hr,.1),bx(1,.55,.3,0,.7,-.36,hr,.08),bx(.3,.22,.3,.2,1.14,.25,hr,.07)]:o.hat==='top'?[bx(1.3,.1,1.3,0,.96,0,'#23232c',.04),bx(.84,.8,.84,0,1.38,0,'#2c2c37',.08),bx(.88,.14,.88,0,1.06,0,'#c93a32',.03)]:o.hat==='cap'?[bx(.98,.3,.96,0,1,0,o.hatc||'#8b5e3c',.1),bx(.8,.08,.45,0,.92,.55,o.hatc||'#8b5e3c',.03)]:o.hat==='straw'?[bx(1.5,.12,1.5,0,.98,0,'#f4cf6a',.05),bx(.85,.4,.85,0,1.2,0,'#f7d87e',.12),bx(.89,.12,.89,0,1.08,0,'#d9423a',.03)]:[bx(1.45,.12,1.35,0,.96,0,'#8c7440',.05),bx(.84,.42,.84,0,1.2,0,'#97804a',.12),bx(.88,.13,.88,0,1.07,0,'#5a3b22',.03),bx(.12,.55,.9,-.74,1.2,0,'#8c7440',.05)];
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
 S.add(g);dyn.push(g);return g}
// four-legged block animal. o:{c,c2,face:'dog'|'bear'|'cat',s}
function quad(o){const g=new T.Group(),c=o.c||'#8a6a4a',c2=o.c2||'#e6d3b5',bear=o.face==='bear',cat=o.face==='cat';
 const body=mk(bx(bear?1.05:.62,bear?.95:.58,bear?1.7:1.25,0,0,0,c,.14),bx(bear?.7:.4,.12,bear?1.2:.9,0,bear?-.46:-.27,0,c2,.05));
 const hs=bear?1:cat?.85:.8;const parts=[bx(.8*hs,.72*hs,.7*hs,0,.2,.2,c,.12),bx(.42*hs,.3*hs,.4*hs*(cat?.4:1),0,.05,.65*hs,c2,.07),bx(.16*hs,.12*hs,.1,0,.16*hs,(cat?.76:.88)*hs,cat?'#e88a8a':'#1b1b22',.03),
  bx(.14,.18,.06,-.2*hs,.32*hs,.56*hs,'#fff',.03),bx(.14,.18,.06,.2*hs,.32*hs,.56*hs,'#fff',.03),bx(.08,.11,.06,-.18*hs,.31*hs,.59*hs,'#16161c',.02),bx(.08,.11,.06,.18*hs,.31*hs,.59*hs,'#16161c',.02)];
 if(bear)parts.push(bx(.26,.26,.16,-.36,.62,.1,c,.08),bx(.26,.26,.16,.36,.62,.1,c,.08));else if(cat)parts.push(bx(.2,.3,.14,-.22,.6,.15,c,.05,0,.25),bx(.2,.3,.14,.22,.6,.15,c,.05,0,-.25));else parts.push(bx(.16,.42,.26,-.36,.34,.1,'#4b3322',.05,0,.2),bx(.16,.42,.26,.36,.34,.1,'#4b3322',.05,0,-.2));
 const L=bear?.75:.55,W2=bear?.34:.2,hy=L+(bear?.42:.24);const head=grp([0,hy+(bear?.35:.3),bear?.95:.7],mk(...parts));
 const leg=(x,z)=>grp([x,L+.05,z],mk(bx(W2,L,W2,0,-L/2+.02,0,c,.05),bx(W2+.04,.14,W2+.1,0,-L+.03,.04,c2,.04)));const lx=bear?.34:.2,lz=bear?.6:.45;
 const legs=[leg(-lx,lz),leg(lx,lz),leg(-lx,-lz),leg(lx,-lz)];const tail=grp([0,hy+.15,bear?-.85:-.6],mk(bx(.14,bear?.2:.6,.14,0,bear?.02:.25,0,c,.05)));
 body.position.y=hy;const all=grp([0,0,0],body,head,...legs,tail);g.add(all);Object.assign(g,{all,body,head,legs,tail});
 g.reset=()=>{g.rotation.set(0,0,0);g.scale.setScalar(o.s||1);all.rotation.set(0,0,0);all.position.set(0,0,0);head.rotation.set(0,0,0);legs.forEach(l=>l.rotation.set(0,0,0));tail.rotation.set(-.6,0,0)};
 g.run=(p,a=.8)=>{legs.forEach((l,i)=>l.rotation.x=sin(p+(i<2?0:2.4)+(i%2)*.5)*a);all.position.y=abs(sin(p))*.22*a;all.rotation.x=sin(p+.6)*.1*a;tail.rotation.set(-.8,0,sin(p*2)*.4)};
 S.add(g);dyn.push(g);return g}
const bits=[];const bitG=bx(.3,.3,.3,0,0,0,'#ffffff',.05);const bitMs=['#ff4d5e','#ffd23f','#3fd07a','#3f9bff','#ffffff','#ff9d2e','#e2c39a','#8a8f99','#9bd13c'].map(c=>new T.MeshStandardMaterial({color:c,roughness:.6}));for(let i=0;i<110;i++){const m=new T.Mesh(bitG,bitMs[i%6]);S.add(m);bits.push(m);dyn.push(m)}
const bit=(i,x,y,z,s,c,rx=0,ry=0)=>{const m=bits[i];m.visible=true;m.material=bitMs[c];m.position.set(x,y,z);m.rotation.set(rx,ry,0);m.scale.setScalar(max(.001,s))};
function burst(t,x,y,z,n=60,col){if(t<0)return;for(let i=0;i<n;i++){const a=rnd(i)*6.28,s=2+rnd(i+40)*5,u=6+rnd(i+80)*7;bit(i,x+cos(a)*s*t,max(.1,y+u*t-7*t*t),z+sin(a)*s*t*.7,.7,col??i%6,t*5+i,t*7)}}
function confetti(t,w=11,z0=-1){for(let i=0;i<80;i++){const u=(t*.35+rnd(i))%1;bit(i,(rnd(i+2)-.5)*w,9-u*9.5,(rnd(i+6)-.5)*7+z0,.55,i%6,u*9+i,u*6)}}
function dust(t,f,col=6){for(let i=0;i<28;i++){const u=(t*1.6+i/28)%1,p=f(i,u);bit(109-i,p[0],.15+u*1.2,p[1],.9*(1-u),col,u*3,i)}}
function smoke(t,x,y,z,col=7,n=16){for(let i=0;i<n;i++){const q=(t*.8+i/n)%1;bit(80-i,x+(rnd(i)-.5)*q*2.2,y+q*3.2,z+(rnd(i+5)-.5)*q,(.8+q*2)*(1-q*.6),col,q*3,i)}}
const treeG=(l='#5fa646',l2='#76bd55')=>mergeGeometries([bx(.7,4,.7,0,2,0,'#8a6242',.08),bx(3.2,1.7,3,0,4.7,0,l,.2),bx(2.2,1.4,2.2,.4,6.1,.2,l2,.2),bx(1.7,1.1,1.6,1.7,4.4,.2,l2,.2)]);
function env({ground:gc='#79b957',sky:a='#2f9bff',hor='#c9ecff',trees=true,r0=34,hills='#5d9c4a',clouds=true}={}){ground.material.color.set(gc);sky.material.uniforms.a.value.set(a);sky.material.uniforms.b.value.set(hor);S.fog.color.set(hor);hemi.groundColor.set(gc);
 if(trees){const l=[];for(let i=0;i<60;i++){const q=i/60*2*PI+rnd(i)*.1,r=r0+rnd(i+7)*30;l.push([cos(q)*r,0,sin(q)*r,rnd(i)*6,.9+rnd(i+3)*.7])}S.add(inst(treeG(),l))}
 if(hills){const g=mergeGeometries([bx(30,8,16,0,2,0,hills,1.5),bx(17,6,11,-3,6,0,hills,1.5)]),l=[];for(let i=0;i<14;i++){const q=i/14*2*PI;l.push([cos(q)*110,0,sin(q)*110,-q+PI/2,1+rnd(i)*.7])}S.add(inst(g,l))}
 if(clouds){const g=mergeGeometries([bx(9,2,4,0,0,0,'#ffffff',.6),bx(5,2.6,3.4,.6,1.3,0,'#ffffff',.6)]),m=new T.InstancedMesh(g,new T.MeshStandardMaterial({vertexColors:true,emissive:'#9ec4dd',emissiveIntensity:.55,fog:false}),22);for(let i=0;i<22;i++){const q=i/22*2*PI;D.position.set(cos(q)*110,30+rnd(i)*34,sin(q)*110);D.rotation.set(0,-q+PI/2,0);D.scale.setScalar(.9+rnd(i+4)*1.1);D.updateMatrix();m.setMatrixAt(i,D.matrix)}m.frustumCulled=false;S.add(m)}}
const fenceG=(c='#a9794d',c2='#c08d5d')=>mergeGeometries([bx(.25,1.6,.25,0,.8,0,c),bx(3,.2,.12,1.5,1.2,0,c2),bx(3,.2,.12,1.5,.65,0,c2)]);
// seated/standing crowd of simple block people
function crowd(list){const cs=['#d9423a','#3f7fd6','#f2b134','#4fae6a','#8b5fc4','#f3f0e8'],sk=['#f2b98a','#c98a5c','#8a5a3a','#ffd0a6'];const g=new T.Group();cs.forEach((c,k)=>{const l=list.filter((_,i)=>i%6==k);if(!l.length)return;const s=sk[k%4];g.add(inst(mergeGeometries([bx(.9,1.1,.5,0,1.4,0,c,.08),bx(.8,.9,.45,0,.45,0,'#3b3f52',.06),bx(.85,.8,.8,0,2.35,0,s,.12),bx(.92,.28,.88,0,2.78,0,k%2?'#4a2f1d':'#e8d28a',.08),bx(.12,.18,.05,-.18,2.4,.4,'#16161c',.02),bx(.12,.18,.05,.18,2.4,.4,'#16161c',.02),bx(.24,.14,.05,0,2.12,.4,'#7a1f1f',.02),bx(.26,.9,.28,-.62,2,0,c,.06,0,.4),bx(.26,.9,.28,.62,2,0,c,.06,0,-.4)]),l))});return g}
const look=(px,py,pz,tx,ty,tz,f=42)=>{cam.position.set(px,py,pz);cam.lookAt(tx,ty,tz);cam.fov=f;cam.updateProjectionMatrix()};
const at=(o,x,y,z,r=0)=>{o.visible=true;o.position.set(x,y,z);o.rotation.y=r;return o};
const labels=[];const lab=(s,t0,o={})=>labels.push({s,t0,...o});
const Y='#ffd23f',G='#5dff8f',RD='#ff5a5a',WH='#ffffff';
// 3d text sign
function sign(s,w,h,bg='#ffffff',fg='#14141f'){const k=document.createElement('canvas');k.width=512;k.height=Math.round(512*h/w);const q=k.getContext('2d');q.fillStyle=bg;q.fillRect(0,0,k.width,k.height);q.fillStyle=fg;q.textAlign='center';q.textBaseline='middle';let z=k.height*.75;q.font=z+'px Cap';z*=min(1,470/q.measureText(s).width);q.font=z+'px Cap';q.fillText(s,256,k.height*.54);const x=new T.CanvasTexture(k);x.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:x,roughness:.8}));return m}
const o=document.getElementById('o'),c=o.getContext('2d');
function txt(s,x,y,z,col,sc=1,rot=0){c.save();c.translate(x,y);c.rotate(rot);c.scale(sc,sc);c.font=z+'px Cap';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.fillStyle=c.strokeStyle='#14141f';c.lineWidth=z*.24;c.strokeText(s,0,z*.07);c.strokeText(s,0,0);c.fillStyle=col;c.fillText(s,0,0);c.restore()}
// caption groups
TL.forEach(s=>{const g=[];let k=[];s.words.forEach((w,i)=>{k.push(w);const L=k.map(x=>x[0]).join(' ').length;const nx=s.words[i+1];if(/[.,?!]$/.test(w[0])||!nx||k.length>=3||L+nx[0].length>15){g.push(k);k=[]}});s.g=g});
let SC,ST;
// shared call-to-action ending, added when story.json has one more scene than story.js
function outro(){const sub=/^sub/i.test(TL[TL.length-1].words[0][0]);const g=new T.Group();
 const p1=person({hat:'hair',hair:'#4a2c18',shirt:'#ffd23f',pants:'#2f5fa8',nobelt:1}),p2=person({hat:'cap',hatc:'#ff5a5a',shirt:'#3fd07a',pants:'#3b3f52',skin:'#c98a5c',nobelt:1});
 const bd=(x,w,h,bg,fg,rim='#ffffff')=>{const b=D3(new T.Group()),m=sign(x,w,h,bg,fg);m.position.z=.21;b.add(mk(bx(w+.4,h+.4,.38,0,0,0,rim,.16)),m);return b};
 const b1=bd('SUBSCRIBE',5,1.35,'#e8323c','#ffffff'),b2=bd('SUBSCRIBED!',5,1.35,'#1f9a4a','#ffffff'),q=['#ffd23f','#ff7ab0','#5dd6ff'].map(c=>bd('?',1.4,1.7,c,'#14141f'));
 const hand=D3(mk(bx(.42,1.3,.4,0,.65,0,'#ffffff',.14),bx(1.35,1,.44,.3,-.35,0,'#ffffff',.18),bx(.4,.7,.42,-.5,-.2,0,'#ffffff',.14,0,.5),bx(1.45,.5,.5,.3,-1,0,'#3f7fd6',.08)));
 g.add(mk(bx(9,.5,6,0,.25,-.6,'#7a5cff',.12),bx(9.3,.16,6.3,0,.5,-.6,'#ffd23f',.06)));
 return[g,(t,[a])=>{ground.position.y=0;ground.material.color.set('#4a38a8');sky.material.uniforms.a.value.set('#5b3fd6');sky.material.uniforms.b.value.set('#ff9ad0');S.fog.color.set('#ff9ad0');hemi.intensity=1.75;sun.intensity=2.9;sun.color.set('#fff0cf');
  look(lerp(-.8,.6,t/3),3.6,lerp(15.6,14.4,ez(t/1.5)),0,3.1,0);const hit=t-.95;
  [[p1,-1.55],[p2,1.55]].forEach(([p,x],i)=>{const up=!sub||hit>0;at(p,x,.55+(up?abs(sin(t*8+i))*.3:0),.6,-x*.1);p.say(abs(sin(t*10+i)));if(sub&&hit>0){p.aL.rotation.set(0,0,-2.6+sin(t*11)*.2);p.aR.rotation.set(0,0,2.6-sin(t*11)*.2)}else if(sub){(i?p.aL:p.aR).rotation.set(0,0,i?-2.3:2.3)}else{p.aL.rotation.set(0,0,-1.1);p.aR.rotation.set(0,0,1.1);p.head.rotation.z=sin(t*5+i)*.12;p.brow(-.2)}});
  if(sub){const b=hit>.06?b2:b1;at(b,0,5.05,.2,0);b.scale.setScalar(max(.001,back(t/.3))*(1-.14*sin(cl(hit/.16+.3)*PI)*(hit>-.05)));at(hand,lerp(4.5,1.1,ez(t/.85))+(hit>.2?(hit-.2)*2:0),lerp(1,3.6,ez(t/.85))-(hit>.2?(hit-.2)*2.6:0),1.5,0);hand.rotation.z=.25;burst(hit,0,4.8,.8,80);if(hit>.6)confetti(t,12,-1);lab('CRAZY STORIES',hit>0?.95:9,{c:Y,z:135})}
  else{q.forEach((b,i)=>{const w=t-.1-i*.2;at(b,(i-1)*2.05,(i==1?4.95:4.8)+sin(t*4+i)*.15,.2,sin(t*2.5+i)*.2);b.scale.setScalar(max(.001,back(w/.3))*(w>0));b.rotation.z=(1-i)*.08});if(t>1)confetti(t,12,-1);lab('COMMENT BELOW!',.75,{c:Y,z:130})}}]}
function start(scenes,statics){if(TL.length===scenes.length+1){const[g,f]=outro();scenes=[...scenes,f];statics=[...statics,g]}SC=scenes;ST=statics;ST.forEach(g=>S.add(g));window.ready=1}
let focus=[0,0,-3],sunOff=[12,26,14];const setFocus=(x,z)=>{focus=[x,0,z]};
window.draw=(si,f)=>{const s=TL[si],t=f/30,d=s.n/30;labels.length=0;focus=[0,0,-3];ST.forEach((g,i)=>g.visible=i==si);dyn.forEach(m=>{m.visible=false;if(m.reset){m.rotation.order='XYZ';m.reset()}});
 SC[si](t,s.marks,d);sun.target.position.set(...focus);sun.position.set(focus[0]+sunOff[0],sunOff[1],focus[2]+sunOff[2]);sky.position.copy(cam.position);
 // cut punch
 cam.fov*=1+.09*(1-ez(t/.22))*(si>0);cam.updateProjectionMatrix();
 R.render(S,cam);c.drawImage(R.domElement,0,0);
 for(const l of labels){const u=t-l.t0;if(u<0||(l.end&&t>=l.end))continue;c.font=l.z+'px Cap';const fit=min(1,940/c.measureText(l.s).width);txt(l.s,540,l.y||330,l.z,l.c,back(u/.22)*fit,sin(t*3)*.012-.02)}
 const g=s.g.filter(k=>k[0][1]<=t+.02).pop();if(g){const z=112;c.font=z+'px Cap';const sp=26,ws=g.map(w=>c.measureText(w[0].toUpperCase()).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(g.length-1),fit=min(1,900/tot);let x=540-tot*fit/2;const pop=lerp(.85,1,back((t-g[0][1])/.13));g.forEach((w,i)=>{const on=t>=w[1]-.02&&(t<w[2]||i==g.length-1);txt(w[0].toUpperCase(),x+ws[i]*fit/2,1330,z,on?'#ffe14a':'#ffffff',fit*pop*(on?1.06:1));x+=(ws[i]+sp)*fit})}
 return o.toDataURL('image/jpeg',.92)};


export{T,S,cam,sun,hemi,ground,sky,cl,lerp,ez,back,rnd,bx,mat,mk,grp,inst,mergeGeometries,dyn,D3,person,quad,bits,bit,burst,confetti,dust,smoke,treeG,env,fenceG,crowd,look,at,labels,lab,sign,start,setFocus,sunOff,TL,Y,G,RD,WH,PI,sin,cos,abs,min,max,floor};
