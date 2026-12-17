const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const ts=require('typescript');
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,file);
const {readyProducts}=require('../lib/ready-products.ts');
const {projectCases}=require('../lib/project-cases.ts');
const model=require('../lib/planner-layouts.ts');
const {serviceContent}=require('../lib/service-content.ts');
test('door retail tiers are consistent',()=>{
 const {doorOptions}=require('../lib/door-options.ts');
 const {doorContent}=require('../lib/door-content.ts');
 const shop=require('../lib/commerce.ts');
 const expected={ 'mirror-sliding-doors':[67155,72600,89100,108900,133980], 'white-sliding-doors':[47850,59400,64350,89430,96855], 'frameless-mirror-sliding-doors':[74250,81510,99825,122100,149820] };
 for(const d of doorOptions){
  assert(doorContent[d.id]);assert(fs.existsSync(path.join(__dirname,'../public',d.image)));
  const p=shop.findProduct('door:'+d.id);
  assert.deepEqual(p.measure.tiers.map(t=>t.price),expected[d.id]);
  for(const t of p.measure.tiers){const options={topW:String(t.w),bottomW:String(t.w),leftH:'2400',rightH:'2400'};assert.equal(shop.priceFor(p,{options,addons:[]}),t.price);assert.equal(shop.resolveLine({productId:p.id,options,addons:[],qty:1}).unit,t.price);}
 }
});
test('all packages have consistent public retail and cart prices',()=>{
 const shop=require('../lib/commerce.ts');
 const expected=[41094,44101,56728,86321,132176,86129,125034,39795,37656,77001,18929,38465];
 readyProducts.forEach((r,i)=>{const p=shop.findProduct('pkg:'+r.id);if(r.category==='Freestanding'){assert.equal(shop.startingPrice(p),null);assert.equal(shop.resolveLine({productId:p.id,options:{},addons:[],qty:2}),null);return;}assert.equal(shop.startingPrice(p),expected[i]);assert.equal(shop.resolveLine({productId:p.id,options:{},addons:[],qty:2}).total,expected[i]*2);});
});
test('service destinations have assets and valid portfolio and layout links',()=>{
 assert.equal(serviceContent.length,9);
 assert.equal(new Set(serviceContent.map(s=>s.slug)).size,9);
 for(const s of serviceContent){
  assert(fs.existsSync(path.join(__dirname,'../public',s.image)),s.slug);
  if(s.project)assert(projectCases.some(p=>p.slug===s.project),s.slug);
  if(s.template)assert(readyProducts.some(p=>p.id===s.template),s.slug);
  assert(s.body.length>150);
 }
 const home=fs.readFileSync(path.join(__dirname,'../components/home-page.tsx'),'utf8');
 assert(!home.includes('className="starter-offer"'));
 assert(fs.readFileSync(path.join(__dirname,'../components/spaces-grid.tsx'),'utf8').includes('href={"/services/" + slug}'));
 const offer=fs.readFileSync(path.join(__dirname,'../app/wardrobes-from-999/page.tsx'),'utf8');
 assert(offer.replace(/<[^>]+>/g,'').includes('from $999.'));
 assert(offer.includes('Including GST'));
});
test('home and Services share the same eight spaces and project links remain unique',()=>{
 const {spaces}=require('../lib/spaces.ts');
 assert.equal(spaces.length,8);
 for(const [title,image,slug,alt] of spaces){
  assert(title&&alt&&alt.length>8,title+' needs alt text');
  assert(serviceContent.some(s=>s.slug===slug));
  assert(fs.existsSync(path.join(__dirname,'../public',image)));
 }
 assert(fs.readFileSync(path.join(__dirname,'../components/spaces-grid.tsx'),'utf8').includes('@/lib/spaces'));
 for(const file of ['components/home-page.tsx','app/services/page.tsx']){
  assert(fs.readFileSync(path.join(__dirname,'..',file),'utf8').includes('@/components/spaces-grid'));
 }
 assert.equal(projectCases.length,16);
 assert.equal(new Set(projectCases.map(p=>p.slug)).size,16);
});
test('every package has a real render and a fitting editable source layout',()=>{
 assert.equal(readyProducts.length,15);
 assert.equal(new Set(readyProducts.map(p=>p.id)).size,15);
 for(const p of readyProducts){
  assert(fs.statSync(path.join(__dirname,'../public',p.image)).size>10000,p.id);
  for(const wall of model.activeWalls(p.design.shape))assert(model.layoutFits(model.getRun(p.design,wall),model.runWidth(p.design,wall)),p.id+' '+wall);
  const totals=model.countsForDesign(p.design);
  for(const key of ['rails','shelves','drawers'])assert.equal(p.counts[key],totals[key]);
  assert(p.body.length>100);
 }
});
test('portfolio photos are original supplied files, without invented locality',()=>{
 const hashes=['EE01620883238528A88127CBE9E80680A01EC5634A7CA43BD20896E7AF643625','C4535CB350C3BC0A65EC5DC1D9FEADFECA6B762CB9FA5D24BFB5BA0467F5FFC1','2016B123FEB6E5EA0E4788A4CEAAA1F1BBBFF8F13831053E6DD853A43C50D3A7','DBA18EE445CA896067BBC055D8ABE732FDF262F8102AE4A176CF17142F7C6FFB','AD5E76258F3EF88BB924D77289B4457D299F98269F619440C9E5A069FAC1BCE4','C43E65B2451BE24372F44B111680709ECAD26DB2AAE147D40D80E9DB362D7360','D53BB883CB0DE833B797BEFC73FAF3D27F673A025DB56FB1CA34D0D21CC84FD7','55B656244A5398F50BB3F768C5EAB71E91D88DBF56F2382FBCB53CF1D7F66E60','C304F81D00B21D2566F39D7A9D10F0BEB31BA050C409442B9989FDC2EA4E0F15','6D850DC7F051C9ED7AD279FEE7CD138C587E4A6E34346BC1BE78FEB028320D0B'];
 hashes.push('6AFC857E220290B258C5B69C1F39080F34750FBDDE0AE523C35EDED005B07CBB','995B52010AD4E2BE236EE963E658477A74468092CC629014527A786E093D7D8D','93DA9A69221D0FDCE0DBAA654DCC14407D002E5A94ABC91084CB10D23CFBCD68','A3572C07D34217EB66C21EBDAF8FF8A8E27D4CDE21758EA63FB02BFA49782315','33DFFA0A7A4051F4237CD59137316E078945067EED170119C8E3E5FAD71E2545','F3015DDA822F594363B70C7CE741DFE21BD7AF4ADE2B44AA3F97C599DC3C2F01');
 projectCases.forEach((p,i)=>{
  const hash=require('node:crypto').createHash('sha256').update(fs.readFileSync(path.join(__dirname,'../public',p.image))).digest('hex').toUpperCase();
  assert.equal(hash,hashes[i]);
  assert.equal(p.location,undefined);
  assert(readyProducts.some(t=>t.id===p.template));
 });
});
