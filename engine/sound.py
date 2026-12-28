import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
SR=48000;TL=json.load(open('tl.json'));N=int(sum(s['n'] for s in TL)/30*SR);rng=np.random.default_rng(1)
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
B=60/126/2;ch=[[60,64,67],[57,60,64],[65,69,72],[67,71,74]];mel=[0,2,1,2,0,1,2,1]
for i in range(int(N/SR/B)):
  c=ch[i//8%4];t=i*B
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
def run(a,b,g,r=.045):
  t=a
  while t<b:put(fx,t,thud(),g*rng.uniform(.4,1));t+=rng.uniform(.6,1.4)*r
run(st[1],st[2],.12);put(fx,st[1]+.35,pop(),.3)
for i in range(3):put(fx,st[2]+.42+i*.28,thud(),.6)
for i in range(2):put(fx,mk(2,1)+.28+i*.2,clank(),.12)
for i in range(8):put(fx,mk(2,2)+.25+i*.05,thud(),.3)
put(fx,st[3]+.72,honk(.8),.13);run(mk(3,1)+.35,st[4],.12)
jam=mk(4,1)+1.7;x=mk(4,1)+.12
while x<jam:put(fx,x,noise(.07,45,300,4000),.16);x+=.085
put(fx,jam,clank(),.3);put(fx,jam+.12,boing(),.15)
run(st[5],st[6],.09,.06);t=tt(st[6]-st[5]);put(fx,st[5],np.tanh(2*np.sin(2*np.pi*(62*t+.6*np.sin(2*np.pi*6*t))))*.8,.07);put(fx,mk(5,1)+.3,honk(1.25),.12)
for i in range(4):put(fx,mk(6,1)+.2+i*.3,honk(.85+.12*i),.06)
for i,t in enumerate([.1,.5,.75]):put(fx,st[7]+t,honk(1+.15*i),.1)
put(fx,mk(7,1)+.5,pop(),.3)
env=np.convolve(np.abs(v)[::480],np.ones(25)/25,'same');env=np.interp(np.arange(N),np.arange(len(env))*480,env);duck=1-.45*np.clip(env*9,0,1)
mix=v+m*.5*duck+fx*.75*(1-.3*np.clip(env*9,0,1))
fo=int(.5*SR);mix[-fo:]*=np.linspace(1,0,fo);sf.write('mix.wav',np.tanh(mix*.95),SR)
