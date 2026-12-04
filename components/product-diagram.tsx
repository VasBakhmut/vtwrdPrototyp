import { type Design, activeWalls, getRun, runWidth, bayWidths, shelfLevels, railLevels, hasDrawers, drawerFronts, boundaryUsesCleat } from '@/lib/planner-layouts';

/** Dimensioned elevations from the same model as the main planner; never an AI drawing. */
export function ProductDiagram({design}:{design:Design}){
 return <div className="product-drawings">{activeWalls(design.shape).map(wall=>{
  const bays=getRun(design,wall),width=runWidth(design,wall),sizes=bayWidths(bays,width);
  const scale=520/width,y=(mm:number)=>270-mm/design.height*230;
  let offset=16;
  return <figure key={wall}><figcaption>{wall==='back'?'Wall A':wall==='left'?'Left wall B':'Right wall C'} · {Math.round(width)} mm run</figcaption>
   <svg viewBox="0 0 600 310" role="img" aria-label={`${wall} elevation, ${Math.round(width)} mm wide, ${design.height} mm opening height`}>
    <g fill="none" stroke="currentColor" strokeWidth="1.5"><path d={`M40 270H560M40 ${y(design.height-150)}H560`} />
    {bays.map((bay,i)=>{const x=40+offset*scale,w=sizes[i]*scale;offset+=sizes[i]+16;return <g key={i}>
      {shelfLevels(bay,design.height).map((h,j)=><path key={'s'+j} d={`M${x} ${y(h)}h${w}`} strokeWidth="3"/>)}
      {railLevels(bay.kind,design.height).map((h,j)=><path key={'r'+j} d={`M${x} ${y(h)}h${w}`} strokeDasharray="6 3"/>)}
      {hasDrawers(bay.kind)&&drawerFronts().map((f,j)=><rect key={'d'+j} x={x} y={y(f.bottom+f.height)} width={w} height={f.height/design.height*230}/>)}
     </g>;})}
    {Array.from({length:bays.length+1},(_,i)=>{const x=40+(16*i+sizes.slice(0,i).reduce((a,b)=>a+b,0))*scale;const top=y(design.height-150);return <path key={i} d={`M${x} ${top}V${boundaryUsesCleat(bays,wall,i)?top+10:270}`}/>;})}
    <path d="M40 25H560M40 20V30M560 20V30"/>
    </g><text x="300" y="18" textAnchor="middle" fontSize="12">{Math.round(width)} mm</text><text x="300" y="296" textAnchor="middle" fontSize="11">Opening {design.height} mm · dashed lines = hanging rails</text>
   </svg></figure>;
 })}<p>Layout schematic, not a cutting drawing. Shelves and drawer counts follow this product’s 3D design.</p></div>;
}
