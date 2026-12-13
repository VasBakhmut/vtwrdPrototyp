import { type Design } from '@/lib/planner-layouts';
import { designDrawings } from '@/lib/design-drawings';
export function ProductDiagram({design}:{design:Design}){
 return <div className="product-drawings technical-drawings">{designDrawings(design).map(d=><figure key={d.wall}><figcaption>{d.name} · Dimensioned interior</figcaption><div dangerouslySetInnerHTML={{__html:d.svg}}/></figure>)}<p>Dimensions in millimetres. Design reference, not a manufacturing cut list. Fronts omitted to show the interior.</p></div>;
}
