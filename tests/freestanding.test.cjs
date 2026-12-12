const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript');
require.extensions['.ts']=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,f);
const {freestandingVariants}=require('../lib/freestanding-variants.ts');
const {findPlannerTemplate}=require('../lib/planner-templates.ts');
const {findProduct,startingPrice}=require('../lib/commerce.ts');
const {isCarcass,hingedFits,countsForDesign}=require('../lib/planner-layouts.ts');
test('three facade variants share a valid three-bay hinged carcass with owned images',()=>{
 assert.equal(freestandingVariants.length,3);
 assert.equal(findPlannerTemplate('freestanding-framed'),undefined);
 assert.equal(findProduct('pkg:freestanding-framed'),undefined);
 for(const v of freestandingVariants){const t=findPlannerTemplate(v.id),p=findProduct('pkg:'+v.id);
 assert.ok(isCarcass(t.design));assert.ok(hingedFits(t.design));assert.equal(t.design.width,1800);
 assert.equal(t.design.doors,'Hinged');assert.equal(t.design.bays.length,3);assert.equal(countsForDesign(t.design).rails,5);
 assert.equal(p.image,v.image);assert.ok(fs.existsSync('public'+p.image));
 assert.equal(startingPrice(p),null,'Incomplete material subtotals must not be charged as complete cabinets');
 }
});
