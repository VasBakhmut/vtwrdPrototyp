import { Design, defaultRun, fitPreset, presets, photoPresets, pantryPresets, garagePresets, defaultRoomBay } from './planner-layouts';
import { freestandingVariants } from './freestanding-variants';
import { catalogPhotoSpecs } from './catalog-photo-specs';

function design(room:string,shape:string,width:number,wallB:number,wallC:number,bays:Design['bays'],name:string):Design{
  return {room,shape,width,wallB,wallC,height:2100,depth:520,finish:'Classic White',doors:room==='Built-in wardrobe'?'Mirrored sliding':'Open wardrobe',layout:name,bays:fitPreset(bays,width,defaultRoomBay(room)),leftBays:defaultRun(room,wallB-445),rightBays:defaultRun(room,wallC-445)};
}
const baseTemplates=[
 {id:'builtin-everyday',category:'Built-in',name:'Everyday built-in',description:'Double hanging, four drawers and room for longer outfits.',design:design('Built-in wardrobe','Straight',2400,2400,2400,presets[0].bays,'Everyday built-in')},
 {id:'niche-shoes',category:'Built-in',name:'A niche for shoes & clothes',description:'Low shoe shelves and a drawer tower inside an existing opening.',design:design('Reach-in or niche','Straight',1500,2400,2400,photoPresets[0].bays,'A niche for shoes & clothes')},
 {id:'walkin-straight',category:'Walk-in',name:'One-wall dressing space',description:'An open wall of hanging, drawers and shelving.',design:design('Walk-in robe','Straight',2400,2400,2400,presets[3].bays,'One-wall dressing space')},
 {id:'walkin-l',category:'Walk-in',name:'The L-shaped walk-in',description:'Two connected walls, with room to personalise each section.',design:design('Walk-in robe','L-shaped',2400,2200,2200,presets[0].bays,'The L-shaped walk-in')},
 {id:'walkin-u',category:'Walk-in',name:'Three walls, your way',description:'A U-shaped room with independent left and right wall lengths.',design:design('Walk-in robe','U-shaped',2600,2400,1800,presets[0].bays,'Three walls, your way')},
 {id:'pantry-l',category:'Pantry',name:'Everyday corner pantry',description:'Closer shelf levels for jars, tins and everyday essentials.',design:design('Walk-in pantry','L-shaped',1800,1800,1800,pantryPresets[0].bays,'Everyday corner pantry')},
 {id:'pantry-u',category:'Pantry',name:'The family pantry',description:'Three open shelf runs, with larger openings for baskets.',design:design('Walk-in pantry','U-shaped',2400,2000,1600,pantryPresets[2].bays,'The family pantry')},
 {id:'garage',category:'Garage',name:'Boxes & equipment',description:'Taller shelf openings for storage tubs and household supplies.',design:design('Garage storage','Straight',2400,2400,2400,garagePresets[0].bays,'Boxes & equipment')},
 {id:'builtin-compact',category:'Built-in',name:'Compact drawer & hanging',description:'Two hanging levels and four drawers in a 1500 mm opening.',design:design('Built-in wardrobe','Straight',1500,2400,2400,presets[2].bays,'Compact drawer & hanging')},
 {id:'builtin-shared',category:'Built-in',name:'Shared wardrobe for two',description:'Two four-drawer towers with separate double-hanging zones between them.',design:design('Built-in wardrobe','Straight',3000,2400,2400,presets[4].bays,'Shared wardrobe for two')},
 {id:'builtin-hanging',category:'Built-in',name:'More room to hang',description:'Long garments on one side, double hanging across the other two sections.',design:design('Built-in wardrobe','Straight',2400,2400,2400,presets[1].bays,'More room to hang')},
 {id:'pantry-straight',category:'Pantry',name:'One-wall pantry',description:'Aligned shelving across two bays, with two extra low shelves on the left and basket space on the right.',design:design('Walk-in pantry','Straight',1800,1800,1800,[
  {kind:'shelves',shelves:6,shelfLevelsMm:[50,300,550,850,1150,1450]},
  {kind:'shelves',shelves:4,shelfLevelsMm:[550,850,1150,1450]},
 ],'One-wall pantry')},
 ...freestandingVariants.map(v=>({id:v.id,category:'Freestanding',name:v.name,description:v.facade+'. An 1800 mm cabinet with its own sides, back, base and recessed plinth.',design:{...design('Build-out','Straight',1800,1800,1800,presets[1].bays,v.name),depth:600,buildOutType:'carcass' as const,doors:'Hinged'}})),
];
export const plannerTemplates=baseTemplates.map(t=>({...t,design:{...t.design,...structuredClone(catalogPhotoSpecs[t.id]??{})}}));
export function findPlannerTemplate(id:string){return plannerTemplates.find(t=>t.id===id);}
