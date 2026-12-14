// A5 — Composer avec children.
// Sans children dans PanelProps, TypeScript refuse <Panel title="…">…</Panel>.
import type { ReactNode } from "react";

interface PanelProps {
  title: string;
  children: ReactNode;
}

export function Panel({ title, children }: PanelProps) {
  return (
    <section className="panel">
      <h2>{title}</h2>
      {children}
    </section>
  );
}
