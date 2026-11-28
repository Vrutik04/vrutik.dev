import { motion } from "motion/react";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { EXPERIENCE } from "../../data";
import { SectionHeader } from "@/shared/components";
import { PAGE_SHELL, EASE } from "@/shared/constants";

/**
 * Experience section displaying career timeline with responsive role cards.
 */
export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-12 sm:py-16 md:py-20">
      <div className={PAGE_SHELL}>
        <SectionHeader
          eyebrow="Experience"
          title={
            <>
              Building with <em className="italic text-primary">ambitious teams.</em>
            </>
          }
          className="mb-8 max-w-3xl sm:mb-12"
        />

        <div className="space-y-3.5">
          {EXPERIENCE.map((job, i) => {
            const isCurrent = job.period.toLowerCase().includes("present");
            return (
              <motion.div
                key={`${job.role}-${job.company}-${job.period}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--primary)_35%,transparent)] sm:rounded-3xl sm:p-6 lg:p-7"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
                  {/* Role & Company */}
                  <div className="flex items-start gap-3.5 sm:items-center sm:gap-4 lg:min-w-[300px]">
                    <span
                      className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl border transition-colors duration-300 ${
                        isCurrent
                          ? "border-primary/30 bg-primary/10 text-primary"
                          : "border-border bg-surface text-muted-foreground group-hover:border-primary/30 group-hover:text-primary"
                      }`}
                    >
                      <Briefcase className="h-5 w-5" />
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-semibold tracking-tight text-ink transition-colors duration-300 group-hover:text-primary sm:text-lg">
                          {job.role}
                        </h3>
                        {isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Current
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-0.5 text-sm font-medium text-muted-foreground">
                        {job.company}
                      </div>
                    </div>
                  </div>

                  {/* Period & Location */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-primary/70" />
                      {job.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-primary/70" />
                      {job.location}
                    </span>
                  </div>

                  {/* Focus Tag (visible on all screen sizes) */}
                  <div className="lg:text-right">
                    <span className="inline-flex items-center rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-semibold text-ink transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
                      {job.tag}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
