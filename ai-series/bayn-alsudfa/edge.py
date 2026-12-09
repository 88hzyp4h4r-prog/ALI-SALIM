import certifi
certifi.where=lambda:'/root/.ccr/ca-bundle.crt'
import edge_tts,asyncio,subprocess
L=[('l1','ar-OM-AbdullahNeural',"تفضلي، أعتقد هذا طاح من عندش.","+0%","+0Hz"),
('l2','ar-OM-AyshaNeural',"أوه، شكراً، ما انتبهت له.","+0%","+0Hz"),
('l3','ar-OM-AbdullahNeural',"العفو، انتبهي لنفسش.","+0%","+0Hz"),
('l4','ar-OM-AbdullahNeural',"غريبة... أول مرة أشوفها، بس ما أدري ليش الموقف علق في بالي.","-5%","-2Hz"),
('l5','ar-OM-AbdullahNeural',"شكلي صرت أشوفش كثير هالأيام!","+5%","+2Hz"),
('l6','ar-OM-AyshaNeural',"يمكن الصدفة تحاول تقول لنا شيء.","+0%","+0Hz"),
('l7','ar-OM-AbdullahNeural',"أو يمكن هذي بداية سالفة طويلة.","-5%","-2Hz"),
('l8','ar-OM-AbdullahNeural',"لكن سالم ما كان يعرف... إن هالصدفة بتكون بداية قصة مليانة مشاكل...","-15%","-18Hz")]
async def m():
    for n,v,t,r,p in L:
        await edge_tts.Communicate(t,v,rate=r,pitch=p).save(f'vo/{n}.mp3')
        d=subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'vo/{n}.mp3'],capture_output=True,text=True).stdout.strip()
        print(n,d)
asyncio.run(m())
