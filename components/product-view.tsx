"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Cube, Heart, Minus, Package, Plus, Truck, Wrench } from "@phosphor-icons/react";
import type { Design } from "@/lib/planner-layouts";
import { LEAD_TIME, MEASURE_FIELDS, checkMeasure, defaultSelection, findProduct, formatDelta, formatPrice, priceFor, installationPrice, startingPrice, type Option } from "@/lib/commerce";
import { ProductDiagram } from './product-diagram';
import { DoorDiagram } from './product-sections';
import { useCart } from "./cart-provider";


type Props = {
  productId: string;
  highlights: string[];
  quoteHref: string;
  planHref?: string;
  design?: Design; // enables the interactive 3D thumbnail for layout packages
  included: string[];
  crossSell?: { title: string; text: string; href: string; label: string };
};

export function ProductView({ productId, highlights, quoteHref, planHref, design, included, crossSell }: Props) {
  const product = findProduct(productId)!;
  const router = useRouter();
  const { add } = useCart();
  const [sel, setSel] = useState(() => defaultSelection(product));
  const [qty, setQty] = useState(1);
  const [slide, setSlide] = useState(0);
  const [added, setAdded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [below, setBelow] = useState(false);
  const optionsRef = useRef<HTMLDivElement>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [lightbox, setLightbox] = useState(false);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if(!lightbox)return;
    const dialog=lightboxRef.current;
    const overflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
    dialog?.showModal();
    return ()=>{dialog?.close();document.body.style.overflow=overflow;};
  },[lightbox]);
  const [measSaved, setMeasSaved] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const measure = product.measure;
  const unit = measure && !measSaved ? null : priceFor(product, sel);
  const fromPrice = startingPrice(product);
  const tier = measure && measSaved ? checkMeasure(measure, sel.options).tier : null;
  const setSize = (id: string, v: string) => { setSel((s) => ({ ...s, options: { ...s.options, [id]: v.replace(/[^0-9]/g, "") } })); setMeasSaved(false); setAdded(false); };
  const saveSize = () => { if (!measure) return; const r = checkMeasure(measure, sel.options); setErrors(r.errors); setMeasSaved(!!r.tier); };
  const total = unit === null ? null : unit * qty;
  const showDiagram = slide === product.gallery.length;
  const swatchCount = product.options.filter((o) => o.kind === "swatch").length;

  useEffect(() => { try { setSaved((JSON.parse(localStorage.getItem("vt-wishlist") || "[]") as string[]).includes(productId)); } catch { /* ignore */ } }, [productId]);
  // Slim buy bar under the header once the main buy row has scrolled away, so the purchase action is never out of reach.
  useEffect(() => {
    const el = buyRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { setStuck(!e.isIntersecting && e.boundingClientRect.top < 0); setBelow(!e.isIntersecting && e.boundingClientRect.top >= 0); }, { rootMargin: "-72px 0px 0px 0px" });
    io.observe(el); return () => io.disconnect();
  }, []);
  const toggleSaved = () => { try { const list = new Set(JSON.parse(localStorage.getItem("vt-wishlist") || "[]") as string[]); if (list.has(productId)) list.delete(productId); else list.add(productId); localStorage.setItem("vt-wishlist", JSON.stringify([...list])); setSaved(list.has(productId)); } catch { /* ignore */ } };

  const pick = (o: Option, id: string) => { setSel((s) => ({ ...s, options: { ...s.options, [o.id]: id } })); setAdded(false); };
  const toggleAddon = (id: string) => { setSel((s) => ({ ...s, addons: s.addons.includes(id) ? s.addons.filter((a) => a !== id) : [...s.addons, id] })); setAdded(false); };
  const submit = (go: boolean) => { if (unit === null) return; add({ productId, options: sel.options, addons: sel.addons, qty }); if (go) router.push("/cart"); else setAdded(true); };
  const chosen = (o: Option) => o.choices.find((c) => c.id === sel.options[o.id])!;

  return <>
    <dialog ref={lightboxRef} className="pv-lightbox" aria-label={`${product.name} — full-screen photographs`} onCancel={()=>setLightbox(false)} onClose={()=>setLightbox(false)} onClick={e=>{if(e.target===e.currentTarget)setLightbox(false);}} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();setSlide(i=>(i+1)%product.gallery.length);}if(e.key==='ArrowLeft'){e.preventDefault();setSlide(i=>(i-1+product.gallery.length)%product.gallery.length);}}}>
      {lightbox&&<><button type="button" className="pv-lightbox-close" autoFocus aria-label="Close full-screen photographs" onClick={()=>setLightbox(false)}>Close ×</button>
      <div className="pv-lightbox-image"><Image src={product.gallery[slide].src} alt={product.gallery[slide].alt} fill sizes="100vw" style={{objectFit:'contain'}}/></div>
      <div className="pv-lightbox-controls">{product.gallery.length>1&&<button type="button" aria-label="Previous photograph" onClick={()=>setSlide(i=>(i-1+product.gallery.length)%product.gallery.length)}>←</button>}<span aria-live="polite">{product.name} · {slide+1} / {product.gallery.length}</span>{product.gallery.length>1&&<button type="button" aria-label="Next photograph" onClick={()=>setSlide(i=>(i+1)%product.gallery.length)}>→</button>}</div></>}
    </dialog>
    <div className={"pv-bar" + (stuck ? " show" : "") + (below ? " below" : "")} aria-hidden={!stuck && !below}>
      <div className="pv-bar-thumb"><Image src={product.image} alt={product.name} fill sizes="48px" /></div>
      <div className="pv-bar-name"><b>{product.name}</b><span>{unit !== null ? formatPrice(unit) : measure && fromPrice !== null ? "From " + formatPrice(fromPrice) : "Price to be confirmed"}</span></div>
      {fromPrice === null ? <Link className="button" href={quoteHref} tabIndex={stuck || below ? 0 : -1}>Request a quote →</Link> : below ? <button type="button" className="button" onClick={() => optionsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}>Choose options ↓</button> : <button type="button" className="button" tabIndex={stuck ? 0 : -1} disabled={unit === null} onClick={() => submit(false)}>Add to cart</button>}
    </div>

    <section className="pv">
      <div className="pv-gallery">
        <ul className="pv-thumbs" aria-label="Product images">
          {product.gallery.map((g, i) => <li key={g.src + i}><button type="button" aria-label={`View image ${i + 1}: ${g.alt}`} aria-current={slide === i} onClick={() => setSlide(i)}><Image src={g.src} alt={g.alt} fill sizes="80px" /></button></li>)}
          <li><button type="button" className="pv-thumb-3d" aria-label="View product schematic" aria-current={showDiagram} onClick={() => {setSlide(product.gallery.length);setZoom(null);}}><Package size={22} aria-hidden/><span>Plan</span></button></li>
          {design && planHref && <li><Link className="pv-planner-link" href={planHref} aria-label="Open this design in the main 3D planner"><Cube size={22} weight="light" aria-hidden/><span>3D ↗</span></Link></li>}
        </ul>
        <div className={"pv-stage" + (zoom ? " zooming" : "")}
          onPointerMove={(e) => { if (showDiagram || e.pointerType !== "mouse") return; const r = e.currentTarget.getBoundingClientRect(); setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 }); }}
          onPointerLeave={() => setZoom(null)}>
          {showDiagram ? <div className="pv-schematic">{design ? <ProductDiagram design={design}/> : <><DoorDiagram panels={tier?.doors ?? 2}/><p>{tier ? `${tier.w} mm wide · ${tier.doors} doors` : '2 doors up to 2400 mm; 3 doors for 2600–3500 mm'}</p>{!tier&&<DoorDiagram panels={3}/>}</>}</div> : <Image key={slide} src={product.gallery[slide].src} alt={product.gallery[slide].alt + " — design inspiration"} fill priority={slide === 0} sizes="(max-width:900px) 100vw, 52vw" style={zoom ? { transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined} />}
          {!showDiagram&&<><button type="button" className="pv-expand" aria-label={`Open ${product.name} photograph full screen`} onClick={()=>{setZoom(null);setLightbox(true);}}/><span className="pv-badge">Design inspiration · click to expand</span></>}
        </div>
      </div>

      <div className="pv-under">
    <ul className="pv-checks">{highlights.map((h) => <li key={h}><Check aria-hidden weight="bold" />{h}</li>)}</ul>
    <div className="pv-included">
      <div><Package size={24} weight="light" aria-hidden /><div><h2>What’s included</h2><p>{included.join(" · ")}</p></div></div>
      <div><Truck size={24} weight="light" aria-hidden /><div><h2>Delivery &amp; installation</h2><p>Made to order in {LEAD_TIME}. Metro delivery is $99 without installation, or included when installation is selected.</p></div></div>
    </div>
    <p className="pv-note"><Wrench size={14} aria-hidden /> Render is design inspiration; use the schematic for the exact configuration. Final dimensions are confirmed at your free measure.</p>
    <p className="pv-note"><Wrench size={14} aria-hidden /> Made to measure: no change-of-mind returns once your design is approved, paid and made. 5-year warranty on faults that are ours. <Link className="text-link" href="/returns-and-refunds">Returns, refunds and warranty</Link> · <Link className="text-link" href="/shipping-and-delivery">Delivery</Link></p>
      </div>

      <div className="pv-info" ref={!measure && !product.options.length ? optionsRef : undefined}>
        <p className="eyebrow">{product.category} · {product.sku}</p>
        <h1>{product.name}</h1>
        <div className="pv-price" aria-live="polite">
          {unit !== null ? <><strong>{formatPrice(unit)}</strong><span>AUD · incl. GST{tier ? ` · priced as ${tier.w} mm wide, ${tier.doors} doors` : ""}</span></> : measure && fromPrice !== null ? <><strong>From {formatPrice(fromPrice)}</strong><span>AUD · incl. GST · enter your opening size for your price</span></> : <strong>Price to be confirmed</strong>}
          <em className="pv-status"><i aria-hidden /> Made to order · {LEAD_TIME}</em>
        </div>
        <p className="pv-summary">{product.summary}</p>
        {product.kind === 'package' && <p className="pv-note">{product.category.startsWith('Freestanding')?'Complete cabinet and selected hinged facade are quoted together. Standard installation is $500 including metro delivery; delivery without installation is $99. The 3D planner shows the internal layout with plain fronts, not the decorative facade or handle finish.':'Supply-only price for this white interior, including standard rails and small fixings. Doors, delivery and installation are separate. Custom changes are quoted separately.'}</p>}

        {measure && <div className="pv-measure" ref={optionsRef}>
          <h2>Opening size</h2>
          <p className="pv-measure-hint">Enter your opening size and click Save before adding to cart.</p>
          <div className="pv-measure-grid">{MEASURE_FIELDS.map((f) => <label key={f.id} className={errors[f.id] ? "bad" : ""}><span>{f.label}*</span><input inputMode="numeric" autoComplete="off" placeholder={f.axis === "h" ? "Enter height" : "Enter width"} value={sel.options[f.id] ?? ""} onChange={(e) => setSize(f.id, e.target.value)} aria-invalid={!!errors[f.id]} />{errors[f.id] && <em role="alert">{errors[f.id]}</em>}</label>)}</div>
          <div className="pv-measure-foot"><button type="button" className="button" onClick={saveSize}>{measSaved ? "Saved ✓" : "Save"}</button><p>*Minimum–maximum opening height: {measure.minH}–{measure.maxH} (mm)<br />*Minimum–maximum opening width: {measure.minW}–{measure.maxW} (mm)<br />Doors are made to 2400 mm high. We confirm the exact size at your free measure.</p></div>
        </div>}
        <div className="pv-options" ref={!measure && product.options.length ? optionsRef : undefined} hidden={!product.options.length}>
          {product.options.map((o) => <div className={"pv-option" + (o.kind === "segmented" || (o.kind === "swatch" && swatchCount === 1) ? " full" : "")} key={o.id} role="group" aria-labelledby={"opt-" + o.id}>
            <span className="pv-label" id={"opt-" + o.id}>{o.label}{o.kind === "swatch" && <b>{chosen(o).label}</b>}</span>
            {o.kind === "select" && <select aria-labelledby={"opt-" + o.id} value={sel.options[o.id]} onChange={(e) => pick(o, e.target.value)}>{o.choices.map((c) => <option key={c.id} value={c.id}>{c.label}{c.delta ? ` (${formatDelta(c.delta)})` : ""}</option>)}</select>}
            {o.kind === "segmented" && <div className="pv-seg">{o.choices.map((c) => <button type="button" key={c.id} aria-pressed={sel.options[o.id] === c.id} onClick={() => pick(o, c.id)}>{c.label}</button>)}</div>}
            {o.kind === "swatch" && <div className="pv-swatches">{o.choices.map((c) => <button type="button" key={c.id} title={c.label} aria-pressed={sel.options[o.id] === c.id} aria-label={c.label + (c.delta ? ", " + formatDelta(c.delta) : "")} onClick={() => pick(o, c.id)}><i style={{ background: c.swatch }} /></button>)}</div>}
          </div>)}
        </div>

        <fieldset className="pv-addons"><legend>Installation &amp; site preparation <small>Prices include GST · installation includes metro delivery</small></legend>
          {product.addons.map((a) => <label key={a.id} className={sel.addons.includes(a.id) ? "on" : ""}><input type="checkbox" checked={sel.addons.includes(a.id)} onChange={() => toggleAddon(a.id)} /><span><b>{a.label}</b>{a.hint && <small>{a.hint}</small>}</span><em>{a.id==='install' ? (product.measure&&!tier?'$100 / $200':'+ '+formatPrice(installationPrice(product,sel))) : a.price === null ? "Site assessment" : "+ " + formatPrice(a.price)}</em></label>)}
          {product.measure && <p>2-door installation: $100. 3-door installation: $200. The amount follows your saved opening size.</p>}
          <p>{sel.addons.includes('install')?'Delivery included with installation.':'Delivery: $99 per order within metropolitan Melbourne.'} Standard installation assumes a clear, ready opening. Removal, repairs, skirting or cornice changes are assessed separately and agreed before work.</p>
        </fieldset>

        <div className="pv-buy" ref={buyRef}>
          {fromPrice === null ? <Link className="button pv-add" href={quoteHref}>Get a free measure &amp; quote →</Link> : <>
          <div className="pv-qty" role="group" aria-label="Quantity"><button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus size={14} /></button><output aria-live="polite">{qty}</output><button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(10, q + 1))}><Plus size={14} /></button></div>
          <button type="button" className="button pv-add" disabled={unit === null} onClick={() => submit(false)}>Add to cart{total !== null && <em>{formatPrice(total)}</em>}</button>
          <button type="button" className="button pv-now" disabled={unit === null} onClick={() => submit(true)}>Buy now</button>
          </>}
        </div>
        {added && <p className="pv-added" role="status"><Check aria-hidden weight="bold" /> Added to your cart. <Link href="/cart">View cart →</Link>{crossSell && <> · <Link href={crossSell.href}>{crossSell.label}</Link></>}</p>}
        <div className="pv-secondary"><button type="button" className="pv-save" aria-pressed={saved} onClick={toggleSaved}><Heart size={17} weight={saved ? "fill" : "regular"} aria-hidden /> {saved ? "Saved" : "Save to wishlist"}</button>{planHref ? <Link className="text-link" href={planHref}>Need different dimensions? Adjust it in the 3D planner →</Link> : <Link className="text-link" href={quoteHref}>Not sure of your opening? Request a free measure →</Link>}</div>

        {crossSell && <aside className="pv-cross"><div><h2>{crossSell.title}</h2><p>{crossSell.text}</p></div><Link className="button" href={crossSell.href}>{crossSell.label}</Link></aside>}

      </div>
    </section>
  </>;
}
