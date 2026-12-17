import { type Design, type Wall, activeWalls, getRun, runWidth, bayWidths, shelfLevels, railLevels, hasDrawers, drawerFronts, drawerGeometry, drawerOuterWidth, boundaryUsesCleat, storageTop, wallCleats, wallDepth, isCarcass } from './planner-layouts';

export const escapeMarkup = (value: string) => value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!));
import {slidingAccess,usesSliding} from './sliding-access';
const names: Record<Wall,string> = {back:'WALL A',left:'LEFT WALL B',right:'RIGHT WALL C'};

/** Shared by product galleries and saved design sheets. All dimensions come from the planner. */
export function elevationSvg(design: Design, wall: Wall): string {
 const bays=getRun(design,wall), width=runWidth(design,wall), sizes=bayWidths(bays,width);
 const scale=Math.min(580/width,320/design.height), left=60+(580-width*scale)/2, bottom=416;
 const x=(mm:number)=>left+mm*scale, y=(mm:number)=>bottom-mm*scale;
 const top=storageTop(design.height), carcass=isCarcass(design), depth=carcass?wallDepth(design,wall):Math.min(445,wallDepth(design,wall));
 const line=(a:number,b:number,c:number,d:number,extra='')=>`<path d="M${a} ${b}L${c} ${d}" ${extra}/>`;
 const text=(a:number,b:number,value:string,size=11)=>`<text x="${a}" y="${b}" font-size="${size}" text-anchor="middle" fill="#202020" stroke="none">${escapeMarkup(value)}</text>`;
 const dimension=(a:number,b:number,c:number,label:string)=>line(a,c,b,c)+line(a,c-4,a,c+4)+line(b,c-4,b,c+4)+text((a+b)/2,c-6,label);
 const board=(a:number,b:number,w:number,h:number)=>`<rect x="${x(a)}" y="${y(b+h)}" width="${w*scale}" height="${Math.max(1,h*scale)}" fill="white"/>`;
 let out=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 510" role="img" aria-label="${names[wall]} dimensioned interior elevation" style="background:white;font-family:Arial,sans-serif"><rect width="760" height="510" fill="white"/><g stroke="#202020" stroke-width="1" fill="none">`;
 out+=`<rect x="24" y="16" width="712" height="30"/>`+text(380,36,`${names[wall]} · ${design.room.toUpperCase()} · ${design.finish.toUpperCase()}`,12);
 out+=line(x(0),y(design.height),x(width),y(design.height),'stroke="#aaa" stroke-dasharray="3 4"');
 out+=dimension(x(0),x(width),y(top)-25,`${Math.round(width)}`)+board(0,top-8,width,16);
 if(carcass)out+=board(0,0,width,100);
 let offset=16;
 bays.forEach((bay,i)=>{
  const w=sizes[i];
  shelfLevels(bay,design.height).forEach(h=>out+=board(offset,h-8,w,16));
  railLevels(bay.kind,design.height).forEach(h=>{out+=line(x(offset),y(h),x(offset+w),y(h),'stroke-width="2"')+text(x(offset+w/2),y(h)+14,`RAIL ${Math.round(h)}`,9);});
  if(hasDrawers(bay.kind))out+=board(offset,10,w,120)+board(offset,drawerGeometry.cap-8,w,16);
  if(hasDrawers(bay.kind))drawerFronts().forEach(f=>{out+=board(offset,f.bottom,w,f.height)+line(x(offset+w*.4),y(f.bottom+f.height-20),x(offset+w*.6),y(f.bottom+f.height-20));});
  const upperCount=design.height-top>=400?Math.min(2,design.upperShelves??0):0;
  for(let row=0;row<upperCount;row++){const uw=Math.min(w,design.upperShelfWidth??1000);out+=board(offset+(w-uw)/2,top+(design.height-top)*(row+1)/(upperCount+1)-8,uw,16);}
  if(hasDrawers(bay.kind))out+=text(x(offset+w/2),bottom+40,`${drawerOuterWidth(bay)} incl. sides`,9);
  out+=dimension(x(offset),x(offset+w),bottom+23,`${Math.round(w)}`);offset+=w+16;
 });
 for(let i=0;i<=bays.length;i++){
  const pos=16*i+sizes.slice(0,i).reduce((a,b)=>a+b,0);
  if(!carcass&&boundaryUsesCleat(bays,wall,i))wallCleats(bays[i===0?0:bays.length-1],design.room,design.height,wallDepth(design,wall)).forEach(c=>out+=board(pos,c.bottom,16,c.top-c.bottom));
  else out+=board(pos,carcass?100:0,16,top-(carcass?100:0)-8);
 }
 if(wall==='back'&&usesSliding(design)){
  const access=slidingAccess(design);
  out+=text(380,66,`${access.doorCount} SLIDING DOORS · JOIN ALLOWANCE 50 · ${access.valid?'NOMINAL ACCESS CHECK':'DRAWER ACCESS CONFLICT'}`,10);
  access.zones.slice(1).forEach(z=>{const join=z.start-50;out+=line(x(join),y(top),x(join),bottom,'stroke="#777" stroke-dasharray="4 4"');});
 }
 const dx=x(width)+27;
 out+=line(dx,y(top),dx,bottom)+line(dx-4,y(top),dx+4,y(top))+line(dx-4,bottom,dx+4,bottom);
 out+=`<text x="${dx+15}" y="${y(top/2)}" transform="rotate(-90 ${dx+15} ${y(top/2)})" text-anchor="middle" fill="#202020" stroke="none" font-size="11">${top} STORAGE</text>`;
 out+=line(x(width)-18,y(top)-8,x(width)-2,y(top)-20)+text(x(width)-12,y(top)-36,`${depth} DEEP`,9);
 out+=text(380,473,`OPENING H ${design.height} · CLEAR DEPTH ${wallDepth(design,wall)} · BOARD 16 · CLEAR SECTION WIDTHS SHOWN`,10);
 out+=text(380,491,`${carcass?'Carcass / plinth 100. ':''}Fronts omitted for interior view. Design drawing — site dimensions to be verified.`,10);
 if(carcass&&design.facade)out+=text(380,79,`${design.facade.mirrorCentre?'CENTRE MIRROR / WHITE OUTER LEAVES':'PLAIN WHITE HINGED LEAVES'} · ${design.facade.handles.toUpperCase()} HANDLES`,10);
 return out+'</g></svg>';
}
export function designDrawings(design:Design){return activeWalls(design.shape).map(wall=>({wall,name:names[wall],svg:elevationSvg(design,wall)}));}
export function designAttachments(design:Design,visual:string|null){return {version:1,createdAt:new Date().toISOString(),visual:visual?{mimeType:'image/jpeg',dataUrl:visual}:null,drawings:designDrawings(design)};}
export function designSheetHtml(design:Design,attachments:ReturnType<typeof designAttachments>){
 return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>VT Wardrobes — design sheet</title><style>body{font:14px Arial;color:#222;max-width:1100px;margin:32px auto;padding:0 24px}header{border-bottom:2px solid;padding-bottom:16px}h1{font-size:24px}img{display:block;max-width:100%;max-height:480px;margin:24px auto}section{break-inside:avoid}svg{display:block;width:100%;max-height:640px}button{padding:12px;margin:16px 0}@media print{button{display:none}body{margin:0}section{break-before:page}}</style><header><h1>VT Wardrobes · ${escapeMarkup(design.layout)}</h1><p>${escapeMarkup(design.room)} · ${escapeMarkup(design.shape)} · ${escapeMarkup(design.finish)}</p><p>Design reference only. Final dimensions, construction and price require confirmation.</p></header><button onclick="window.print()">Print / Save as PDF</button>${attachments.visual?`<img alt="Saved 3D view of this design" src="${attachments.visual.dataUrl}">`:'<p>3D image unavailable on this device. Dimensioned plans are included below.</p>'}${attachments.drawings.map(d=>`<section>${d.svg}</section>`).join('')}</html>`;
}
