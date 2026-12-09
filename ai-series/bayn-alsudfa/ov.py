import json
FD='/workspace/ALI-SALIM/style-kit/fonts/'
TOTAL=34.0
# (start,end,kind,speaker,text)
CAP=[(2.6,5.2,'سالم',"تفضلي، أعتقد هذا *طاح* من عندش."),
(5.4,7.7,'مريم',"أوه، *شكراً*، ما انتبهت له."),
(7.9,9.9,'سالم',"العفو، *انتبهي* لنفسش."),
(12.4,14.8,'سالم',"غريبة... أول مرة *أشوفها*"),
(14.9,18.2,'سالم',"بس ما أدري ليش الموقف *علق* في بالي."),
(18.8,20.7,'سالم',"شكلي صرت *أشوفش* كثير هالأيام!"),
(20.9,23.0,'مريم',"يمكن *الصدفة* تحاول تقول لنا شيء."),
(23.2,25.6,'سالم',"أو يمكن هذي *بداية* سالفة طويلة."),
(26.2,28.7,'',"لكن سالم ما كان *يعرف*..."),
(28.9,32.4,'',"إن هالصدفة بتكون بداية قصة *مليانة مشاكل*...")]
LAB=[(2.4,5.3,"المشهد ١ · خارج مقهى عماني"),(12.2,18.6,"المشهد ٢ · داخل السيارة"),(18.6,25.8,"بعد عدة أيام · في المقهى")]
items=[]
for s,e,sp,t in CAP: items.append(dict(k='cap',s=s,e=e,sp=sp,t=t))
for s,e,t in LAB: items.append(dict(k='lab',s=s,e=e,t=t))
items.append(dict(k='title',s=0.15,e=2.4,t="بين الصدفة والنصيب",sub="الجزء الأول · الصدفة"))
items.append(dict(k='end',s=32.6,e=TOTAL,t="يتبع…"))
json.dump(items,open('items.json','w'),ensure_ascii=False)
html=f'''<!doctype html><meta charset=utf-8><style>
@font-face{{font-family:T;font-weight:900;src:url('file://{FD}tajawal-arabic-900-normal.woff2') format('woff2');unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}}
@font-face{{font-family:T;font-weight:900;src:url('file://{FD}tajawal-latin-900-normal.woff2') format('woff2');unicode-range:U+0000-00FF}}
html,body{{margin:0;background:transparent;width:1080px;height:1920px;overflow:hidden;font-family:T;font-weight:900;direction:rtl}}
.it{{position:absolute;left:0;width:1080px;text-align:center;opacity:0}}
.cap{{top:1330px;font-size:84px;line-height:1.35;color:#fff;-webkit-text-stroke:16px #000;paint-order:stroke fill;text-shadow:0 8px 20px rgba(0,0,0,.55);padding:0 50px;box-sizing:border-box}}
.cap .r{{color:#e5171f}}
.sp{{display:inline-block;font-size:46px;color:#e5171f;background:#fff;border-radius:40px;padding:2px 34px 8px;margin-bottom:16px;-webkit-text-stroke:0;box-shadow:0 6px 16px rgba(0,0,0,.45)}}
.lab{{top:150px}}
.lab span{{display:inline-block;font-size:54px;color:#fff;background:rgba(0,0,0,.55);border-bottom:8px solid #e5171f;border-radius:14px;padding:10px 40px 16px}}
.title{{top:760px}}.title b{{display:block;font-size:150px;line-height:1.15;color:#fff;-webkit-text-stroke:20px #000;paint-order:stroke fill;text-shadow:0 12px 26px rgba(0,0,0,.6)}}
.title .u{{display:block;height:24px;background:#e5171f;border-radius:14px;margin:12px auto 0;box-shadow:0 6px 16px rgba(0,0,0,.5);border:5px solid #000}}
.title i{{display:block;font-style:normal;font-size:62px;color:#fff;margin-top:34px;-webkit-text-stroke:12px #000;paint-order:stroke fill}}
.end{{top:820px;font-size:200px;color:#fff;-webkit-text-stroke:24px #000;paint-order:stroke fill;text-shadow:0 12px 26px rgba(0,0,0,.6)}}
</style><div id=r></div><script>
const IT={json.dumps(items,ensure_ascii=False)};
const bk=p=>{{const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)}};
const r=document.getElementById('r');const els=IT.map(it=>{{const d=document.createElement('div');d.className='it '+it.k;
 if(it.k=='cap'){{d.innerHTML=(it.sp?'<div class=sp>'+it.sp+'</div><br>':'')+it.t.replace(/\\*(.+?)\\*/g,'<span class=r>$1</span>')}}
 else if(it.k=='lab')d.innerHTML='<span>'+it.t+'</span>';
 else if(it.k=='title')d.innerHTML='<b>'+it.t+'</b><span class=u style="width:0"></span><i>'+it.sub+'</i>';
 else d.textContent=it.t;
 r.appendChild(d);return d}});
window.render=t=>{{let sig='';IT.forEach((it,i)=>{{const d=els[i];
 if(t<it.s||t>=it.e){{d.style.opacity=0;return}}
 const p=Math.min(1,(t-it.s)/0.16),q=Math.min(1,(it.e-t)/0.12);const sc=0.6+0.4*bk(p);
 d.style.opacity=Math.min(1,p*1.6)*Math.min(1,q);d.style.transform='scale('+sc+')';
 if(it.k=='title'){{const u=d.querySelector('.u');u.style.width=(560*Math.min(1,Math.max(0,(t-it.s-0.2)/0.5)))+'px'}}
 sig+=i+':'+Math.round(Math.min(1,p)*100)+':'+Math.round(q*100)+':'+(it.k=='title'?Math.round(Math.min(1,Math.max(0,(t-it.s-0.2)/0.5))*100):0)+';'}});return sig}};
</script>'''
open('ov.html','w').write(html)
