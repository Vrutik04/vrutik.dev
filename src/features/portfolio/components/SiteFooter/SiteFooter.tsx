import { motion } from "motion/react";
import { ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { NAV, SOCIALS, VRUTIK_PHOTO } from "../../data";
import { PAGE_SHELL, fadeUp } from "@/shared/constants";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-surface">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[900px] max-w-[140vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_70%)] blur-2xl" />

      <div className={`${PAGE_SHELL} relative py-12 sm:py-16`}>
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-14">
          {/* Brand column */}
          <motion.div {...fadeUp}>
            <a href="#home" className="group inline-flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-primary/40 transition-transform duration-500 group-hover:scale-110 group-hover:ring-primary shadow-sm">
                <img
                  src={VRUTIK_PHOTO}
                  alt="Vrutik Vasoya"
                  className="h-full w-full object-cover object-[center_15%]"
                />
              </div>
              <span className="font-display text-2xl text-ink font-bold">Vrutik Vasoya</span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground font-medium">
              Software engineer building scalable web and cross-platform mobile products with solid
              DevOps and cloud exposure.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="group grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:bg-muted hover:text-foreground shadow-sm"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Navigation links column */}
          <motion.div {...fadeUp}>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Navigate
            </div>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((navItem) => (
                <li key={navItem.href}>
                  <a
                    href={navItem.href}
                    className="underline-sweep inline-flex text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground font-medium"
                  >
                    {navItem.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact info column */}
          <motion.div {...fadeUp}>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
              Get in touch
            </div>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground font-medium">
              <li>
                <a
                  href="mailto:vasoyavrutik84@gmail.com"
                  className="inline-flex items-start gap-2 break-all transition-colors duration-300 hover:text-primary"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" /> vasoyavrutik84@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+918141677966"
                  className="inline-flex items-center gap-2 transition-colors duration-300 hover:text-primary"
                >
                  <Phone className="h-4 w-4 shrink-0" /> +91 81416 77966
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" /> Nikol, Ahmedabad, India
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-center sm:mt-14 sm:flex-row sm:text-left">
          <p className="text-xs text-muted-foreground font-medium">
            © {new Date().getFullYear()} Vrutik Vasoya. Designed &amp; engineered with care.
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-border transition-all duration-300 group-hover:-translate-y-1 group-hover:border-foreground/30 group-hover:bg-muted">
              <ArrowUpRight className="h-3.5 w-3.5 -rotate-45" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}

export { SiteFooter as Footer };
