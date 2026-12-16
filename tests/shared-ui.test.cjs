const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
const React=require('react');
const {renderToStaticMarkup}=require('react-dom/server');
require.extensions['.tsx']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2020}}).outputText,file);
const {FaqItem}=require('../components/faq-item.tsx');
const {FilterOptions}=require('../components/filter-options.tsx');

test('FAQ renders one native disclosure and one shared decorative indicator',()=>{
 const html=renderToStaticMarkup(React.createElement(FaqItem,{question:'How much?'},'Confirmed after measure.'));
 assert.match(html,/<details class="vt-faq-item">/);
 assert.match(html,/<summary>How much\?/);
 assert.equal((html.match(/vt-faq-indicator/g)||[]).length,1);
 assert.match(html,/Confirmed after measure\./);
 assert.match(html,/aria-hidden="true"/);
});
test('filter selection, optional counts and callbacks retain their meaning',()=>{
 let selected;
 const tree=FilterOptions({options:[{value:'',label:'All'},{value:'robe',label:'Wardrobes',count:2}],value:'robe',onChange:v=>selected=v,label:'Filter storage'});
 const buttons=tree.props.children;
 assert.equal(buttons[0].props['aria-pressed'],false);
 assert.equal(buttons[1].props['aria-pressed'],true);
 buttons[0].props.onClick();assert.equal(selected,'');
 const html=renderToStaticMarkup(tree);
 assert.match(html,/role="group"/);assert.match(html,/<span>2<\/span>/);
});
test('shared CSS parses and shared closing appearance has no homepage exception',()=>{
 const postcss=require('postcss');
 for(const file of ['globals','shop','catalog','design-polish','collection-refinements','shared-ui','service-area-refinement','photo-comparison','hero-refinement']) postcss.parse(fs.readFileSync(`app/${file}.css`,'utf8'));
 const polish=fs.readFileSync('app/design-polish.css','utf8');
 assert(!/body:has\(\.home-first-screen\) \.site-closing/.test(polish));
 const layout=fs.readFileSync('app/layout.tsx','utf8');
 assert.equal((layout.match(/shared-ui\.css/g)||[]).length,1);
});
