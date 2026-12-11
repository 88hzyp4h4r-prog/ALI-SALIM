import json,subprocess,numpy as np,wave
sr=44100;R='/tmp/claude-0/s/485005228098/scratchpad/ref/ev/'
def load(fn):
    raw=subprocess.run(["ffmpeg","-v","error","-i",fn,"-f","f32le","-ac","1","-ar",str(sr),"-"],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32).copy()
L={n:load(R+n+'.wav') for n in ['swing','cartoon','note','reverse','shot','stinger','click']}
P=json.load(open('plan.json'));items=json.load(open('items.json'));RT=json.load(open('retime.json'))
IV=RT['iv'];TOT=RT['total'];HOOK=P["offset"]
def Mg(v):
    for i,(a,b,c) in enumerate(IV):
        if a<=v<=b: return c+(v-a)
        if i+1<len(IV) and b<v<IV[i+1][0]: return IV[i+1][2]
    return TOT+(v-IV[-1][1])
out=np.zeros(int((P['total']+0.6)*sr),dtype=np.float32)
def put(x,t,g=1.0,peak=0.0):
    t=t-peak;i=int(round(t*sr));x=x*g
    if i<0: x=x[-i:];i=0
    x=x[:len(out)-i];out[i:i+len(x)]+=x
# HOOK: reverse riser (peak lands at 0.55 = the fall) + single note
rv=L['reverse'][int(0.35*sr):].copy();put(rv,0.0,5.0)
nt=L['note'][:int(0.8*sr)].copy();nt*=np.linspace(1,0,len(nt))**1.5;put(nt,0.55,0.6,peak=0.04)
# swing on the 3 punch cuts (peak 0.13 into file) + intro title
cuts=P['cuts']
for i in P['punch']: put(L['swing'],cuts[i][2],0.9,peak=0.13)
for it in items:
    if it['k']=='pin': put(L['cartoon'],it['s'],0.8,peak=0.13)
    if it['k']=='title':
        if it['s']<20: put(L['swing'],it['s'],0.9,peak=0.13)
        else:
            # END CARD: stinger riser hits on the closing title + shot
            put(L['stinger'],it['s'],0.8,peak=2.20);put(L['shot'],it['s'],2.0,peak=0.09)
# mouse clicks on every word of product names + descriptors (original word start times)
W=[(w['start'],w['text']) for w in json.load(open('../v2/stt2.json'))['words'] if w['type']=='word']
T=[7.40, 11.96, 13.52, 16.08, 17.86, 21.26, 22.44, 24.70, 27.18, 29.26, 35.24, 36.40, 37.10]
ck=[]
for t in T:
    w=min(W,key=lambda x:abs(x[0]-t));assert abs(w[0]-t)<0.04,(t,w)
    ck.append((HOOK+Mg(w[0]),w[1]))
for tt,_ in ck: put(L['click'],tt,0.9,peak=0.05)
pk=np.abs(out).max();print('clicks',len(ck),'peak',round(float(pk),2))
out=out/max(1.0,pk)*0.95
x=np.clip(out,-1,1);s2=np.stack([x,x],1)
w=wave.open('sfx_track6.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((s2*32767).astype('<i2').tobytes());w.close()
json.dump(ck,open('clicks.json','w'),ensure_ascii=False)
print([f"{a:.2f}:{b}" for a,b in ck[:8]])
