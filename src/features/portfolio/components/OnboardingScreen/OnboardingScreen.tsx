import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, useRef } from "react";
import confetti from "canvas-confetti";
import { VRUTIK_PHOTO } from "../../data";
import { Sparkles, Code2, ArrowRight, Terminal, Cpu } from "lucide-react";

export function OnboardingScreen({ onComplete }: { onComplete?: () => void }) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState("INITIALIZING CORE SYSTEMS");
  const animationFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const startTime = performance.now();
    const duration = 2800; // 2.8s total smooth sequence

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(100, (elapsed / duration) * 100);
      const current = Math.round(rawProgress);

      setProgress(current);

      if (current < 30) {
        setStatusMessage("INITIALIZING ARCHITECTURE");
      } else if (current < 65) {
        setStatusMessage("LOADING MODULES & 3D ASSETS");
      } else if (current < 95) {
        setStatusMessage("SYNCHRONIZING UI LAYOUT");
      } else {
        setStatusMessage("SYSTEM READY");
      }

      if (rawProgress < 100) {
        animationFrameRef.current = requestAnimationFrame(updateProgress);
      } else {
        // Trigger celebratory confetti on full 100% completion
        try {
          confetti({
            particleCount: 700,
            spread: 90,
            origin: { y: 0.65 },
            colors: ["#6366F1", "#A855F7", "#38BDF8", "#F59E0B", "#10B981"],
            disableForReducedMotion: true,
          });
        } catch {
          // ignore if canvas unavailable
        }

        const timeout = setTimeout(() => {
          setVisible(false);
          if (onComplete) onComplete();
        }, 800);

        return () => clearTimeout(timeout);
      }
    };

    animationFrameRef.current = requestAnimationFrame(updateProgress);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [onComplete]);

  const handleSkip = () => {
    setVisible(false);
    if (onComplete) onComplete();
  };

  const firstName = "Vrutik".split("");
  const lastName = "Patel".split("");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="onboarding-overlay"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: "blur(24px)",
            transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#07090e] text-white px-4 select-none [perspective:1400px]"
        >
          {/* Ambient 3D Neon Backlights */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[700px] w-[700px] max-w-[150vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22)_0%,rgba(168,85,247,0.12)_45%,transparent_75%)] blur-3xl animate-pulse" />
          <div className="pointer-events-none absolute top-12 left-12 -z-10 h-72 w-72 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="pointer-events-none absolute bottom-12 right-12 -z-10 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

          {/* 3D Perspective Grid Background */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_70%,transparent_100%)] opacity-80" />

          {/* Top Skip Button */}
          <motion.button
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onClick={handleSkip}
            className="absolute right-6 top-6 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90 backdrop-blur-md transition-all duration-300 hover:border-indigo-400 hover:bg-white/20 hover:text-white hover:scale-105 shadow-md"
          >
            Skip intro
            <ArrowRight className="h-3.5 w-3.5" />
          </motion.button>

          {/* 3D Floating Stage Card */}
          <motion.div
            initial={{ scale: 0.88, opacity: 0, rotateX: 12 }}
            animate={{ scale: 1, opacity: 1, rotateX: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex w-full max-w-xl flex-col items-center text-center p-6 sm:p-10 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl shadow-[0_30px_90px_-20px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.15)] [transform-style:preserve-3d]"
          >
            {/* Top Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-mono font-semibold text-indigo-300 backdrop-blur-md shadow-sm"
            >
              <Terminal className="h-3.5 w-3.5 text-indigo-400" />
              <span>PORTFOLIO OS // V2.0</span>
            </motion.div>

            {/* 3D Portrait with Glowing Spinning Aura */}
            <div className="relative mb-6 sm:mb-8 [transform:translateZ(30px)]">
              <div
                className="absolute -inset-3 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-400 opacity-75 blur-xl animate-spin"
                style={{ animationDuration: "12s" }}
              />

              <div className="relative h-24 w-24 overflow-hidden rounded-full ring-4 ring-[#07090e] shadow-[0_20px_50px_rgba(0,0,0,0.9)] sm:h-28 sm:w-28">
                <img
                  src={VRUTIK_PHOTO}
                  alt="Vrutik Patel"
                  className="h-full w-full object-cover object-[center_12%]"
                />
              </div>

              <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white shadow-lg ring-2 ring-[#07090e]">
                <Code2 className="h-4 w-4" />
              </div>
            </div>

            {/* 3D Name Typography */}
            <div className="overflow-hidden py-1 [transform:translateZ(40px)]">
              <h1 className="font-display flex flex-wrap justify-center items-center gap-x-4 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                {/* First Name */}
                <span className="flex">
                  {firstName.map((char, index) => (
                    <motion.span
                      key={`first-${index}`}
                      initial={{ opacity: 0, y: 35, rotateX: -90 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.25 + index * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block bg-gradient-to-b from-white via-white to-slate-300 bg-clip-text text-transparent"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>

                {/* Last Name */}
                <span className="flex">
                  {lastName.map((char, index) => (
                    <motion.span
                      key={`last-${index}`}
                      initial={{ opacity: 0, y: 35, rotateX: -90 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{
                        duration: 0.6,
                        delay: 0.55 + index * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block bg-gradient-to-b from-indigo-300 via-purple-300 to-indigo-400 bg-clip-text text-transparent"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </h1>
            </div>

            {/* Subtitle */}
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.26em] text-indigo-300/90 sm:text-sm [transform:translateZ(20px)]">
              Software Engineer &amp; Product Developer
            </p>

            {/* UNIQUE 3D-STYLED DYNAMIC PROGRESS BAR */}
            <div className="mt-8 w-full max-w-sm sm:mt-10 [transform:translateZ(50px)]">
              {/* Header metrics */}
              <div className="mb-2.5 flex items-center justify-between text-[11px] font-mono text-slate-400 sm:text-xs">
                <span className="flex items-center gap-1.5 text-indigo-300 font-semibold tracking-wide">
                  <Cpu className="h-3.5 w-3.5 text-indigo-400 animate-pulse" />
                  {statusMessage}
                </span>
                <span className="font-bold text-white tabular-nums bg-white/10 px-2 py-0.5 rounded-md border border-white/10">
                  {progress}%
                </span>
              </div>

              {/* 3D Track Container */}
              <div className="relative h-3 w-full rounded-full bg-slate-950 p-0.5 border border-white/15 shadow-[inset_0_2px_6px_rgba(0,0,0,0.8),0_4px_16px_rgba(0,0,0,0.5)] overflow-hidden">
                {/* Glowing fill track with animated gradient and tip follower */}
                <motion.div
                  className="relative h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-sky-400 shadow-[0_0_16px_#6366f1]"
                  style={{ width: `${progress}%` }}
                >
                  {/* Highlighting sheen line */}
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-white/60 rounded-full" />

                  {/* Pulsing leading flare dot */}
                  <span className="absolute right-0 top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_10px_#ffffff] animate-ping opacity-75" />
                </motion.div>
              </div>

              {/* Bottom decorative tick dots */}
              <div className="mt-3 flex items-center justify-between px-1">
                {[0, 25, 50, 75, 100].map((step) => (
                  <div key={step} className="flex flex-col items-center gap-1">
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                        progress >= step ? "bg-indigo-400 shadow-[0_0_6px_#818cf8]" : "bg-white/20"
                      }`}
                    />
                    <span className="text-[9px] font-mono text-slate-500">{step}%</span>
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
