import sys,json,base64,subprocess,os,threading,http.server,functools,time
from playwright.sync_api import sync_playwright
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
TL=json.load(open('tl.json'))
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
  g=b.new_page();g.on('console',lambda m:print('C',m.text) if m.type=='error' else 0);g.on('pageerror',lambda e:print('E',e))
  g.goto(f'http://127.0.0.1:{srv.server_port}/index.html');g.wait_for_function('window.ready',timeout=60000)
  if sys.argv[1]=='still':
    for a in sys.argv[2:]:
      s,t=a.split(':');t0=time.time();d=g.evaluate(f'draw({s},{int(float(t)*30)})');open(f'st_{s}_{t}.jpg','wb').write(base64.b64decode(d[23:]));print(a,round(time.time()-t0,2))
  else:
    for s in map(int,sys.argv[2:]):
      t0=time.time();ff=subprocess.Popen(f'ffmpeg -y -loglevel error -f image2pipe -c:v mjpeg -framerate 30 -i - -vf format=yuv420p -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p tmp{s}.mp4',shell=True,stdin=subprocess.PIPE)
      for f in range(TL[s]['n']):ff.stdin.write(base64.b64decode(g.evaluate(f'draw({s},{f})')[23:]))
      ff.stdin.close()
      if ff.wait()==0:os.rename(f'tmp{s}.mp4',f's{s}.mp4')
      print(s,round(time.time()-t0),flush=True)
