import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";
import { ArrowRight, Code2, Cpu } from "lucide-react";
import { EASE } from "@/shared/constants";
import { Emblem3D } from "../Emblem3D";

export interface OnboardingScreenProps {
  onComplete?: () => void;
}

const PROGRESS_STEPS = [0, 25, 50, 75, 100] as const;
const FIRST_NAME = "Vrutik".split("");
const LAST_NAME = "Vasoya".split("");

/**
 * Fires a single, smooth dual-origin canvas-confetti burst on 100% completion.
 */
function fireSmoothConfetti() {
  try {
    const colors = ["#6366F1", "#8B5CF6", "#38BDF8", "#10B981", "#F59E0B"];
    const baseConfig = {
      particleCount: 45,
      spread: 68,
      startVelocity: 38,
      ticks: 180,
      gravity: 0.95,
      scalar: 0.95,
      colors,
      disableForReducedMotion: true,
    };

    confetti({ ...baseConfig, angle: 60, origin: { x: 0.25, y: 0.65 } });
    confetti({ ...baseConfig, angle: 120, origin: { x: 0.75, y: 0.65 } });
  } catch {
    // Ignore if canvas-confetti is unavailable
  }
}

/**
 * Full-screen 3D splash screen supporting both system-matched light and dark themes,
 * with GPU-driven progress updates and a single celebratory confetti burst at 100%.
 */
export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [milestone, setMilestone] = useState(0);

  const barRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number | null>(null);
  const finishTimeoutRef = useRef<number | null>(null);
  const completedRef = useRef(false);
  const hasFiredConfettiRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const dismiss = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (finishTimeoutRef.current !== null) {
      window.clearTimeout(finishTimeoutRef.current);
      finishTimeoutRef.current = null;
    }
    setVisible(false);
    onCompleteRef.current?.();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      if (barRef.current) barRef.current.style.transform = "scaleX(1)";
      if (percentRef.current) percentRef.current.textContent = "100%";
      setMilestone(100);
      finishTimeoutRef.current = window.setTimeout(dismiss, 200);
      return () => {
        if (finishTimeoutRef.current !== null) window.clearTimeout(finishTimeoutRef.current);
      };
    }

    const startTime = performance.now();
    const duration = 2000;
    let lastMilestone = 0;

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const ratio = Math.min(1, elapsed / duration);
      const current = Math.round(ratio * 100);

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${ratio})`;
      }
      if (percentRef.current) {
        percentRef.current.textContent = `${current}%`;
      }

      const nextMilestone = Math.floor(current / 25) * 25;
      if (nextMilestone > lastMilestone) {
        lastMilestone = nextMilestone;
        setMilestone(nextMilestone);
      }

      if (ratio < 1) {
        rafRef.current = requestAnimationFrame(updateProgress);
      } else if (!hasFiredConfettiRef.current) {
        hasFiredConfettiRef.current = true;
        fireSmoothConfetti();
        finishTimeoutRef.current = window.setTimeout(dismiss, 280);
      }
    };

    rafRef.current = requestAnimationFrame(updateProgress);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (finishTimeoutRef.current !== null) window.clearTimeout(finishTimeoutRef.current);
    };
  }, [dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="onboarding-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.015,
            transition: { duration: 0.35, ease: EASE },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-background text-foreground px-4 select-none [perspective:1400px]"
        >
          {/* Theme-adaptive ambient backlights */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[640px] w-[640px] max-w-[150vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_20%,transparent)_0%,color-mix(in_oklab,var(--primary)_8%,transparent)_45%,transparent_75%)] blur-3xl" />
          <div className="pointer-events-none absolute top-12 left-12 -z-10 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-12 right-12 -z-10 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />

          {/* Subtle perspective grid */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_5%,transparent)_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_65%,transparent_100%)]" />

          {/* Skip button */}
          <motion.button
            type="button"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.4, ease: EASE }}
            onClick={dismiss}
            className="absolute right-4 top-4 sm:right-6 sm:top-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/85 px-4 py-2 text-xs font-semibold text-ink backdrop-blur-md shadow-sm transition-all duration-300 hover:border-primary/50 hover:bg-card hover:text-primary"
          >
            Skip intro
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>

          {/* 3D Floating Stage Card */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="glass-card relative z-10 flex w-full max-w-lg flex-col items-center rounded-3xl p-6 text-center sm:p-10"
          >
            {/* Top Role Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.5, ease: EASE }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-primary"
            >
              <Code2 className="h-3.5 w-3.5" />
              <span>Developer</span>
            </motion.div>

            {/* Realistic 3D Mathematical V² Emblem */}
            <div className="relative mb-3 flex items-center justify-center sm:mb-4">
              <div className="pointer-events-none absolute inset-3 rounded-full bg-gradient-to-tr from-primary/25 via-purple-500/15 to-sky-400/25 blur-2xl" />
              <Emblem3D />
            </div>

            {/* Name Typography */}
            <div className="overflow-hidden py-1">
              <h1 className="font-display flex flex-wrap items-center justify-center gap-x-3 text-4xl font-normal tracking-tight text-ink sm:text-5xl md:text-6xl">
                <span className="flex">
                  {FIRST_NAME.map((char, index) => (
                    <motion.span
                      key={`first-${index}`}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.18 + index * 0.04,
                        ease: EASE,
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
                <span className="flex text-primary italic">
                  {LAST_NAME.map((char, index) => (
                    <motion.span
                      key={`last-${index}`}
                      initial={{ opacity: 0, y: 28 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.42 + index * 0.04,
                        ease: EASE,
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground sm:text-xs">
              Software Engineer &amp; Product Developer
            </p>

            {/* GPU-composited Progress Bar */}
            <div className="mt-7 w-full max-w-sm sm:mt-8">
              <div className="mb-2.5 flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 font-semibold text-primary">
                  <Cpu className="h-3.5 w-3.5 animate-pulse" />
                  Loading system
                </span>
                <span
                  ref={percentRef}
                  className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums text-ink"
                >
                  0%
                </span>
              </div>

              <div className="relative h-2.5 w-full overflow-hidden rounded-full border border-border bg-surface-2 p-0.5">
                <div
                  ref={barRef}
                  className="relative h-full w-full origin-left rounded-full bg-gradient-to-r from-primary via-indigo-500 to-sky-400 will-change-transform"
                  style={{ transform: "scaleX(0)" }}
                >
                  <div className="absolute inset-x-0 top-0 h-px rounded-full bg-white/50" />
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between px-0.5">
                {PROGRESS_STEPS.map((step) => (
                  <div key={step} className="flex flex-col items-center gap-1">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                        milestone >= step ? "bg-primary" : "bg-border"
                      }`}
                    />
                    <span className="font-mono text-[10px] text-muted-foreground">{step}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
