const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{
 fs.rmSync('ov',{recursive:true,force:true});fs.mkdirSync('ov');
 const b=await chromium.launch({args:['--no-sandbox']});const pg=await b.newPage({viewport:{width:1080,height:1920}});
 await pg.goto('file://'+path.resolve('ov.html'));await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(800);
 const N=JSON.parse(fs.readFileSync('plan.json')).nframes;let last=null,lastf=null,shots=0;
 for(let f=0;f<N;f++){const sig=await pg.evaluate(t=>render(t),f/30);const fn=`ov/${String(f).padStart(5,'0')}.png`;
  if(sig===last&&lastf)fs.copyFileSync(lastf,fn);else{await pg.screenshot({path:fn,omitBackground:true});shots++;last=sig;lastf=fn}}
 console.log('frames',N,'shots',shots);await b.close();
})();
