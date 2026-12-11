import json, os, shutil, hashlib, sys
FD='/tmp/claude-0/s/485005228098/scratchpad/fonts/x_fontsource-tajawal-5.3.1/package/files/'
END=None
CAPS=[(1.66,"طاح عليّ *هالصاروخين*"),(2.92,"*بالسيارة*"),(3.54,"وبعد ما *أكلتهم*"),(5.32,"ما قدرت *أسكت*"),
(6.54,"هذا مطعم *كباب يالربع*"),(8.58,"لشاب *عماني*"),(9.68,"وجربت *كم منتج* منهم"),
(11.96,"*صاروخ الكباب*"),(12.96,"بالصوص *الحلبي*"),(14.34,"طعم *ما يتنسي*"),
(16.08,"*صاروخ الشاورما*"),(17.26,"بالصوص *الفرنسي*"),(18.74,"بدون *مجاملة*"),(19.96,"*عالمي*"),
(21.26,"وبيتزا *الخضار*"),(22.44,"*خفيفة*"),(23.22,"ولذيذة *عالمعدة*"),
(24.70,"وفطيرة *الجبن والدجاج*"),(27.18,"*حلوة*"),(27.60,"وتستاهل *التجربة*"),
(29.26,"صحن *حمص الشاورما*"),(30.72,"ويجي معه *الشيبس*"),(31.90,"والخبز *والثومية*"),
(33.56,"وختمتها *بكركديه*"),(35.24,"*بارد*"),(36.40,"حامض *ومنعش*"),
(40.74,"ومن سوق *الخابورة*"),(41.88,"قبل *دوار الحصن*"),(42.98,"على *يمينك*"),
(43.86,"*أرسلها* لربيعك"),(45.28,"اللي كل يوم *يسألك*"),(46.42,"وين *نتعشى؟*")]
CHIPS=[(11.8,16.0,"صاروخ الكباب"),(16.0,21.15,"صاروخ الشاورما"),(21.15,24.6,"بيتزا الخضار"),
(24.6,29.1,"فطيرة الجبن والدجاج"),(29.1,33.4,"حمص الشاورما"),(33.4,37.7,"الكركديه البارد")]
PINS=[(40.74,41.88,"سوق الخابورة"),(41.88,43.7,"دوار الحصن")]
items=[]
for i,(s,t) in enumerate(CAPS):
    e=CAPS[i+1][0] if i+1<len(CAPS) else 9999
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
items.append(dict(k='title',s=6.54,e=11.8,h='كباب يالربع'))
items.append(dict(k='title',s=43.86,e=9999,h='كباب يالربع'))
R=json.load(open('retime.json'));IV=R['iv'];TOT=R['total'];HOOK=json.load(open("plan.json"))["offset"]
def Mg(v):
    if v<IV[0][0]: return 0.0
    for i,(a,b,c) in enumerate(IV):
        if a<=v<=b: return c+(v-a)
        if i+1<len(IV) and b<v<IV[i+1][0]: return IV[i+1][2]
    return TOT+(v-IV[-1][1])
for it in items:
    it['s']=round(HOOK+Mg(it['s']),3); it['e']=round(HOOK+(Mg(it['e']) if it['e']<9000 else TOT+0.7+0.3),3)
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
