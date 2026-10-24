import { motion } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { FAQ } from "../../data";
import { SectionLabel } from "@/shared/components";
import { PAGE_SHELL, EASE } from "@/shared/constants";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-10 sm:py-12 md:py-16">
      <div className={PAGE_SHELL}>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="font-display mt-4 text-3xl leading-[1.06] text-ink sm:text-4xl lg:text-5xl">
              Got questions about <em className="italic text-primary">working together?</em>
            </h2>
            <p className="mt-4 text-sm text-muted-foreground sm:text-base">
              A few things people usually ask before we start. Anything else — just email me.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-lg"
          >
            {FAQ.map((item, i) => {
              const isOpen = openIndex === i;
              return (
                <button
                  key={item.q}
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="group w-full px-5 py-5 text-left transition-colors duration-500 hover:bg-surface sm:px-7"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-semibold text-ink transition-colors duration-300 group-hover:text-primary">
                      {item.q}
                    </span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border bg-surface transition-all duration-500 group-hover:rotate-90 group-hover:border-primary/40 group-hover:text-primary">
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </span>
                  </div>
                  <motion.div
                    initial={false}
                    animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="overflow-hidden text-sm leading-relaxed text-muted-foreground"
                  >
                    <p className="pr-6 pt-3 sm:pr-10">{item.a}</p>
                  </motion.div>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export { FaqSection as Faq };
