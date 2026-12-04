"use client";

import Image from "next/image";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { useId, useState } from "react";

type PhotoComparisonProps = {
  title: string;
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
};

/** Both photos retain their full frame size: only the reveal mask moves. */
export function PhotoComparison({ title, before, after, beforeAlt, afterAlt }: PhotoComparisonProps) {
  const [position, setPosition] = useState(50);
  const id = useId();

  return <figure className="photo-comparison">
    <div className="comparison-frame">
      <Image src={after} alt={afterAlt} fill sizes="(max-width:700px) 92vw,46vw" draggable={false}/>
      <div className="comparison-before" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image src={before} alt={beforeAlt} fill sizes="(max-width:700px) 92vw,46vw" draggable={false}/>
      </div>
      <span className="comparison-label comparison-label-before" aria-hidden="true">Before</span>
      <span className="comparison-label comparison-label-after" aria-hidden="true">After</span>
      <div className="comparison-divider" style={{ left: `${position}%` }} aria-hidden="true"/>
      <span className="comparison-handle" style={{ left: `clamp(22px, ${position}%, calc(100% - 22px))` }} aria-hidden="true"><CaretLeft weight="bold"/><CaretRight weight="bold"/></span>
      <input className="comparison-range" type="range" min={0} max={100} step={1}
        value={position} onChange={event => setPosition(Number(event.target.value))}
        aria-label={`${title}: compare before and after`}
        aria-valuetext={`${position}% before, ${100 - position}% after`}
        aria-describedby={`${id}-help`}/>
    </div>
    <figcaption><span>{title}</span><span id={`${id}-help`}>Drag to compare<span className="comparison-sr-only">. Use the left and right arrow keys when focused.</span></span></figcaption>
  </figure>;
}
