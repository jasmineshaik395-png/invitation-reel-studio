import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import SiteHeader from "@/components/site/SiteHeader";
import Hero from "@/components/site/Hero";
import CategoryStrip from "@/components/site/CategoryStrip";
import Studio from "@/components/studio/Studio";
import TemplateGallery from "@/components/site/TemplateGallery";
import HowItWorks from "@/components/site/HowItWorks";
import ClosingCta from "@/components/site/ClosingCta";
import SiteFooter from "@/components/site/SiteFooter";
import { useStudio } from "@/hooks/use-studio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Invitation Reel Studio — Make every moment memorable" },
      {
        name: "description",
        content:
          "A free invitation maker for weddings, birthdays, engagements, anniversaries, baby showers and graduations — with photo upload, three languages, live preview and PNG, JPG, SVG, PDF and reel downloads.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const studio = useStudio();
  const [filter, setFilter] = useState("all");

  const selectOccasion = (id) => {
    setFilter(id);
    document.getElementById("templates")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const useTemplate = (template) => {
    studio.applyTemplate(template);
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-cream">
      <SiteHeader />
      <Hero />
      <CategoryStrip onSelect={selectOccasion} />
      <Studio studio={studio} />
      <TemplateGallery filter={filter} onFilterChange={setFilter} onUse={useTemplate} />
      <HowItWorks />
      <ClosingCta />
      <SiteFooter />
    </div>
  );
}