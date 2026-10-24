import type { ReactNode } from "react";

/**
 * Eyebrow / section-label component.
 * Renders a small coloured pill with a leading rule that appears above section headings.
 *
 * @example
 * <SectionLabel>About me</SectionLabel>
 */
export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary/80">
      <span className="h-px w-6 bg-primary/50 sm:w-8" />
      {children}
    </span>
  );
}
