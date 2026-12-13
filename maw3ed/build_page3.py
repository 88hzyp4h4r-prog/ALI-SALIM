tl=open('timeline3.json').read()
open('page3.html','w').write(f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{{margin:0;background:#000}}svg{{display:block}}</style></head><body><div id="c"></div><script>const TL={tl};</script><script src="render3.js"></script></body></html>""")
