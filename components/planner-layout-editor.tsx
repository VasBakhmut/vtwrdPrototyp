"use client";
import { Fragment, useMemo, useState, useEffect } from "react";
import { LayoutDiagram } from "./layout-diagram";
import { BayDiagram } from "./bay-diagram";
import { ArrowRight, Check, Plus } from "@phosphor-icons/react";
import { BAY_MAX_WIDTH, BAY_MIN_WIDTH, DRAWER_WIDTHS, drawerOuterWidth, bayMinWidth, Bay, BayKind, Design, Wall, activeWalls, bayNames, bayWidths, hasDrawers, replaceBay, defaultRoomBay, fitPreset, getRun, kindsForRoom, layoutFits, maxShelves, presetsForRoom, runWidth, shelfLevels, storageStyle, selectedBayIndex, presetForWidth, layoutFitExplanation, splitBay } from "@/lib/planner-layouts";

export const wallNames:Record<Wall,string>={back:"Back wall · A",left:"Left wall · B",right:"Right wall · C"};

/** Same section with a new custom width, or back to automatic when `width` is undefined. */
const withWidth=(bay:Bay,width:number|undefined):Bay=>{const {width:_old,...rest}=bay;return width===undefined?rest:{...rest,width};};

export function LayoutEditor({design,wall,onWall,selected,onSelect,onChange,onBuild,part="presets"}:{part?:"presets"|"inspector";design:Design;wall:Wall;onWall:(w:Wall)=>void;selected:number;onSelect:(i:number)=>void;onChange:(patch:Partial<Design>)=>void;onBuild?:()=>void}){
  const width=runWidth(design,wall),bays=getRun(design,wall),sizes=bayWidths(bays,width),valid=layoutFits(bays,width);
  const current=selectedBayIndex(selected,bays.length),bay=bays[current],style=storageStyle(design.room);
  const [inserting,setInserting]=useState<number|null>(null);
  useEffect(()=>{setInserting(null);},[wall,design.room]);
  const available=kindsForRoom(design.room);
  const makeBay=(kind:BayKind):Bay=>replaceBay(kind,design.room);
  const layouts=useMemo(()=>presetsForRoom(design.room).map(p=>({...p,originalCount:p.bays.length,bays:presetForWidth(p,width,design.room)})),[design.room,width]);
  const apply=(next:Bay[],name="Your custom layout")=>onChange({[wall==="back"?"bays":wall==="left"?"leftBays":"rightBays"]:next,layout:name});
  const edit=(patch:Partial<Bay>)=>apply(bays.map((b,i)=>i===current?{...b,...patch,...(patch.shelves!==undefined||patch.spacing!==undefined?{shelfLevelsMm:undefined}:{})}:b));
  const move=(delta:number)=>{const to=current+delta;if(to<0||to>=bays.length)return;const next=[...bays];[next[current],next[to]]=[next[to],next[current]];apply(next);onSelect(to);};
  const insertAt=(index:number,kind:BayKind)=>{const next=[...bays.slice(0,index),makeBay(kind),...bays.slice(index)];if(!layoutFits(next,width))return;apply(next);onSelect(index);setInserting(null);};
  const sectionBays=useMemo(()=>bay?[{...bay}]:[],[bay]);
  // Widths the selected section can take while every other section still fits the wall.
  const range=useMemo(()=>{
    if(!bay||hasDrawers(bay.kind))return null;
    let lo=0,hi=0;
    for(let v=bayMinWidth(bay);v<=BAY_MAX_WIDTH;v+=5){if(layoutFits(bays.map((b,i)=>i===current?withWidth(b,v):b),width)){if(!lo)lo=v;hi=v;}}
    return lo?{lo,hi}:null;
  },[bays,current,width,bay]);
  if(part==="inspector"&&!bay)return <div className="layout-review" role="status">No section is available on this wall. Choose a ready layout to continue.</div>;
  const wallSelector=design.shape!=="Straight"&&<div className="wall-selector"><p>Edit a wall</p><div>{activeWalls(design.shape).map(w=><button type="button" key={w} aria-pressed={wall===w} className={wall===w?"active":""} onClick={()=>onWall(w)}>{wallNames[w]}</button>)}</div><small>{Math.round(width)} mm usable run{wall!=="back"?" · after the back shelf depth":""}</small></div>;
  const split=splitBay(bays,current,width);
  const canRemove=bays.length>1&&layoutFits(bays.filter((_,i)=>i!==current),width);
  const duplicate=[...bays.slice(0,current+1),{...bay},...bays.slice(current+1)];
  const kindFits=(kind:BayKind)=>layoutFits(bays.map((b,i)=>i===current?{...makeBay(kind),...(hasDrawers(kind)||b.width===undefined?{}:{width:b.width})}:b),width);
  const changeKind=(kind:BayKind)=>apply(bays.map((b,i)=>i===current?{...makeBay(kind),...(hasDrawers(kind)||b.width===undefined?{}:{width:b.width})}:b));
  const combinations:{name:string;bay:Bay}[]=style==='wardrobe'?[
    {name:'3 open shelves',bay:{kind:'shelves',shelves:3}},
    {name:'6 open shelves',bay:{kind:'shelves',shelves:6}},
    {name:'4 drawers + 1 shelf',bay:{kind:'drawers',shelves:1}},
    {name:'4 drawers + 3 shelves',bay:{kind:'drawers',shelves:3}},
    {name:'Hanging + 2 shoe shelves',bay:{kind:'hanging-shoes',shelves:2}},
    {name:'Hanging + 3 shoe shelves',bay:{kind:'hanging-shoes',shelves:3}},
  ]:[{name:'4 even shelves',bay:{kind:'shelves',shelves:4}},{name:'6 even shelves',bay:{kind:'shelves',shelves:6}},{name:'5 shelves + tall lower space',bay:{kind:'shelves',shelves:5,spacing:'tall-bottom'}}];
  const withCombination=(replacement:Bay)=>bays.map((b,i)=>i===current?{...replacement,...(hasDrawers(replacement.kind)||b.width===undefined?{}:{width:b.width})}:b);
  return <>
    {part==="presets"&&<>
    {wallSelector}
    {onBuild&&<button type="button" className="build-cta" onClick={onBuild}><span><b>Build your own layout</b><small>Pick every section yourself, in any order, and set your own widths.</small></span><ArrowRight aria-hidden/></button>}
    <p>Ready layouts <span className="small-count">{layouts.length} {style==="wardrobe"?"wardrobe":style} starting points</span></p>
    <p className="control-help">{style==="pantry"?"Closer shelf levels for food and jars, with taller openings for appliances.":style==="garage"?"Taller openings for storage tubs and larger items. Shelf loads are confirmed at measure.":"Choose a layout, then adjust each section to suit your clothes."}</p>
    <div className="preset-grid">{layouts.map(p=>{const fits=layoutFits(p.bays,width),matches=JSON.stringify(p.bays)===JSON.stringify(bays);return <div className="preset-item" key={p.id}><button type="button" disabled={!fits} aria-pressed={matches} className={`preset-card ${matches?"selected":""}`} onClick={()=>{apply(p.bays.map(b=>({...b})),p.name);onSelect(0);}}><LayoutDiagram bays={p.bays} width={width} height={design.height}/><span><b>{p.name}</b><small>{fits?p.description:"This layout needs adjusting for your wall"}</small>{fits&&p.bays.length>p.originalCount&&<small className="adapted-preset">+{p.bays.length-p.originalCount} section(s) to fit this width</small>}</span>{matches&&<Check aria-hidden/>}</button>{!fits&&<div className="preset-fit-help"><p>{layoutFitExplanation(p.bays,width)}</p>{onBuild&&<button type="button" onClick={onBuild}>Adjust in custom layout →</button>}<small>Opens your current layout. This preset is not applied automatically.</small></div>}</div>;})}</div>
    </>}
    {part==="inspector"&&<div className="bay-editor" id="make-it-yours">{wallSelector}
      <div className="build-head"><b>Your sections</b><span>{bays.length} on {wallNames[wall]} · {Math.round(width)} mm. Tap a section to edit it, or + to add one.</span></div>
      <div className="build-strip" role="group" aria-label="Sections on this wall">
        <button type="button" className={`strip-add${inserting===0?" on":""}`} aria-label="Add a section at the start" onClick={()=>setInserting(inserting===0?null:0)}><Plus weight="bold"/></button>
        {bays.map((b,i)=><Fragment key={i}>
          <button type="button" className={`strip-card${current===i&&inserting===null?" on":""}`} style={{flex:`${Math.max(1,Math.round(sizes[i]))} 1 0`}} aria-label={`Section ${i+1}: ${bayNames[b.kind]}, ${Math.round(sizes[i])} mm`} aria-pressed={current===i&&inserting===null} onClick={()=>{onSelect(i);setInserting(null);}}>
            <BayDiagram bay={b} height={design.height}/><b>{i+1}</b><small>{Math.round(sizes[i])}{b.width!==undefined||hasDrawers(b.kind)?"":" auto"}</small>
          </button>
          <button type="button" className={`strip-add${inserting===i+1?" on":""}`} aria-label={`Add a section after section ${i+1}`} onClick={()=>setInserting(inserting===i+1?null:i+1)}><Plus weight="bold"/></button>
        </Fragment>)}
      </div>
      {!valid&&<div className="layout-review" role="status">This wall needs a fitting layout. Choose a compatible preset or adjust the opening width.</div>}

      {inserting!==null?<fieldset className="visual-field add-panel"><legend>Add a section {inserting===0?"at the start":inserting===bays.length?"at the end":`after section ${inserting}`}</legend>
        <div className="bay-choice-grid">{available.map(kind=>{const fits=bays.length<8&&layoutFits([...bays.slice(0,inserting),makeBay(kind),...bays.slice(inserting)],width);return <button type="button" key={kind} className="bay-choice" disabled={!fits} onClick={()=>insertAt(inserting,kind)}><BayDiagram bay={makeBay(kind)} height={design.height}/><span>{bayNames[kind]}</span>{!fits&&<small>{bays.length>=8?"Max 8 sections":"Needs more space"}</small>}</button>;})}</div>
        <button type="button" className="layout-action" onClick={()=>setInserting(null)}>Cancel</button>
      </fieldset>:<>
      <p className="control-help">Click a section in the 3D view or the numbered cards above. Change its contents, width and shelves below. Changes apply only to this wall; Undo is always available.</p><span className="section-context">Editing section {current+1} · {Math.round(sizes[current])} mm wide</span>
      <div className="selected-section-preview" role="img" aria-label={`Section ${current+1}: ${bayNames[bay.kind]}, ${Math.round(sizes[current])} mm wide`}>
        <LayoutDiagram bays={sectionBays} width={Math.max(350,sizes[current])+32} height={design.height}/>
        <span>{bayNames[bay.kind]}</span>
      </div>
      <fieldset className="visual-field"><legend>Section type</legend><div className="bay-choice-grid">{available.map(kind=><button type="button" key={kind} className="bay-choice" aria-pressed={bay.kind===kind} disabled={!kindFits(kind)} onClick={()=>changeKind(kind)}><BayDiagram bay={makeBay(kind)} height={design.height}/><span>{bayNames[kind]}</span>{bay.kind===kind&&<Check className="choice-check" aria-hidden/>}{!kindFits(kind)&&<small>Needs more space</small>}</button>)}</div></fieldset>

      <fieldset className="visual-field"><legend>Quick combinations for this section</legend><div className="bay-choice-grid">{combinations.map(c=>{const next=withCombination(c.bay),fits=layoutFits(next,width);return <button type="button" key={c.name} className="bay-choice" disabled={!fits} title={fits?c.name:layoutFitExplanation(next,width)} onClick={()=>apply(next)}><BayDiagram bay={c.bay} height={design.height}/><span>{c.name}</span>{!fits&&<small>Needs different section widths</small>}</button>;})}</div></fieldset>
      {hasDrawers(bay.kind)&&<fieldset className="visual-field"><legend>Drawer unit · outside width</legend><div className="seg">{DRAWER_WIDTHS.map(w=>{const next=bays.map((b,i)=>i===current?{...b,drawerWidth:w}:hasDrawers(b.kind)?b:withWidth(b,undefined));return <button type="button" key={w} disabled={!layoutFits(next,width)} aria-pressed={drawerOuterWidth(bay)===w} onClick={()=>apply(next)}>{w} mm</button>;})}</div><p className="control-help">{drawerOuterWidth(bay)-32} mm clear + 16 mm side + 16 mm side = {drawerOuterWidth(bay)} mm overall. Changing drawer width rebalances the other sections.</p></fieldset>}
      <WidthControl bay={bay} size={sizes[current]} range={range} onSet={(v)=>apply(bays.map((b,i)=>i===current?withWidth(b,v):b))} canFix={bay.width!==undefined||layoutFits(bays.map((b,i)=>i===current?withWidth(b,Math.round(sizes[current])):b),width)}/>

      {maxShelves(bay.kind)>0&&!["double","long"].includes(bay.kind)&&<><label>Shelves<span className="shelf-counter"><button type="button" aria-label="Remove shelf" disabled={bay.shelves<=1} onClick={()=>edit({shelves:bay.shelves-1})}>−</button><output>{bay.shelves}</output><button type="button" aria-label="Add shelf" disabled={bay.shelves>=maxShelves(bay.kind)} onClick={()=>edit({shelves:bay.shelves+1})}>+</button></span></label>{!["hanging-shoes","low-shoes"].includes(bay.kind)&&<fieldset className="visual-field"><legend>Shelf spacing</legend><div className="spacing-choice-grid">{([{value:"even",label:"Even"},{value:"tall-bottom",label:"Taller bottom"},{value:"tall-middle",label:"Taller middle"}] as const).map(option=><button type="button" key={option.value} className="bay-choice" aria-pressed={(bay.spacing??"even")===option.value} onClick={()=>edit({spacing:option.value})}><BayDiagram bay={{...bay,spacing:option.value}} height={design.height}/><span>{option.label}</span>{(bay.spacing??"even")===option.value&&<Check className="choice-check" aria-hidden/>}</button>)}</div></fieldset>}<p className="shelf-height-note">Shelf heights: {shelfLevels(bay,design.height).join(" / ")} mm from floor.</p></>}

      <div className="bay-actions"><button type="button" disabled={!split} title={split?"Add a divider inside this section":"Needs two sections of at least 350 mm plus a 16 mm divider; drawer units cannot be split"} onClick={()=>{if(split){apply(split);onSelect(current);}}}>Split section</button><button type="button" disabled={current===0} onClick={()=>move(-1)}>← Move</button><button type="button" disabled={current===bays.length-1} onClick={()=>move(1)}>Move →</button><button type="button" disabled={bays.length>=8||!layoutFits(duplicate,width)} onClick={()=>{apply(duplicate);onSelect(current+1);}}>Duplicate</button><button type="button" disabled={!canRemove} onClick={()=>{apply(bays.filter((_,i)=>i!==current));onSelect(Math.max(0,current-1));}}>Remove</button></div>
      <button type="button" className="layout-action" onClick={()=>{apply([...bays].reverse());onSelect(bays.length-1-current);}}>Mirror this wall layout</button>
      </>}
    </div>}
  </>;
}

