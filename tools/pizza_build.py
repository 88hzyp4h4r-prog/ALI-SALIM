import shutil
import json, subprocess, os, sys, re
SP='/tmp/claude-0/s/139049810703/scratchpad'; RAW=SP+'/p/raw'; OUT=SP+'/p/out'; os.makedirs(OUT,exist_ok=True)
SFX='/root/.claude/plugins/synced/ddce39d8-3988-4390-833a-82a1ad851dd3_6584c367-1912-4495-9d72-cf489b99d7d1/majed-davinci/davinci-video/scripts/davinci_sfx.py'
W,H,FPS=1080,1920,30
stt=json.load(open(SP+'/p/stt.json'))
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
SC=[(0.50,'IMG_6609.MOV',0.0,1,0.9),(2.48,'IMG_6612.MOV',0.3,1,1),(4.36,'IMG_0210.MOV',0.0,1,1),
(5.48,'IMG_6602.MOV',2.1,1,1),(7.02,'IMG_6609.MOV',3.6,1,1),
(7.96,'IMG_6616.MOV',0.0,1,1),(9.14,'IMG_0217.MOV',4.0,1,1),(10.68,'IMG_0212.MOV',0.0,1,1),
(12.34,'IMG_0214.MOV',1.0,1,1),(13.92,'IMG_0214.MOV',3.5,-1,1),
(15.42,'IMG_0216.MOV',2.0,1,1),(17.18,'IMG_0217.MOV',8.0,-1,1),(19.00,'IMG_0218.MOV',7.5,1,1),(20.98,'IMG_0215.MOV',0.5,-1,1),
(22.50,'IMG_6618.MOV',0.0,1,1),(24.26,'IMG_6616.MOV',1.5,-1,1),(25.78,'IMG_6617.MOV',0.0,1,1),(27.36,'IMG_6609.MOV',0.0,-1,0.9)]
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
subprocess.run(['ffmpeg','-v','error','-y','-i',RAW+'/voice.m4a','-filter_complex',';'.join(fc),'-map','[vo]','-t',f'{TOTAL:.3f}','-ar','48000',OUT+'/voice.wav'],check=True)
# ---- 4) sfx
ev={"thud":[],"whoosh_up":[round(scenes[i]['t0']-0.12,2) for i in (1,5,10,14)],
    "tap":[round(scenes[1]['t0'],2),round(scenes[3]['t0']+0.1,2),round(scenes[13]['t0']+0.1,2)]}
