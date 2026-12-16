const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const postcss=require('postcss');
const root=postcss.parse(fs.readFileSync('app/home-responsive.css','utf8'));
function declarations(selector,width){
 const result={};
 root.walkRules(rule=>{
  if(rule.selector!==selector)return;
  for(let parent=rule.parent;parent;parent=parent.parent){
   if(parent.type==='atrule'&&parent.name==='media'){
    const min=parent.params.match(/min-width:\s*(\d+)px/),max=parent.params.match(/max-width:\s*(\d+)px/);
    if(min&&width<Number(min[1])||max&&width>Number(max[1]))return;
   }
  }
  rule.walkDecls(d=>result[d.prop]=d.value);
 });return result;
}
test('phone layouts have two columns and hide statistics',()=>{
 for(const width of [320,375,390,430,700]){
  assert.equal(declarations('#main .configurations>div:last-child',width)['grid-template-columns'],'repeat(2,minmax(0,1fr))');
  assert.equal(declarations('.home-first-screen .stats-rail',width).display,'none');
  assert.equal(declarations('#main .home-transformation .comparison-frame',width)['aspect-ratio'],'2.1');
 }
});
test('tablets have three columns, desktops keep existing styles',()=>{
 for(const width of [701,768,820,1024,1100])assert.equal(declarations('#main .configurations>div:last-child',width)['grid-template-columns'],'repeat(3,minmax(0,1fr))');
 for(const width of [1101,1280,1440,1920])assert.deepEqual(declarations('#main .configurations>div:last-child',width),{});
 assert.deepEqual(declarations('.home-first-screen .stats-rail',768),{});
});
