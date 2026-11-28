import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "../../data";
import { PAGE_SHELL, EASE } from "@/shared/constants";

/**
 * Services section showcasing core engineering capabilities inside a layered gradient frame.
 */
export function ServicesSection() {
  return (
    <section id="services" className="relative py-12 sm:py-16 md:py-20">
      <div className={PAGE_SHELL}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="gradient-blue relative overflow-hidden rounded-[28px] border border-white/15 p-6 text-white shadow-2xl sm:rounded-[36px] sm:p-10 lg:p-14"
        >
          {/* Ambient glow & grid */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_85%_80%_at_50%_20%,#000_50%,transparent_100%)]" />
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-sky-400/10 blur-3xl" />

          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80">
                <span className="h-px w-6 bg-white/50 sm:w-8" />
                What I do
              </span>
              <h2 className="font-display mt-4 text-3xl font-normal leading-[1.06] text-white sm:text-4xl lg:text-5xl xl:text-6xl">
                Engineering solutions built <em className="italic">for growth.</em>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
              A focused set of services to move products from prototype to production — without the
              usual chaos.
            </p>
          </div>

          <div className="relative mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((service, i) => (
              <motion.a
                key={service.title}
                href="#contact"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-md shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-white/35 hover:bg-white/[0.13] sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-white/10 text-white transition-transform duration-300 group-hover:scale-105 group-hover:bg-white group-hover:text-slate-950">
                      <service.icon className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-white/50">
                        0{i + 1}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-white/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    </div>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-white sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{service.body}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
