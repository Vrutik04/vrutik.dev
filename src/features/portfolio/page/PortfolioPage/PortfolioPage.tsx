import { lazy, useEffect, useState } from "react";
import { LazySection } from "@/shared/components";
import { OnboardingScreen, ScrollProgressBar, NavigationBar, HeroSection } from "../../components";

const AboutSection = lazy(() =>
  import("../../components/AboutSection").then((m) => ({ default: m.AboutSection })),
);
const SkillsSection = lazy(() =>
  import("../../components/SkillsSection").then((m) => ({ default: m.SkillsSection })),
);
const CtaSection = lazy(() =>
  import("../../components/CtaSection").then((m) => ({ default: m.CtaSection })),
);
const WorkSection = lazy(() =>
  import("../../components/WorkSection").then((m) => ({ default: m.WorkSection })),
);
const ServicesSection = lazy(() =>
  import("../../components/ServicesSection").then((m) => ({ default: m.ServicesSection })),
);
const ExperienceSection = lazy(() =>
  import("../../components/ExperienceSection").then((m) => ({ default: m.ExperienceSection })),
);
const FaqSection = lazy(() =>
  import("../../components/FaqSection").then((m) => ({ default: m.FaqSection })),
);
const ContactSection = lazy(() =>
  import("../../components/ContactSection").then((m) => ({ default: m.ContactSection })),
);
const SiteFooter = lazy(() =>
  import("../../components/SiteFooter").then((m) => ({ default: m.SiteFooter })),
);

/**
 * The main portfolio page component.
 * Coordinates splash completion, staggered Hero 3D mount, and code-split
 * IntersectionObserver/idle lazy rendering for below-the-fold sections.
 */
export function PortfolioPage() {
  const [isSplashComplete, setIsSplashComplete] = useState(false);
  const [isPortfolioReady, setIsPortfolioReady] = useState(false);
  const [isHeroCanvasReady, setIsHeroCanvasReady] = useState(false);

  useEffect(() => {
    if (!isSplashComplete) return;
    const readyTimer = window.setTimeout(() => {
      setIsPortfolioReady(true);
    }, 40);
    const canvasTimer = window.setTimeout(() => {
      setIsHeroCanvasReady(true);
    }, 340);
    return () => {
      window.clearTimeout(readyTimer);
      window.clearTimeout(canvasTimer);
    };
  }, [isSplashComplete]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Intro splash screen */}
      <OnboardingScreen onComplete={() => setIsSplashComplete(true)} />

      {/* Global layout */}
      <ScrollProgressBar />
      <NavigationBar ready={isPortfolioReady} />

      {/* Page sections */}
      <main>
        <HeroSection ready={isPortfolioReady} canvasReady={isHeroCanvasReady} />
        {isSplashComplete ? (
          <>
            <LazySection minHeight="520px">
              <AboutSection />
            </LazySection>
            <LazySection minHeight="540px">
              <SkillsSection />
            </LazySection>
            <LazySection minHeight="340px">
              <CtaSection />
            </LazySection>
            <LazySection minHeight="640px">
              <WorkSection />
            </LazySection>
            <LazySection minHeight="520px">
              <ServicesSection />
            </LazySection>
            <LazySection minHeight="420px">
              <ExperienceSection />
            </LazySection>
            <LazySection minHeight="420px">
              <FaqSection />
            </LazySection>
            <LazySection minHeight="520px">
              <ContactSection />
            </LazySection>
          </>
        ) : null}
      </main>

      {isSplashComplete ? (
        <LazySection minHeight="280px">
          <SiteFooter />
        </LazySection>
      ) : null}
    </div>
  );
}