/** Automatic (shares leftover space) or a custom clear width for one section. */
function WidthControl({bay,size,range,canFix,onSet}:{bay:Bay;size:number;range:{lo:number;hi:number}|null;canFix:boolean;onSet:(v:number|undefined)=>void}){
  const custom=bay.width!==undefined;
  const [text,setText]=useState(String(Math.round(size)));
  const [msg,setMsg]=useState("");
  useEffect(()=>{setText(String(Math.round(custom?bay.width!:size)));},[bay.width,custom,size]);
  // A value that is already allowed applies after a short pause, like the room size fields; anything else waits for Enter or leaving the field.
  useEffect(()=>{
    const v=Number(text);
    if(!custom||!range||text.trim()===""||!Number.isFinite(v)||v<range.lo||v>range.hi||v===bay.width)return;
    const id=window.setTimeout(()=>onSet(Math.round(v)),650);
    return ()=>window.clearTimeout(id);
  },[text]); // eslint-disable-line react-hooks/exhaustive-deps
  if(hasDrawers(bay.kind))return <p className="control-help width-note">Drawer unit: {drawerOuterWidth(bay)} mm overall, including both sides.</p>;
  const commit=()=>{
    const v=Math.round(Number(text));
    if(!Number.isFinite(v)||text.trim()===""){setText(String(bay.width??Math.round(size)));return;}
    if(!range){setMsg("This section can't be a custom width on this wall.");return;}
    const clamped=Math.min(range.hi,Math.max(range.lo,v));
    if(clamped!==v)setMsg(`Adjusted to ${clamped} mm, the closest width that fits. Allowed: ${range.lo}–${range.hi} mm.`);else setMsg("");
    setText(String(clamped));
    if(clamped!==bay.width)onSet(clamped);
  };
  return <fieldset className="visual-field width-control"><legend>Section width</legend>
    <div className="seg" role="group" aria-label="Section width mode">
      <button type="button" aria-pressed={!custom} className={!custom?"active":""} onClick={()=>onSet(undefined)}>Automatic</button>
      <button type="button" aria-pressed={custom} className={custom?"active":""} disabled={!custom&&!canFix} onClick={()=>onSet(Math.round(size))}>Custom</button>
    </div>
    {custom?<>
      <span className="pl-input width-input"><input type="text" inputMode="numeric" aria-label="Custom section width in millimetres" value={text} onChange={(e)=>{setMsg("");setText(e.target.value.replace(/[^0-9]/g,"").slice(0,4));}} onBlur={commit} onKeyDown={(e)=>{if(e.key==="Enter")e.currentTarget.blur();}}/><em>mm</em></span>
      <p className="control-help width-note">{msg||(range?`Allowed: ${range.lo}–${range.hi} mm. The other automatic sections share what is left.`:"")}</p>
    </>:<p className="control-help width-note">{canFix?"Sections share the wall evenly. Switch to Custom to set an exact width.":"At least one section must stay automatic so the wall fills exactly."}</p>}
  </fieldset>;
}
