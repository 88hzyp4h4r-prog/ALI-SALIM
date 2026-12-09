import subprocess,numpy as np,wave,os,shutil
A='/tmp/claude-0/s/485005228098/scratchpad/ai/';SK='/workspace/ALI-SALIM/style-kit/sfx/';sr=44100
SH=[(0,2.4,'both',1.0,1.12,.5,-.28),(2.4,5.3,'both',1.15,1.45,.15,-.05),(5.3,7.8,'maryam',1.0,1.1,.5,-.05),(7.8,9.9,'salem',1.0,1.1,.5,-.05),
(9.9,12.2,'back',1.0,1.12,.5,-.1),(12.2,18.6,'salem',1.25,1.45,.5,-.2),(18.6,20.8,'both',1.15,1.4,.15,-.05),(20.8,23.1,'maryam',1.2,1.3,.5,-.05),
(23.1,25.6,'both',1.4,1.1,.5,-.05),(25.6,34.0,'back',1.1,1.0,.5,-.1)]
shutil.rmtree('seg',ignore_errors=True);os.makedirs('seg');L=[];cum=0
for i,(s,e,p,z0,z1,ax,br) in enumerate(SH):
    fr=round(e*30)-round(s*30);D=fr/30
    fc=(f"[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,gblur=sigma=40,eq=brightness={br-.1}[bg];"
        f"[b]scale=w='trunc(1080*({z0}+({z1}-{z0})*t/{D})/2)*2':h=-2:eval=frame:flags=lanczos,eq=contrast=1.05:saturation=1.08[fg];"
        f"[bg][fg]overlay=x='(W-w)*{ax}':y='(H-h)/2':eval=frame,eq=brightness='{br}{'-0.25*t/8.4' if i==9 else ''}':eval=frame,format=yuv420p")
    n=f'seg/s{i}.mp4'
    subprocess.run(['ffmpeg','-v','error','-y','-loop','1','-framerate','30','-i',A+f'p_{p}.png','-filter_complex',fc,'-frames:v',str(fr),'-r','30','-c:v','libx264','-preset','veryfast','-crf','17',n],check=True)
    L.append(f"file '{n}'")
open('list.txt','w').write('\n'.join(L))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','list.txt','-c','copy','base.mp4'],check=True)
def load(fn):
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',fn,'-f','f32le','-ac','1','-ar',str(sr),'-'],capture_output=True).stdout,dtype=np.float32).copy()
def mk(): return np.zeros(int(34.3*sr),dtype=np.float32)
vo=mk();sf=mk()
def put(o,x,t,g=1.0,pk=0.0):
    i=int(round((t-pk)*sr));x=x*g
    if i<0:x=x[-i:];i=0
    x=x[:len(o)-i];o[i:i+len(x)]+=x
for n,t in [('l1',2.6),('l2',5.4),('l3',7.9),('l4',12.4),('l5',18.8),('l6',20.9),('l7',23.2),('l8',26.2)]:
    x=load(A+f'vo/{n}.wav');f=int(.01*sr);x[:f]*=np.linspace(0,1,f);x[-f:]*=np.linspace(1,0,f);put(vo,x,t)
S={n:load(SK+n+'.wav') for n in ['swing','stinger','shot','note']}
put(sf,S['swing'],0.15,.8,.13)
for t in (2.4,12.2,18.6):put(sf,S['swing'],t,.5,.13)
put(sf,S['stinger'],32.6,.8,2.20);put(sf,S['shot'],32.6,2.0,.09)
def wr(fn,x):
    x=np.clip(x,-1,1);w=wave.open(fn,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.stack([x,x],1)*32767).astype('<i2').tobytes());w.close()
wr('vo.wav',vo);wr('sf.wav',sf)
