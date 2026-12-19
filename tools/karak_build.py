import json, subprocess, os, sys, re
SP='/tmp/claude-0/s/139049810703/scratchpad'; RAW=SP+'/k/raw'; OUT=SP+'/k/out2'; os.makedirs(OUT,exist_ok=True)
SFX='/root/.claude/plugins/synced/ddce39d8-3988-4390-833a-82a1ad851dd3_6584c367-1912-4495-9d72-cf489b99d7d1/majed-davinci/davinci-video/scripts/davinci_sfx.py'
W,H,FPS=1080,1920,30
stt=json.load(open(SP+'/k/stt2.json'))
words=[dict(t=w['text'].replace('\u202b','').replace('\u202c','').strip(),s=w['start'],e=w['end']) for w in stt['words'] if w['type']=='word']
# ---- 1) keep intervals (silence cut)
PAD=0.07
iv=[]
for w in words:
    s,e=w['s']-PAD,w['e']+PAD
    if iv and s<=iv[-1][1]: iv[-1][1]=max(iv[-1][1],e)
    else: iv.append([s,e])
iv[0][0]=max(0,iv[0][0]-0.05)
cum=[];acc=0
for s,e in iv: cum.append(acc); acc+=e-s
VOICE_LEN=acc
def nt(t):
    for (s,e),c in zip(iv,cum):
        if t<=e: return c+max(0,t-s)
    return VOICE_LEN
TAIL=0.8; TOTAL=VOICE_LEN+TAIL
# ---- 2) scenes: (old start time of first word, clip, src_in, zoom_dir)
SC=[(1.14,'IMG_9980.MOV',0.0,1,0.72),(3.02,'IMG_9981.MOV',0.2,1,1),(4.80,'IMG_9980.MOV',0.3,-1,0.9),
(5.78,'IMG_9991.MOV',11.0,1,1),
(7.64,'IMG_9975.MOV',2.2,1,1),(9.40,'IMG_9976.MOV',1.2,-1,1),
(10.74,'IMG_9989.MOV',2.9,1,1),(11.46,'IMG_9990.MOV',0.3,1,1),(12.52,'IMG_9991.MOV',3.6,1,1),(13.66,'IMG_9991.MOV',9.8,-1,1),
(15.36,'IMG_9983.MOV',0.2,1,1),(16.12,'IMG_9984.MOV',4.2,1,1),(17.04,'IMG_9985.MOV',3.0,1,1),(18.18,'IMG_9985.MOV',12.0,-1,1),(19.38,'IMG_9986.MOV',2.6,1,1),
(21.04,'IMG_9981.MOV',0.0,-1,0.9),(22.86,'IMG_9980.MOV',0.0,1,0.9),(24.68,'IMG_9981.MOV',0.4,1,0.8),(26.04,'IMG_9980.MOV',0.2,-1,0.9),
(27.38,'IMG_9987.MOV',24.0,-1,1),(28.48,'IMG_9988.MOV',8.0,1,1),(29.86,'IMG_9991.MOV',3.6,-1,1),
(31.16,'IMG_9981.MOV',0.0,-1,0.9),(33.24,'IMG_9980.MOV',0.0,-1,0.65)]
FLASH=()
starts=[0.0]+[nt(s)-0.04 for s,*_ in SC[1:]]
ends=starts[1:]+[TOTAL]
scenes=[dict(clip=c,src=si,z=z,sp=sp,t0=a,dur=b-a) for (s,c,si,z,sp),a,b in zip(SC,starts,ends)]
json.dump(dict(total=TOTAL,scenes=scenes,iv=iv),open(OUT+'/plan.json','w'),indent=1)
print('voice',round(VOICE_LEN,2),'total',round(TOTAL,2))
for s in scenes: print(s['clip'],round(s['t0'],2),round(s['dur'],2))
# ---- 3) voice
fc=[];lab=''
for i,(s,e) in enumerate(iv):
    fc.append(f"[0:a]atrim={s:.3f}:{e:.3f},asetpts=PTS-STARTPTS,afade=t=in:d=0.006,afade=t=out:st={e-s-0.006:.3f}:d=0.006[v{i}]"); lab+=f'[v{i}]'
