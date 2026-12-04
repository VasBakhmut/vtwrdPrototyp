import { Bay, bayWidths } from '@/lib/planner-layouts';
import { BayDiagram } from './bay-diagram';

/** Static diagrams use the same bay data as 3D, without a WebGL context per card. */
export function LayoutDiagram({bays,width,height=2100}:{bays:Bay[];width:number;height?:number}){
  const sizes=bayWidths(bays,width);
  return <div className="layout-diagram" aria-hidden="true" style={{gridTemplateColumns:sizes.map(w=>`${Math.max(1,w)}fr`).join(' ')}}>
    {bays.map((bay,i)=><BayDiagram key={i} bay={bay} height={height}/>)}
  </div>;
}
