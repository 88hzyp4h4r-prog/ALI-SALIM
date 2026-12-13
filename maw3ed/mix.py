import json,subprocess
tl=json.load(open('timeline.json')); S={s['id']:s for s in tl['scenes']}
# (sfx, scene, offset, volume)
fx=[("stinger","s01",.75,.5),("whoosh","s02",.3,.4),("msg","s03",.3,.5),("msg","s03",1.5,.6),("fall","s04",.3,.6),("whoosh","s04",1.1,.4),
("shower","s05",0,.5),("drop","s06",.2,.5),("whoosh","s07",.1,.3),("msg","s09",.6,.4),("door","s10",.2,.6),("fridge","s11",.3,.5),
("msg","s12",.3,.5),("horn","s13",.6,.45),("whoosh","s14",.2,.3),("heart","s15",.1,.7),("heart","s16",0,.8),("stinger","s16",.2,.4),("stinger","s17",.3,.5)]
inputs=[];filt=[];labels=[];i=0
for s in tl['scenes']:
    inputs+=["-i",f"audio/{s['id']}.mp3"]
    d=int((s['start']+s['lead'])*1000)
    filt.append(f"[{i}:a]adelay={d}|{d},volume=1.3,apad[a{i}]"); labels.append(f"[a{i}]"); i+=1
for name,sc,off,vol in fx:
    inputs+=["-i",f"sfx/{name}.mp3"]
    d=int((S[sc]['start']+off)*1000)
    maxd=int((S[sc]['dur']-off)*1000)
    filt.append(f"[{i}:a]atrim=0:{(S[sc]['dur']-off):.2f},adelay={d}|{d},volume={vol}[a{i}]"); labels.append(f"[a{i}]"); i+=1
total=tl['total']
filt.append("".join(labels)+f"amix=inputs={i}:normalize=0:duration=longest,atrim=0:{total},alimiter=limit=0.95[out]")
subprocess.run(["ffmpeg","-v","error","-y",*inputs,"-filter_complex",";".join(filt),"-map","[out]","-ar","44100","mix.wav"],check=True)
print("ok")