fc.append(lab+f"concat=n={len(iv)}:v=0:a=1,adeclip,volume=-3dB,highpass=f=80,afftdn=nr=18:nf=-38,equalizer=f=220:t=q:w=1.2:g=-2,equalizer=f=3200:t=q:w=1:g=2.5,acompressor=threshold=-20dB:ratio=3:attack=5:release=90:makeup=4,alimiter=limit=0.9,apad=pad_dur=2[vo]")
subprocess.run(['ffmpeg','-v','error','-y','-i',RAW+'/voice2.m4a','-filter_complex',';'.join(fc),'-map','[vo]','-t',f'{TOTAL:.3f}','-ar','48000',OUT+'/voice.wav'],check=True)
# ---- 4) sfx
ev={"thud":[],"whoosh_up":[round(scenes[i]['t0']-0.12,2) for i in (4,6,10,19)],
    "tap":[round(scenes[1]['t0'],2),round(scenes[15]['t0']+0.1,2),round(scenes[22]['t0']+0.1,2)]}
json.dump(ev,open(OUT+'/events.json','w'))
subprocess.run(['python3','-I',SFX,OUT+'/events.json',OUT+'/sfx.wav',f'{TOTAL:.2f}'],check=True)
# ---- 5) captions (ASS)
W_=words
def CHK(a,b,text): return (text,W_[a]['s'],W_[b]['e'])
CH=[CHK(0,2,"وصبّي لي يا"),CHK(3,5,"أم زعفر الدلة،"),CHK(6,8,"أيوه، كاتبين شعر"),CHK(9,11,"على كوب الكرك،"),CHK(12,15,"فقلت لازم أجرب أكلهم،"),
CHK(16,19,"وهذا من كرك مضبوط"),CHK(20,21,"فرع المعبيلة."),CHK(22,24,"جربت زنجر عربي"),CHK(25,26,"حشوته مليانة"),CHK(27,31,"وطعمه لذيذ من أول لقمة."),
CHK(32,34,"وبعد جربت المطافي،"),CHK(35,38,"شوفوا الحجم وترا يشبع"),CHK(39,40,"وطعمه لذيذ."),CHK(41,44,"وآخر شي الكرك نفسه"),CHK(45,46,"موزون ولذيذ."),
CHK(47,49,"والحين فهمت ليش"),CHK(50,52,"كاتبين عليه شعر،"),CHK(53,56,"وعندهم المنيو كبير ومتنوع."),CHK(57,59,"والحين أرسل المقطع"),CHK(60,64,"لربيعك اللي مدمن كرك.")]
def ts(t):
    t=max(0,t);h=int(t//3600);m=int(t%3600//60);s=t%60
    return f"{h}:{m:02d}:{s:05.2f}"
def rtl(txt): return '\u202b'+txt+'\u202c'
ass=["[Script Info]","ScriptType: v4.00+",f"PlayResX: {W}",f"PlayResY: {H}","WrapStyle: 2","ScaledBorderAndShadow: yes","",
"[V4+ Styles]","Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding",
"Style: Cap,Zain,80,&H00FFFFFF,&H00FFFFFF,&H00000000,&H78000000,-1,0,0,0,100,100,0,0,1,2.5,2,2,80,80,430,1",
"Style: Tag,Noto Kufi Arabic,58,&H00FFFFFF,&H00FFFFFF,&H00221AC8,&H00221AC8,-1,0,0,0,100,100,0,0,3,14,0,8,60,60,230,1",
"Style: Hook,Noto Kufi Arabic,100,&H0036C8FF,&H0036C8FF,&H00101010,&H96000000,-1,0,0,0,100,100,0,0,1,8,3,8,60,60,300,1",
"","[Events]","Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text"]
for i,(txt0,o0,o1) in enumerate(CH):
    a=nt(o0)-0.05; b=nt(o1)+0.05
    if i+1<len(CH): b=min(b+0.25,nt(CH[i+1][1])-0.02)
    ass.append(f"Dialogue: 1,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\fad(70,50)}}{rtl(txt0)}")
# 3D motion items (rendered separately by g3d/render.mjs)
ITEMS=[]
open(OUT+'/caps.ass','w').write('\n'.join(ass))
import numpy as np,wave
_w=wave.open('/tmp/claude-0/s/139049810703/scratchpad/sfxsrc/click.wav');_c=np.frombuffer(_w.readframes(_w.getnframes()),dtype='<i2').astype(float)
_buf=np.zeros(int((TOTAL+1)*48000))
for _t in sorted(set([nt(W_[i]['s']) for i in (18,23,34,43,45,54,64)])):
    i=max(0,int((_t-0.03)*48000));_buf[i:i+len(_c)]+=_c
_buf=np.clip(_buf,-32000,32000).astype('<i2')
_o=wave.open(OUT+'/click_track.wav','wb');_o.setnchannels(1);_o.setsampwidth(2);_o.setframerate(48000);_o.writeframes(_buf.tobytes());_o.close()
EFF=OUT+'/effect_full.mp4'; T0=scenes[1]['t0']-0.8
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/claude-0/s/139049810703/scratchpad/sfxsrc/effect_clip.mp4','-vf',f'tpad=start_duration={T0:.3f}:color=black,tpad=stop_duration={TOTAL:.3f}:color=black,trim=duration={TOTAL:.3f},setpts=PTS-STARTPTS','-an','-c:v','libx264','-crf','14','-pix_fmt','yuv420p','-r','30',EFF],check=True)
import os,shutil
shutil.rmtree(OUT+'/frames',ignore_errors=True)
# ---- 6) video
cmd=['ffmpeg','-v','error','-y']
for s in scenes: cmd+=['-ss',f"{s['src']:.3f}",'-t',f"{(s['dur']+0.1)*s['sp']:.3f}",'-i',RAW+'/'+s['clip']]
cmd+=['-i',OUT+'/voice.wav','-i',OUT+'/sfx.wav','-i','/tmp/claude-0/s/139049810703/scratchpad/sfxsrc/hook_sfx.wav','-i',EFF,'-i',OUT+'/click_track.wav']
n=len(scenes);fc=[]
for i,s in enumerate(scenes):
    D=s['dur']; zexp=f"1+0.07*t/{D:.3f}" if s['z']>0 else f"1.07-0.07*t/{D:.3f}"
    fc.append(f"[{i}:v]fps={FPS},setpts=(PTS-STARTPTS)/{s['sp']},scale=w='{W}*({zexp})':h=-2:eval=frame:flags=bicubic,"
              f"crop={W}:{H},tpad=stop_mode=clone:stop_duration=2,trim=duration={D:.3f},"
              "eq=brightness=0.05:contrast=1.1:saturation=1.12:gamma=0.92,"
              "colorbalance=rs=0.02:gs=0.0:bs=-0.03:rh=0.03:bh=-0.04,unsharp=5:5:0.6,setsar=1"+(",fade=t=in:st=0:d=0.1:color=white" if i in FLASH else "")+f"[c{i}]")
fc.append(''.join(f'[c{i}]' for i in range(n))+f"concat=n={n}:v=1:a=0,vignette=PI/5,format=gbrp[vg];[{n+3}:v]format=gbrp[ef];[vg][ef]blend=all_mode=screen:all_opacity=0.6:shortest=1,format=yuv420p,fade=t=out:st={TOTAL-0.35:.2f}:d=0.35,ass={OUT}/caps.ass:fontsdir=/tmp/claude-0/s/139049810703/scratchpad/zainfont/ttf[vid]")
fc.append(f"[{n}:a][{n+1}:a][{n+2}:a][{n+4}:a]amix=inputs=4:normalize=0:weights='1 1 0.9 1.1',loudnorm=I=-14:TP=-1.5:LRA=9,afade=t=out:st={TOTAL-0.3:.2f}:d=0.3[aud]")
cmd+=['-filter_complex',';'.join(fc),'-map','[vid]','-map','[aud]','-t',f'{TOTAL:.3f}','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r',str(FPS),'-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',OUT+'/karak.mp4']
subprocess.run(cmd,check=True)
print('done')
