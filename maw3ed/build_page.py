import json
tl=open('timeline2.json').read()
open('page2.html','w').write(f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body><div id="c"></div><script>const TL={tl};</script><script src="render2.js"></script></body></html>""")
