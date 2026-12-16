"use client";

type Option = { value: string; label: string; count?: number };
export function FilterOptions({ options, value, onChange, label, className = "" }: {
  options: Option[]; value: string; onChange: (value: string) => void; label: string; className?: string;
}) {
  return <div className={`vt-filters ${className}`} role="group" aria-label={label}>
    {options.map(option => <button key={option.value} type="button" aria-pressed={value === option.value} onClick={() => onChange(option.value)}>
      {option.label}{option.count !== undefined && <span>{option.count}</span>}
    </button>)}
  </div>;
}
