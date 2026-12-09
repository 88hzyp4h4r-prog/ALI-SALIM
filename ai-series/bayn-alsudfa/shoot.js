const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.cwd()+'/ov.html');await p.evaluate(()=>document.fonts.ready);
fs.mkdirSync('ov',{recursive:true});const N=Math.round(34*30);let last=null,lastf=null;
for(let i=0;i<N;i++){const t=i/30;const sig=await p.evaluate(t=>window.render(t),t);const fn=`ov/${String(i).padStart(5,'0')}.png`;
 if(sig===last&&lastf){fs.copyFileSync(lastf,fn)}else{await p.screenshot({path:fn,omitBackground:true});last=sig;lastf=fn}}
await b.close();console.log('done',N)})();
