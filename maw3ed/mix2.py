import json,subprocess
tl=json.load(open('timeline2.json')); S={s['id']:s for s in tl['scenes']}
fx=[("stinger","s01",.5,.5),("whoosh","s01",1.35,.4),("whoosh","s02",0,.35),("whoosh","s02",1.15,.35),("whoosh","s02",2.2,.35),("msg","s03",.1,.5),("msg","s03",.75,.6),("whoosh","s03",1.7,.35),
("fall","s04",.2,.6),("whoosh","s04",.3,.4),("shower","s04",1.05,.6),("drop","s05",1.5,.5),("whoosh","s05",1.5,.3),("whoosh","s05",2.6,.3),("msg","s06",.6,.4),("door","s07",0,.5),("whoosh","s07",1.55,.35),
("fridge","s08",.1,.6),("stinger","s08",.6,.4),("msg","s09",.15,.5),("msg","s09",.75,.5),("horn","s10",0,.55),("horn","s10",.7,.5),("whoosh","s11",0,.35),("heart","s11",1.05,.6),("heart","s12",0,.8),("stinger","s12",1.75,.5)]
inputs=["-stream_loop","-1","-i","sfx/music.mp3"];filt=["[0:a]atrim=0:%.2f,volume=0.09,afade=t=out:st=%.2f:d=1.5[mus]"%(tl['total'],tl['total']-1.5)];labels=["[mus]"];i=1
for s in tl['scenes']:
    inputs+=["-i",f"audio2/{s['id']}.mp3"]
    d=int((s['start']+s['lead'])*1000)
    filt.append(f"[{i}:a]adelay={d}|{d},volume=1.6[a{i}]"); labels.append(f"[a{i}]"); i+=1
for name,sc,off,vol in fx:
    inputs+=["-i",f"sfx/{name}.mp3"]
    d=int((S[sc]['start']+off)*1000)
    filt.append(f"[{i}:a]atrim=0:{min(1.2,max(.3,S[sc]['dur']-off)):.2f},afade=t=out:st=0.7:d=0.4,adelay={d}|{d},volume={vol*0.4:.2f}[a{i}]"); labels.append(f"[a{i}]"); i+=1
filt.append("".join(labels)+f"amix=inputs={i}:normalize=0:duration=longest,atrim=0:{tl['total']},alimiter=limit=0.95[out]")
subprocess.run(["ffmpeg","-v","error","-y",*inputs,"-filter_complex",";".join(filt),"-map","[out]","-ar","44100","mix2.wav"],check=True)
print("ok")
