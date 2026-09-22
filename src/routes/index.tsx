import { createFileRoute } from "@tanstack/react-router";
import { TechXcellencePage } from "@/components/TechXcellencePage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TechXcellence 2026 | National Level 24-Hour Hackathon" },
      { name: "description", content: "TechXcellence 2026 is a national-level 24-hour hackathon hosted by Amruta..." },
      { property: "og:title", content: "TechXcellence 2026 | National Level Hackathon" },
      { property: "og:description", content: "Build bold solutions across agriculture, education, healthcare, a..." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: "https://tech-xcellence-updated.vercel.app/og-image.png" },
      { name: "twitter:image", content: "https://tech-xcellence-updated.vercel.app/og-image.png" },
    ],
  }),
  component: Index,
});

function Index() {
  return <TechXcellencePage />;
}