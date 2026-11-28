import { motion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PAGE_SHELL, fadeUp } from "@/shared/constants";

/**
 * Call-to-action banner with high-contrast buttons across both light and dark modes.
 */
export function CtaSection() {
  return (
    <section className="relative py-10 sm:py-14">
      <div className={PAGE_SHELL}>
        <motion.div
          {...fadeUp}
          className="gradient-blue group relative overflow-hidden rounded-[28px] border border-white/15 px-6 py-14 text-center text-white shadow-2xl sm:rounded-[36px] sm:px-10 sm:py-18 md:py-22"
        >
          {/* Subtle architectural grid & ambient glow */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,#000_55%,transparent_100%)]" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22),transparent_65%)] transition-transform duration-[1200ms] group-hover:scale-110" />

          <div className="relative mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 backdrop-blur-md">
              <Sparkles className="h-3 w-3" />
              Ready to start something great?
            </span>

            <h2 className="font-display mt-5 text-4xl font-normal leading-[1.05] text-white sm:text-5xl md:text-6xl xl:text-7xl">
              Let's build your <em className="italic">next product.</em>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Send a short brief — I usually respond within a day with a clear plan, architecture
              approach, and realistic timeline.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#contact"
                className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-100 sm:w-auto"
              >
                Start a project
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
              </a>
              <a
                href="#work"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/20 sm:w-auto"
              >
                Browse recent work
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
