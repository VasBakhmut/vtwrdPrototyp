const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const postcss=require('postcss');
const ts=require('typescript');
const vm=require('node:vm');

test('page styling is mobile-scoped and does not mask document overflow',()=>{
 const css=fs.readFileSync('app/mobile-pages.css','utf8');
 const root=postcss.parse(css);
 root.walkRules(rule=>{
  let media=rule.parent;while(media&&media.type!=='atrule')media=media.parent;
  assert(media&&media.name==='media');
  assert.match(media.params,/max-width:(700|900)px/);
  assert(!/planner/.test(rule.selector));
 });
 assert(!/body\s*\{[^}]*overflow/.test(css));
 assert.match(css,/\.pv-thumbs\{[^}]*overflow-x:auto/);
 assert.match(css,/\.pv-buy\{grid-template-columns:minmax\(0,1fr\)/);
 assert.match(css,/\.footer\.footer-directory\{[^}]*text-align:center/);
});

test('open mobile menu closes on scroll, Escape and desktop resize; cleans listeners',()=>{
 const effects=[],changes=[],listeners=new Map();let state=0;
 const window={scrollY:0,innerWidth:390,addEventListener:(type,cb)=>listeners.set(type,cb),removeEventListener:(type,cb)=>{if(listeners.get(type)===cb)listeners.delete(type);}};
 const module={exports:{}};
 const react={useEffect:cb=>effects.push(cb),useState:()=>{const index=state++;return [index===0,(value)=>changes.push({index,value})];}};
 const code=ts.transpileModule(fs.readFileSync('components/header.tsx','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020}}).outputText;
 vm.runInNewContext(code,{module,exports:module.exports,window,require:name=>{
  if(name==='react')return react;
  if(name==='next/navigation')return {usePathname:()=>'/'};
  if(name==='./cart-provider')return {useCart:()=>({count:0})};
  if(name==='react/jsx-runtime')return require(name);
  if(name==='next/link')return {default:'a'};
  return {List:'svg',ShoppingBag:'svg',X:'svg'};
 }});
 module.exports.Header();
 const cleanup=effects[1]();
 listeners.get('scroll')();assert.equal(changes.at(-1).value,false);
 const before=changes.length;listeners.get('keydown')({key:'a'});assert.equal(changes.length,before);
 listeners.get('keydown')({key:'Escape'});assert.equal(changes.at(-1).value,false);
 window.innerWidth=1200;listeners.get('resize')();assert.equal(changes.at(-1).value,false);
 cleanup();assert.equal(listeners.size,0);
});
