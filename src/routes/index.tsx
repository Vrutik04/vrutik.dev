import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/features/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vrutik Patel — Software Engineer & Product Developer" },
      {
        name: "description",
        content:
          "Vrutik Patel is a software engineer building scalable web and cross-platform mobile products, now expanding into DevOps and cloud engineering.",
      },
      { property: "og:title", content: "Vrutik Patel — Software Engineer" },
      {
        property: "og:description",
        content:
          "Portfolio of Vrutik Patel — software engineer crafting mobile, web and AI-powered products, with solid DevOps and cloud exposure.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Vrutik Patel — Software Engineer" },
      {
        name: "twitter:description",
        content: "Software engineering work, skills and projects by Vrutik Patel.",
      },
    ],
  }),
  component: PortfolioPage,
});
