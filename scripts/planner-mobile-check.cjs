const {chromium}=require('C:/Users/mizar/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'C:/Users/mizar/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe',args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 for(const [width,height] of [[320,568],[390,844],[844,390]]){
  await page.setViewportSize({width,height});await page.goto('http://localhost:3000/wardrobe-planner',{waitUntil:'networkidle'});
  await page.getByRole('button',{name:/Room sizes/}).click();
  await page.locator('.pl-scroll').evaluate(e=>e.scrollTop=e.scrollHeight);
  await page.screenshot({path:`../tmp/mobile-audit-dec16/planner-sizes-${width}.png`});
  await page.getByRole('button',{name:'Continue to layout',exact:true}).click();
  await page.getByRole('tab',{name:'Build your own',exact:true}).click();
  await page.screenshot({path:`../tmp/mobile-audit-dec16/planner-custom-${width}.png`});
  const m=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,height:innerHeight,scrollHeight:document.documentElement.scrollHeight,options:document.querySelector('.pl-scroll').clientHeight,canvas:document.querySelector('canvas')?.getBoundingClientRect().height,dock:document.querySelector('.pl-dock').getBoundingClientRect().bottom}));
  assert.equal(m.width,width);assert.equal(m.scrollWidth,width);assert(m.options>90);assert(m.dock<=height+1);console.log({viewport:[width,height],...m});
  await page.getByRole('button',{name:'Review design',exact:true}).click();
  await page.getByRole('button',{name:'Help',exact:true}).click();
  assert(await page.getByRole('dialog').isVisible());await page.getByRole('button',{name:'Close',exact:true}).click();
 }
 await page.setViewportSize({width:320,height:700});await page.goto('http://localhost:3000/ready-layouts',{waitUntil:'networkidle'});
 assert(await page.locator('.catalog-how-image').evaluate(e=>e.getBoundingClientRect().right<=innerWidth));
 await page.getByRole('button',{name:'Open menu',exact:true}).click();assert(await page.getByRole('navigation',{name:'Mobile',exact:true}).isVisible());
 await page.evaluate(()=>scrollTo(0,300));await page.getByRole('navigation',{name:'Mobile',exact:true}).waitFor({state:'detached'});
 console.log('320px catalogue image fits; mobile menu closes on scroll; all planner checks passed');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
