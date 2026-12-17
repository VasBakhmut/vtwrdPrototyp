const {test}=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),ts=require('typescript');
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,file);
const {findPlannerTemplate,plannerTemplates}=require('../lib/planner-templates.ts');
const {findReadyProduct}=require('../lib/ready-products.ts');
const m=require('../lib/planner-layouts.ts');
const {buildPlannerResult}=require('../lib/planner-result.ts');
const {designDrawings}=require('../lib/design-drawings.ts');
test('One-wall pantry retains the photo arrangement through save, drawing and parts',()=>{
 const d=findPlannerTemplate('pantry-straight').design;
 const expected=[[50,300,550,850,1150,1450],[550,850,1150,1450]];
 assert.deepEqual(d.bays.map(b=>m.shelfLevels(b,d.height)),expected);
 assert.deepEqual(m.readSavedDesign(d).bays,d.bays);
 assert.equal(findReadyProduct('pantry-straight').counts.shelves,10);
 assert.equal(findReadyProduct('pantry-straight').image,'/images/layouts/pantry-straight-aligned.webp');
 const result=buildPlannerResult(d),shelves=result.parts.filter(p=>p.kind==='shelf');
 assert.equal(shelves.length,10);
 expected.forEach((levels,i)=>assert.deepEqual(shelves.filter(p=>p.section===i+1).map(p=>p.elevationMm),levels));
 assert.equal(result.parts.filter(p=>p.kind==='top-panel').length,1);
 const {calculatePackage}=require('../../scripts/catalog-costing.cjs');
 const {findProduct,startingPrice}=require('../lib/commerce.ts');
 assert.equal(calculatePackage(findPlannerTemplate('pantry-straight')).retailCents,startingPrice(findProduct('pkg:pantry-straight')));
 assert.deepEqual(designDrawings(d),designDrawings(m.readSavedDesign(d)));
 for(const h of [1800,2100,3000]){
  const levels=d.bays.map(b=>m.shelfLevels(b,h));
  assert.deepEqual(levels[0].slice(2),levels[1]);
  assert(levels.flat().every(v=>v<m.storageTop(h)));
 }
});
test('explicit elevations are validated; ordinary presets retain automatic spacing',()=>{
 const b={kind:'shelves',shelves:2};
 for(const levels of [[100],[200,100],[100,100],[100,NaN],[100,1800]])assert(!m.validBay({...b,shelfLevelsMm:levels}));
 assert(m.validBay({...b,shelfLevelsMm:[100,500]}));
 assert.deepEqual(m.shelfLevels({kind:'shelves',shelves:6},2100),[350,550,800,1050,1300,1500]);
});
test('all catalogue templates use the same shelf elevations in their material lists',()=>{
 for(const p of plannerTemplates){
  const d=p.design,parts=buildPlannerResult(d).parts;
  for(const wall of m.activeWalls(d.shape))m.getRun(d,wall).forEach((bay,i)=>{
   assert.deepEqual(parts.filter(p=>p.wall===wall&&p.section===i+1&&p.kind==='shelf').map(p=>p.elevationMm),m.shelfLevels(bay,d.height),`${p.id}/${wall}/${i}`);
  });
 }
 const drawing=fs.readFileSync(require.resolve('../lib/design-drawings.ts'),'utf8');
 const preview=fs.readFileSync(require.resolve('../components/wardrobe-preview.tsx'),'utf8');
 assert(drawing.includes('shelfLevels(bay,design.height)'));
 assert(preview.includes('shelfLevels(bay,props.height)'));
});
