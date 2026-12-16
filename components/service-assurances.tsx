import type { ComponentType } from "react";

type Item = [icon: ComponentType<{ weight?: "light" }>, title: string, text: string];

/** The four-up strip of short assurances shown under page heroes. */
export function ServiceAssurances({ items }: { items: Item[] }) {
  return <div className="service-assurances">{items.map(([Icon, title, text]) => <div key={title}><Icon weight="light" /><div><b>{title}</b><span>{text}</span></div></div>)}</div>;
}
