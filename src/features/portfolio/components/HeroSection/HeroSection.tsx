import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { ArrowRight, Download, Sparkles } from "lucide-react";
import { VRUTIK_PHOTO, RESUME_URL } from "../../data";
import { PAGE_SHELL, EASE } from "@/shared/constants";
import { Hero3DCanvas } from "./Hero3DCanvas";

const ROLE_TAGS = ["Software Engineering", "Mobile & Web", "DevOps & Cloud Exposure"];

export function HeroSection({
  ready = true,
  canvasReady = ready,
}: {
  ready?: boolean;
  canvasReady?: boolean;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt State
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHoveringPortrait, setIsHoveringPortrait] = useState(false);

  const handlePortraitMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!portraitCardRef.current) return;
    const rect = portraitCardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    // Max 10deg tilt
    setTilt({
      x: -(y / (rect.height / 2)) * 10,
      y: (x / (rect.width / 2)) * 10,
    });
  };

  const handlePortraitMouseLeave = () => {
    setIsHoveringPortrait(false);
    setTilt({ x: 0, y: 0 });
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const backgroundY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex flex-col overflow-hidden pb-6 pt-22 sm:min-h-[calc(100svh-1rem)] sm:justify-center sm:pb-10 sm:pt-24 md:pb-12"
    >
      {/* Interactive 3D Three.js Canvas — mounted after splash WebGL context disposes */}
      {canvasReady ? <Hero3DCanvas /> : null}

      {/* Multi-layer ambient backlight & 3D glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[750px] max-w-[140vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--primary)_24%,transparent)_0%,color-mix(in_oklab,var(--primary)_8%,transparent)_50%,transparent_75%)] blur-3xl" />
      <div
        className="pointer-events-none absolute right-12 top-20 -z-10 h-60 w-60 rounded-full bg-purple-500/10 blur-3xl animate-pulse"
        style={{ animationDuration: "7s" }}
      />
      <div
        className="pointer-events-none absolute left-12 bottom-16 -z-10 h-60 w-60 rounded-full bg-sky-500/10 blur-3xl animate-pulse"
        style={{ animationDuration: "9s" }}
      />

      {/* Background watermark text (Big, bold, zoomed architectural typography) */}
      <div className="pointer-events-none absolute inset-x-0 top-12 sm:top-14 md:top-16 lg:top-20 flex justify-center overflow-hidden select-none z-0">
        <motion.div
          style={{ y: backgroundY }}
          className="flex w-full flex-col items-center text-center"
        >
          <span className="font-display select-none whitespace-nowrap bg-gradient-to-b from-primary/30 via-primary/14 to-transparent bg-clip-text text-[12.5vw] font-bold leading-[0.95] tracking-tight text-transparent drop-shadow-[0_2px_20px_color-mix(in_oklab,var(--primary)_18%,transparent)] xl:text-[9.5rem] 2xl:text-[11rem]">
            SOFTWARE ENGINEER
          </span>
          <span className="font-display mt-1 select-none whitespace-nowrap bg-gradient-to-b from-primary/22 via-primary/10 to-transparent bg-clip-text text-[10vw] font-bold leading-[0.95] tracking-tight text-transparent sm:mt-2 xl:text-[7.5rem] 2xl:text-[8.75rem]">
            VRUTIK VASOYA
          </span>
        </motion.div>
      </div>

      <div className={`${PAGE_SHELL} relative z-10 w-full`}>
        <div className="flex flex-col items-center text-center">
          {/* Top tagline pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-surface/90 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-primary backdrop-blur-md shadow-sm transition-all hover:border-primary/50 hover:scale-105 sm:text-xs"
          >
            <Sparkles
              className="h-3 w-3 text-primary animate-spin"
              style={{ animationDuration: "10s" }}
            />
            <span>Hey there, I'm Vrutik</span>
          </motion.div>

          {/* 3D Perspective Portrait Card (Calibrated to fit full hero comfortably in viewport) */}
          <motion.div
            ref={portraitCardRef}
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={ready ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.9, ease: EASE }}
            style={{
              y: portraitY,
              perspective: 1000,
            }}
            onMouseMove={handlePortraitMouseMove}
            onMouseEnter={() => setIsHoveringPortrait(true)}
            onMouseLeave={handlePortraitMouseLeave}
            className="group relative mt-2 sm:mt-3 cursor-pointer"
          >
            {/* Outer volumetric glow */}
            <div className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-r from-primary/35 via-purple-500/20 to-sky-400/30 opacity-70 blur-lg transition-opacity duration-700 group-hover:opacity-100 sm:-inset-5" />
            <span className="ring-spin pointer-events-none absolute -inset-3 rounded-full border border-dashed border-primary/35 sm:-inset-4" />

            <div
              style={{
                transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale3d(${isHoveringPortrait ? 1.03 : 1}, ${isHoveringPortrait ? 1.03 : 1}, 1)`,
                transition: isHoveringPortrait
                  ? "transform 0.12s ease-out"
                  : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
                transformStyle: "preserve-3d",
              }}
              className="relative h-[155px] w-[155px] overflow-hidden rounded-full shadow-[0_20px_60px_-15px_color-mix(in_oklab,var(--primary)_40%,transparent)] ring-4 ring-background/90 backdrop-blur-md sm:h-[185px] sm:w-[185px] sm:ring-4 md:h-[205px] md:w-[205px] lg:h-[225px] lg:w-[225px]"
            >
              <img
                src={VRUTIK_PHOTO}
                alt="Portrait of Vrutik Vasoya, software engineer"
                className="h-full w-full object-cover object-[center_12%] transition-transform duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
              />
              {/* Dynamic 3D specular shine layer */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  transform: `translate(${tilt.y * 2.5}px, ${-tilt.x * 2.5}px)`,
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ delay: 0.12, duration: 0.8, ease: EASE }}
            className="font-display mt-4 max-w-3xl text-2xl font-extrabold leading-[1.12] text-ink text-balance sm:mt-5 sm:text-3xl md:text-4xl lg:text-[2.65rem] xl:text-[3rem]"
          >
            Software Engineer crafting{" "}
            <span className="bg-gradient-to-r from-primary via-purple-600 to-indigo-500 bg-clip-text text-transparent italic font-serif">
              scalable, well-designed
            </span>{" "}
            digital products.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ delay: 0.2, duration: 0.8, ease: EASE }}
            className="mt-2.5 max-w-2xl text-xs leading-relaxed text-muted-foreground text-balance sm:mt-3 sm:text-sm md:text-[0.95rem] font-medium"
          >
            I build scalable web and cross-platform mobile applications — clean UI systems, solid
            backends and AI features that actually ship. Alongside product work, I bring solid
            DevOps and cloud exposure so I can own delivery from first commit to production.
          </motion.p>

          {/* Action buttons & role tags */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ delay: 0.28, duration: 0.7, ease: EASE }}
            className="mt-4 flex w-full flex-col items-center gap-3.5 sm:mt-5"
          >
            <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
              {ROLE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-surface/80 px-3 py-1 text-[11px] font-semibold text-ink transition-all duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary sm:text-xs shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:justify-center">
              <a
                href="#work"
                className="magnet-btn group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-md transition-all duration-300 hover:shadow-primary/40 hover:scale-[1.02] sm:px-7 sm:py-3 sm:text-sm"
              >
                See my work
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-2.5 text-xs font-bold text-ink shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:bg-surface-2 hover:text-primary hover:shadow-md sm:px-7 sm:py-3 sm:text-sm"
              >
                <Download className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-0.5" />
                Resume
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export { HeroSection as Hero };
