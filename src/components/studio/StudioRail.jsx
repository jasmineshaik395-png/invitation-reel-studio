import TypographyPanel from "@/components/studio/panels/TypographyPanel";
import ColourPanel from "@/components/studio/panels/ColourPanel";
import FormatPanel from "@/components/studio/panels/FormatPanel";
import ProjectsPanel from "@/components/studio/panels/ProjectsPanel";

export default function StudioRail({ studio }) {
  return (
    <div className="studio-scroll max-h-[calc(100vh-190px)] space-y-6 overflow-y-auto border border-line bg-white p-4">
      <TypographyPanel studio={studio} />
      <ColourPanel studio={studio} />
      <FormatPanel studio={studio} />
      <ProjectsPanel studio={studio} />
    </div>
  );
}