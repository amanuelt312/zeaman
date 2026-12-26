// Makes public/og.jpg, the picture shown with the link. Run: node og.cjs
const {chromium}=require('playwright'),http=require('http'),fs=require('fs');
const T={html:'text/html',js:'text/javascript',css:'text/css',webp:'image/webp',svg:'image/svg+xml'};
(async()=>{const s=http.createServer((q,r)=>{const f=__dirname+'/public/'+(q.url.split(/[?#]/)[0].slice(1)||'index.html');fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{'content-type':T[f.split('.').pop()]||''});r.end(b)})}).listen(0);
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}});await p.goto(`http://localhost:${s.address().port}/`);await p.waitForTimeout(4200);await p.screenshot({path:__dirname+'/public/og.jpg',type:'jpeg',quality:86});await b.close();s.close()})()
