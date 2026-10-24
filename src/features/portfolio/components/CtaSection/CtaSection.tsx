import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PAGE_SHELL, fadeUp } from "@/shared/constants";

export function CtaSection() {
  return (
    <section className="relative py-8 sm:py-10">
      <div className={PAGE_SHELL}>
        <motion.div
          {...fadeUp}
          className="gradient-blue group relative overflow-hidden rounded-[28px] px-6 py-14 text-center text-white sm:rounded-[40px] sm:px-10 sm:py-16 md:py-24 shadow-2xl"
        >
          {/* Glow overlay */}
          <div className="pointer-events-none absolute inset-0 opacity-40">
            <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] max-w-[150vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.35),transparent_60%)] transition-transform duration-[1400ms] group-hover:scale-110" />
          </div>

          <p className="relative text-[11px] font-semibold uppercase tracking-[0.24em] text-white/80">
            Ready to start something great?
          </p>
          <h2 className="font-display relative mt-4 text-4xl leading-[1.05] sm:text-5xl md:text-6xl xl:text-7xl">
            Let's build your <em className="italic">next product.</em>
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-sm text-white/80 sm:text-base">
            Send a short brief — I usually respond within a day with a plan and a realistic
            timeline.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#contact"
              className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-ink transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)] sm:w-auto"
            >
              Start a project
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>
            <a
              href="#work"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-medium text-white backdrop-blur transition-all duration-500 hover:-translate-y-0.5 hover:bg-white/15 sm:w-auto"
            >
              Browse recent work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { CtaSection as Cta };
