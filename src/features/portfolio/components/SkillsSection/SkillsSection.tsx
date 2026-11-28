import { motion } from "motion/react";
import { TECH_SKILLS, TECH_TAGS, SOFT_SKILLS } from "../../data";
import { SectionHeader } from "@/shared/components";
import { PAGE_SHELL, EASE, fadeUp } from "@/shared/constants";
import { Emblem3D } from "../Emblem3D";

/**
 * Skills section pairing technical proficiency bars and stack tags
 * with a redesigned 2x3 soft-skills grid.
 */
export function SkillsSection() {
  return (
    <section id="skills" className="relative py-12 sm:py-16 md:py-20">
      <div className={PAGE_SHELL}>
        <div className="mb-10 flex flex-col gap-6 sm:mb-14 md:flex-row md:items-center md:justify-between">
          <SectionHeader
            eyebrow="Skills"
            title={
              <>
                Technical depth, paired with{" "}
                <em className="italic text-primary">the human skills</em> that ship it.
              </>
            }
            className="mb-0 max-w-3xl"
          />

          <motion.div
            {...fadeUp}
            className="relative hidden shrink-0 items-center justify-center md:flex"
          >
            <div className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-tr from-primary/20 via-purple-500/10 to-sky-400/20 blur-2xl" />
            <Emblem3D className="h-32 w-36 lg:h-40 lg:w-44" />
          </motion.div>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-8">
          {/* Technical skills card */}
          <motion.div
            {...fadeUp}
            className="flex flex-col justify-between rounded-3xl border border-border bg-card p-6 shadow-sm transition-colors duration-300 hover:border-primary/30 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                  Technical skills
                </span>
                <span className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  Core Stack
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {TECH_SKILLS.map((skill, i) => (
                  <div key={skill.name}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-sm font-semibold text-ink sm:text-base">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs font-semibold tabular-nums text-primary">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-2">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.85, delay: i * 0.06, ease: EASE }}
                        style={{ width: `${skill.level}%`, transformOrigin: "left" }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-primary-soft will-change-transform"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {TECH_TAGS.map((tag, i) => (
                  <motion.span
                    key={tag.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: i * 0.03, ease: EASE }}
                    className="group/tag flex items-center gap-2.5 rounded-2xl border border-border bg-surface px-3 py-2.5 text-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-card hover:shadow-md sm:text-sm"
                  >
                    <img
                      src={tag.logo}
                      alt={`${tag.name} logo`}
                      loading="lazy"
                      className="h-5 w-5 shrink-0 object-contain transition-transform duration-300 group-hover/tag:scale-110"
                    />
                    <span className="min-w-0 flex-1 truncate font-medium text-ink">{tag.name}</span>
                    {tag.note ? (
                      <span
                        title="DevOps exposure"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70"
                      />
                    ) : null}
                  </motion.span>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-2 text-[11px] font-medium text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-primary/70" /> DevOps &amp; cloud
                exposure
              </p>
            </div>
          </motion.div>

          {/* Soft skills 2x3 grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {SOFT_SKILLS.map((skill, i) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_20px_44px_-26px_color-mix(in_oklab,var(--primary)_40%,transparent)] sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-2xl border border-primary/20 bg-primary/10 text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
                      <skill.icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted-foreground/60 transition-colors duration-300 group-hover:text-primary">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-ink sm:text-lg">
                    {skill.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{skill.body}</p>
                </div>

                <div className="mt-5 h-px w-full bg-gradient-to-r from-primary/25 via-border to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
