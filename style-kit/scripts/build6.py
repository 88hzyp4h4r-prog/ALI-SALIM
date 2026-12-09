import json,subprocess,os,shutil,numpy as np
B='/tmp/claude-0/s/485005228098/scratchpad/'
K=B+'kebab/'
R=json.load(open('retime.json'));IV=R['iv'];TOT=R['total']
HOOK=0.75;TAIL=0.7
def M(v):
    if v<=IV[0][0]: return v-IV[0][0]
    for a,b,c in IV:
        if v<=b: return c+(v-a)
        # between this and next
    return TOT+(v-IV[-1][1])
def Mg(v):  # position for a boundary inside a removed gap -> start of next kept interval
    for i,(a,b,c) in enumerate(IV):
        if a<=v<=b: return c+(v-a)
        if i+1<len(IV) and b<v<IV[i+1][0]: return IV[i+1][2]
    return M(v)
END_V=TOT+TAIL
# segments: (name, v_start, v_end, [(clip,src,weight,vol)...])
SEG=[("intro",IV[0][0],1.9,[("5064",0.0,1,0)]),("intro",1.9,4.3,[("5063",0.0,1,0)]),("intro",4.3,6.76,[("5061",0.0,1,0)]),
("intro",6.76,8.62,[("5062",1.0,1,0)]),("intro",8.62,11.1,[("5061",1.6,1,0)]),
("P1",11.1,15.66,[("5079",2.3,1.0,.5),("5080",8.0,1.1,.5),("5079",30.0,1.2,.5),("5079",40.2,1.26,.5)]),
("P2",15.66,19.90,[("5081",1.6,1.2,.5),("5081",14.6,1.1,.5),("5081",22.5,1.0,.5),("5081",52.6,.94,.5)]),
("P3",19.90,23.94,[("5082",8.5,1.4,.5),("5082",11.2,1.2,.5),("5082",31.0,1.44,.5)]),
("P4",23.94,29.20,[("5084",6.6,1.4,.5),("5084",10.4,1.3,.5),("5084",20.2,1.3,.5),("5084",24.0,1.26,.5)]),
("P5",29.20,33.96,[("5085",0.1,1.4,.5),("5085",19.5,1.2,.5),("5085",42.0,1.2,.5),("5085",60.4,.96,.5)]),
("P6",33.96,39.80,[("5086",2.0,1.3,.5),("5086",7.2,1.4,.5),("5086",10.4,1.4,.5),("5086",23.0,1.74,.5)]),
("tail",39.80,43.80,[("5080",17.0,1,.5),("5079",31.5,1,.5),("5085",62.0,1,.5),("5084",22.0,1,.5)]),
("end",43.80,None,[("5062",0.0,1,0)])]
cuts=[("hook",0,"5078",2.38,HOOK,.6)]
tcur=HOOK
for name,vs,ve,lst in SEG:
    t0=HOOK+Mg(vs) if name!="intro" or vs>IV[0][0] else HOOK
    t1=HOOK+(Mg(ve) if ve is not None else END_V)
    tw=sum(w for _,_,w,_ in lst)
    acc=0
    for j,(c,ss,w,vol) in enumerate(lst):
        a=t0+(t1-t0)*acc/tw; acc+=w; b=t0+(t1-t0)*acc/tw
        cuts.append((name,j,c,ss,b-a,vol,a))
# normalise to continuous frames
out=[];cum=0.0;starts=[]
for i,c in enumerate(cuts):
    name,j,clip,ss,d,vol=c[:6]
    out.append((name,j,clip,ss,d,vol))
TOTAL_T=HOOK+END_V
shutil.rmtree('seg6',ignore_errors=True);os.makedirs('seg6')
PUNCH_IDX={1,len(out)-1}
# punch on first intro cut, first P3 cut, last cut
for i,(n,j,*_) in enumerate(out):
    if n=="P3" and j==0: PUNCH_IDX.add(i)
lines=[];cum=0.0;cutstart=[]
for i,(name,j,c,ss,d,vol) in enumerate(out):
    fr=max(2,round((cum+d)*30)-round(cum*30)); dd=fr/30; cutstart.append(round(cum*30)/30); cum+=d
    pk=0.07 if i in PUNCH_IDX else 0.0
    sp="setpts=PTS/1.25," if i==0 else ""
    vf=(sp+f"fps=30,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,"
        f"scale=w='trunc(1080*(1+{pk}*pow(max(0,1-t/0.3),2))/2)*2':h=-2:eval=frame,crop=1080:1920,eq=contrast=1.06:saturation=1.12,format=yuv420p")
    af=f"aresample=44100,aformat=channel_layouts=stereo,volume={vol},apad,atrim=0:{dd}"
    n=f"seg6/s{i:02d}.mp4"
    subprocess.run(["ffmpeg","-v","error","-y","-ss",str(ss),"-t",str((dd+0.2)*(1.25 if i==0 else 1)),"-i",f"{K}IMG_{c}.MOV","-vf",vf,"-af",af,
      "-c:v","libx264","-preset","veryfast","-crf","17","-r","30","-c:a","aac","-b:a","160k","-ar","44100","-ac","2","-frames:v",str(fr),"-t",str(dd),n],check=True)
    lines.append(f"file '{n}'")
open("list6.txt","w").write("\n".join(lines))
subprocess.run(["ffmpeg","-v","error","-y","-f","concat","-safe","0","-i","list6.txt","-c","copy","base6.mp4"],check=True)
nfr=round(cum*30)
json.dump({"offset":HOOK,"nframes":nfr,"total":cum,"cuts":[(o[0],o[1],round(s,3),o[2]) for o,s in zip(out,cutstart)],"punch":sorted(PUNCH_IDX)},open('plan.json','w'))
print('cuts',len(out),'total',round(cum,2),'frames',nfr)
# --- trimmed voice (numpy) placed at HOOK
sr=44100
raw=subprocess.run(["ffmpeg","-v","error","-i",B+"kebab/voice.m4a","-f","f32le","-ac","1","-ar",str(sr),"-"],capture_output=True).stdout
v=np.frombuffer(raw,dtype=np.float32)
fade=int(0.008*sr)
vo=np.zeros(int((cum+0.5)*sr),dtype=np.float32)
pos=int(HOOK*sr)
for a,b,c in IV:
    seg=v[int(a*sr):int(b*sr)].copy()
    f=np.linspace(0,1,fade);seg[:fade]*=f;seg[-fade:]*=f[::-1]
    vo[pos:pos+len(seg)]+=seg[:len(vo)-pos];pos+=len(seg)
import wave
def wr(fn,x):
    x=np.clip(x,-1,1);st=np.stack([x,x],1)
    w=wave.open(fn,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((st*32767).astype('<i2').tobytes());w.close()
wr('vo_trim.wav',vo)
print('voice end',round(pos/sr,2))
