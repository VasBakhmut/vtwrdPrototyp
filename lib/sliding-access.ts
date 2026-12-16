import {type Design,type Bay,bayWidths,bayMinWidth,hasDrawers,isOpenRoom,layoutFits,drawerOuterWidth} from './planner-layouts';

export const SLIDING_CLEARANCE=50;
export function slidingDoorCount(width:number){return width<=2400?2:Math.max(3,Math.ceil(width/1180));}
export function slidingZones(width:number){const n=slidingDoorCount(width);return Array.from({length:n},(_,i)=>({start:i===0?0:width*i/n+SLIDING_CLEARANCE,end:i===n-1?width:width*(i+1)/n-SLIDING_CLEARANCE}));}
export function usesSliding(d:Design){return !isOpenRoom(d.room)&&d.doors==='Mirrored sliding';}
export function drawerPositions(d:Design){let offset=0;const widths=bayWidths(d.bays,d.width);return d.bays.flatMap((b,i)=>{const start=offset;offset+=widths[i]+16;return hasDrawers(b.kind)?[{section:i+1,start,end:start+drawerOuterWidth(b),width:drawerOuterWidth(b)}]:[];});}
/** Conservative nominal access zones, not a substitute for a supplier's track/overlap specification. */
export function slidingAccess(d:Design){
 const zones=slidingZones(d.width),drawers=drawerPositions(d);
 const conflicts=usesSliding(d)?drawers.filter(b=>!zones.some(z=>b.start>=z.start-.1&&b.end<=z.end+.1)):[];
 return {doorCount:slidingDoorCount(d.width),clearance:SLIDING_CLEARANCE,zones,drawers,conflicts,valid:conflicts.length===0};
}

/** Keep section order/count and drawer sizes. Only redistribute non-drawer widths. */
export function alignSlidingDrawers(d:Design):Design|null {
 if(!usesSliding(d)||slidingAccess(d).valid)return d;
 if(!layoutFits(d.bays,d.width))return null;
 const sizes=bayWidths(d.bays,d.width),indices=d.bays.map((b,i)=>hasDrawers(b.kind)?i:-1).filter(i=>i>=0),zones=slidingZones(d.width);
 const original=drawerPositions(d),starts:number[]=[];
 let best:number[]|null=null,bestScore=Infinity;
 const group=(from:number,to:number,total:number):number[]|null=>{
  if(from===to)return Math.abs(total)<.1?[]:null;
  const mins=d.bays.slice(from,to).map(b=>bayMinWidth(b)+16),max=1000+16;
  if(total<mins.reduce((a,b)=>a+b,0)-.1||total>max*(to-from)+.1)return null;
  const values=mins.slice();let rest=total-values.reduce((a,b)=>a+b,0);
  while(rest>.01){const free=values.map((v,i)=>v<max-.01?i:-1).filter(i=>i>=0);if(!free.length)return null;const add=rest/free.length;for(const i of free){const delta=Math.min(add,max-values[i]);values[i]+=delta;rest-=delta;}}
  return values.map(v=>v-16);
 };
 const visit=(k:number)=>{
  if(k===indices.length){
   const out=sizes.slice();let from=0,pos=0;
   for(let j=0;j<indices.length;j++){const i=indices[j],g=group(from,i,starts[j]-pos);if(!g)return;g.forEach((w,n)=>out[from+n]=w);pos=starts[j]+sizes[i]+16;from=i+1;}
   const tail=group(from,d.bays.length,d.width-16-pos);if(!tail)return;tail.forEach((w,n)=>out[from+n]=w);
   const score=starts.reduce((sum,x,j)=>sum+Math.abs(x-original[j].start),0);if(score<bestScore){best=out;bestScore=score;}return;
  }
  const i=indices[k],w=drawerOuterWidth(d.bays[i]),previous=k?starts[k-1]+sizes[indices[k-1]]+16:0,from=k?indices[k-1]+1:0;
  const minStart=previous+d.bays.slice(from,i).reduce((n,b)=>n+bayMinWidth(b)+16,0),maxStart=previous+(i-from)*1016;
  const candidates=zones.flatMap(z=>{const lo=Math.max(z.start,minStart),hi=Math.min(z.end-w,maxStart);return lo<=hi?[Math.max(lo,Math.min(hi,original[k].start)),lo,hi]:[];});
  // Equal-distance alternatives favour the right side, matching the approved example.
  for(const start of [...new Set(candidates)].sort((a,b)=>Math.abs(a-original[k].start)-Math.abs(b-original[k].start)||b-a)){starts[k]=start;visit(k+1);}
 };
 visit(0);if(!best)return null;
 const widths=best as number[];
 const bays=d.bays.map((b,i):Bay=>hasDrawers(b.kind)?{...b}:{...b,width:widths[i]});
 const next={...d,bays};return layoutFits(bays,d.width)&&slidingAccess(next).valid?next:null;
}
