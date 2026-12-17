"use client";
import { type ReactNode, useEffect, useId, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, CaretDown, Check, FloppyDisk, Ruler } from "@phosphor-icons/react";
import { BUILD_OUT, STANDARD_DEPTHS, Design, Wall, isOpenRoom, normaliseFront, activeWalls, countsForDesign, defaultRoomBay, defaultRun, fitPreset, getRun, layoutFits, presets, presetsForRoom, readSavedDesign, runWidth, wallDepth, isCarcass, hingedFits, storageTop } from "@/lib/planner-layouts";
import { estimatePrice, formatEstimate, frontPrice } from "@/lib/planner-estimate";
import { LayoutEditor } from "./planner-layout-editor";
import { buildPlannerResult, customerSummary } from "@/lib/planner-result";
import { findPlannerTemplate } from "@/lib/planner-templates";
import "./planner-v3.css";
import "./planner-mobile.css";
import {alignSlidingDrawers,slidingAccess,usesSliding} from '@/lib/sliding-access';
import { ProductDiagram } from './product-diagram';
import { designAttachments, designSheetHtml } from '@/lib/design-drawings';

const Preview = dynamic(() => import("./wardrobe-preview").then((m) => m.WardrobePreview), { ssr: false, loading: () => <div className="preview-loading">Preparing your wardrobe…</div> });

const steps = [
  { name: "Solution", hint: "Space, shape and sizes" },
  { name: "Layout", hint: "Sections and front" },
  { name: "Review", hint: "Check and request" },
];
const solutions = [
  { name: "Walk-in robe", image: "/images/planner-walkin-u.webp", note: "A dedicated room" },
  { name: "Built-in wardrobe", image: "/images/planner-builtin-sliding.webp", note: "Wall to wall, with doors" },
  { name: "Walk-in pantry", image: "/images/planner-pantry-u.webp", note: "Everyday essentials" },
  { name: "Build-out", image: "/images/planner-straight-v2.webp", note: "Stands out from a flat wall" },
  { name: "Reach-in or niche", image: "/images/space-hallway-v2.webp", note: "Fits an existing opening" },
  { name: "Garage storage", image: "/images/space-garage-v2.webp", note: "Practical and organised" },
];
const fronts = [
  { name: "Mirrored sliding", label: "Mirrored sliding doors", note: "Full-height mirror panels on a top and bottom track" },
  { name: "Hinged", label: "Hinged doors", note: "Swing doors, one per section" },
  { name: "Open wardrobe", label: "No doors", note: "Leave the front open" },
];
const initial: Design = { room: "Walk-in robe", shape: "L-shaped", width: 2400, wallB: 2400, wallC: 2400, height: 2100, depth: 520, finish: "Classic White", doors: "Open wardrobe", layout: "Everyday balance", bays: presets[0].bays.map((b) => ({ ...b })) };

type DimKey = "width" | "wallB" | "wallC" | "height" | "depth" | "depthB" | "depthC";
type Tab = "layouts" | "sections" | "front";

