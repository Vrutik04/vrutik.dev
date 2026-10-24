import {
  OnboardingScreen,
  ScrollProgressBar,
  NavigationBar,
  HeroSection,
  AboutSection,
  SkillsSection,
  CtaSection,
  WorkSection,
  ServicesSection,
  ExperienceSection,
  FaqSection,
  ContactSection,
  SiteFooter,
} from "../../components";

/**
 * The main portfolio page component.
 * File-based route metadata is maintained in `src/routes/index.tsx`.
 */
export function PortfolioPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Intro animation shown on first visit */}
      <OnboardingScreen />

      {/* Global layout */}
      <ScrollProgressBar />
      <NavigationBar />

      {/* Page sections */}
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <CtaSection />
        <WorkSection />
        <ServicesSection />
        <ExperienceSection />
        <FaqSection />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
