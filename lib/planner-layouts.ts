export type BayKind = "double" | "long" | "drawers" | "shelves" | "shoes" | "hanging-shoes" | "hanging-drawers" | "low-shoes";
export type ShelfSpacing = "even" | "tall-bottom" | "tall-middle";
/** `width` is an optional custom clear width (mm) for a non-drawer section; without it the section shares the leftover space. */
export type Bay = { kind: BayKind; shelves: number; spacing?: ShelfSpacing; width?: number; drawerWidth?:458|508|608; shelfLevelsMm?:number[] };
export const DRAWER_WIDTHS=[458,508,608] as const;
export function drawerOuterWidth(b:Bay){return b.drawerWidth??508;}
export function drawerClearWidth(b:Bay){return drawerOuterWidth(b)-32;}
/** Narrow hanging remainder is allowed; shelving still needs the usual 350 mm. */
export function bayMinWidth(b:Bay){return ['long','double','hanging-shoes'].includes(b.kind)?300:350;}
export const BAY_MIN_WIDTH = 350, BAY_MAX_WIDTH = 1000;
/** Standard clear depths offered in the planner (mm). Anything else is entered as a custom value. */
export const STANDARD_DEPTHS = [
  { mm: 445, note: "Shelves & pantry" },
  { mm: 520, note: "Recommended" },
  { mm: 600, note: "Deep wardrobe" },
] as const;
export type StorageStyle = "wardrobe" | "pantry" | "garage";
export type LayoutPreset = { id: string; name: string; description: string; bays: Bay[] };
export const bayNames: Record<BayKind, string> = {
  "hanging-shoes":"Hanging + low shoe shelves", "hanging-drawers":"Hanging + 4 drawers", "low-shoes":"Low shoe cabinet",
  double: "Double hanging", long: "Long hanging", drawers: "4 drawers + shelves", shelves: "Shelving", shoes: "Shoe shelves",
};
export const presets: LayoutPreset[] = [
  { id: "everyday", name: "Everyday balance", description: "A place for hanging and folded clothes.", bays: [{kind:"double",shelves:0},{kind:"drawers",shelves:2},{kind:"long",shelves:0}] },
  { id: "hanging", name: "Room to hang", description: "Long outfits and two levels of everyday hanging.", bays: [{kind:"long",shelves:0},{kind:"double",shelves:0},{kind:"double",shelves:0}] },
  { id: "compact", name: "Simply organised", description: "Four drawers beside a generous hanging section.", bays: [{kind:"double",shelves:0},{kind:"drawers",shelves:2}] },
  { id: "folded", name: "More folded storage", description: "Shelves, four drawers and space for shorter clothes.", bays: [{kind:"shelves",shelves:5},{kind:"drawers",shelves:2},{kind:"double",shelves:0}] },
  { id: "shared", name: "Made for two", description: "Matching drawer towers and hanging in the middle.", bays: [{kind:"drawers",shelves:2},{kind:"double",shelves:0},{kind:"double",shelves:0},{kind:"drawers",shelves:2}] },
  { id: "shelving", name: "Everything on a shelf", description: "Open shelving for pantry essentials or folded storage.", bays: [{kind:"shelves",shelves:5},{kind:"shelves",shelves:5},{kind:"shoes",shelves:6}] },
];
// Layouts interpreted from the client's installation photos, not fabrication drawings.
export const photoPresets: LayoutPreset[] = [
  {id:"photo-niche-shoes",name:"Niche with shoe storage",description:"Low shoe shelves below hanging, beside four drawers.",bays:[{kind:"hanging-shoes",shelves:2},{kind:"drawers",shelves:3}]},
  {id:"photo-centre-tower",name:"Central drawer tower",description:"A drawer tower between double hanging and shoes below long hanging.",bays:[{kind:"double",shelves:0},{kind:"drawers",shelves:3},{kind:"hanging-shoes",shelves:2}]},
  {id:"photo-side-tower",name:"Side tower & hanging",description:"Four drawers and open shelves at one side of the niche.",bays:[{kind:"long",shelves:0},{kind:"drawers",shelves:3}]},
  {id:"photo-low-shoes",name:"Low shoe corner",description:"A low shoe cabinet with clear space above, next to hanging.",bays:[{kind:"long",shelves:0},{kind:"low-shoes",shelves:3}]},
  {id:"photo-hanging-drawers",name:"Drawers below hanging",description:"A full-depth drawer-and-hanging tower between long and double hanging.",bays:[{kind:"long",shelves:0},{kind:"hanging-drawers",shelves:0},{kind:"double",shelves:0}]},
  {id:"photo-shelf-tower",name:"Open shelf tower",description:"A full-height shelf section beside two hanging levels.",bays:[{kind:"double",shelves:0},{kind:"shelves",shelves:5}]},
];
export function hasDrawers(kind:BayKind){return kind==="drawers"||kind==="hanging-drawers";}
export function railCount(kind:BayKind){return kind==="double"?2:["long","hanging-shoes","hanging-drawers"].includes(kind)?1:0;}
export function maxShelves(kind:BayKind){return ["double","long","hanging-drawers"].includes(kind)?0:kind==="drawers"||kind==="hanging-shoes"||kind==="low-shoes"?3:7;}
export function supportsSpacing(kind:BayKind){return ["drawers","shelves","shoes"].includes(kind);}
export function replaceBay(kind:BayKind,room:string):Bay{return kind==="shelves"&&storageStyle(room)!=="wardrobe"?defaultRoomBay(room):defaultBay(kind);}
export const STORAGE_TOP = 1800;
export function storageTop(height:number){return Math.min(STORAGE_TOP,height-150);}
export function railLevels(kind:BayKind,height:number):number[]{const shelf=storageTop(height),top=shelf-48;return railCount(kind)===2?[top,(shelf-120)/2]:railCount(kind)===1?[top]:[];}
// Preview geometry, not a fabrication specification. Shared with SVG cards.
export const drawerGeometry={count:4,bottom:100,pitch:180,frontHeight:170,cap:820} as const;
export function drawerFronts(){return Array.from({length:drawerGeometry.count},(_,i)=>({bottom:drawerGeometry.bottom+i*drawerGeometry.pitch,height:drawerGeometry.frontHeight}));}
export function uprightDepth(bays:Bay[],room:string,y:number,depth:number):number{
  // A shelf-bearing bay needs continuous sides at the shelf depth, including
  // hanging + shoes and low shoe cabinets. A single mid-height sample must not
  // turn their sides into recessed 290 mm hanging-only supports.
  const cabinet=bays.some(b=>hasDrawers(b.kind)||storageStyle(room)==="wardrobe"&&(b.shelves>0||["shelves","shoes","low-shoes"].includes(b.kind)));
  return cabinet?Math.min(445,depth):supportDepth(depth);
}
export function validBay(value:unknown,room?:string):value is Bay{
  if(!value||typeof value!=="object")return false;
  const b=value as Bay;
  if(b.shelfLevelsMm!==undefined&&(!Array.isArray(b.shelfLevelsMm)||b.kind!=="shelves"||b.shelfLevelsMm.length!==b.shelves||!b.shelfLevelsMm.every((h,i,a)=>Number.isFinite(h)&&h>=16&&h<STORAGE_TOP-16&&(i===0||h-a[i-1]>=32))))return false;
  return Object.hasOwn(bayNames,b.kind)&&(!room||kindsForRoom(room).includes(b.kind))&&Number.isInteger(b.shelves)&&b.shelves>=0&&b.shelves<=maxShelves(b.kind)&&(b.drawerWidth===undefined||(hasDrawers(b.kind)&&DRAWER_WIDTHS.includes(b.drawerWidth)))&&(b.spacing===undefined||["even","tall-bottom","tall-middle"].includes(b.spacing))&&(b.width===undefined||(!hasDrawers(b.kind)&&Number.isFinite(b.width)&&b.width>=bayMinWidth(b)&&b.width<=BAY_MAX_WIDTH));
}
export function supportDepth(depth:number){return Math.min(290,depth);}
export const pantryPresets: LayoutPreset[] = [
  {id:"pantry-everyday",name:"Everyday pantry",description:"Closely spaced shelves for jars, tins and staples.",bays:[{kind:"shelves",shelves:6},{kind:"shelves",shelves:6},{kind:"shelves",shelves:6}]},
  {id:"pantry-appliances",name:"Appliance space",description:"A taller lower opening for appliances and baskets.",bays:[{kind:"shelves",shelves:5,spacing:"tall-bottom"},{kind:"shelves",shelves:4,spacing:"tall-bottom"},{kind:"shelves",shelves:6}]},
  {id:"pantry-family",name:"Family pantry",description:"Small everyday items above, larger baskets below.",bays:[{kind:"shelves",shelves:6},{kind:"shelves",shelves:5,spacing:"tall-bottom"},{kind:"shelves",shelves:5,spacing:"tall-bottom"}]},
  {id:"pantry-drawers",name:"Shelves & drawers",description:"Four drawers for smaller items alongside open shelves.",bays:[{kind:"shelves",shelves:6},{kind:"drawers",shelves:3},{kind:"shelves",shelves:5}]},
  {id:"pantry-mixed",name:"Mixed shelf heights",description:"A tall middle opening between everyday shelf levels.",bays:[{kind:"shelves",shelves:5,spacing:"tall-middle"},{kind:"shelves",shelves:6},{kind:"shelves",shelves:5,spacing:"tall-middle"}]},
  {id:"pantry-compact",name:"Compact pantry",description:"Two simple shelf towers for a smaller opening.",bays:[{kind:"shelves",shelves:6},{kind:"shelves",shelves:5,spacing:"tall-bottom"}]},
];
export const garagePresets: LayoutPreset[] = [
  {id:"garage-everyday",name:"Boxes & equipment",description:"Fewer shelf levels with room for storage tubs.",bays:[{kind:"shelves",shelves:3,spacing:"tall-bottom"},{kind:"shelves",shelves:3,spacing:"tall-bottom"},{kind:"shelves",shelves:3,spacing:"tall-bottom"}]},
  {id:"garage-tall",name:"Tall storage",description:"Large lower openings for bulky everyday equipment.",bays:[{kind:"shelves",shelves:2,spacing:"tall-bottom"},{kind:"shelves",shelves:2,spacing:"tall-bottom"},{kind:"shelves",shelves:3}]},
  {id:"garage-organised",name:"Small parts & boxes",description:"A four-drawer tower between taller shelving bays.",bays:[{kind:"shelves",shelves:3},{kind:"drawers",shelves:2},{kind:"shelves",shelves:3,spacing:"tall-bottom"}]},
  {id:"garage-mixed",name:"Mixed-size storage",description:"Different shelf heights for different-size containers.",bays:[{kind:"shelves",shelves:4},{kind:"shelves",shelves:2,spacing:"tall-middle"},{kind:"shelves",shelves:3}]},
  {id:"garage-shelves",name:"Shelf wall",description:"Regular shelf levels across the whole wall.",bays:[{kind:"shelves",shelves:4},{kind:"shelves",shelves:4},{kind:"shelves",shelves:4}]},
  {id:"garage-compact",name:"Compact garage",description:"A smaller run for boxes and household supplies.",bays:[{kind:"shelves",shelves:3,spacing:"tall-bottom"},{kind:"shelves",shelves:4}]},
];
export function storageStyle(room: string): StorageStyle { return room === "Walk-in pantry" ? "pantry" : room === "Garage storage" ? "garage" : "wardrobe"; }
export function presetsForRoom(room: string): LayoutPreset[] { const style=storageStyle(room); return style === "pantry" ? pantryPresets : style === "garage" ? garagePresets : [...presets,...photoPresets]; }
export function kindsForRoom(room:string): BayKind[] { return storageStyle(room)==="wardrobe"?["double","long","drawers","shelves","shoes","hanging-shoes","hanging-drawers","low-shoes"]:["shelves","drawers"]; }
export function defaultRoomBay(room:string): Bay { const style=storageStyle(room); return style==="pantry"?{kind:"shelves",shelves:6}:style==="garage"?{kind:"shelves",shelves:3,spacing:"tall-bottom"}:defaultBay("double"); }
// Actual shelf elevations, shared by preview and tests. The larger opening is a
// layout preference, not a load-bearing claim. Snap to the confirmed 50 mm pitch.
export function shelfLevels(bay:Bay,height:number): number[] {
  if(!Number.isFinite(height)||bay.shelves<=0||maxShelves(bay.kind)===0)return [];
  // Photographic packages retain a shared set of elevations across bays.
  // Other presets retain their existing spacing calculation. Low openings scale
  // the reference elevations together, so aligned shelves remain aligned.
  if(bay.shelfLevelsMm&&validBay(bay))return bay.shelfLevelsMm.map(h=>Math.round(h*Math.min(1,storageTop(height)/STORAGE_TOP)));
  if(bay.kind==="hanging-shoes"||bay.kind==="low-shoes")return Array.from({length:Math.min(3,bay.shelves)},(_,i)=>200*(i+1));
  if(bay.kind==="hanging-drawers")return [];
  const low=bay.kind==="drawers"?850:100, high=Math.max(low+200,storageTop(height)-50);
  const count=Math.min(7,Math.max(0,Math.floor(bay.shelves)));
  const weights=Array.from({length:count+1},(_,i)=>(bay.spacing==="tall-bottom"&&i===0)||(bay.spacing==="tall-middle"&&i===Math.floor((count+1)/2))?2.4:1);
  const unit=(high-low)/weights.reduce((a,b)=>a+b,0);
  let y=low;
  return weights.slice(0,count).map(weight=>{y+=weight*unit;return Math.round(y/50)*50;});
}
export function defaultBay(kind: BayKind): Bay { return {kind,shelves:kind==="hanging-shoes"?2:kind==="low-shoes"?3:kind === "drawers" ? 2 : kind === "shelves" ? 5 : kind === "shoes" ? 6 : 0}; }
// Preview dimensions only. Supplier costs are deliberately not exposed to the browser.
export function bayWidths(bays: Bay[], width: number): number[] {
  const fixed = (b: Bay) => hasDrawers(b.kind) ? drawerClearWidth(b) : b.width;
  const used = bays.reduce((n, b) => n + (fixed(b) ?? 0), 0);
  const flexible = bays.filter(b => fixed(b) === undefined).length;
  const remaining = width - 16 * (bays.length + 1) - used;
  return bays.map(b => fixed(b) ?? remaining / Math.max(1, flexible));
}
export function layoutFits(bays: Bay[], width: number) {
  if(!Number.isFinite(width)||bays.length===0||bays.length>8||!bays.every(b=>validBay(b)))return false;
  const widths = bayWidths(bays,width);
  // Some section must stay flexible to take up the leftover space, unless the fixed widths already fill the wall exactly.
  const hasFlexible = bays.some(b => !hasDrawers(b.kind) && b.width === undefined);
  const fixedTotal = bays.reduce((n, b) => n + (hasDrawers(b.kind) ? drawerClearWidth(b) : (b.width ?? 0)), 0) + 16 * (bays.length + 1);
  return widths.every((w,i) => w >= bayMinWidth(bays[i]) && w <= BAY_MAX_WIDTH) && (hasFlexible || Math.abs(width - fixedTotal) < .5);
}
export function fitPreset(bays: Bay[], width: number, extra?: Bay): Bay[] {
  let result = bays.map(b => ({...b}));
  const addition=extra??(bays.some(b=>b.kind==="double"||b.kind==="long")?defaultBay("double"):bays.find(b=>b.kind==="shelves")??defaultBay("shelves"));
  while (!layoutFits(result,width) && result.length < 8 && bayWidths(result,width).some(w=>w>1000)) result.push({...addition});
  return result;
}
/** Keep photographic starting layouts intact; customisation is an explicit action. */
export function presetForWidth(p:LayoutPreset,width:number,room:string):Bay[]{
  return p.id.startsWith('photo-')?p.bays.map(b=>({...b})):fitPreset(p.bays,width,defaultRoomBay(room));
}
export function layoutFitExplanation(bays:Bay[],width:number):string {
  if(layoutFits(bays,width))return '';
  const sizes=bayWidths(bays,width),wide=sizes.findIndex(w=>w>BAY_MAX_WIDTH),narrow=sizes.findIndex((w,i)=>w<bayMinWidth(bays[i]));
  if(wide>=0)return `On your ${Math.round(width)} mm wall, section ${wide+1} would be ${Math.round(sizes[wide])} mm wide. This planner currently allows up to ${BAY_MAX_WIDTH} mm per section. Add a divider/section in the custom editor, or reduce the wall width.`;
  if(narrow>=0)return `On your ${Math.round(width)} mm wall, section ${narrow+1} has ${Math.max(0,Math.round(sizes[narrow]))} mm available; it needs at least ${bayMinWidth(bays[narrow])} mm. Use fewer sections or a wider opening. Drawer units include two 16 mm sides (508 mm outside / 476 mm clear as standard).`;
  return 'The fixed section widths do not fill this wall. Open the custom editor and leave one section on Automatic, or revise the widths.';
}
/** Split only the selected bay, preserving its allocated span and all other bays. */
export function splitBay(bays:Bay[],index:number,width:number):Bay[]|null {
  const b=bays[index];if(!b||hasDrawers(b.kind)||bays.length>=8)return null;
  const half=(bayWidths(bays,width)[index]-16)/2;
  if(half<BAY_MIN_WIDTH)return null;
  const next=[...bays.slice(0,index),{...b,width:half},{...b,width:half},...bays.slice(index+1)];
  return layoutFits(next,width)?next:null;
}
export function defaultRun(room:string,width:number): Bay[] {
  const template=presetsForRoom(room)[0].bays;
  const fitted=fitPreset(template,width,defaultRoomBay(room));
  if(layoutFits(fitted,width))return fitted;
  const count=Math.max(1,Math.min(8,Math.ceil((width-16)/1016)));
  return Array.from({length:count},()=>({...defaultRoomBay(room)}));
}
/** Build-out: a cabinet that stands against a flat wall and projects into the room, with its own side panels. */
export const BUILD_OUT={depth:600,minWidth:1000,maxWidth:3500} as const;
export type CabinetFacade={mirrorCentre:boolean;handles:'silver'|'black'};
export type Design={room:string;shape:string;width:number;wallB:number;wallC?:number;height:number;depth:number;depthB?:number;depthC?:number;finish:string;doors:string;layout:string;bays:Bay[];leftBays?:Bay[];rightBays?:Bay[];buildOutType?:'bulkhead'|'carcass';upperShelves?:number;upperShelfWidth?:number;facade?:CabinetFacade};
export function isCarcass(d:Pick<Design,'room'|'buildOutType'>){return d.room==='Build-out'&&d.buildOutType==='carcass';}
/** One leaf per structural bay, no door joint through a drawer unit. */
export function hingedFits(d:Design){return isCarcass(d)&&layoutFits(d.bays,d.width)&&bayWidths(d.bays,d.width).every(w=>w+16<=600);}
export function fitHingedRun(bays:Bay[],width:number):Bay[]{
 let next=bays.map(b=>({...b}));
 for(let pass=0;pass<8;pass++){
  const widths=bayWidths(next,width),index=widths.findIndex(w=>w+16>600);
  if(index<0||next.length>=8)break;
  const bay=next[index];if(hasDrawers(bay.kind))break;
  const {width:custom,...copy}=bay;
  const part=custom===undefined?copy:{...copy,width:(custom-16)/2};
  next.splice(index,1,{...part},{...part});
 }
 return next;
}
export function isOpenRoom(room:string):boolean {return room==="Walk-in robe"||room==="Walk-in pantry";}
export function normaliseFront(design:Design):Design {
 let next={...design};
 if(next.doors==='Timber-look sliding')next.doors='Mirrored sliding';
 if(isOpenRoom(next.room)||(next.doors==='Hinged'&&!isCarcass(next)))next.doors='Open wardrobe';
 if(isCarcass(next)){if(next.doors.includes('sliding'))next.doors='Open wardrobe';if(next.doors==='Hinged')next.bays=fitHingedRun(next.bays,next.width);}
 return next;
}
export type Wall = "back" | "left" | "right";
// Wall-mounted shelf ends use a short cleat, not a floor-height partition.
// Side runs join the rear shelf at opposite ends because of their rotations.
export function boundaryUsesCleat(bays:Bay[],wall:Wall,boundary:number):boolean {
  const end=boundary===0||boundary===bays.length;
  const junction=wall==='left'&&boundary===bays.length||wall==='right'&&boundary===0;
  const adjacent=bays[boundary===0?0:bays.length-1];
  return end&&!junction&&!!adjacent&&!hasDrawers(adjacent.kind)&&!['low-shoes','shoes'].includes(adjacent.kind);
}
// Face sizes from supplied manufacturing examples; fixing is confirmed at measure.
export function wallCleatFace(room:string){return storageStyle(room)==='wardrobe'?80:65;}
/** Physical wall fixings shared by the renderer, elevation and parts export. */
export function wallCleats(bay:Bay,room:string,height:number,depth:number){
  const top=storageTop(height)-8, rails=railLevels(bay.kind,height);
  // The upper 80 mm cleat meets the underside of the 16 mm top shelf.
  // Its rail centre is 40 mm below that edge; lower cleats keep the same profile.
  if(rails.length)return rails.map(y=>({bottom:y-40,top:y+40,depth:Math.min(290,depth)}));
  return [{bottom:top-wallCleatFace(room),top,depth:Math.min(445,depth)}];
}
export function selectedBayIndex(selected:number,count:number):number {
  if(count<=0)return -1;
  return Number.isInteger(selected)?Math.max(0,Math.min(selected,count-1)):0;
}
/** Clear depth of one wall run. Left (B) and right (C) default to the back wall (A) depth. */
export function wallDepth(design:Design,wall:Wall):number {return wall==='left'?design.depthB??design.depth:wall==='right'?design.depthC??design.depth:design.depth;}
export function runWidth(design:Design,wall:Wall):number {return wall==="back"?design.width:Math.max(350,(wall==="right"?(design.wallC??design.wallB):design.wallB)-Math.min(445,design.depth));}
export function getRun(design:Design,wall:Wall):Bay[]{
  if(wall==="back")return design.bays;
  const stored=wall==="left"?design.leftBays:design.rightBays;
  if(stored)return stored;
  const width=runWidth(design,wall),count=Math.max(1,Math.ceil((width-16)/1016));
  return Array.from({length:count},()=>({...defaultRoomBay(design.room)}));
}
export function activeWalls(shape:string):Wall[]{return shape==="U-shaped"?["back","left","right"]:shape==="L-shaped"?["back","left"]:["back"];}
export function countsForDesign(design:Design){const upper=design.height-storageTop(design.height)>=400?design.upperShelves??0:0;return activeWalls(design.shape).flatMap(w=>getRun(design,w)).reduce((a,b)=>({drawers:a.drawers+(hasDrawers(b.kind)?4:0),shelves:a.shelves+b.shelves+upper,rails:a.rails+railCount(b.kind)}),{drawers:0,shelves:0,rails:0});}
// Only accept the schema we can render; old v2 designs migrate without losing their back wall.
export function readSavedDesign(value:unknown):Design|null{
  if(!value||typeof value!=="object")return null;
  const d=value as Design;
  if(d.buildOutType!==undefined&&!['bulkhead','carcass'].includes(d.buildOutType))return null;
  if(d.facade!==undefined&&(!d.facade||typeof d.facade.mirrorCentre!=='boolean'||!['silver','black'].includes(d.facade.handles)))return null;
  if(d.upperShelves!==undefined&&(!Number.isInteger(d.upperShelves)||d.upperShelves<0||d.upperShelves>2))return null;
  if(d.upperShelfWidth!==undefined&&(!Number.isFinite(d.upperShelfWidth)||d.upperShelfWidth<350||d.upperShelfWidth>1000))return null;
  if(d.wallC!==undefined&&(!Number.isFinite(d.wallC)||d.wallC<1000||d.wallC>6000))return null;
  if(!["Walk-in robe","Built-in wardrobe","Build-out","Walk-in pantry","Reach-in or niche","Garage storage"].includes(d.room)||!["Straight","L-shaped","U-shaped"].includes(d.shape))return null;
  if(![d.width,d.wallB,d.height,d.depth].every(Number.isFinite)||d.width<900||d.width>6000||d.wallB<1000||d.wallB>6000||d.height<1800||d.height>3000||d.depth<445||d.depth>900)return null;
  if(!["Classic White","Prime Oak","Walnut","Charcoal"].includes(d.finish)||!["Open wardrobe","Mirrored sliding","Timber-look sliding","Hinged"].includes(d.doors)||typeof d.layout!=="string")return null;
  if(["Built-in wardrobe","Build-out","Reach-in or niche"].includes(d.room)&&d.shape!=="Straight")return null;
  for(const extra of [d.depthB,d.depthC])if(extra!==undefined&&(!Number.isFinite(extra)||extra<445||extra>900))return null;
  if(d.room==="Build-out"&&(d.depth!==BUILD_OUT.depth||d.width<BUILD_OUT.minWidth||d.width>BUILD_OUT.maxWidth))return null;
  const isRun=(run:unknown):run is Bay[]=>Array.isArray(run)&&run.length>0&&run.length<=8&&run.every(b=>validBay(b,d.room));
  if(!isRun(d.bays)||(d.leftBays!==undefined&&!isRun(d.leftBays))||(d.rightBays!==undefined&&!isRun(d.rightBays)))return null;
  const copy=structuredClone(d);
  copy.wallC??=copy.wallB;
  for(const run of [copy.bays,copy.leftBays,copy.rightBays])run?.forEach(b=>{if(!supportsSpacing(b.kind))delete b.spacing;});
  return normaliseFront(copy);
}
