const { chromium }=require('C:/Users/mizar/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('fs');
const path=require('path');
(async()=>{
 const out=path.resolve('../tmp/mobile-audit-dec16');fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({headless:true,executablePath:'C:/Users/mizar/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe',args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 const routes=['/','/ready-layouts','/sliding-doors','/projects'];
 for(const collection of routes.slice(1)){
  await page.goto('http://localhost:3000'+collection,{waitUntil:'domcontentloaded',timeout:60000});
  const links=await page.locator(`a[href^="${collection}/"]`).evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')));
  if(links[0])routes.push(links[0]);
 }
 routes.push('/wardrobe-planner');
 const results=[];
 for(const width of (process.argv[2]?process.argv[2].split(',').map(Number):[390,320,768,1440]))for(const route of routes){
  await page.setViewportSize({width,height:width===1440?900:844});
  const errors=[];const listener=e=>errors.push(e.message);page.on('pageerror',listener);
  await page.goto('http://localhost:3000'+route,{waitUntil:'networkidle',timeout:60000});
  await page.evaluate(()=>document.fonts.ready);
  const metrics=await page.evaluate(()=>({actualWidth:innerWidth,scroll:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('body *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.right>innerWidth+2||r.left<-2)&&getComputedStyle(e).position!=='fixed'&&!e.closest('.pv-thumbs,.ps-tabs,.build-strip,.pl-bar nav');}).slice(0,15).map(e=>({tag:e.tagName,cls:e.className,right:Math.round(e.getBoundingClientRect().right)}))}));
  const slug=route==='/'?'home':route.slice(1).replaceAll('/','--');
  if(width===390){
   await page.evaluate(async()=>{const imgs=[...document.images];imgs.forEach(i=>i.loading='eager');await Promise.all(imgs.map(i=>i.decode().catch(()=>{})));});
   await page.screenshot({path:path.join(out,slug+'.png'),fullPage:true});
   for(const [label,fraction] of [['top',0],['middle',.45],['bottom',1]]){await page.evaluate(f=>window.scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*f),fraction);await page.screenshot({path:path.join(out,slug+'-'+label+'.png')});}
   await page.evaluate(()=>scrollTo(0,0));
  }
  if(route==='/wardrobe-planner'&&width===390){
   for(const name of ['Continue to layout','Review design']){
    await page.getByRole('button',{name,exact:true}).click();
    await page.screenshot({path:path.join(out,'planner-'+name.split(' ')[0]+'.png'),fullPage:true});
   }
  }
  results.push({route,width,...metrics,errors});page.off('pageerror',listener);
  console.log(JSON.stringify(results.at(-1)));
 }
 fs.writeFileSync(path.join(out,'results.json'),JSON.stringify(results,null,2));await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
