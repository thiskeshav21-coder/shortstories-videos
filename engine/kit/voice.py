import json,re,numpy as np,soundfile as sf
from kokoro_onnx import Kokoro
k=Kokoro('kokoro.onnx','voices.bin')
J=json.load(open('story.json'));S=[x['say'] for x in J['scenes']]
SR=24000;out=[np.zeros(int(.15*SR))];pos=.15;sc=[]
for si,lines in enumerate(S):
  st=0 if si==0 else pos;words=[];marks=[]
  for l in lines:
    sp=l
    for x,y in J.get('pronounce',{}).items():sp=sp.replace(x,y)
    a,_=k.create(sp,voice=J.get('voice','am_puck'),speed=1.12,lang='en-us')
    nz=np.where(np.abs(a)>.012)[0];a=a[max(0,nz[0]-300):nz[-1]+1200]
    d=len(a)/SR;ws=l.split();wt=[len(k.tokenizer.phonemize(w,'en-us'))+1+(3 if w[-1] in ',?!.' and i<len(ws)-1 else 0) for i,w in enumerate(ws)]
    c=0;marks.append(round(pos-st,3))
    for w,x in zip(ws,wt):
      words.append([w,round(pos-st+d*c/sum(wt),3),round(pos-st+d*(c+x)/sum(wt),3)]);c+=x
    out+=[a,np.zeros(int(.16*SR))];pos+=d+.16
  ex=1.0 if si==len(S)-1 else .3 if J.get('outro') and si==len(S)-2 else .12
  out.append(np.zeros(int(ex*SR)));pos+=ex
  sc.append(dict(start=st,marks=marks,words=words))
F=30
for i,s in enumerate(sc):
  e=sc[i+1]['start'] if i<len(sc)-1 else pos
  s['f0']=round(s['start']*F);s['n']=round(e*F)-s['f0']
v=np.concatenate(out);sf.write('voice.wav',v,SR)
json.dump(sc,open('tl.json','w'));print(pos,[(s['f0'],s['n'],s['marks']) for s in sc])
