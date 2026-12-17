import { Design, Wall, activeWalls, bayWidths, boundaryUsesCleat, wallCleats, countsForDesign, drawerGeometry, getRun, hasDrawers, isOpenRoom, layoutFits, railLevels, readSavedDesign, runWidth, shelfLevels, uprightDepth, wallDepth, storageTop, isCarcass, hingedFits, drawerOuterWidth } from './planner-layouts';

import {slidingAccess,usesSliding,slidingDoorCount} from './sliding-access';
export type Part = {
  id:string; wall:Wall; section?:number;
  kind:'top-panel'|'shelf'|'upright'|'wall-cleat'|'drawer-unit'|'drawer-cap'|'rail'|'door-panel'|'track-set'|'carcass-base'|'carcass-back'|'kicker'|'bulkhead';
  quantity:number; lengthMm:number; depthMm?:number; thicknessMm?:number;
  elevationMm?:number; note?:string;
};
export type PlannerResult = ReturnType<typeof buildPlannerResult>;
// No purchasing rates belong in this module: it is used in the browser.
// Dimensions describe the current design, NOT approved cutting dimensions.
export function buildPlannerResult(input:Design){
  const design=readSavedDesign(input);
  if(!design)throw new Error('Invalid planner design');
  const parts:Part[]=[];
  const issues:string[]=[];
  const topHeight=storageTop(design.height);
  for(const wall of activeWalls(design.shape)){
    const clearDepth=wallDepth(design,wall),depth=Math.min(445,clearDepth);
    const bays=getRun(design,wall),width=runWidth(design,wall),widths=bayWidths(bays,width);
    if(!layoutFits(bays,width)){issues.push(`${wall}: layout does not fit the run; adjust sections before calculating materials.`);continue;}
    const add=(p:Omit<Part,'id'|'wall'>)=>parts.push({...p,id:`${wall}-${parts.length+1}`,wall});
    add({kind:'top-panel',quantity:1,lengthMm:width,depthMm:isCarcass(design)?clearDepth:depth,thicknessMm:16,elevationMm:topHeight,note:'Continuous design run; stock lengths and joints require confirmation.'});
    // One physical support per boundary, not one per neighbouring bay or per render segment.
    for(let boundary=0;boundary<=bays.length;boundary++){
      if(!isCarcass(design)&&boundaryUsesCleat(bays,wall,boundary)){
        const adjacent=bays[boundary===0?0:bays.length-1];
        for(const cleat of wallCleats(adjacent,design.room,design.height,clearDepth))add({kind:'wall-cleat',quantity:1,lengthMm:cleat.depth,depthMm:cleat.top-cleat.bottom,thicknessMm:16,elevationMm:cleat.bottom,note:`Boundary ${boundary+1}. Narrow horizontal wall fixing; upper and lower rail cleats use the same profile. Fixing specification requires site confirmation.`});
        continue;
      }
      const neighbours=bays.slice(Math.max(0,boundary-1),Math.min(bays.length,boundary+1));
      const cuts=[0,...neighbours.flatMap(b=>shelfLevels(b,design.height)),drawerGeometry.cap,topHeight].filter(y=>y>=0&&y<=topHeight).sort((a,b)=>a-b);
      const profile=[...new Set(cuts)].slice(1).map((y,i,all)=>uprightDepth(neighbours,design.room,((i?all[i-1]:0)+y)/2,clearDepth));
      const supportDepth=isCarcass(design)?clearDepth:Math.max(...profile);
      add({kind:'upright',quantity:1,lengthMm:topHeight-(isCarcass(design)?100:0),depthMm:supportDepth,thicknessMm:16,elevationMm:isCarcass(design)?100:0,note:`Boundary ${boundary+1}. ${new Set(profile).size>1?'Stepped profile: blank depth only; cut shape requires review.':'Preview support; wall-end fixing/need must be confirmed.'}`});
    }
    bays.forEach((bay,i)=>{
      const length=widths[i];
      for(const elevation of shelfLevels(bay,design.height)){
        add({kind:'shelf',section:i+1,quantity:1,lengthMm:length,depthMm:depth,thicknessMm:16,elevationMm:elevation,note:'Shelf between the inner faces of the continuous dividers.'});
      }
      const upperCount=design.height-topHeight>=400?design.upperShelves??0:0;
      for(let row=0;row<upperCount;row++)add({kind:'shelf',section:i+1,quantity:1,lengthMm:Math.min(length,design.upperShelfWidth??1000),depthMm:depth,thicknessMm:16,elevationMm:topHeight+(design.height-topHeight)*(row+1)/(upperCount+1),note:'Upper shelf with wall fixing; substrate and loads require review.'});
      if(hasDrawers(bay.kind)){
        add({kind:'drawer-unit',section:i+1,quantity:1,lengthMm:drawerOuterWidth(bay),depthMm:depth,note:`Four-drawer set: ${drawerOuterWidth(bay)} mm outside / ${length} mm clear. Outside size includes two 16 mm sides; sides and cap are listed separately for material costing, not added to this outside size.`});
        add({kind:'drawer-cap',section:i+1,quantity:1,lengthMm:length,depthMm:depth,thicknessMm:16,elevationMm:drawerGeometry.cap});
      }
      for(const elevation of railLevels(bay.kind,design.height))add({kind:'rail',section:i+1,quantity:1,lengthMm:length,elevationMm:elevation,note:'Centreline 265 mm from wall. End fittings/cutting deductions not yet specified.'});
    });
  }
  if(design.room==='Build-out'){
    if(isCarcass(design)){
      parts.push({id:'carcass-base',wall:'back',kind:'carcass-base',quantity:1,lengthMm:design.width,depthMm:design.depth,thicknessMm:16,elevationMm:100});
      parts.push({id:'carcass-back',wall:'back',kind:'carcass-back',quantity:1,lengthMm:design.width,depthMm:topHeight,thicknessMm:16,note:'Preview backing; material and joints to be confirmed.'});
      parts.push({id:'kicker',wall:'back',kind:'kicker',quantity:1,lengthMm:design.width,depthMm:100,thicknessMm:16});
    }else parts.push({id:'bulkhead',wall:'back',kind:'bulkhead',quantity:1,lengthMm:design.width,depthMm:150,note:'Bulkhead and opening construction require site specification.'});
  }
  if(!isOpenRoom(design.room)&&design.doors!=='Open wardrobe'){
    if(design.doors==='Hinged'){
      if(!hingedFits(design))issues.push('Hinged layout invalid: each leaf needs a structural bay no wider than 600 mm including its divider.');
      else bayWidths(design.bays,design.width).forEach((width,i)=>parts.push({id:`hinged-${i+1}`,wall:'back',section:i+1,kind:'door-panel',quantity:1,lengthMm:width+13,depthMm:topHeight-103,note:`${design.facade?.mirrorCentre&&i===Math.floor(design.bays.length/2)?'Mirror-faced':'Plain white'} hinged leaf; ${design.facade?.handles??'silver'} handle. One leaf per bay above 100 mm kicker. Hinge clearance, overlay and final deductions require confirmation.`}));
      issues.push('Hinged hardware, drawer pull-out clearance, backing and kicker require a manufacturing review; no drawer spans a divider.');
    }
    else{
      const n=slidingDoorCount(design.width);
      const panelWidth=(design.width+20*(n-1))/n;
      parts.push({id:'front-panels',wall:'back',kind:'door-panel',quantity:n,lengthMm:panelWidth,depthMm:design.height,note:'Nominal overlapping coverage × opening height, not a glass/frame cutting size.'});
      parts.push({id:'front-tracks',wall:'back',kind:'track-set',quantity:1,lengthMm:design.width,depthMm:n===2?82:180,note:'Top/bottom track assembly; supplier PLM inclusions require confirmation.'});
      if(panelWidth>1200||panelWidth<400)issues.push('Door panel coverage is outside 400–1200 mm. Confirm frame deductions and door count.');
      issues.push('Door product family, height deductions, hardware and opening access require review.');
    }
  }
  const access=slidingAccess(design);
  if(usesSliding(design)){
    for(const b of access.conflicts)issues.push(`Section ${b.section}: drawer unit ${Math.round(b.start)}–${Math.round(b.end)} mm overlaps a sliding-door join. Reposition before ordering.`);
    issues.push('Sliding access uses a nominal 50 mm allowance at door joins; confirm actual tracks, overlap and drawer travel.');
  }
  issues.push(`Interior top shelf is ${topHeight} mm; remaining room height stays open unless upper shelves are selected.`);
  issues.push('Fixings, cleats, brackets, fillers, edging, stock/waste, delivery and installation are not fully specified.');
  if(parts.some(p=>p.kind==='drawer-unit'))issues.push('Drawer outside sizes include both 16 mm sides: 458/508/608 mm outside = 426/476/576 mm clear. Shared physical dividers are counted once.');
  if(design.shape!=='Straight')issues.push('Corner supports and continuous shelf joints require manufacturing review; this schedule follows the current preview.');
  if(design.finish!=='Classic White')issues.push('Special-order material requires supplier quote.');
  const boardKinds=['top-panel','shelf','upright','wall-cleat','drawer-cap','carcass-base','carcass-back','kicker'];
  const boardMetresByDepth:Record<string,number>={};
  parts.filter(p=>boardKinds.includes(p.kind)).forEach(p=>{const key=String(p.depthMm);boardMetresByDepth[key]=(boardMetresByDepth[key]??0)+p.lengthMm*p.quantity/1000;});
  return {slidingAccess:usesSliding(design)?access:null,schemaVersion:1 as const,status:'review-required' as const,design,parts,
    totals:{...countsForDesign(design),drawerUnits:parts.filter(p=>p.kind==='drawer-unit').length,boardMetresByDepth,railMetres:parts.filter(p=>p.kind==='rail').reduce((sum,p)=>sum+p.lengthMm*p.quantity/1000,0)},
    estimate:{status:'unavailable' as const,amount:null,currency:'AUD',reason:'Component pricing, installation and margin must be approved before an estimate is shown.'},
    issues:[...new Set(issues)],disclaimer:'Design summary only. Final dimensions, specification and price are confirmed after the free measure.'};
}

export function customerSummary(result:PlannerResult){
  const {design,totals,estimate,disclaimer}=result;
  return {schemaVersion:1,slidingAccess:result.slidingAccess,configuration:design,room:design.room,shape:design.shape,finish:design.finish,front:design.doors,
    dimensions:{widthMm:design.width,rightWallMm:design.shape==="U-shaped"?(design.wallC??design.wallB):null,sideWallMm:design.shape==='Straight'?null:design.wallB,openingHeightMm:design.height,clearDepthMm:design.depth},
    walls:activeWalls(design.shape).map(wall=>({wall,widthMm:runWidth(design,wall),clearDepthMm:wallDepth(design,wall),sections:getRun(design,wall)})),
    includes:{internalShelves:totals.shelves,drawers:totals.drawers,hangingRails:totals.rails},estimate,disclaimer};
}
