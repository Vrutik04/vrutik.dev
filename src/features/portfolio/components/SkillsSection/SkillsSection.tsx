import { motion } from "motion/react";
import { TECH_SKILLS, TECH_TAGS, SOFT_SKILLS } from "../../data";
import { SectionLabel } from "@/shared/components";
import { PAGE_SHELL, EASE, fadeUp } from "@/shared/constants";

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-10 sm:py-12 md:py-16">
      <div className={PAGE_SHELL}>
        <motion.div {...fadeUp} className="mb-10 max-w-3xl sm:mb-14">
          <SectionLabel>Skills</SectionLabel>
          <h2 className="font-display mt-4 text-3xl leading-[1.06] text-ink text-balance sm:text-4xl lg:text-5xl xl:text-6xl">
            Technical depth, paired with <em className="italic text-primary">the human skills</em>{" "}
            that ship it.
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
          {/* Technical skills card */}
          <motion.div
            {...fadeUp}
            className="lift rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-lg"
          >
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Technical skills
            </div>
            <div className="mt-6 space-y-5">
              {TECH_SKILLS.map((skill, i) => (
                <div key={skill.name}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-sm font-medium text-ink sm:text-base">{skill.name}</span>
                    <span className="text-xs font-semibold text-primary">{skill.level}%</span>
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-surface-2">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 1, delay: i * 0.08, ease: EASE }}
                      className="h-full rounded-full bg-primary"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {TECH_TAGS.map((tag, i) => (
                <motion.span
                  key={tag.name}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.03, ease: EASE }}
                  className="group/tag flex items-center gap-2.5 rounded-2xl border border-border bg-surface px-3 py-2.5 text-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card hover:shadow-[0_16px_30px_-24px_oklch(0.30_0.20_268/0.8)] sm:text-sm"
                >
                  <img
                    src={tag.logo}
                    alt={`${tag.name} logo`}
                    loading="lazy"
                    className="h-5 w-5 shrink-0 object-contain transition-transform duration-500 group-hover/tag:scale-110"
                  />
                  <span className="min-w-0 flex-1 truncate font-medium text-ink">{tag.name}</span>
                  {tag.note ? (
                    <span
                      title="DevOps exposure"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60"
                    />
                  ) : null}
                </motion.span>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground font-medium">
              <span className="h-1.5 w-1.5 rounded-full bg-primary/60" /> DevOps exposure
            </p>
          </motion.div>

          {/* Soft skills cards */}
          <motion.div {...fadeUp} className="grid gap-4 sm:grid-cols-2">
            {SOFT_SKILLS.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.06, ease: EASE }}
                className="lift group rounded-3xl border border-border bg-surface p-5 sm:p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <skill.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-ink sm:text-lg">{skill.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{skill.body}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export { SkillsSection as Skills };
