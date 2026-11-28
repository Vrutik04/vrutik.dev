import type { ReactNode } from "react";
import { motion } from "motion/react";
import { fadeUp } from "@/shared/constants";
import { SectionLabel } from "../SectionLabel";

export interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  className?: string;
  align?: "left" | "center";
}

/**
 * Reusable animated section header combining an eyebrow label,
 * display heading, and optional lead description.
 */
export function SectionHeader({
  eyebrow,
  title,
  description,
  className = "mb-10 max-w-3xl sm:mb-14",
  align = "left",
}: SectionHeaderProps) {
  const alignmentClass = align === "center" ? "mx-auto text-center items-center" : "items-start";

  return (
    <motion.div {...fadeUp} className={`flex flex-col ${alignmentClass} ${className}`}>
      <SectionLabel>{eyebrow}</SectionLabel>
      <h2 className="font-display mt-4 text-3xl leading-[1.06] text-ink text-balance sm:text-4xl lg:text-5xl xl:text-6xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base font-medium">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
