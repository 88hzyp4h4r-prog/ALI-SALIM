import json, os, shutil, hashlib, sys
FD='/tmp/claude-0/s/485005228098/scratchpad/fonts/x_fontsource-tajawal-5.3.1/package/files/'
END=46.74
# (start, text with *red*)
CAPS=[(1.18,"وإنت *جاي*"),(1.92,"من سوق *الخابورة*"),(2.68,"ومخلي *شيشة شل*"),(3.60,"على *يسارك*"),
(4.32,"وقبل *دوار الحصن*"),(5.64,"بتحصل على *يمينك*"),(6.76,"مطعم *كباب يا الربع*"),(8.62,"مطعم لشاب"),
(9.76,"*عماني* متميز"),(11.10,"جربنا *بيتزا الخضار*"),(12.68,"شي *لذيذ*"),(13.54,"وخفيف *ولطيف*"),
(14.86,"ع *المعدة*"),(15.66,"وفطيرة *الجبن*"),(16.68,"والدجاج"),(17.36,"وعينكم على"),
(18.18,"اللغوصة *واللذاذة*"),(19.90,"وصاروخ *الكباب*"),(21.00,"بالصوص *الحلبي*"),(22.40,"لذيذ *وبقوة*"),
(23.94,"وصاروخ *الشاورما*"),(25.40,"بالصوص *الفرنسي*"),(26.82,"*عالمي*"),(27.58,"بدون *مجاملة*"),
(29.20,"وصحن *حمص الشاورما*"),(31.00,"ويجي معاه *الشيبس*"),(32.28,"والخبز *والثومية*"),
(33.96,"وختمناها"),(34.94,"*بالكركديه* البارد"),(36.72,"*حامض*"),(37.46,"حامض *ومنعش*"),
(38.38,"حامض ومنعش *ولذيذ*"),(39.80,"وتراه عندهم"),(40.90,"منيو *متنوع*"),(41.84,"وأسعارهم *ترضي*"),(42.70,"ترضي *الجميع*"),
(43.80,"*نصيحة* مني"),(44.80,"*لا تفوتوهم*")]
CHIPS=[(11.10,15.66,"بيتزا الخضار"),(15.66,19.90,"فطيرة الجبن والدجاج"),(19.90,23.94,"صاروخ الكباب"),
(23.94,29.20,"صاروخ الشاورما"),(29.20,33.96,"حمص الشاورما"),(33.96,39.80,"الكركديه البارد")]
PINS=[(1.92,4.32,"سوق الخابورة"),(4.32,6.76,"دوار الحصن")]
items=[]
for i,(s,t) in enumerate(CAPS):
    e=CAPS[i+1][0] if i+1<len(CAPS) else END
    h=" ".join(f'<b class="r">{w[1:-1]}</b>' if w.startswith('*') else w for w in
        [x for x in t.replace('*','* ',0).split(' ')])
    # rebuild preserving *a b* multiword red spans
    out=[];red=False
    for w in t.split(' '):
        if w.startswith('*') and w.endswith('*'): out.append(f'<b class="r">{w[1:-1]}</b>')
        elif w.startswith('*'): red=True; out.append(f'<b class="r">{w[1:]}')
        elif w.endswith('*') and red: red=False; out.append(f'{w[:-1]}</b>')
        else: out.append(w)
    h=" ".join(out)
    h=h.replace('بـ<b','بـ<b')
    items.append(dict(k='cap',s=s,e=e,h=h))
for s,e,t in CHIPS: items.append(dict(k='chip',s=s,e=e,h=t))
for s,e,t in PINS: items.append(dict(k='pin',s=s,e=e,h=t))
items.append(dict(k='title',s=6.76,e=11.10,h='كباب يالربع'))
items.append(dict(k='title',s=43.80,e=END+0.3,h='كباب يالربع'))
R=json.load(open('retime.json'));IV=R['iv'];TOT=R['total'];HOOK=json.load(open("plan.json"))["offset"]
def Mg(v):
    if v<IV[0][0]: return 0.0
    for i,(a,b,c) in enumerate(IV):
        if a<=v<=b: return c+(v-a)
        if i+1<len(IV) and b<v<IV[i+1][0]: return IV[i+1][2]
    return TOT+(v-IV[-1][1])
for it in items:
    it['s']=round(HOOK+Mg(it['s']),3); it['e']=round(HOOK+Mg(it['e']),3)
