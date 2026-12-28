import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
SR=48000;TL=json.load(open('tl.json'));J=json.load(open('story.json'));N=int(sum(s['n'] for s in TL)/30*SR);rng=np.random.default_rng(1)
v,sr=sf.read('voice.wav');v=np.interp(np.arange(N)/SR,np.arange(len(v))/sr,v,right=0);v*=.8/np.abs(v).max()
m=np.zeros(N);fx=np.zeros(N)
def put(b,t,a,g):
  i=int(t*SR)
  if i<0 or i>=len(b):return
  k=min(len(a),len(b)-i);b[i:i+k]+=a[:k]*g
tt=lambda d:np.arange(int(d*SR))/SR
f=lambda n:440*2**((n-69)/12)
def pluck(n,d=.35):t=tt(d);return(np.sin(2*np.pi*f(n)*t)+.4*np.sin(4*np.pi*f(n)*t)+.15*np.sin(8*np.pi*f(n)*t))*np.exp(-t*11)*np.minimum(1,t/.004)
def bass(n):t=tt(.3);return np.tanh(2*np.sin(2*np.pi*f(n)*t))*np.exp(-t*8)
def kick():t=tt(.22);return np.sin(2*np.pi*(48*t+7*(1-np.exp(-t*30))/1.0))*np.exp(-t*17)
def flt(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def noise(d,k,lo=1500,hi=9000):t=tt(d);return flt(rng.normal(size=len(t)),lo,hi)*np.exp(-t*k)
hat=noise(.05,90,7000,16000);sn=noise(.15,28,900,7000)
K=J.get('key',0);B=60/J.get('bpm',126)/2;ch=[[60,64,67],[57,60,64],[65,69,72],[67,71,74]];mel=[0,2,1,2,0,1,2,1]
for i in range(int(N/SR/B)):
  c=[q+K for q in ch[i//8%4]];t=i*B
  put(m,t,pluck(c[mel[i%8]]+12),.16)
  if i%4==2:[put(m,t,pluck(n,.2),.07) for n in c]
  if i%2==0:put(m,t,bass(c[0]-24+(7 if i%8==6 else 0)),.16)
  if i%4==0:put(m,t,kick(),.5)
  if i%4==2:put(m,t,sn,.18)
  put(m,t,hat,.1)
def honk(p=1):t=tt(.42);w=2*np.pi*np.cumsum(p*(190+50*np.sin(np.pi*t/.42)))/SR;return np.tanh(3*np.sin(w)+1.5*np.sin(2.01*w))*np.sin(np.pi*t/.42)**.5
def boing():t=tt(.45);return np.sin(2*np.pi*np.cumsum(180+260*t+60*np.sin(2*np.pi*14*t))/SR)*np.exp(-t*7)
def whoosh():t=tt(.35);return flt(rng.normal(size=len(t)),500,5000)*np.sin(np.pi*t/.35)**2
def thud():t=tt(.2);return np.sin(2*np.pi*(70*t+3*(1-np.exp(-t*40))))*np.exp(-t*20)+.3*noise(.2,40,200,2000)
def pop():t=tt(.09);return np.sin(2*np.pi*(500*t+2500*t*t))*np.exp(-t*35)
def clank():t=tt(.4);return sum(np.sin(2*np.pi*q*t) for q in(620,1370,2210,3100))*np.exp(-t*14)/2
st=[s['f0']/30 for s in TL];mk=lambda s,i:st[s]+TL[s]['marks'][i]
for x in st[1:]:put(fx,x-.17,whoosh(),.16)
put(fx,2.3,honk(),.13);put(fx,mk(0,1)+.1,boing(),.22);put(fx,mk(0,1)+.42,thud(),.6)
def bark():t=tt(.16);w=2*np.pi*np.cumsum(420-900*t+200*np.exp(-t*60))/SR;return(np.tanh(3*np.sin(w))+.5*noise(.16,18,500,4000))*np.sin(np.pi*t/.16)**.6
def ding():t=tt(.9);return sum(np.sin(2*np.pi*q*t)*g for q,g in((1568,1),(2093,.7),(3136,.4)))*np.exp(-t*6)/2
def buzz():t=tt(.5);return np.tanh(4*np.sin(2*np.pi*140*t))*np.minimum(1,(.5-t)*20)*.6
def cheer():t=tt(1.6);return flt(rng.normal(size=len(t)),500,3500)*np.sin(np.pi*t/1.6)**.7
def snore():t=tt(.8);return np.tanh(3*np.sin(2*np.pi*(70+20*t)*t))*np.sin(np.pi*t/.8)**2*(.6+.4*np.sin(2*np.pi*24*t))
def splash():t=tt(.7);return flt(rng.normal(size=len(t)),400,6000)*np.exp(-t*6)
def boom():t=tt(1.3);return np.tanh(2*np.sin(2*np.pi*(38*t+6*(1-np.exp(-t*12))))*np.exp(-t*3.5)+1.2*flt(rng.normal(size=len(t)),60,900)*np.exp(-t*5))
def crunch():return noise(.12,30,800,6000)+.6*noise(.12,60,2000,9000)
def engine(d=2):t=tt(d);return np.tanh(2*np.sin(2*np.pi*(62*t+.6*np.sin(2*np.pi*6*t))))*.8
def meow():t=tt(.55);w=2*np.pi*np.cumsum(600+350*np.sin(np.pi*t/.55))/SR;return(np.sin(w)+.5*np.sin(2*w)+.3*np.sin(3*w))*np.sin(np.pi*t/.55)
def growl():t=tt(.8);return np.tanh(3*np.sin(2*np.pi*85*t+3*np.sin(2*np.pi*31*t)))*np.sin(np.pi*t/.8)
st=[x['f0']/30 for x in TL]
for x in st[1:]:put(fx,x-.17,whoosh(),.16)
# fx entry: [mark index, offset, sound, gain, repeat, gap]; sound "steps" uses repeat as seconds
for i,sc in enumerate(J['scenes']):
  for e in sc.get('fx',[]):
    m0,off,k,g,n,gap=(e+[1,.2])[:6] if len(e)<6 else e
    t0=st[i]+TL[i]['marks'][m0]+off
    if k=='steps':
      t=t0
      while t<t0+n:put(fx,t,thud(),g*rng.uniform(.5,1));t+=gap*rng.uniform(.7,1.3)
    elif k=='engine':put(fx,t0,engine(n),g)
    else:
      for j in range(int(n)):put(fx,t0+j*gap,globals()[k](),g)
env=np.convolve(np.abs(v)[::480],np.ones(25)/25,'same');env=np.interp(np.arange(N),np.arange(len(env))*480,env);duck=1-.45*np.clip(env*9,0,1)
mix=v+m*.5*duck+fx*.75*(1-.3*np.clip(env*9,0,1))
fo=int(.5*SR);mix[-fo:]*=np.linspace(1,0,fo);sf.write('mix.wav',np.tanh(mix*.95),SR)
