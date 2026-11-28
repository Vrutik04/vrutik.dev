import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/features/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vrutik Vasoya — Software Engineer " },
      {
        name: "description",
        content:
          "Vrutik Vasoya is a software engineer building scalable web and cross-platform mobile products, now expanding into DevOps and cloud engineering.",
      },
      { property: "og:title", content: "Vrutik Vasoya — Software Engineer" },
      {
        property: "og:description",
        content:
          "Portfolio of Vrutik Vasoya — software engineer crafting mobile, web and AI-powered products, with solid DevOps and cloud exposure.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Vrutik Vasoya — Software Engineer" },
      {
        name: "twitter:description",
        content: "Software engineering work, skills and projects by Vrutik Vasoya.",
      },
    ],
  }),
  component: PortfolioPage,
});
