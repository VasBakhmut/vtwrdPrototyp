const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
require.extensions['.ts']=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,f);
const shop=require('../lib/commerce.ts');
const pkg=shop.findProduct('pkg:niche-shoes');
const door=shop.findProduct('door:mirror-sliding-doors');
const size=w=>({leftH:'2400',rightH:'2400',topW:String(w),bottomW:String(w)});
const line=(p,options={},addons=[],qty=1)=>shop.resolveLine({productId:p.id,options,addons,qty});
test('product galleries have owned, existing, unique images and retain their main photograph',()=>{
 const owners=new Map();
 for(const p of shop.products){
  assert(p.gallery.length>=1);assert.equal(p.gallery[0].src,p.image);
  for(const g of p.gallery){
   assert(!owners.has(g.src),`${g.src} reused by ${p.id}`);owners.set(g.src,p.id);
   assert(fs.existsSync(require('node:path').join(__dirname,'../public',g.src)),g.src);
   assert(g.alt.length>0);
  }
 }
 assert.equal(shop.findProduct('pkg:builtin-hanging').gallery.length,2);
});
test('package installation adds $500 per unit and includes delivery',()=>{
 assert.equal(line(pkg,{},['install']).unit,pkg.base+50000);
 assert.equal(shop.orderTotals([line(pkg,{},['install'])]).delivery,0);
 assert.equal(line(pkg,{},['install'],2).total,(pkg.base+50000)*2);
 assert.equal(shop.orderTotals([line(pkg)]).delivery,9900);
});
test('door installation follows saved size and tier, including the 2400 boundary',()=>{
 for(const [w,fee]of [[1200,10000],[2400,10000],[2401,20000],[2600,20000],[3500,20000]]){
  assert.equal(line(door,size(w),['install']).unit-line(door,size(w)).unit,fee);
 }
 assert.equal(shop.priceFor(door,{options:size(3501),addons:['install']}),null);
});
test('mixed orders pay delivery once, or zero with installation; removal is not free installation',()=>{
 assert.equal(shop.orderTotals([line(pkg),line(door,size(1800))]).delivery,9900);
 assert.equal(shop.orderTotals([line(pkg),line(door,size(1800),['install'])]).delivery,0);
 const r=line(pkg,{},['removal']);assert.equal(r.unit,pkg.base);assert.equal(r.services.length,1);
 assert.equal(shop.orderTotals([r]).delivery,9900);
 assert.equal(shop.orderTotals([]).total,0);
});
test('duplicate addon ids cannot duplicate installation charges',()=>{
 assert.equal(line(pkg,{},['install','install']).unit,line(pkg,{},['install']).unit);
});
test('checkout uses the shared delivery calculation',()=>{
 const code=fs.readFileSync(require('node:path').join(__dirname,'../app/api/checkout/route.ts'),'utf8');
 assert(code.includes('orderTotals(lines).delivery'));assert(!code.includes('String(DELIVERY_FLAT)'));
});
