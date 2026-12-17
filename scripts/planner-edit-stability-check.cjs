const {chromium}=require('C:/Users/mizar/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:'C:/Users/mizar/AppData/Local/ms-playwright/chromium-1234/chrome-win64/chrome.exe',args:['--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({hasTouch:true});
 for(const width of [320,390]){
  await page.setViewportSize({width,height:width===320?568:844});
  await page.goto('http://localhost:3000/wardrobe-planner?template=pantry-straight',{waitUntil:'networkidle'});
  await page.locator('.pl-sheet-handle').click();
  await page.getByRole('button',{name:'Front view',exact:true}).click();
  await page.locator('.pl-scene').screenshot({path:`../tmp/mobile-audit-dec16/pantry-fixed-3d-${width}.png`});
  const frame=await page.locator('.pl-scene').boundingBox();
  const panel=await page.locator('.pl-panel').boundingBox();
  const capture=()=>page.locator('.pl-scene canvas').screenshot();
  const before=await capture();
  await page.getByRole('button',{name:'Add shelf',exact:true}).click();
  await page.waitForFunction(()=>document.querySelector('.shelf-counter output').textContent==='7');
  assert(!(await capture()).equals(before),'Shelf edit must change the visible canvas');
  assert.deepEqual(await page.locator('.pl-scene').boundingBox(),frame);
  await page.locator('.strip-card').nth(1).click();
  assert.deepEqual(await page.locator('.pl-scene').boundingBox(),frame);
  assert.deepEqual(await page.locator('.pl-panel').boundingBox(),panel);
  await page.getByRole('tab',{name:'Ready layouts',exact:true}).click();
  const preset=page.locator('.preset-card:not(:disabled)').first();
  await preset.click();
  assert.deepEqual(await page.locator('.pl-scene').boundingBox(),frame);
  await page.getByRole('tab',{name:'Build your own',exact:true}).click();
  await page.screenshot({path:`../tmp/mobile-audit-dec16/edit-stability-${width}.png`});
  console.log({width,preview:frame,checks:'Shelf edit changes canvas; section and preset changes preserve panel and preview bounds'});
 }
 await page.goto('http://localhost:3000/ready-layouts/pantry-straight',{waitUntil:'networkidle'});
 const link=page.getByRole('link',{name:'Open this design in the main 3D planner',exact:true});
 assert.equal(await link.getAttribute('href'),'/wardrobe-planner?template=pantry-straight');
 await page.getByRole('button',{name:'View product schematic',exact:true}).click();
 await page.locator('.pv-schematic').screenshot({path:'../tmp/mobile-audit-dec16/pantry-current-plan.png'});
 await link.click();await page.waitForURL('**/wardrobe-planner?template=pantry-straight');
 console.log('Product opens the main planner with the pantry template');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
