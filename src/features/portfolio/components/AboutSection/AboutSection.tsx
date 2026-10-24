import { motion } from "motion/react";
import { Code2 } from "lucide-react";
import { STATS, VRUTIK_PHOTO } from "../../data";
import { SectionLabel } from "@/shared/components";
import { PAGE_SHELL, fadeUp } from "@/shared/constants";

export function AboutSection() {
  return (
    <section id="about" className="relative py-10 sm:py-12 md:py-16">
      <div className={PAGE_SHELL}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:items-start lg:gap-16">
          {/* Portrait photo card */}
          <motion.div
            {...fadeUp}
            className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none"
          >
            <div className="glass-card lift group overflow-hidden rounded-3xl p-2.5 shadow-2xl border border-primary/20">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface-2">
                <img
                  src={VRUTIK_PHOTO}
                  alt="Vrutik Patel — Software Engineer"
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_15%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-60" />
              </div>
            </div>

            {/* Role badge */}
            <div className="glass-card float-slow absolute -bottom-4 -right-2 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm shadow-xl sm:-bottom-5 sm:-right-3 border border-primary/30">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-md">
                <Code2 className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <div className="font-bold text-ink">Vrutik Patel</div>
                <div className="text-xs text-primary font-semibold">Software Engineer</div>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp}>
            <SectionLabel>About me</SectionLabel>
            <h2 className="font-display mt-4 text-3xl leading-[1.06] text-ink text-balance sm:text-4xl lg:text-5xl xl:text-6xl font-bold">
              I engineer thoughtful digital products that connect{" "}
              <em className="italic text-primary font-serif">people, code and craft.</em>
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:mt-6 sm:text-base font-medium">
              I'm a Computer Engineering graduate from SAL Institute of Technology, working as a
              software engineer at Protocolzone. My work centres on building fast, well-designed
              cross-platform applications — from state and navigation to authentication, real-time
              data and CI-friendly delivery.
            </p>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base font-medium">
              Along with core product development, I have solid DevOps and cloud exposure — Docker
              containers, CI/CD automated pipelines and cloud deployment foundations — ensuring the
              systems I build run seamlessly in production.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="lift rounded-2xl border border-border bg-surface p-4 sm:p-5 shadow-sm"
                >
                  <div className="font-display text-2xl text-ink sm:text-3xl font-bold">
                    {s.value}
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground sm:text-[11px] font-semibold">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export { AboutSection as About };