export function PlannerStudio() {
  const templateId=useSearchParams().get('template');
  const [design, setDesign] = useState<Design>(initial);
  const [past, setPast] = useState<Design[]>([]), [future, setFuture] = useState<Design[]>([]);
  const [activeWall, setActiveWall] = useState<Wall>("back");
  const [step, setStep] = useState(1), [tab, setTab] = useState<Tab>("layouts"), [selected, setSelected] = useState(0), [saved, setSaved] = useState(false);
  const [view, setView] = useState("Orbit"), [zoomed, setZoomed] = useState(false), [showDoors, setShowDoors] = useState(false);
  const [panel, setPanel] = useState<"help" | "designs" | null>(null), [stored, setStored] = useState<Design | null>(null), [notice, setNotice] = useState("");
  const [focusWall, setFocusWall] = useState<Wall | null>(null);
  const [section, setSection] = useState<"type" | "shape" | "size" | null>("type");
  const toggleSection = (id: "type" | "shape" | "size") => setSection((s) => (s === id ? null : id));
  const scroller = useRef<HTMLDivElement>(null);
  // Presentation only: the mobile sheet never changes the design or history.
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const sheetGesture = useRef<{ y: number; moved: boolean } | null>(null);
  const [savedVisual,setSavedVisual]=useState<string|null>(null);
  const captureRef=useRef<(()=>string|null)|null>(null);

  const update = (patch: Partial<Design>) => {
    const next=normaliseFront({...design,...patch}),aligned=alignSlidingDrawers(next);
    setPast(p=>[...p,structuredClone(design)].slice(-30));setFuture([]);
    setDesign(aligned??next);setSaved(false);
    setNotice(aligned&&aligned!==next?'Drawer position adjusted to clear the sliding-door joins by 50 mm. Section order and drawer size are unchanged.':!aligned?'Drawers overlap a sliding-door join. Change the section order, choose a narrower drawer unit or change the front.':'');
  };
  const undo = () => { if (!past.length) return; setFuture((f) => [structuredClone(design), ...f]); setDesign(past[past.length - 1]); setPast((p) => p.slice(0, -1)); setSelected(0); setActiveWall("back"); setSaved(false); };
  const redo = () => { if (!future.length) return; setPast((p) => [...p, structuredClone(design)]); setDesign(future[0]); setFuture((f) => f.slice(1)); setSelected(0); setActiveWall("back"); setSaved(false); };

  const { room, shape, width, wallB, wallC = wallB, height, depth, finish, doors, bays, layout } = design;
  const openRoom = isOpenRoom(room);
  const isBuiltIn = room === "Built-in wardrobe" || room === "Build-out" || room === "Reach-in or niche";
  const isBuildOut = room === "Build-out";
  const wall = activeWalls(shape).includes(activeWall) ? activeWall : "back";
  const access=slidingAccess(design);
  const valid = access.valid && activeWalls(shape).every((w) => layoutFits(getRun(design, w), runWidth(design, w))) && (doors!=='Hinged'||hingedFits(design));
  const leftBays = useMemo(() => getRun(design, "left"), [room, wallB, depth, design.leftBays]);
  const rightBays = useMemo(() => getRun(design, "right"), [room, wallC, depth, design.rightBays]);
  const totals = countsForDesign(design);
  const sectionCount = activeWalls(shape).reduce((n, w) => n + getRun(design, w).length, 0);
  const result = useMemo(() => { try { return buildPlannerResult(design); } catch { return null; } }, [design]);
  const price = useMemo(() => estimatePrice(design), [design]);
  const priceText = formatEstimate(price);

  useEffect(() => { const template = templateId ? findPlannerTemplate(templateId) : null; if (template) { const cabinet=isCarcass(template.design); setDesign(normaliseFront({...structuredClone(template.design),doors:cabinet?'Hinged':'Open wardrobe'})); setPast([]);setFuture([]);setSaved(false);setShowDoors(cabinet);setStep(2); setTab("sections"); setSelected(0); setActiveWall("back"); } }, [templateId]);
  useEffect(() => { try { const raw = localStorage.getItem("vt-wardrobe-design-v2"); if (raw) { const item = JSON.parse(raw); if (item.version === 2) {setStored(readSavedDesign(item.design));setSavedVisual(item.attachments?.visual?.dataUrl??null);} } } catch { /* Fresh design remains available without browser storage. */ } }, []);
  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [step, tab, section]);
  useEffect(() => { if (openRoom && tab === "front") setTab("layouts"); }, [openRoom, tab]);
  // Doors are drawn while choosing them and on the review; the layout tabs show the inside so sections stay clickable.
  useEffect(() => { if (!openRoom) setShowDoors(doors !== "Open wardrobe" && (step === 3 || (step === 2 && tab === "front"))); }, [step, tab]); // eslint-disable-line react-hooks/exhaustive-deps

  const estimateRecord = { low: price.low, high: price.high, currency: "AUD", indicative: true };
  const save = () => {
    if (!result || !valid) { setNotice("Resolve the layout and door-access warnings before saving."); return; }
    try {
      const attachments=designAttachments(design,captureRef.current?.()??null);
      localStorage.setItem("vt-wardrobe-design-v2", JSON.stringify({ version: 2, design, estimate: estimateRecord, attachments }));
      localStorage.setItem("vt-wardrobe-design", JSON.stringify({ ...design, wallA: width, estimate: estimateRecord }));
      localStorage.setItem("vt-wardrobe-result-v1", JSON.stringify({ customer: customerSummary(result), specification: result, attachments }));
      setStored(structuredClone(design)); setSavedVisual(attachments.visual?.dataUrl??null); setSaved(true);
      if(!attachments.visual)setNotice("Design and 2D plans saved. The 3D image is unavailable on this device.");
    } catch { setNotice("This browser could not save your design. Keep this page open while requesting a measure."); }
  };
  const downloadSummary = () => { if (!result) return; const blob = new Blob([JSON.stringify({customer:customerSummary(result),design,attachments:designAttachments(design,captureRef.current?.()??null)}, null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "vt-wardrobe-design-summary.json"; a.click(); URL.revokeObjectURL(url); };
  const downloadSheet=()=>{
    const html=designSheetHtml(design,designAttachments(design,captureRef.current?.()??null));
    const url=URL.createObjectURL(new Blob([html],{type:'text/html'}));
    const a=document.createElement('a');a.href=url;a.download='vt-wardrobe-design-sheet.html';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  const quoteHref = `/free-quote?source=planner&room=${encodeURIComponent(room)}&shape=${encodeURIComponent(shape)}`;

  const selectSolution = (name: string) => {
    if (name === room) return;
    const built = name === "Built-in wardrobe" || name === "Build-out" || name === "Reach-in or niche", nextShape = built || name === "Garage storage" ? "Straight" : "L-shaped";
    const nextWidth = name === "Build-out" ? Math.min(BUILD_OUT.maxWidth, Math.max(BUILD_OUT.minWidth, width)) : width, run = defaultRun(name, nextWidth);
    update({ room: name, shape: nextShape, ...(name === "Build-out" ? { width: nextWidth, depth: BUILD_OUT.depth } : room === "Build-out" ? { depth: 520 } : {}), doors: built ? "Mirrored sliding" : "Open wardrobe", layout: presetsForRoom(name)[0].name, bays: run, leftBays: undefined, rightBays: undefined, depthB: undefined, depthC: undefined });
    setSelected(0); setActiveWall("back"); setShowDoors(false);
    setSection(built ? "size" : "shape");
  };

  /** A size change that no longer fits the chosen sections re-fits them, so the 3D never shows an impossible layout. */
  const setSize = (key: DimKey, value: number) => {
    const next = { ...design, [key]: value } as Design;
    const patch: Partial<Design> = { [key]: value };
    let adjusted = false;
    const backWidth = runWidth(next, "back");
    if (!layoutFits(getRun(next, "back"), backWidth)) {
      const fitted = fitPreset(getRun(design, "back").map(({ width: _w, ...b }) => b), backWidth, defaultRoomBay(room));
      patch.bays = layoutFits(fitted, backWidth) ? fitted : defaultRun(room, backWidth);
      adjusted = true;
    }
    for (const side of ["left", "right"] as const) {
      const prop = side === "left" ? "leftBays" : "rightBays", stored = design[prop];
      if (activeWalls(next.shape).includes(side) && stored && !layoutFits(stored, runWidth(next, side))) { patch[prop] = undefined; adjusted = true; }
    }
    update(patch);
    if (adjusted) setNotice("Your sections were re-fitted to the new size. You can change them in step 2.");
  };

  const depthMin = isBuildOut ? BUILD_OUT.depth : 445, depthMax = isBuildOut ? BUILD_OUT.depth : 900, perWall = shape !== "Straight";
  const fields: { key: DimKey; label: string; min: number; max: number; wall?: Wall; value: number; depth?: boolean }[] = [
    { key: "width", label: isBuildOut ? "Width" : isBuiltIn ? "Opening width" : "Back wall · A", min: isBuildOut ? BUILD_OUT.minWidth : 900, max: isBuildOut ? BUILD_OUT.maxWidth : 6000, wall: "back", value: width },
    { key: "depth", label: isBuildOut ? "Depth (fixed)" : perWall ? "Depth · A" : "Clear depth", min: depthMin, max: depthMax, wall: "back", value: depth, depth: true },
    ...(perWall ? [
      { key: "wallB" as const, label: "Left wall · B", min: 1000, max: 6000, wall: "left" as Wall, value: wallB },
      { key: "depthB" as const, label: "Depth · B", min: depthMin, max: depthMax, wall: "left" as Wall, value: wallDepth(design, "left"), depth: true },
    ] : []),
    ...(shape === "U-shaped" ? [
      { key: "wallC" as const, label: "Right wall · C", min: 1000, max: 6000, wall: "right" as Wall, value: wallC },
      { key: "depthC" as const, label: "Depth · C", min: depthMin, max: depthMax, wall: "right" as Wall, value: wallDepth(design, "right"), depth: true },
    ] : []),
    { key: "height", label: isBuiltIn ? "Opening height" : "Height", min: 1800, max: 3000, value: height },
  ];
  const dimHelp = room === "Walk-in pantry" ? "Pantry shelves are a standard 445 mm deep." : room === "Garage storage" ? "Standard 445 mm shelves with taller openings." : isBuildOut ? "A build-out is 600 mm deep and 1000–3500 mm wide. Its side panels and top are included." : "Enter your approximate internal sizes. 520 mm is the recommended clear depth, and each wall can have its own.";

  const wallLabels: Partial<Record<Wall, string>> = isBuiltIn
    ? { back: `${isBuildOut ? "Width" : "Opening"} · ${width.toLocaleString()} mm` }
    : { back: `A · ${width.toLocaleString()} mm`, left: `B · ${wallB.toLocaleString()} mm`, right: `C · ${wallC.toLocaleString()} mm` };
  const panelCount = width <= 2400 ? 2 : Math.max(3, Math.ceil(width / 1180)), panelWidth = Math.round((width + 20 * (panelCount - 1)) / panelCount);
  const frontLabel = openRoom ? "Open storage" : doors === "Open wardrobe" ? "No doors" : doors;
  const titles = [
    { eyebrow: "Step 1 of 3", title: "Your space", text: "Choose what you are planning, then enter the sizes." },
    { eyebrow: "Step 2 of 3", title: openRoom ? "Your layout" : "Layout & front", text: openRoom ? "Start from a ready layout, then adjust any section." : "Start from a ready layout, adjust any section, then choose the front." },
    { eyebrow: "Step 3 of 3", title: "Review your design", text: "Check the details, then request your free measure." },
  ][step - 1];

  return <main id="main" className={`planner-studio pl pl-step-${step}`} data-mobile-sheet={mobileSheetOpen ? "open" : "closed"}>
    <h1 className="sr-only">3D wardrobe planner for custom wardrobes in Melbourne</h1>
    <div className="pl-bar">
      <strong>Wardrobe constructor</strong>
      <nav aria-label="Design actions">
        <button type="button" className="history-button" disabled={!past.length} onClick={undo} aria-label="Undo last design change">Undo</button>
        <button type="button" className="history-button" disabled={!future.length} onClick={redo} aria-label="Redo design change">Redo</button>
        <button type="button" className="save-design" onClick={save}><FloppyDisk />{saved ? "Saved" : "Save"}</button>
        <button type="button" className="saved-designs" onClick={() => setPanel("designs")}>My designs</button>
        <button type="button" className="planner-help-button" onClick={() => setPanel("help")}>Help</button>
        <Link className="planner-exit" href="/">Exit ×</Link>
      </nav>
    </div>

    <div className="pl-body">
      <aside className="pl-steps" aria-label="Design steps">
        <h2>Design your wardrobe</h2>
        <p>Three simple steps. See it in 3D as you go.</p>
        <ol>{steps.map((s, i) => {
          const done = step > i + 1, value = [`${room} · ${shape}`, `${layout}${openRoom ? "" : " · " + frontLabel}`, ""][i];
          return <li key={s.name} className={step === i + 1 ? "active" : done ? "done" : ""}>
            <button type="button" onClick={() => { setStep(i + 1); setMobileSheetOpen(true); }} aria-current={step === i + 1 ? "step" : undefined}>
              <b>{done ? <Check weight="bold" /> : i + 1}</b>
              <span>{s.name}<small>{done && value ? value : s.hint}</small></span>
            </button>
          </li>;
        })}</ol>
        <div className="pl-help"><Ruler size={22} /><b>Not sure how to measure?</b><span>Rough sizes are fine. We confirm everything at your free measure.</span><button type="button" onClick={() => setPanel("help")}>Measuring help</button></div>
      </aside>

      <section className="pl-stage" aria-label="3D preview">
        <div className="planner-scene live-scene pl-scene">
          <Preview facade={design.facade} captureRef={captureRef} buildOutType={design.buildOutType} upperShelves={design.upperShelves} upperShelfWidth={design.upperShelfWidth} bays={bays} width={width} height={height} depth={depth} depthB={wallDepth(design, "left")} depthC={wallDepth(design, "right")} finish={finish} doors={doors} showDoors={showDoors} shape={shape} wallB={wallB} wallC={wallC} room={room} leftBays={leftBays} rightBays={rightBays} selectedWall={wall} wallLabels={wallLabels} focusWall={focusWall} selected={step === 2 && tab === "sections" ? selected : -1} onSelect={(index, selectedWall) => { setActiveWall(selectedWall); setSelected(index); setStep(2); setTab("sections"); }} view={view} zoomed={zoomed} />
          <div className="scene-badge">Live 3D · Design preview</div>
          {!openRoom && doors !== "Open wardrobe" && <button className="doors-toggle" type="button" aria-pressed={showDoors} onClick={() => setShowDoors((v) => !v)}>{showDoors ? "Look inside" : "Show doors"}</button>}
          <div className="scene-footer">
            <div className="scene-caption"><b>{layout}</b><span>{dimsText(design)} · {finish}</span></div>
            <div className="view-controls">{["Orbit", "Front view", "Top view", "Pan"].map((v) => <button type="button" key={v} className={view === v ? "active" : ""} aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}<button type="button" aria-pressed={zoomed} onClick={() => setZoomed((v) => !v)}>Zoom {zoomed ? "−" : "+"}</button></div>
          </div>
        </div>
      </section>

      <aside className="pl-panel" aria-label="Design options" onKeyDown={event => { if (event.key === "Escape" && mobileSheetOpen && window.matchMedia("(max-width: 900px)").matches) { setMobileSheetOpen(false); event.currentTarget.querySelector<HTMLButtonElement>(".pl-sheet-handle")?.focus(); } }}>
        <button type="button" className="pl-sheet-handle" aria-expanded={mobileSheetOpen} aria-controls="planner-options-scroll" aria-label={mobileSheetOpen ? "Show full 3D" : "Open design options"}
          onPointerDown={event => { sheetGesture.current = { y: event.clientY, moved: false }; event.currentTarget.setPointerCapture(event.pointerId); }}
          onPointerUp={event => { const gesture = sheetGesture.current; if (gesture && Math.abs(event.clientY - gesture.y) > 30) { gesture.moved = true; setMobileSheetOpen(event.clientY < gesture.y); } }}
          onPointerCancel={() => { sheetGesture.current = null; }}
          onClick={() => { if (!sheetGesture.current?.moved) setMobileSheetOpen(open => !open); sheetGesture.current = null; }}>
          <i aria-hidden/><span><b>{mobileSheetOpen ? "Back to 3D preview" : "Edit your design"}</b><small>Step {step} of 3 · {titles.title}</small></span><CaretDown aria-hidden/>
        </button>
        {usesSliding(design)&&access.drawers.length>0&&<div className="pl-note" role="status"><strong>{access.valid?'Drawer access · nominal check passed':'Drawer access needs adjusting'}</strong><p>{access.doorCount} sliding doors · 50 mm allowance at each join. Drawer outside sizes include both 16 mm sides.</p>{access.drawers.map(b=><p key={b.section}>Section {b.section}: {Math.round(b.start)}–{Math.round(b.end)} mm · {b.width} mm outside{access.conflicts.some(c=>c.section===b.section)?' — overlaps a door join':''}</p>)}<small>Track layout, frame overlap and full drawer travel must be confirmed before manufacture.</small>{notice&&<p>{notice}</p>}</div>}
        <div className="pl-scroll" id="planner-options-scroll" ref={scroller}>
          <header className="pl-head"><span>{titles.eyebrow}</span><h2>{titles.title}</h2><p>{titles.text}</p></header>

          {step === 1 && <div className="pl-accs">
            <Accordion n={1} title="What are you planning?" summary={room} open={section === "type"} onToggle={() => toggleSection("type")}>
              <div className="pl-types">{solutions.map((s) => <button type="button" key={s.name} aria-pressed={room === s.name} className={room === s.name ? "selected" : ""} onClick={() => selectSolution(s.name)}><Image src={s.image} width={96} height={96} alt={`${s.name} illustration`} /><span><b>{s.name}</b><small>{s.note}</small></span>{room === s.name && <Check className="pl-tick" weight="bold" />}</button>)}</div>
            </Accordion>
            <Accordion n={2} title="Shape" summary={isBuildOut ? "Against one flat wall" : isBuiltIn ? "Wall to wall" : shape} open={section === "shape"} onToggle={() => toggleSection("shape")}>
              {isBuiltIn
                ? <p className="pl-note pl-note-first">{isBuildOut ? "Your build-out stands against one flat wall and projects into the room, with its own side panels and top." : "Your built-in fits across one opening, wall to wall."}</p>
                : <div className="pl-shapes">{["Straight", "L-shaped", "U-shaped"].map((s) => <button type="button" key={s} aria-pressed={shape === s} className={shape === s ? "selected" : ""} onClick={() => { update({ shape: s }); setActiveWall("back"); setSelected(0); }}><PlanDiagram shape={s} mini /><span>{s}</span>{shape === s && <Check className="pl-tick" weight="bold" />}</button>)}</div>}
            </Accordion>
            <Accordion n={3} title="Room sizes" summary={dimsText(design)} open={section === "size"} onToggle={() => toggleSection("size")}>
              <div className="pl-dims">
                <PlanDiagram shape={shape} highlight={focusWall} builtIn={isBuiltIn} label={isBuildOut ? "Width" : "Opening"} />
                <div className="pl-fields">{fields.map((f) => (f.depth && f.min !== f.max ? <DepthField key={f.key} label={f.label} value={f.value} min={f.min} max={f.max} onCommit={(v) => setSize(f.key, v)} onFocusChange={(on) => setFocusWall(on ? f.wall ?? null : null)} /> : <NumberField key={f.key} label={f.label} value={f.value} min={f.min} max={f.max} locked={f.min === f.max} onCommit={(v) => setSize(f.key, v)} onFocusChange={(on) => setFocusWall(on ? f.wall ?? null : null)} />))}</div>
              </div>
              <p className="pl-note">{dimHelp}</p>
              <p className="pl-note">Interior top shelf: {storageTop(height)} mm. Increasing room height leaves space above; it does not stretch the drawers, rails or dividers.</p>
              {isBuildOut&&<div className="pl-fronts" role="group" aria-label="Build-out construction">{(['bulkhead','carcass'] as const).map(type=><button type="button" key={type} aria-pressed={(design.buildOutType??'bulkhead')===type} onClick={()=>update({buildOutType:type,doors:type==='carcass'?'Hinged':'Mirrored sliding'})}><span><b>{type==='carcass'?'Cabinet with kicker':'Bulkhead & sliding doors'}</b><small>{type==='carcass'?'Full-depth partitions, base and back. One hinged leaf per bay, up to 600 mm.':'Built-out opening with bulkhead above and a standard shelf-led interior.'}</small></span></button>)}</div>}
              {height-storageTop(height)>=400&&<div className="pl-fields"><label>Extra upper shelf rows<select value={design.upperShelves??0} onChange={e=>update({upperShelves:Number(e.target.value)})}><option value={0}>None — leave open</option><option value={1}>1 row</option><option value={2}>2 rows</option></select></label>{!!design.upperShelves&&<NumberField label="Upper shelf width (max per bay)" value={design.upperShelfWidth??1000} min={350} max={1000} onCommit={v=>update({upperShelfWidth:v})}/>}</div>}
              {notice && <p className="pl-note pl-adjusted" role="status">{notice}</p>}
            </Accordion>
          </div>}

          {step === 2 && <>
            <div className="pl-tabs" role="tablist" aria-label="Layout options">
              {([["layouts", "Ready layouts"], ["sections", "Build your own"], ...(!openRoom ? [["front", "Doors & front"]] : [])] as [Tab, string][]).map(([id, label]) => <button type="button" role="tab" key={id} aria-selected={tab === id} className={tab === id ? "active" : ""} onClick={() => setTab(id)}>{label}</button>)}
            </div>
            {tab === "layouts" && <LayoutEditor onBuild={() => setTab("sections")} design={design} wall={wall} onWall={(w) => { setActiveWall(w); setSelected(0); setShowDoors(false); }} selected={selected} onSelect={setSelected} onChange={(patch) => { update(patch); setShowDoors(false); }} />}
            {tab === "sections" && <LayoutEditor part="inspector" design={design} wall={wall} onWall={(w) => { setActiveWall(w); setSelected(0); }} selected={selected} onSelect={setSelected} onChange={(patch) => { update(patch); setShowDoors(false); }} />}
            {tab === "front" && <section className="pl-block"><h3>Doors for your construction</h3>
              <div className="pl-fronts">{fronts.filter(f=>f.name==='Open wardrobe'||(isCarcass(design)?f.name==='Hinged':f.name!=='Hinged')).map((f) => {
                const extra = frontPrice(design, f.name);
                return <button type="button" key={f.name} aria-pressed={doors === f.name} className={doors === f.name ? "selected" : ""} onClick={() => { update({ doors: f.name }); setShowDoors(f.name !== "Open wardrobe"); }}>
                  <span><b>{f.label}</b><small>{f.note}</small></span>
                  <em>{f.name === "Open wardrobe" ? "No doors" : extra ? `+ ${formatMoney(extra)}` : "Included"}</em>
                  {doors === f.name && <Check className="pl-tick" weight="bold" />}
                </button>;
              })}</div>
              {doors.includes("sliding") && <p className="pl-note"><b>{panelCount} sliding panels</b>, about {panelWidth.toLocaleString()} mm each, on a top and bottom track across the {width.toLocaleString()} mm opening. Prices include GST; final panel sizes are confirmed at your measure.</p>}
              <p className="pl-note">The doors are shown on the preview. Use “Look inside” to see the sections behind them.</p></section>}
          </>}

          {step === 3 && <>
            {!valid && <div className="layout-review" role="status">This layout needs a size adjustment. Choose a fitting ready layout, or we will review it at your free measure.</div>}
            <section className="pl-card">
              <ReviewRow label="Space" value={`${room} · ${shape}`} onEdit={() => setStep(1)} />
              <ReviewRow label="Sizes" value={dimsText(design) + ` · ${depthsText(design)}`} onEdit={() => setStep(1)} />
              <ReviewRow label="Layout" value={layout} onEdit={() => { setStep(2); setTab("layouts"); }} />
              <ReviewRow label="Contents" value={`${sectionCount} ${sectionCount === 1 ? "section" : "sections"} · ${totals.rails} ${totals.rails === 1 ? "rail" : "rails"} · ${totals.shelves} shelves · ${totals.drawers} drawers`} onEdit={() => { setStep(2); setTab("sections"); }} />
              {isBuildOut && <ReviewRow label="Side panels" value="Both ends and top" />}
              <ReviewRow label="Front" value={frontLabel} onEdit={openRoom ? undefined : () => { setStep(2); setTab("front"); }} />
              <ReviewRow label="Finish" value="Classic White" />
            </section>
            <section className="pl-estimate"><span>Approximate price</span><strong>{priceText}</strong><p>Includes GST. Installation and delivery are quoted separately. Your final price is confirmed after the free measure, so nothing is charged here.</p></section>
            <section className="pl-block"><h3>What happens next</h3>
              <ol className="pl-next"><li><b>We review your design</b><span>A designer checks it and gets in touch.</span></li><li><b>Free on-site measure</b><span>We confirm sizes, corners and fixings.</span></li><li><b>Fixed quote, then we build and install</b><span>You approve the final price before anything starts.</span></li></ol>
            </section>
            {notice && <p className="layout-review" role="status">{notice}</p>}
            {result && <><details className="pl-drawing-review"><summary>2D plans · all walls</summary><ProductDiagram design={design}/></details><button type="button" className="layout-action" onClick={downloadSheet}>Download 3D + 2D design sheet</button><button type="button" className="layout-action" onClick={downloadSummary}>Download design data</button><small>Save includes the current 3D view and dimensioned plans on this device.</small></>}
          </>}
        </div>

        <div className="pl-dock">
          <div className="pl-price"><div><small>Approx. price</small><strong>{priceText}</strong></div><span>{sectionCount} {sectionCount === 1 ? "section" : "sections"} · {totals.rails} {totals.rails === 1 ? "rail" : "rails"} · {totals.drawers} drawers</span></div>
          <div className="pl-nav">
            <button type="button" className="pl-back" disabled={step === 1} onClick={() => setStep((s) => s - 1)}><ArrowLeft /> Back</button>
            {step < 3
              ? <button type="button" className="pl-next-btn" onClick={() => setStep((s) => s + 1)}>{step === 1 ? "Continue to layout" : "Review design"} <ArrowRight /></button>
              : <Link className="pl-next-btn" href={quoteHref} onClick={save}>Save &amp; request free measure <ArrowRight /></Link>}
          </div>
        </div>
      </aside>
    </div>

    {panel && <div className="planner-dialog-backdrop" onClick={() => setPanel(null)}><section className="planner-dialog" role="dialog" aria-modal="true" aria-label={panel === "help" ? "Measuring help" : "Saved design"} onClick={(e) => e.stopPropagation()}><button type="button" autoFocus className="dialog-close" onClick={() => setPanel(null)} aria-label="Close">×</button>{panel === "help" ? <><h2>A few simple measurements.</h2><p>Measure wall to wall at the top, middle and bottom. Note the smallest width, ceiling height and available depth.</p><p>For L and U layouts, measure the side walls too. VT will check corners, skirting, door clearance and supports during your free measure.</p></> : <><h2>{stored ? "Pick up where you left off." : "Keep your favourite layout."}</h2><p>{stored ? `${stored.room} · ${stored.layout} · ${stored.width} mm` : "Save your design to return to it on this device."}</p>{stored && <details className="saved-plan-attachments"><summary>Saved 3D view &amp; 2D plans</summary>{savedVisual && <img src={savedVisual} alt="Saved 3D wardrobe design"/>}<ProductDiagram design={stored}/></details>}{stored && <button type="button" className="button" onClick={() => { update(structuredClone(stored)); setActiveWall("back"); setSelected(0); setSaved(true); setShowDoors(false); setPanel(null); }}>Restore saved design</button>}<button type="button" className="layout-action" onClick={save}>Save current design</button></>}</section></div>}
  </main>;
}

function dimsText(d: Design) {
  const walls = d.shape === "Straight" ? [d.width] : d.shape === "L-shaped" ? [d.width, d.wallB] : [d.wallB, d.width, d.wallC ?? d.wallB];
  return `${walls.map((w) => w.toLocaleString()).join(" + ")} W × ${d.height.toLocaleString()} H mm`;
}

/** One collapsible group in the options panel. Only one is open at a time, so the panel never needs a long scroll. */
function Accordion({ n, title, summary, open, onToggle, children }: { n: number; title: string; summary: string; open: boolean; onToggle: () => void; children: ReactNode }) {
  const id = useId();
  return <section className={`pl-acc${open ? " open" : ""}`}>
    <h3><button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}><b>{n}</b><span><em>{title}</em><small>{summary}</small></span><CaretDown className="pl-caret" weight="bold" /></button></h3>
    {open && <div id={id} className="pl-acc-body">{children}</div>}
  </section>;
}

function depthsText(d: Design) {
  const walls = activeWalls(d.shape).map((w) => wallDepth(d, w));
  return walls.every((x) => x === walls[0]) ? `${walls[0]} mm deep` : `${walls.join(" / ")} mm deep`;
}

const money = new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD", maximumFractionDigits: 0 });
const formatMoney = (n: number) => money.format(Math.round(n / 10) * 10);

/** Depth as a dropdown of our standard sizes, with a custom value when none of them fits. */
function DepthField({ label, value, min, max, onCommit, onFocusChange }: { label: string; value: number; min: number; max: number; onCommit: (v: number) => void; onFocusChange?: (on: boolean) => void }) {
  const id = useId();
  const isStandard = STANDARD_DEPTHS.some((d) => d.mm === value);
  const [custom, setCustom] = useState(!isStandard);
  const showCustom = custom || !isStandard;
  return <div className="pl-field pl-depth">
    <label htmlFor={id}>{label}</label>
    <span className="pl-select">
      <select id={id} value={showCustom ? "custom" : String(value)} onFocus={() => onFocusChange?.(true)} onBlur={() => onFocusChange?.(false)} onChange={(e) => { if (e.target.value === "custom") setCustom(true); else { setCustom(false); onCommit(Number(e.target.value)); } }}>
        {STANDARD_DEPTHS.map((d) => <option key={d.mm} value={d.mm}>{d.mm} mm</option>)}
        <option value="custom">Custom</option>
      </select>
      <CaretDown aria-hidden weight="bold" />
    </span>
    {showCustom ? <NumberField label="Custom depth" value={value} min={min} max={max} onCommit={onCommit} onFocusChange={onFocusChange} /> : <small>{STANDARD_DEPTHS.find((d) => d.mm === value)?.note}</small>}
  </div>;
}

function ReviewRow({ label, value, onEdit }: { label: string; value: string; onEdit?: () => void }) {
  return <div className="pl-row"><dt>{label}</dt><dd>{value}</dd>{onEdit ? <button type="button" onClick={onEdit}>Edit</button> : <span />}</div>;
}

/** A whole-millimetre field. Typing is free; a valid value updates the 3D after a short pause, and Enter or leaving the field always settles it inside the allowed range. */
function NumberField({ label, value, min, max, locked, onCommit, onFocusChange }: { label: string; value: number; min: number; max: number; locked?: boolean; onCommit: (v: number) => void; onFocusChange?: (on: boolean) => void }) {
  const [text, setText] = useState(String(value));
  useEffect(() => { setText(String(value)); }, [value]);
  const n = Number(text), bad = text.trim() !== "" && (!Number.isFinite(n) || n < min || n > max);
  const commit = (raw: string) => {
    const v = Number(raw);
    if (raw.trim() === "" || !Number.isFinite(v)) { setText(String(value)); return; }
    const clamped = Math.round(Math.min(max, Math.max(min, v)));
    setText(String(clamped));
    if (clamped !== value) onCommit(clamped);
  };
  useEffect(() => {
    if (locked || bad || text.trim() === "" || Number(text) === value) return;
    const id = window.setTimeout(() => commit(text), 650);
    return () => window.clearTimeout(id);
  }, [text]); // eslint-disable-line react-hooks/exhaustive-deps
  return <label className={`pl-field${bad ? " bad" : ""}${locked ? " locked" : ""}`}>
    <span>{label}</span>
    <span className="pl-input"><input type="text" inputMode="numeric" pattern="[0-9]*" value={text} disabled={locked} aria-invalid={bad} onChange={(e) => setText(e.target.value.replace(/[^0-9]/g, "").slice(0, 4))} onFocus={() => onFocusChange?.(true)} onBlur={() => { onFocusChange?.(false); commit(text); }} onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }} /><em>mm</em></span>
    <small>{locked ? "Fixed size" : `${min.toLocaleString()}–${max.toLocaleString()} mm`}</small>
  </label>;
}

/** Top-down plan of the walls that carry storage, so the A / B / C labels in the fields are obvious. */
function PlanDiagram({ shape, highlight, mini, builtIn, label = "Opening" }: { shape: string; highlight?: Wall | null; mini?: boolean; builtIn?: boolean; label?: string }) {
  const walls = activeWalls(shape);
  const on = (w: Wall) => walls.includes(w);
  const cls = (w: Wall) => `wall${highlight === w ? " hl" : ""}`;
  return <svg className={`pl-plan${mini ? " mini" : ""}`} viewBox="0 0 160 124" role="img" aria-label={`${shape} plan`}>
    <rect className="room" x="8" y="8" width="144" height="108" rx="3" />
    {on("back") && <rect className={cls("back")} x="8" y="8" width="144" height="22" rx="2" />}
    {on("left") && <rect className={cls("left")} x="8" y="8" width="22" height="108" rx="2" />}
    {on("right") && <rect className={cls("right")} x="130" y="8" width="22" height="108" rx="2" />}
    {!mini && <g className="letters">
      {on("back") && <text x="80" y="24" textAnchor="middle">{builtIn ? label : "A"}</text>}
      {on("left") && <text x="19" y="68" textAnchor="middle">B</text>}
      {on("right") && <text x="141" y="68" textAnchor="middle">C</text>}
      <text className="room-label" x="80" y="82" textAnchor="middle">Room</text>
    </g>}
  </svg>;
}