json.dump(items,open('items.json','w'),ensure_ascii=False)
HTML=f"""<!doctype html><html dir="rtl"><head><meta charset="utf-8"><style>
@font-face{{font-family:T;font-weight:900;src:url('file://{FD}tajawal-arabic-900-normal.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}}
@font-face{{font-family:T;font-weight:900;src:url('file://{FD}tajawal-latin-900-normal.woff2') format('woff2');unicode-range:U+0000-00FF}}
html,body{{margin:0;background:transparent;width:1080px;height:1920px;overflow:hidden;font-family:T,sans-serif;font-weight:900}}
.o{{position:absolute;left:0;width:1080px;text-align:center;opacity:0;will-change:transform}}
.cap{{top:1330px;font-size:96px;line-height:1.25;color:#fff;white-space:nowrap;
 -webkit-text-stroke:16px #000;paint-order:stroke fill;text-shadow:0 8px 18px rgba(0,0,0,.55);letter-spacing:0}}
.cap .r{{color:#e5171f;font-weight:900}}
.chip{{top:150px;font-size:74px;color:#fff;white-space:nowrap;-webkit-text-stroke:12px #000;paint-order:stroke fill;text-shadow:0 6px 14px rgba(0,0,0,.5)}}
.chip i{{display:block;width:230px;height:9px;background:#e5171f;margin:6px auto 0;border-radius:5px;box-shadow:0 3px 8px rgba(0,0,0,.5)}}
.pin{{top:120px;font-size:68px;color:#fff;-webkit-text-stroke:12px #000;paint-order:stroke fill;text-shadow:0 6px 14px rgba(0,0,0,.5)}}
.pin svg{{display:block;margin:0 auto 8px;filter:drop-shadow(0 6px 10px rgba(0,0,0,.5))}}
.ti{{top:800px;font-size:190px;line-height:1.1;color:#fff;white-space:nowrap;-webkit-text-stroke:22px #000;paint-order:stroke fill;text-shadow:0 12px 26px rgba(0,0,0,.55)}}
.ti .w{{display:inline-block;margin:0 22px;opacity:0}}
.ti .w.r{{color:#e5171f}}
.ti .u{{display:block;height:26px;background:#e5171f;border-radius:14px;margin:14px auto 0;width:0;box-shadow:0 6px 16px rgba(0,0,0,.5);border:5px solid #000}}
</style></head><body><div id=root></div><script>
const PIN='<svg width="150" height="190" viewBox="0 0 100 126"><path d="M50 4C26 4 8 22 8 46c0 30 42 76 42 76s42-46 42-76C92 22 74 4 50 4z" fill="#e5171f" stroke="#fff" stroke-width="6"/><circle cx="50" cy="46" r="17" fill="#fff"/><circle cx="50" cy="46" r="8" fill="#555"/></svg>';
const items={json.dumps(items,ensure_ascii=False)};
const root=document.getElementById('root');
items.forEach(it=>{{const d=document.createElement('div');d.className='o '+({{cap:'cap',chip:'chip',pin:'pin',title:'ti'}})[it.k];
 if(it.k=='cap')d.innerHTML=it.h;
 else if(it.k=='chip')d.innerHTML=it.h+'<i></i>';
 else if(it.k=='pin')d.innerHTML=PIN+it.h;
 else{{const ws=it.h.split(' ');d.innerHTML=ws.map((w,i)=>'<span class="w'+(i==ws.length-1?' r':'')+'">'+w+'</span>').join('')+'<span class="u"></span>';it.ws=[...d.querySelectorAll('.w')];it.u=d.querySelector('.u')}}
 root.appendChild(d);it.el=d;}});
const bk=p=>{{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)}};
function render(t){{let sig='';
 for(const it of items){{const on=t>=it.s&&t<it.e;
  if(!on){{it.el.style.opacity=0;continue}}
  const p=Math.min(1,(t-it.s)/0.16);const sc=0.55+0.45*bk(p);
  if(it.k=='title'){{it.el.style.opacity=1;it.el.style.transform='none';
   it.ws.forEach((w,i)=>{{const q=Math.min(1,Math.max(0,(t-it.s-i*0.14)/0.2));w.style.opacity=Math.min(1,q*2);w.style.transform=`translateY(${{(1-q)*60}}px) scale(${{0.5+0.5*bk(q)}}) rotate(${{(1-q)*-8}}deg)`;sig+=q.toFixed(3)}});
   const u=Math.min(1,Math.max(0,(t-it.s-0.3)/0.3));it.u.style.width=(u*620)+'px';it.u.style.opacity=u>0?1:0;sig+=u.toFixed(3)+it.s;continue}}
  let ty=0;if(it.k=='chip'||it.k=='pin')ty=(1-p)*-40;
  it.el.style.opacity=Math.min(1,p*2.2);
  it.el.style.transform=`translateY(${{ty}}px) scale(${{sc}})`;
  sig+=it.s+':'+p.toFixed(3)+';'}}
 return sig}}
</script></body></html>"""
open('ov.html','w').write(HTML)
print('html written')
