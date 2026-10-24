import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "../../data";
import { PAGE_SHELL, EASE } from "@/shared/constants";

export function ServicesSection() {
  return (
    <section id="services" className="relative py-10 sm:py-12 md:py-16">
      <div className={PAGE_SHELL}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="gradient-blue relative overflow-hidden rounded-[28px] p-6 text-white sm:rounded-[40px] sm:p-10 lg:p-16 shadow-2xl"
        >
          {/* Ambient glow orbs */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
              <span className="h-px w-6 bg-white/50 sm:w-8" />
              What I do
            </span>
            <h2 className="font-display mt-4 text-3xl leading-[1.06] sm:text-4xl lg:text-5xl xl:text-6xl">
              Engineering solutions built <em className="italic">for growth.</em>
            </h2>
            <p className="mt-3 text-sm text-white/80 sm:mt-4 sm:text-base">
              A focused set of services to move products from prototype to production — without the
              usual chaos.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-white/30 hover:bg-white/[0.12] sm:p-6 shadow-md"
              >
                <span className="pointer-events-none absolute -inset-x-10 -top-24 h-40 rounded-full bg-white/20 opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-100" />
                <div className="relative grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-white transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <service.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display relative mt-4 text-xl sm:mt-5 sm:text-2xl">
                  {service.title}
                </h3>
                <p className="relative mt-2 text-sm leading-relaxed text-white/70">
                  {service.body}
                </p>
                <ArrowUpRight className="absolute right-5 top-5 h-4 w-4 text-white/40 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export { ServicesSection as Services };
