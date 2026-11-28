import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X, Mail, Check, Copy } from "lucide-react";
import { NAV, VRUTIK_PHOTO, SOCIALS } from "../../data";
import { useTheme } from "@/hooks";
import { EASE } from "@/shared/constants";
import { RealisticSunIcon, RealisticMoonIcon } from "./RealisticThemeIcons";

export function NavigationBar({ ready = true }: { ready?: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isEmailCopied, setIsEmailCopied] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Track scroll position and active section via IntersectionObserver
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      if (window.scrollY < 120) {
        setActiveSection("#home");
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const sectionIds = NAV.map((item) => item.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 120) {
          setActiveSection("#home");
          return;
        }
        const mostVisible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (mostVisible) setActiveSection(`#${mostVisible.target.id}`);
      },
      { rootMargin: "-20% 0px -50% 0px", threshold: [0.05, 0.2, 0.5] },
    );
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActiveSection(href);
    if (isMenuOpen) setIsMenuOpen(false);

    const targetId = href.replace("#", "");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const offsetTop = targetEl.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
      history.pushState(null, "", href);
    }
  };

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText("vasoyavrutik84@gmail.com");
    setIsEmailCopied(true);
    setTimeout(() => setIsEmailCopied(false), 2000);
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
        transition={{ duration: 0.75, ease: EASE }}
        className="fixed left-1/2 top-3 z-[70] w-[min(1340px,calc(100%-16px))] -translate-x-1/2 sm:top-5 sm:w-[min(1340px,calc(100%-36px))]"
      >
        <div
          className={`glass-card flex items-center justify-between rounded-full py-2 pl-3 pr-2.5 transition-all duration-500 sm:pl-4 sm:pr-3 ${
            isScrolled
              ? "shadow-[0_20px_50px_-20px_rgba(0,0,0,0.18)] dark:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] border-border/90 bg-card/95"
              : "border-border/60"
          }`}
        >
          {/* Brand avatar + name (Professional, matched hover state replacing raw harsh blue) */}
          <a
            href="#home"
            onClick={handleNavClick("#home")}
            className="group flex shrink-0 items-center gap-3 rounded-full py-1 pr-3 text-sm font-semibold tracking-tight transition-all duration-300 hover:bg-foreground/[0.04] dark:hover:bg-white/[0.06] border border-transparent hover:border-border/60 hover:shadow-sm"
          >
            <div className="relative h-9 w-9 overflow-hidden rounded-full ring-2 ring-border/80 transition-all duration-500 group-hover:scale-105 group-hover:ring-foreground/30 dark:group-hover:ring-white/40 shadow-sm">
              <img
                src={VRUTIK_PHOTO}
                alt="Vrutik Vasoya"
                className="h-full w-full object-cover object-[center_12%]"
              />
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-background animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold leading-tight text-ink transition-colors duration-300 group-hover:text-foreground sm:text-sm">
                Vrutik Vasoya
              </span>
              <span className="text-[10px] font-semibold text-muted-foreground transition-colors duration-300 group-hover:text-foreground/80 leading-tight">
                Software Engineer
              </span>
            </div>
          </a>

          {/* Desktop navigation links */}
          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((navItem) => {
              const isActive = activeSection === navItem.href;
              return (
                <a
                  key={navItem.href}
                  href={navItem.href}
                  onClick={handleNavClick(navItem.href)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "text-primary-foreground font-bold"
                      : "text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04] dark:hover:bg-white/[0.06]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-primary shadow-[0_4px_16px_-4px_var(--color-primary)]"
                    />
                  )}
                  <span className="relative z-10">{navItem.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Realistic Colored Theme Toggle (Smooth, zero glitch) */}
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={toggleTheme}
              className="group relative grid h-10 w-10 place-items-center overflow-hidden rounded-full border border-border bg-surface text-foreground transition-all duration-300 hover:scale-110 hover:border-border/80 hover:shadow-md shadow-sm"
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <motion.div
                key={theme}
                initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="grid place-items-center"
              >
                {theme === "dark" ? (
                  <RealisticSunIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                ) : (
                  <RealisticMoonIcon className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                )}
              </motion.div>
            </button>

            {/* Let's talk CTA */}
            <a
              href="#contact"
              onClick={handleNavClick("#contact")}
              className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-primary via-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_10px_25px_-5px_color-mix(in_oklab,var(--primary)_60%,transparent)] active:scale-[0.98] sm:inline-flex"
            >
              <span className="relative z-10 flex items-center gap-2">
                Let's talk
                <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:rotate-45" />
              </span>
              <span className="absolute inset-0 -z-0 bg-gradient-to-r from-purple-600 via-primary to-indigo-600 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setIsMenuOpen(true)}
              className="grid h-10 w-10 place-items-center rounded-full bg-foreground text-background transition-all duration-300 hover:scale-105 hover:bg-foreground/90 lg:hidden shadow-md"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile side drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 z-[85] bg-ink/65 backdrop-blur-md lg:hidden"
            />

            {/* Drawer panel */}
            <motion.aside
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: EASE }}
              className="fixed right-0 top-0 z-[90] flex h-[100dvh] w-[88%] max-w-sm flex-col overflow-y-auto bg-surface p-6 shadow-2xl lg:hidden border-l border-border/60"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between border-b border-border/60 pb-5">
                <div className="flex items-center gap-3">
                  <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-primary shadow-sm">
                    <img
                      src={VRUTIK_PHOTO}
                      alt="Vrutik Vasoya"
                      className="h-full w-full object-cover object-[center_12%]"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-base font-bold text-ink">Vrutik Vasoya</span>
                    <span className="text-xs text-muted-foreground font-semibold">
                      Software Engineer
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Toggle theme"
                    onClick={toggleTheme}
                    className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground transition-all duration-300 hover:border-primary"
                  >
                    {theme === "dark" ? (
                      <RealisticSunIcon className="h-5 w-5" />
                    ) : (
                      <RealisticMoonIcon className="h-5 w-5" />
                    )}
                  </button>

                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setIsMenuOpen(false)}
                    className="group grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground transition-all duration-300 hover:rotate-90 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Mobile nav links */}
              <nav className="mt-6 flex flex-col gap-2">
                {NAV.map((navItem, i) => {
                  const isActive = activeSection === navItem.href;
                  return (
                    <motion.a
                      key={navItem.href}
                      href={navItem.href}
                      onClick={handleNavClick(navItem.href)}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, ease: EASE }}
                      className={`group relative flex items-center justify-between rounded-2xl px-4 py-3.5 text-xl font-bold transition-all duration-300 ${
                        isActive
                          ? "bg-primary text-primary-foreground shadow-md"
                          : "text-ink hover:bg-card hover:text-foreground hover:translate-x-1"
                      }`}
                    >
                      <span>{navItem.label}</span>
                      <ArrowUpRight
                        className={`h-5 w-5 transition-transform duration-300 ${
                          isActive
                            ? "text-primary-foreground"
                            : "text-muted-foreground group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground"
                        }`}
                      />
                    </motion.a>
                  );
                })}
              </nav>

              {/* Drawer bottom actions */}
              <div className="mt-auto space-y-3 pt-6 border-t border-border/60">
                <a
                  href="#contact"
                  onClick={handleNavClick("#contact")}
                  className="group flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-indigo-600 px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:shadow-lg active:scale-[0.98]"
                >
                  <span>Let's talk</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="group flex w-full items-center justify-between rounded-full border border-border bg-card px-4 py-3 text-xs text-ink transition-all duration-300 hover:border-border/80 hover:bg-surface-2 sm:text-sm"
                >
                  <div className="flex items-center gap-2 truncate font-medium">
                    <Mail className="h-4 w-4 shrink-0 text-primary transition-transform duration-300 group-hover:scale-110" />
                    <span className="truncate">vasoyavrutik84@gmail.com</span>
                  </div>
                  <span className="ml-2 shrink-0 text-[11px] font-semibold text-primary">
                    {isEmailCopied ? (
                      <span className="flex items-center gap-1 text-emerald-500 font-bold">
                        <Check className="h-3.5 w-3.5" /> Copied
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 opacity-75 group-hover:opacity-100">
                        <Copy className="h-3.5 w-3.5" /> Copy
                      </span>
                    )}
                  </span>
                </button>

                <div className="flex justify-center gap-3 pt-2">
                  {SOCIALS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="group grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:bg-muted hover:text-foreground shadow-sm"
                    >
                      <social.icon className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export { NavigationBar as Nav };
