const { chromium } = require('C:/Users/mizar/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch({headless:true, executablePath:'C:/Users/mizar/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe', args:['--enable-unsafe-swiftshader']});
  const page = await browser.newPage({hasTouch:true});
  const touch = await page.context().newCDPSession(page);
  for (const [width,height] of [[320,568],[390,844],[844,390],[1440,900]]) {
    await page.setViewportSize({width,height});
    await page.goto('http://localhost:3000/wardrobe-planner',{waitUntil:'networkidle'});
    const handle=page.locator('.pl-sheet-handle');
    if(width>900) {assert(!(await handle.isVisible()));console.log('Desktop sheet hidden');continue;}
    await page.screenshot({path:`../tmp/mobile-audit-dec16/sheet-closed-${width}.png`});
    assert(!(await page.locator('.pl-scroll').isVisible()));
    const before=await page.locator('canvas').boundingBox();
    await handle.click();
    assert(await page.locator('.pl-scroll').isVisible());
    const after=await page.locator('canvas').boundingBox();
    const panel=await page.locator('.pl-panel').boundingBox();
    assert(after.y+after.height<=panel.y+1 || after.x+after.width<=panel.x+1,'Options must never cover the preview');
    assert(after.height>=145,'Keep a usable preview while editing');
    await page.locator('.pl-scroll').evaluate(e=>{e.scrollTop=180;});
    const scrolled=await page.locator('.pl-panel').boundingBox();
    assert.deepEqual(scrolled,panel,'Scrolling options must not move or expand the panel');
    await page.locator('.pl-scroll').evaluate(e=>{e.scrollTop=0;});
    const list=await page.locator('.pl-scroll').boundingBox();
    const x=list.x+list.width/2, y=list.y+list.height-15;
    await touch.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
    for(let i=1;i<=6;i++) await touch.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x,y:y-i*Math.min(18,(list.height-30)/6)}]});
    await touch.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    await page.waitForFunction(()=>document.querySelector('.pl-scroll').scrollTop>0);
    assert.deepEqual(await page.locator('.pl-panel').boundingBox(),panel,'A touch swipe must scroll the list, not raise the sheet');
    await page.locator('.pl-scroll').evaluate(e=>{e.scrollTop=0;});
    await page.locator('.pl-acc-body').first().evaluate(async element => { await Promise.all(element.getAnimations().map(animation => animation.finished)); });
    await page.screenshot({path:`../tmp/mobile-audit-dec16/sheet-open-${width}.png`});
    const metrics=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,options:document.querySelector('.pl-scroll').clientHeight,dock:document.querySelector('.pl-dock').getBoundingClientRect().bottom}));
    assert.equal(metrics.width,metrics.scrollWidth);assert(metrics.options>70);assert(metrics.dock<=height+1);
    await page.getByRole('button',{name:'Continue to layout',exact:true}).click();
    await page.getByRole('tab',{name:'Build your own',exact:true}).click();
    await page.getByRole('button',{name:'Review design',exact:true}).click();
    await handle.click();assert(!(await page.locator('.pl-scroll').isVisible()));
    const box=await handle.boundingBox();
    await page.mouse.move(box.x+box.width/2,box.y+20);await page.mouse.down();await page.mouse.move(box.x+box.width/2,box.y-80,{steps:8});await page.mouse.up();
    assert(await page.locator('.pl-scroll').isVisible());
    console.log({width,height,canvas:before.height,...metrics});
  }
  await browser.close();
})().catch(error=>{console.error(error);process.exit(1)});
