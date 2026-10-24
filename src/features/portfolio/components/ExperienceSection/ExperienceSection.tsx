import { motion } from "motion/react";
import { EXPERIENCE } from "../../data";
import { SectionLabel } from "@/shared/components";
import { PAGE_SHELL, EASE } from "@/shared/constants";

export function ExperienceSection() {
  return (
    <section className="relative py-10 sm:py-12 md:py-16">
      <div className={PAGE_SHELL}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-8 max-w-3xl sm:mb-12"
        >
          <SectionLabel>Experience</SectionLabel>
          <h2 className="font-display mt-4 text-3xl leading-[1.06] text-ink sm:text-4xl lg:text-5xl xl:text-6xl">
            Building with <em className="italic text-primary">ambitious teams.</em>
          </h2>
        </motion.div>

        <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card shadow-lg">
          {EXPERIENCE.map((job, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
              className="group grid gap-2 p-5 transition-colors duration-500 hover:bg-surface sm:p-6 lg:grid-cols-[1.3fr_1fr_1fr_auto] lg:items-center lg:gap-4 lg:p-8"
            >
              <div>
                <div className="font-display text-xl text-ink transition-colors duration-500 group-hover:text-primary sm:text-2xl font-semibold">
                  {job.role}
                </div>
                <div className="text-sm font-medium text-muted-foreground">{job.company}</div>
              </div>
              <div className="text-sm font-medium text-muted-foreground">{job.period}</div>
              <div className="text-sm font-medium text-muted-foreground">{job.location}</div>
              <div className="hidden lg:block">
                <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold transition-colors duration-500 group-hover:border-primary/40 group-hover:text-primary">
                  {job.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export { ExperienceSection as Experience };
