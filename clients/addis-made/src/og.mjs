// Makes the link pictures (1200x630) in public/og/. Needs Playwright. Run from the site folder: node src/og.mjs
import {createRequire} from 'node:module';import {readdirSync,mkdirSync} from 'node:fs';import {spawn} from 'node:child_process';
const {chromium}=createRequire(import.meta.url)('playwright');mkdirSync('public/og',{recursive:true});
const s=spawn('python3',['-m','http.server','8140','-d','public'],{stdio:'ignore'});await new Promise(r=>setTimeout(r,600));
const px=process.env.HTTPS_PROXY,b=await chromium.launch(px?{proxy:{server:px,bypass:'localhost'}}:{}),c=await b.newContext({viewport:{width:1200,height:630},reducedMotion:'reduce'});
const all=readdirSync('public').filter(f=>f.endsWith('.html'));
await Promise.all([0,1,2,3].map(async k=>{const p=await c.newPage();for(const f of all.filter((_,i)=>i%4===k)){await p.goto('http://localhost:8140/'+f);await p.addStyleTag({content:'.rail,.one{height:546px!important;min-height:0!important}'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);await p.screenshot({path:'public/og/'+f.replace('.html','.jpg'),type:'jpeg',quality:84})}}));
await b.close();s.kill();
