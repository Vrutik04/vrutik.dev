import { motion } from "motion/react";
import { useState } from "react";
import { ExternalLink, Code2, Sparkles, Layers } from "lucide-react";
import { PROJECTS } from "../../data";
import { SectionLabel, showToast } from "@/shared/components";
import { PAGE_SHELL, EASE, fadeUp } from "@/shared/constants";

type CategoryFilter = "all" | "mobile" | "web";

export function WorkSection() {
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === "all") return true;
    if (filter === "mobile")
      return (
        project.tag.toLowerCase().includes("mobile") ||
        project.tag.toLowerCase().includes("ios") ||
        project.tag.toLowerCase().includes("android")
      );
    if (filter === "web")
      return (
        project.tag.toLowerCase().includes("web") || project.title.toLowerCase().includes("express")
      );
    return true;
  });

  const handleDemoClick = (title: string) => {
    showToast(
      "Live Demo Coming Soon",
      `The production preview for "${title}" is currently in final staging!`,
      "coming-soon",
    );
  };

  const handleCodeClick = (title: string) => {
    showToast(
      "Source Code Coming Soon",
      `The repository for "${title}" is being prepared for open-source release!`,
      "coming-soon",
    );
  };

  return (
    <section id="work" className="relative py-14 sm:py-16 md:py-20 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute left-1/3 top-1/4 -z-10 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute right-1/4 bottom-1/4 -z-10 h-80 w-80 rounded-full bg-purple-500/10 blur-[100px]" />

      <div className={PAGE_SHELL}>
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end mb-10 sm:mb-14">
          <motion.div {...fadeUp} className="max-w-2xl">
            <SectionLabel>Selected Work</SectionLabel>
            <h2 className="font-display mt-4 text-3xl leading-[1.08] text-ink sm:text-4xl lg:text-5xl xl:text-6xl">
              Engineered products that{" "}
              <em className="italic bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent">
                ship and perform.
              </em>
            </h2>
            <p className="mt-4 text-sm text-muted-foreground sm:text-base font-medium max-w-xl">
              A curated showcase of cross-platform mobile apps and modern web applications built
              with precision.
            </p>
          </motion.div>

          {/* Filter Pills */}
          <motion.div
            {...fadeUp}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-border/80 bg-surface/80 p-1.5 backdrop-blur-md shadow-sm"
          >
            {[
              { id: "all", label: "All Projects" },
              { id: "mobile", label: "Mobile Apps" },
              { id: "web", label: "Web Apps" },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id as CategoryFilter)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-300 ${
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-ink hover:bg-foreground/[0.04]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid gap-8 sm:gap-10">
          {filteredProjects.map((project, i) => {
            const isEven = i % 2 === 1;
            const indexString = `0${i + 1}`;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
                className={`group relative overflow-hidden rounded-[2rem] border border-border/90 bg-card/95 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.12)] dark:shadow-[0_25px_60px_-30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-500 hover:border-primary/45 hover:shadow-[0_30px_80px_-25px_color-mix(in_oklab,var(--primary)_25%,transparent)] grid lg:grid-cols-[1.1fr_1fr]`}
              >
                {/* Visual Preview Side */}
                <div
                  className={`relative aspect-[16/10] overflow-hidden bg-surface-2 lg:aspect-auto lg:min-h-[380px] ${
                    isEven ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                  />
                  {/* Subtle inner shadow and overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent opacity-60 lg:opacity-30" />

                  {/* Project Index Badge */}
                  <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-background/80 px-3.5 py-1 text-xs font-mono font-bold text-foreground backdrop-blur-md shadow-md">
                    <Layers className="h-3.5 w-3.5 text-primary" />
                    <span>{indexString}</span>
                  </div>

                  {/* Featured Pill */}
                  {project.featured && (
                    <div className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/90 px-3 py-1 text-[11px] font-bold text-primary-foreground backdrop-blur-md shadow-lg">
                      <Sparkles className="h-3 w-3" />
                      <span>Featured</span>
                    </div>
                  )}
                </div>

                {/* Content Side */}
                <div
                  className={`flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10 ${
                    isEven ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    {/* Category Tag */}
                    <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-primary">
                      <span>{project.tag}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-display mt-3 text-2xl font-bold text-ink transition-colors duration-400 group-hover:text-primary sm:text-3xl lg:text-4xl leading-tight">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base font-normal">
                      {project.description}
                    </p>

                    {/* Tech Stack Chips */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-border/80 bg-surface/90 px-3 py-1 text-xs font-semibold text-muted-foreground transition-all duration-300 hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons: Demo & Code with Toasts */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/60">
                    <button
                      type="button"
                      onClick={() => handleDemoClick(project.title)}
                      className="group/btn inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs sm:text-sm font-bold text-primary-foreground shadow-md transition-all duration-300 hover:scale-[1.03] hover:shadow-primary/30 active:scale-95"
                    >
                      <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover/btn:rotate-12" />
                      <span>Live Demo</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCodeClick(project.title)}
                      className="group/btn inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-xs sm:text-sm font-bold text-ink shadow-sm transition-all duration-300 hover:border-primary/50 hover:bg-surface-2 hover:text-primary hover:scale-[1.03] active:scale-95"
                    >
                      <Code2 className="h-4 w-4 transition-transform duration-300 group-hover/btn:-rotate-12 text-primary" />
                      <span>Source Code</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export { WorkSection as Work };
