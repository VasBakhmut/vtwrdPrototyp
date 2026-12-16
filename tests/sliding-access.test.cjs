const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript');
require.extensions['.ts']=(m,f)=>m._compile(ts.transpileModule(fs.readFileSync(f,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,f);
const m=require('../lib/planner-layouts.ts'),a=require('../lib/sliding-access.ts');
const base={room:'Built-in wardrobe',shape:'Straight',width:1800,wallB:2400,height:2100,depth:520,finish:'Classic White',doors:'Mirrored sliding',layout:'Test',bays:m.presets[0].bays.map(b=>({...b}))};
test('1800 opening: drawer starts at 950, external width508, remainder342',()=>{
 assert.equal(a.slidingAccess(base).valid,false);
 const next=a.alignSlidingDrawers(base);assert(next);assert.deepEqual(a.drawerPositions(next),[{section:2,start:950,end:1458,width:508}]);
 assert.equal(1800-a.drawerPositions(next)[0].end,342);assert.equal(m.bayWidths(next.bays,1800)[1],476);assert(m.layoutFits(next.bays,1800));assert(a.slidingAccess(next).valid);
 assert.deepEqual(a.alignSlidingDrawers(next),next);assert.deepEqual(m.readSavedDesign(next).bays,next.bays);
});
test('all three drawer standards include two sides, and export uses outside width',()=>{
 const {buildPlannerResult}=require('../lib/planner-result.ts');
 for(const w of [458,508,608]){const d={...base,doors:'Open wardrobe',bays:base.bays.map(b=>m.hasDrawers(b.kind)?{...b,drawerWidth:w}:b)};assert.equal(m.bayWidths(d.bays,d.width)[1],w-32);assert.equal(buildPlannerResult(d).parts.find(p=>p.kind==='drawer-unit').lengthMm,w);}
});
test('open rooms are not moved; two and three door boundaries checked independently',()=>{
 assert.equal(a.alignSlidingDrawers({...base,doors:'Open wardrobe'}).bays,base.bays);
 assert.equal(a.slidingAccess({...base,room:'Walk-in robe'}).valid,true);
 for(const width of [1800,2400,2600,3000,3500]){
  for(const p of m.presets){const bays=m.fitPreset(p.bays,width);if(!m.layoutFits(bays,width))continue;const d={...base,width,bays},next=a.alignSlidingDrawers(d);if(next){assert(a.slidingAccess(next).valid);assert(m.layoutFits(next.bays,width));assert.deepEqual(next.bays.map(b=>b.kind),bays.map(b=>b.kind));}}
 }
 assert.equal(a.slidingDoorCount(1800),2);assert.equal(a.slidingDoorCount(2600),3);
});

const twoDrawers=(width,first=508,second=508)=>({...base,width,bays:[
 {kind:'long',shelves:0},{kind:'drawers',shelves:2,drawerWidth:first},
 {kind:'long',shelves:0},{kind:'double',shelves:0},
 {kind:'drawers',shelves:3,drawerWidth:second},{kind:'long',shelves:0},
]});

test('three doors / 3000 mm: both conflicting 508 mm towers move into separate accessible zones',()=>{
 const input=twoDrawers(3000),before=structuredClone(input);
 assert.deepEqual(a.slidingAccess(input).conflicts.map(b=>b.section),[2,5]);
 const next=a.alignSlidingDrawers(input);assert(next);
 assert.deepEqual(a.drawerPositions(next),[
  {section:2,start:442,end:950,width:508},
  {section:5,start:2050,end:2558,width:508},
 ]);
 assert.deepEqual(input,before,'solver must not mutate original/undo state');
 assert.equal(a.slidingAccess(next).conflicts.length,0);
 assert(m.layoutFits(next.bays,next.width));
});

test('three doors: all nine pairs of approved tower sizes fit the six-section 3000 and 3500 layouts',()=>{
 for(const width of [3000,3500])for(const first of [458,508,608])for(const second of [458,508,608]){
  const d=twoDrawers(width,first,second),next=a.alignSlidingDrawers(d);
  assert(next,`${width}: ${first}/${second}`);assert(m.layoutFits(next.bays,width));
  const result=a.slidingAccess(next);assert.equal(result.doorCount,3);assert.equal(result.drawers.length,2);
  assert.deepEqual(result.drawers.map(b=>b.width),[first,second]);
  for(const b of result.drawers)assert(result.zones.some(z=>b.start>=z.start-.001&&b.end<=z.end+.001),'whole outside cabinet must fit one opening');
  assert.deepEqual(a.alignSlidingDrawers(next),next,'stable after subsequent changes/save');
  const restored=m.readSavedDesign(next);assert(restored);assert.deepEqual(a.drawerPositions(restored),result.drawers);
 }
});

test('one safe tower cannot hide the second conflicting tower in a three-door layout',()=>{
 const d={...base,width:2600,bays:[{kind:'drawers',shelves:2},{kind:'long',shelves:0},{kind:'drawers',shelves:2},{kind:'long',shelves:0}]};
 assert.deepEqual(a.slidingAccess(d).conflicts.map(b=>b.section),[3]);
 const next=a.alignSlidingDrawers(d);assert(next);
 assert.equal(a.drawerPositions(next)[0].start,0,'already safe edge tower stays put');
 assert.equal(a.slidingAccess(next).valid,true);
});

test('adjacent towers across a join cannot be falsely approved or separated silently',()=>{
 const d={...base,width:3000,bays:[{kind:'long',shelves:0},{kind:'drawers',shelves:2},{kind:'drawers',shelves:2},{kind:'long',shelves:0}]};
 assert(m.layoutFits(d.bays,d.width));assert.equal(a.slidingAccess(d).valid,false);
 assert.equal(a.alignSlidingDrawers(d),null,'no solution without changing section order/count');
 const {buildPlannerResult}=require('../lib/planner-result.ts');
 const output=buildPlannerResult(d);assert.equal(output.slidingAccess.conflicts.length,2);
 assert(output.issues.some(s=>s.includes('Section 2:')));assert(output.issues.some(s=>s.includes('Section 3:')));
});

test('two-door / two-tower layout checks both external cabinets too',()=>{
 const d={...base,width:2400,bays:[{kind:'drawers',shelves:2},{kind:'long',shelves:0},{kind:'long',shelves:0},{kind:'drawers',shelves:2}]};
 const checked=a.slidingAccess(d);assert.equal(checked.doorCount,2);assert.equal(checked.drawers.length,2);assert(checked.valid);
 assert.deepEqual(checked.drawers.map(b=>[b.start,b.end]),[[0,508],[1892,2400]]);
});
