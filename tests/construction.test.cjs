const {test}=require('node:test');
const assert=require('node:assert/strict');
const ts=require('typescript'),fs=require('node:fs'),Module=require('node:module'),path=require('node:path');
const file=path.resolve(__dirname,'../lib/planner-layouts.ts'),mod=new Module(file,module);
mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS}}).outputText,file);
const m=mod.exports;
const base={room:'Build-out',buildOutType:'carcass',shape:'Straight',width:2400,wallB:2400,height:3000,depth:600,finish:'Classic White',doors:'Hinged',layout:'Test',bays:m.presets[0].bays};
test('upper and lower rail wall cleats have the same narrow horizontal profile',()=>{
 const cleats=m.wallCleats({kind:'double',shelves:0},'Walk-in robe',2100,520);
 assert.equal(cleats.length,2);
 assert.deepEqual(cleats[0],{bottom:1712,top:1792,depth:290});
 assert.equal(cleats[0].top,m.storageTop(2100)-8);
 assert.deepEqual(cleats[1],{bottom:800,top:880,depth:290});
 assert.equal(cleats[0].top-cleats[0].bottom,cleats[1].top-cleats[1].bottom);
 assert.equal(cleats[0].depth,cleats[1].depth);
 assert.equal(m.wallCleats({kind:'long',shelves:0},'Walk-in robe',2100,520).length,1);
 assert.equal(m.wallCleats({kind:'shelves',shelves:6},'Walk-in pantry',2100,520).length,1);
});
test('room height never stretches standard shelf or rail levels',()=>{
 assert.equal(m.storageTop(3000),1800);
 for(const bay of m.presets.flatMap(p=>p.bays)){
  assert.deepEqual(m.shelfLevels(bay,2100),m.shelfLevels(bay,3000));
  assert.deepEqual(m.railLevels(bay.kind,2100),m.railLevels(bay.kind,3000));
 }
});
test('drawer tower sides stay full depth above drawer cap',()=>{
 for(const kind of ['drawers','hanging-drawers'])for(const y of [100,800,1000,1750])assert.equal(m.uprightDepth([{kind,shelves:0}],'Build-out',y,600),445);
});

test('shoe shelves meet continuous full-depth sides at every height',()=>{
 for(const kind of ['hanging-shoes','low-shoes'])for(const y of [100,400,900,1750]){
  assert.equal(m.uprightDepth([{kind,shelves:3}],'Walk-in robe',y,520),445);
 }
 assert.equal(m.uprightDepth([{kind:'double',shelves:0}],'Walk-in robe',900,520),290);
});
test('hinged leaves follow structural bays, max 600, drawer bay preserved',()=>{
 for(const width of [1500,1800,2400,3000,3500]){
  const d=m.normaliseFront({...base,width,bays:m.defaultRun('Build-out',width)});
  assert(m.hingedFits(d),String(width));
  assert(m.bayWidths(d.bays,width).every(w=>w+16<=600));
  assert.equal(d.bays.filter(b=>m.hasDrawers(b.kind)).length,1);
 }
});
test('invalid front and restored timber options are normalised safely',()=>{
 assert.equal(m.normaliseFront({...base,buildOutType:'bulkhead'}).doors,'Open wardrobe');
 assert.equal(m.normaliseFront({...base,room:'Walk-in robe'}).doors,'Open wardrobe');
 assert.equal(m.normaliseFront({...base,buildOutType:'bulkhead',doors:'Timber-look sliding'}).doors,'Mirrored sliding');
});
test('niche and centre tower presets are different constructions',()=>{
 const niche=m.photoPresets.find(p=>p.id==='photo-niche-shoes'),centre=m.photoPresets.find(p=>p.id==='photo-centre-tower');
 assert.equal(niche.bays.length,2);assert.equal(centre.bays.length,3);
 assert(m.layoutFits(niche.bays,1500));assert(!m.layoutFits(niche.bays,2400));assert(m.layoutFits(centre.bays,2400));
});

test('photo presets retain their section count and explain blocked widths',()=>{
 for(const p of m.photoPresets)assert.deepEqual(m.presetForWidth(p,2400,'Walk-in robe'),p.bays);
 const bays=m.photoPresets[0].bays;
 assert(!m.layoutFits(m.presetForWidth(m.photoPresets[0],2400,'Walk-in robe'),2400));
 assert.match(m.layoutFitExplanation(bays,2400),/1844 mm/);
 assert.match(m.layoutFitExplanation(bays,2400),/custom editor/);
 assert.equal(m.layoutFitExplanation(bays,1500),'');
 assert.match(m.layoutFitExplanation(bays,600),/at least 350 mm/);
});
test('manual split preserves the selected span and other sections',()=>{
 const bays=[{kind:'long',shelves:0},{kind:'drawers',shelves:2},{kind:'double',shelves:0}];
 const split=m.splitBay(bays,0,2400);
 assert(split);assert.equal(split.length,4);assert(m.layoutFits(split,2400));
 assert.equal(split[0].width,449);assert.equal(split[1].width,449);
 assert.deepEqual(split.slice(2),bays.slice(1));
 assert.equal(m.bayWidths(split,2400)[3],m.bayWidths(bays,2400)[2]);
 assert.equal(m.splitBay(bays,1,2400),null);
 assert.equal(m.splitBay(bays,0,1800),null);
});
