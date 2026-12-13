import json,subprocess
tl=json.load(open('timeline3.json')); S={s['id']:s for s in tl['scenes']}
fx=[("whoosh","p02",1.8,.35),("heart","p01",.2,.6),("whoosh","p03",1.9,.35),("stinger","p03",.1,.3),("whoosh","p04",1.5,.35),("heart","p04",1.5,.5),("stinger","p05",.9,.4),("stinger","p06",0,.5),("msg","p07",2.3,.4),("whoosh","p08",0,.3),("fridge","p09",.1,.4),("msg","p10",1.7,.5)]
inputs=["-stream_loop","-1","-i","sfx/music.mp3"];filt=["[0:a]atrim=0:%.2f,volume=0.09,afade=t=out:st=%.2f:d=1.5[mus]"%(tl['total'],tl['total']-1.5)];labels=["[mus]"];i=1
for s in tl['scenes']:
    inputs+=["-i",f"audio3/{s['id']}.mp3"]
    d=int((s['start']+s['lead'])*1000)
    filt.append(f"[{i}:a]adelay={d}|{d},volume=1.6[a{i}]"); labels.append(f"[a{i}]"); i+=1
for name,sc,off,vol in fx:
    inputs+=["-i",f"sfx/{name}.mp3"]
    d=int((S[sc]['start']+off)*1000)
    filt.append(f"[{i}:a]atrim=0:{min(1.2,max(.3,S[sc]['dur']-off)):.2f},afade=t=out:st=0.7:d=0.4,adelay={d}|{d},volume={vol*0.4:.2f}[a{i}]"); labels.append(f"[a{i}]"); i+=1
filt.append("".join(labels)+f"amix=inputs={i}:normalize=0:duration=longest,atrim=0:{tl['total']},alimiter=limit=0.95[out]")
subprocess.run(["ffmpeg","-v","error","-y",*inputs,"-filter_complex",";".join(filt),"-map","[out]","-ar","44100","mix3.wav"],check=True)
print("ok")