json.dump(ev,open(OUT+'/events.json','w'))
subprocess.run(['python3','-I',SFX,OUT+'/events.json',OUT+'/sfx.wav',f'{TOTAL:.2f}'],check=True)
# ---- 5) captions (ASS)
W_=words
def CHK(a,b,text): return (text,W_[a]['s'],W_[b]['e'])
CH=[CHK(0,2,"هذا الحجم بخمسة"),CHK(3,4,"ريال بس؟"),CHK(5,7,"أيوه، بيتزا طويلة"),CHK(8,9,"بثلاث أنواع"),CHK(10,12,"من مطعم بيتزا"),CHK(13,15,"تقاطع في المعبيلة."),
CHK(16,17,"شوفوا طولها،"),CHK(18,19,"تكفي وتزيد،"),CHK(20,22,"ويجيك معاها صوصين."),CHK(23,24,"عجينتها خفيفة"),CHK(25,28,"وما تثقل عليك أبدًا،"),
CHK(29,30,"وطعمها لذيذ،"),CHK(31,33,"لذيذ من الآخر."),CHK(34,35,"صراحة، تنافس"),CHK(36,38,"البراندات العالمية"),CHK(39,40,"وبكل ثقة."),
CHK(41,44,"خمسة ريال على هالحجم،"),CHK(45,46,"لا تفوتوها."),CHK(47,48,"والحين تتوقعوا"),CHK(49,51,"كم شخص تكفي؟")]
def ts(t):
    t=max(0,t);h=int(t//3600);m=int(t%3600//60);s=t%60
    return f"{h}:{m:02d}:{s:05.2f}"
def rtl(txt): return '\u202b'+txt+'\u202c'
ass=["[Script Info]","ScriptType: v4.00+",f"PlayResX: {W}",f"PlayResY: {H}","WrapStyle: 2","ScaledBorderAndShadow: yes","",
"[V4+ Styles]","Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding",
"Style: Cap,Zain Black,96,&H00FFFFFF,&H00FFFFFF,&H00000000,&H78000000,0,0,0,0,100,100,0,0,1,2.5,2,2,80,80,430,1",
"Style: Tag,Noto Kufi Arabic,58,&H00FFFFFF,&H00FFFFFF,&H00221AC8,&H00221AC8,-1,0,0,0,100,100,0,0,3,14,0,8,60,60,230,1",
"Style: Hook,Noto Kufi Arabic,100,&H0036C8FF,&H0036C8FF,&H00101010,&H96000000,-1,0,0,0,100,100,0,0,1,8,3,8,60,60,300,1",
"","[Events]","Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text"]
for i,(txt0,o0,o1) in enumerate(CH):
    a=nt(o0)-0.05; b=nt(o1)+0.05
    if i+1<len(CH): b=min(b+0.25,nt(CH[i+1][1])-0.02)
    ass.append(f"Dialogue: 1,{ts(a)},{ts(b)},Cap,,0,0,0,,{{\\fad(70,50)}}{rtl(txt0)}")
# 3D motion items (rendered separately by g3d/render.mjs)
ITEMS=[dict(t0=nt(W_[11]['s']),t1=nt(W_[15]['e'])+0.15,kind='lt',l1='بيتزا تقاطع',l2='المعبيلة')]
for a0,b0,l1,l2 in [(8,9,'ثلاث أنواع','بيتزا طويلة'),(20,22,'صوصين','معاها'),(41,44,'خمسة ريال','على هالحجم')]:
    ITEMS.append(dict(t0=nt(W_[a0]['s']),t1=nt(W_[b0]['e'])+0.2,kind='tag',l1=l1,l2=l2))
ITEMS.append(dict(t0=0.05,t1=scenes[1]['t0']+0.1,kind='hook',l1='هذا الحجم بخمسة ريال؟',l2=None))
ITEMS.append(dict(t0=nt(W_[47]['s']),t1=TOTAL-0.1,kind='cta',l1='كم شخص تكفي؟',l2=None))
json.dump(dict(total=TOTAL,items=ITEMS),open(OUT+'/items.json','w'))
open(OUT+'/caps.ass','w').write('\n'.join(ass))
import numpy as np,wave
_w=wave.open('/tmp/claude-0/s/139049810703/scratchpad/sfxsrc/click.wav');_c=np.frombuffer(_w.readframes(_w.getnframes()),dtype='<i2').astype(float)
_buf=np.zeros(int((TOTAL+1)*48000))
for _t in sorted(set([it['t0'] for it in ITEMS if it['kind'] in ('lt','tag')]+[nt(W_[i]['s']) for i in (41,37,5)])):
    i=max(0,int((_t-0.03)*48000));_buf[i:i+len(_c)]+=_c
_buf=np.clip(_buf,-32000,32000).astype('<i2')
_o=wave.open(OUT+'/click_track.wav','wb');_o.setnchannels(1);_o.setsampwidth(2);_o.setframerate(48000);_o.writeframes(_buf.tobytes());_o.close()
EFF=OUT+'/effect_full.mp4'; T0=scenes[1]['t0']-0.8
subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/claude-0/s/139049810703/scratchpad/sfxsrc/effect_clip.mp4','-vf',f'tpad=start_duration={T0:.3f}:color=black,tpad=stop_duration={TOTAL:.3f}:color=black,trim=duration={TOTAL:.3f},setpts=PTS-STARTPTS','-an','-c:v','libx264','-crf','14','-pix_fmt','yuv420p','-r','30',EFF],check=True)
shutil.rmtree(OUT+'/frames',ignore_errors=True)
import shutil
shutil.rmtree(OUT+'/frames',ignore_errors=True)
subprocess.run(['node','render.mjs',OUT],cwd='/tmp/claude-0/s/139049810703/scratchpad/g3d',check=True)
# ---- 6) video
cmd=['ffmpeg','-v','error','-y']
for s in scenes: cmd+=['-ss',f"{s['src']:.3f}",'-t',f"{(s['dur']+0.1)*s['sp']:.3f}",'-i',RAW+'/'+s['clip']]
cmd+=['-i',OUT+'/voice.wav','-i',OUT+'/sfx.wav','-i','/tmp/claude-0/s/139049810703/scratchpad/sfxsrc/hook_sfx.wav','-i',EFF,'-i',OUT+'/click_track.wav','-framerate',str(FPS),'-i',OUT+'/frames/f%05d.png']
n=len(scenes);fc=[]
for i,s in enumerate(scenes):
    D=s['dur']; zexp=f"1+0.07*t/{D:.3f}" if s['z']>0 else f"1.07-0.07*t/{D:.3f}"
    fc.append(f"[{i}:v]fps={FPS},setpts=(PTS-STARTPTS)/{s['sp']},scale=w='{W}*({zexp})':h=-2:eval=frame:flags=bicubic,"
              f"crop={W}:{H},tpad=stop_mode=clone:stop_duration=2,trim=duration={D:.3f},"+
              ("eq=brightness=0.08:contrast=1.08:saturation=1.1:gamma=0.8," if s["clip"] in ("IMG_6602.MOV","IMG_6609.MOV") and s["src"]>2 else "eq=brightness=0.02:contrast=1.1:saturation=1.12:gamma=0.96,")+
              "colorbalance=rs=0.02:gs=0.0:bs=-0.03:rh=0.03:bh=-0.04,unsharp=5:5:0.6,setsar=1"+(",fade=t=in:st=0:d=0.1:color=white" if i in FLASH else "")+f"[c{i}]")
fc.append(''.join(f'[c{i}]' for i in range(n))+f"concat=n={n}:v=1:a=0,vignette=PI/5,format=gbrp[vg];[{n+3}:v]format=gbrp[ef];[vg][ef]blend=all_mode=screen:all_opacity=0.6:shortest=1,format=yuv420p,fade=t=out:st={TOTAL-0.35:.2f}:d=0.35,format=rgba[bv];[bv][{n+5}:v]overlay=format=auto,format=yuv420p,ass={OUT}/caps.ass:fontsdir=/tmp/claude-0/s/139049810703/scratchpad/zainfont/ttf[vid]")
fc.append(f"[{n}:a][{n+1}:a][{n+2}:a][{n+4}:a]amix=inputs=4:normalize=0:weights='1 1 0.9 1.1',loudnorm=I=-14:TP=-1.5:LRA=9,afade=t=out:st={TOTAL-0.3:.2f}:d=0.3[aud]")
cmd+=['-filter_complex',';'.join(fc),'-map','[vid]','-map','[aud]','-t',f'{TOTAL:.3f}','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-r',str(FPS),'-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',OUT+'/pizza.mp4']
subprocess.run(cmd,check=True)
print('done')
