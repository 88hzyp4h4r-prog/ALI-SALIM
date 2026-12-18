import {chromium} from 'playwright';import fs from 'fs';import http from 'http';import path from 'path';
const dir=process.argv[2],items=JSON.parse(fs.readFileSync(dir+'/items.json'));const total=items.total,fps=30;
const root=path.resolve('.');
const srv=http.createServer((q,r)=>{let p=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(p,(e,d)=>{if(e){r.writeHead(404);r.end();return}r.writeHead(200,{'content-type':p.endsWith('.html')?'text/html':'text/javascript'});r.end(d)})}).listen(0);
const port=srv.address().port;
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const pg=await b.newPage({viewport:{width:1080,height:1920}});
pg.on('console',m=>console.log('console',m.text()));pg.on('pageerror',e=>console.log('err',e.message));
await pg.goto(`http://localhost:${port}/scene.html`);await pg.waitForFunction('window.READY===true',null,{timeout:60000});
await pg.evaluate(l=>window.setup(l),items.items);
const N=Math.ceil(total*fps);fs.mkdirSync(dir+'/frames',{recursive:true});
const only=process.argv[3]?process.argv[3].split(',').map(Number):null;
let blank=null;
for(let i=0;i<N;i++){
 if(only&&!only.includes(i))continue;
 const t=i/fps;const f=`${dir}/frames/f${String(i).padStart(5,'0')}.png`;
 const any=await pg.evaluate(t=>window.draw(t),t);
 if(any){await pg.screenshot({path:f,omitBackground:true});}
 else{if(!blank){blank=f;await pg.screenshot({path:f,omitBackground:true})}else fs.copyFileSync(blank,f)}
}
await b.close();srv.close();
