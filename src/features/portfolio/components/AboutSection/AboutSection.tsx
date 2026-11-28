import { motion } from "motion/react";
import { Code2 } from "lucide-react";
import { STATS } from "../../data";
import { SectionLabel } from "@/shared/components";
import { EASE, PAGE_SHELL, fadeUp } from "@/shared/constants";
import { Emblem3D } from "../Emblem3D";

/**
 * About section featuring the 3D V² emblem card,
 * engineering bio, and redesigned metric cards.
 */
export function AboutSection() {
  return (
    <section id="about" className="relative pb-10 pt-4 sm:py-14 md:py-20">
      <div className={PAGE_SHELL}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:items-start lg:gap-16">
          {/* 3D V² emblem showcase card (unified across mobile & desktop) */}
          <motion.div
            {...fadeUp}
            className="relative mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none"
          >
            <div className="glass-card lift group overflow-hidden rounded-3xl border border-primary/20 p-2.5 shadow-2xl">
              <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden rounded-2xl bg-surface-2/80">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_4%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_4%,transparent)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_55%,transparent_100%)]" />
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_24%,transparent)_0%,transparent_70%)] blur-2xl" />
                <Emblem3D className="h-full w-full" scale={0.86} />
              </div>
            </div>

            {/* Role badge */}
            <div className="glass-card float-slow absolute -bottom-4 -right-2 flex items-center gap-3 rounded-2xl border border-primary/30 px-4 py-3 text-sm shadow-xl sm:-bottom-5 sm:-right-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground shadow-md">
                <Code2 className="h-4.5 w-4.5" />
              </span>
              <div className="min-w-0">
                <div className="font-bold text-ink">Vrutik Vasoya</div>
                <div className="text-xs font-semibold text-primary">Software Engineer</div>
              </div>
            </div>
          </motion.div>

          <motion.div {...fadeUp}>
            <SectionLabel>About me</SectionLabel>
            <h2 className="font-display mt-4 text-3xl font-normal leading-[1.06] text-ink text-balance sm:text-4xl lg:text-5xl xl:text-6xl">
              I engineer thoughtful digital products that connect{" "}
              <em className="italic text-primary">people, code and craft.</em>
            </h2>
            <p className="mt-5 max-w-2xl text-sm font-medium leading-relaxed text-muted-foreground sm:mt-6 sm:text-base">
              I'm a Computer Engineering graduate from SAL Institute of Technology, working as a
              software engineer at Protocolzone. My work centres on building fast, well-designed
              cross-platform applications — from state and navigation to authentication, real-time
              data and CI-friendly delivery.
            </p>
            <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
              Along with core product development, I have solid DevOps and cloud exposure — Docker
              containers, CI/CD automated pipelines and cloud deployment foundations — ensuring the
              systems I build run seamlessly in production.
            </p>

            {/* Redesigned Stats Grid */}
            <div className="mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-4 xl:grid-cols-4">
              {STATS.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.07, ease: EASE }}
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/90 bg-card p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--primary)_45%,transparent)] sm:p-5"
                >
                  {/* Subtle top accent bar */}
                  <span className="mb-3 block h-1 w-8 rounded-full bg-primary/30 transition-all duration-300 group-hover:w-12 group-hover:bg-primary" />

                  <div className="font-display text-3xl font-normal tracking-tight text-ink sm:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[11px] font-semibold uppercase leading-snug tracking-[0.14em] text-muted-foreground">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
