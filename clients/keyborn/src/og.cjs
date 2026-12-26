// link pictures: serve public/ on port 8124, then run: node src/og.cjs
const{chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}});
for(const f of fs.readdirSync('public').filter(f=>f.endsWith('.html'))){await p.goto('http://localhost:8124/'+f);await p.waitForTimeout(1500);await p.screenshot({path:'public/og/'+f.replace('html','jpg'),type:'jpeg',quality:82})}await b.close()})();
