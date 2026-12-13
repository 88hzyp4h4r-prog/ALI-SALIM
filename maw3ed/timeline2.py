import json,subprocess,numpy as np
FPS=24; PAD=0.07; LEAD=0.03
lines=json.load(open('lines2.json'))
t=0.0; out=[]
for i,l in enumerate(lines):
    f=f"audio2/{l['id']}.mp3"
    pcm=subprocess.run(["ffmpeg","-v","error","-i",f,"-ac","1","-ar","16000","-f","s16le","-"],capture_output=True).stdout
    a=np.frombuffer(pcm,dtype=np.int16).astype(float)/32768
    dur=len(a)/16000
    # trim trailing silence for scene length
    n=int(16000/FPS); nf=int(np.ceil(len(a)/n))
    rms=np.array([np.sqrt(np.mean(a[j*n:(j+1)*n]**2)+1e-9) for j in range(nf)])
    env=np.clip(rms/ (np.percentile(rms,92)+1e-6),0,1)
    voiced=np.where(rms>0.01)[0]
    end=(voiced[-1]+1)/FPS if len(voiced) else dur
    sdur=LEAD+end+(PAD if l['id']!='s12' else 1.5)
    out.append({"id":l["id"],"cap":l["cap"],"start":round(t,3),"dur":round(sdur,3),"lead":LEAD,"env":[round(float(x),2) for x in env]})
    t+=sdur
json.dump({"fps":FPS,"total":round(t,3),"scenes":out},open('timeline2.json','w'),ensure_ascii=False)
print("total",t)
for s in out: print(s['id'],s['start'],s['dur'])
