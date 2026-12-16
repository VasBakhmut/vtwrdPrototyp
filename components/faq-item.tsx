import type { ReactNode } from "react";

/** Shared native disclosure; page wrappers retain their existing layout. */
export function FaqItem({ question, children }: { question: ReactNode; children: ReactNode }) {
  return <details className="vt-faq-item"><summary>{question}<span className="vt-faq-indicator" aria-hidden /></summary><p>{children}</p></details>;
}
