import json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
S=[["In 1932, Australia went to war with birds.","And the birds won."],
["More than twenty thousand emus stormed the farms of Western Australia,","and ate the wheat."],
["So the army sent three soldiers,","two machine guns,","and ten thousand bullets."],
["Easy win, right? Nope!","The emus split into small groups, and ran in every direction."],
["Next, the soldiers hid and waited for a thousand emus.","But after just twelve birds, the gun jammed!"],
["So they put a gun on a truck.","The emus outran the truck."],
["Six days and twenty-five hundred bullets later, the army went home.","They tried again, and gave up for good in December."],
["The emus? Still running around Australia today.","So, who would you bet on?"]]
SR=24000;out=[np.zeros(int(.15*SR))];pos=.15;sc=[]
for si,lines in enumerate(S):
  st=0 if si==0 else pos;words=[];marks=[]
  for l in lines:
    a,_=k.create(l,voice='am_puck',speed=1.12,lang='en-us')
    nz=np.where(np.abs(a)>.012)[0];a=a[max(0,nz[0]-300):nz[-1]+1200]
    d=len(a)/SR;ws=l.split();wt=[len(k.tokenizer.phonemize(w,'en-us'))+1+(3 if w[-1] in ',?!.' and i<len(ws)-1 else 0) for i,w in enumerate(ws)]
    c=0;marks.append(round(pos-st,3))
    for w,x in zip(ws,wt):
      words.append([w,round(pos-st+d*c/sum(wt),3),round(pos-st+d*(c+x)/sum(wt),3)]);c+=x
    out+=[a,np.zeros(int(.16*SR))];pos+=d+.16
  ex=.12 if si<7 else 1.0
  out.append(np.zeros(int(ex*SR)));pos+=ex
  sc.append(dict(start=st,marks=marks,words=words))
F=30
for i,s in enumerate(sc):
  e=sc[i+1]['start'] if i<7 else pos
  s['f0']=round(s['start']*F);s['n']=round(e*F)-s['f0']
v=np.concatenate(out);sf.write('voice.wav',v,SR)
json.dump(sc,open('tl.json','w'));print(pos,[(s['f0'],s['n'],s['marks']) for s in sc])
