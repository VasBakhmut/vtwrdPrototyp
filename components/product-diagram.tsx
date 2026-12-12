import { type Design, activeWalls, getRun, runWidth, bayWidths, shelfLevels, railLevels, hasDrawers, drawerFronts, boundaryUsesCleat, storageTop, wallCleats, wallDepth, isCarcass } from '@/lib/planner-layouts';

/** Dimensioned elevations from the same model as the main planner; never an AI drawing. */
export function ProductDiagram({design}:{design:Design}){
 return <div className="product-drawings">{activeWalls(design.shape).map(wall=>{
  const bays=getRun(design,wall),width=runWidth(design,wall),sizes=bayWidths(bays,width);
  const scale=520/width,y=(mm:number)=>270-mm/design.height*230;
  let offset=16;
  return <figure key={wall}><figcaption>{wall==='back'?'Wall A':wall==='left'?'Left wall B':'Right wall C'} · {Math.round(width)} mm run</figcaption>
   <svg viewBox="0 0 640 350" role="img" aria-label={`${wall} elevation, ${Math.round(width)} mm wide, ${design.height} mm opening height`}>
    <rect x="40" y="40" width="520" height="230" fill="#fff" stroke="#deddd4"/>
    <rect x="40" y="40" width="520" height={y(storageTop(design.height))-40} fill="#f0f0e9"/>
    <g fill="none" stroke="#454b3e" strokeWidth="1.5"><path d={`M40 270H560M40 ${y(storageTop(design.height))}H560`} strokeWidth="3"/>
    {isCarcass(design)&&<><rect x="40" y={y(100)} width="520" height={270-y(100)} fill="#eeeee6"/><path d={`M40 ${y(100)}H560`} strokeWidth="3"/></>}
    {bays.map((bay,i)=>{const x=40+offset*scale,w=sizes[i]*scale;offset+=sizes[i]+16;return <g key={i}>
      {shelfLevels(bay,design.height).map((h,j)=><path key={'s'+j} d={`M${x} ${y(h)}h${w}`} strokeWidth="3"/>)}
      {railLevels(bay.kind,design.height).map((h,j)=><path key={'r'+j} d={`M${x} ${y(h)}h${w}`} strokeDasharray="6 3"/>)}
      {hasDrawers(bay.kind)&&drawerFronts().map((f,j)=><rect key={'d'+j} x={x} y={y(f.bottom+f.height)} width={w} height={f.height/design.height*230} fill="#eeeee6"/>)}
      <path d={`M${x} 288h${w}M${x} 284v8M${x+w} 284v8`} stroke="#aaa"/>
      <text x={x+w/2} y="308" textAnchor="middle" fontSize="12" fill="#454b3e" stroke="none">{Math.round(sizes[i])} mm</text>
     </g>;})}
    {Array.from({length:bays.length+1},(_,i)=>{const x=40+(16*i+sizes.slice(0,i).reduce((a,b)=>a+b,0))*scale;const top=y(storageTop(design.height));return <path key={i} strokeWidth="3" d={!isCarcass(design)&&boundaryUsesCleat(bays,wall,i)?wallCleats(bays[i===0?0:bays.length-1],design.room,design.height,wallDepth(design,wall)).map(c=>`M${x} ${y(c.top)}V${y(c.bottom)}`).join(' '):`M${x} ${top}V270`}/>;})}
    <path d="M40 25H560M40 20V30M560 20V30"/>
    <path d="M585 40V270M580 40H590M580 270H590" stroke="#aaa"/>
    </g><text x="300" y="18" textAnchor="middle" fontSize="13">{Math.round(width)} mm overall</text><text x="610" y="155" textAnchor="middle" fontSize="12" transform="rotate(-90 610 155)">{design.height} mm opening</text><text x="300" y="335" textAnchor="middle" fontSize="11">CLEAR SECTION WIDTHS · top shelf {storageTop(design.height)} mm</text>
   </svg><p>{isCarcass(design)?'Carcass depth 600 mm · recessed plinth 100 mm · three hinged fronts omitted to show the interior':'Shelf depth 445 mm'} · board 16 mm · dashed lines: hanging rails</p></figure>;
 })}<p>Layout schematic, not a cutting drawing. Shelves and drawer counts follow this product’s 3D design.</p></div>;
}
