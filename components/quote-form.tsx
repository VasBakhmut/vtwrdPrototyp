"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { findReadyProduct } from "@/lib/ready-products";
import { findProjectCase } from "@/lib/project-cases";
import { findDoorOption } from "@/lib/door-options";
import { readSavedDesign } from "@/lib/planner-layouts";
import { buildPlannerResult, customerSummary } from "@/lib/planner-result";

const projectTypes = ["Built-in wardrobe", "Walk-in wardrobe", "Wardrobe interiors", "Sliding doors", "Hinged wardrobe", "Supply only", "Not sure"];
const needs = ["Hanging space", "Shelves", "Drawers", "Shoe storage", "Mirror doors"];

export function QuoteForm() {
  const [selectedContext,setSelectedContext]=useState<{label:string;href:string}|null>(null);
  useEffect(()=>{const query=new URLSearchParams(window.location.search);const product=findReadyProduct(query.get("package")??"");const example=findProjectCase(query.get("project")??"");if(product){setSelectedContext({label:product.code+" · "+product.name,href:"/ready-layouts/"+product.id});setPlannerSummary(customerSummary(buildPlannerResult(product.design)));}else if(example)setSelectedContext({label:example.title,href:"/projects/"+example.slug});},[]);
  const [plannerSummary,setPlannerSummary]=useState<ReturnType<typeof customerSummary>|null>(null);
  useEffect(()=>{
    if(new URLSearchParams(window.location.search).get('source')!=='planner')return;
    try{
      const raw=localStorage.getItem('vt-wardrobe-design-v2');
      if(!raw)return;
      const design=readSavedDesign(JSON.parse(raw).design);
      if(design)setPlannerSummary(customerSummary(buildPlannerResult(design)));
    }catch{/* Quote form remains available without a saved design. */}
  },[]);
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [reference, setReference] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  // The steps are separate screens, so answers are kept here as each one is left and sent together at the end.
  const answers = useRef<FormData | null>(null);
  const saved = (key: string) => { const v = answers.current?.get(key); return typeof v === "string" ? v : ""; };
  const remember = (form: HTMLFormElement) => {
    const store = (answers.current ??= new FormData());
    const current = new FormData(form);
    for (const el of Array.from(form.elements)) { const n = (el as HTMLInputElement).name; if (n) store.delete(n); }
    current.forEach((v, k) => { if (!(v instanceof File && v.size === 0)) store.append(k, v); });
  };
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    remember(e.currentTarget);
    if (step < 4) { setStep(step + 1); return; }
    const body = new FormData();
    answers.current?.forEach((v, k) => body.append(k, v));
    if (selectedContext) body.set("context", selectedContext.href);
    if (plannerSummary) body.set("planner", JSON.stringify(plannerSummary));
    setSending(true); setError("");
    try {
      const res = await fetch("/api/quote", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reference) throw new Error(data.error || "We could not send your request. Please try again.");
      setReference(data.reference); setSent(true);
    } catch (err) { setError(err instanceof Error ? err.message : "We could not send your request. Please try again."); }
    finally { setSending(false); }
  };
  const [project, setProject] = useState("");
  useEffect(()=>{const door=findDoorOption(new URLSearchParams(window.location.search).get('door')??'');if(door){setSelectedContext({label:door.name,href:'/sliding-doors#'+door.id});setProject('Sliding doors');}},[]);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const toggleNeed = (need: string) => setSelectedNeeds(v => v.includes(need) ? v.filter(n => n !== need) : [...v, need]);
  if (sent) return <div className="quote-success" role="status"><p className="eyebrow">Request received</p><h2>Thank you. Your reference is {reference}.</h2><p>Your request has reached the VT Wardrobes team. A person will contact you using your preferred method to confirm the next step.</p><div><Link className="button" href="/wardrobe-planner">Open saved design</Link><Link className="text-link" href="/">Return home →</Link></div></div>;
  return <form className="quote-form" onSubmit={submit}>
    {selectedContext&&<section aria-label="Selected package or installation"><p className="eyebrow">Your starting point</p><h2>{selectedContext.label}</h2><Link className="text-link" href={selectedContext.href}>Review selection →</Link><input type="hidden" name="selected-reference" value={selectedContext.href}/></section>}
    {plannerSummary&&<section aria-label="Your planner design"><h2>{selectedContext?"Package specification":"Your saved design"}</h2><p>{plannerSummary.room} · {plannerSummary.shape} · {plannerSummary.dimensions.widthMm} mm wide · {plannerSummary.finish}</p><p>{plannerSummary.includes.internalShelves} internal shelves · {plannerSummary.includes.drawers} drawers · {plannerSummary.includes.hangingRails} hanging rails</p><p>{plannerSummary.disclaimer}</p></section>}
    <div className="quote-progress"><span>Step {step} of 4</span><div><i style={{ width: `${step * 25}%` }}/></div></div>
    {step === 1 && <fieldset><legend>Your project</legend><p>What would you like us to help with?</p><div className="choice-grid">{projectTypes.map(type => <label key={type} className={project === type ? "selected" : ""}><input type="radio" name="project" value={type} checked={project === type} onChange={() => setProject(type)} required/>{type}</label>)}</div><label className="field">How many rooms or wardrobes?<input name="count" type="number" min="1" max="20" defaultValue={saved("count") || "1"} inputMode="numeric"/></label></fieldset>}
    {step === 2 && <fieldset><legend>Your space</legend><p>Approximate dimensions are helpful, but not required.</p><div className="field-grid"><label className="field">Suburb or postcode<input name="suburb" required autoComplete="postal-code" placeholder="e.g. Berwick 3806" defaultValue={saved("suburb")}/></label><label className="field">Property type<select name="propertyType" defaultValue={saved("propertyType")}><option value="" disabled>Select one</option><option>House</option><option>Apartment</option><option>Townhouse</option><option>Other</option></select></label></div><div className="field-grid three"><label className="field">Width (mm)<input name="width" type="number" inputMode="numeric" defaultValue={saved("width")}/></label><label className="field">Height (mm)<input name="height" type="number" inputMode="numeric" defaultValue={saved("height")}/></label><label className="field">Depth (mm)<input name="depth" type="number" inputMode="numeric" defaultValue={saved("depth")}/></label></div><label className="field">Wall shape<select name="wallShape" defaultValue={saved("wallShape")}><option>Straight</option><option>L-shaped</option><option>U-shaped</option><option>Not sure</option></select></label><label className="field">Site notes<textarea name="notes" rows={4} placeholder="Old wardrobe, skirting, cornice or access details" defaultValue={saved("notes")}/></label></fieldset>}
    {step === 3 && <fieldset><legend>What you need</legend><p>Select any features you have in mind.</p><div className="choice-grid compact">{needs.map(need => <label key={need} className={selectedNeeds.includes(need) ? "selected" : ""}><input type="checkbox" name="needs" value={need} checked={selectedNeeds.includes(need)} onChange={() => toggleNeed(need)}/>{need}</label>)}</div><div className="field-grid"><label className="field">Finish preference<select name="finish" defaultValue={saved("finish")}><option>Standard White</option><option>Solid colour — special order</option><option>Timber look — special order</option><option>Not sure</option></select></label><label className="field">Service<select name="service" defaultValue={saved("service")}><option>Measure and installation</option><option>Supply only</option><option>Not sure</option></select></label></div><label className="field upload">Project photos (optional)<input name="photos" type="file" multiple accept="image/*"/><span>Upload photos of your room or existing wardrobe</span></label></fieldset>}
    {step === 4 && <fieldset><legend>Contact and timing</legend><p>Tell us how and when you would prefer to hear from us.</p><div className="field-grid"><label className="field">Name<input name="name" required autoComplete="name" defaultValue={saved("name")}/></label><label className="field">Phone<input name="phone" required type="tel" inputMode="tel" autoComplete="tel" defaultValue={saved("phone")}/></label></div><label className="field">Email<input name="email" required type="email" inputMode="email" autoComplete="email" defaultValue={saved("email")}/></label><div className="field-grid"><label className="field">Preferred contact<select name="contactMethod" defaultValue={saved("contactMethod")}><option>Phone</option><option>Email</option><option>Text message</option></select></label><label className="field">Preferred call time (optional)<select name="callTime" defaultValue={saved("callTime")}><option>No preference</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label></div><label className="field">Preferred measure day or time (optional)<input name="measureTime" placeholder="e.g. Tuesday morning" defaultValue={saved("measureTime")}/></label><input className="sr-only" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/><label className="consent"><input name="consent" required type="checkbox" defaultChecked={saved("consent") === "on"}/> I agree that VT Wardrobes may contact me about this request. See the <Link href="/privacy">privacy policy</Link>.</label></fieldset>}
    {error && <p className="form-error" role="alert">{error}</p>}<div className="form-actions">{step > 1 && <button type="button" className="button secondary" disabled={sending} onClick={(e) => { remember(e.currentTarget.form!); setStep(step - 1); }}>Back</button>}<button className="button" type="submit" disabled={sending}>{sending ? "Sending…" : step === 4 ? "Send my quote request" : "Continue"} <span>→</span></button></div>
  </form>;
}
