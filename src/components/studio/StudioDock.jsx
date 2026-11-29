import { Download, Image as ImageIcon, LayoutTemplate, PenLine, Sparkles } from "lucide-react";
import TemplatesPanel from "@/components/studio/panels/TemplatesPanel";
import DetailsPanel from "@/components/studio/panels/DetailsPanel";
import PhotoPanel from "@/components/studio/panels/PhotoPanel";
import DecorPanel from "@/components/studio/panels/DecorPanel";
import ExportPanel from "@/components/studio/panels/ExportPanel";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "templates", icon: LayoutTemplate },
  { id: "details", icon: PenLine },
  { id: "photo", icon: ImageIcon },
  { id: "decor", icon: Sparkles },
  { id: "export", icon: Download },
];

export default function StudioDock({ studio, tab, setTab }) {
  const lang = studio.design.language;

  return (
    <div id="studio-panels" className="scroll-mt-32 border border-line bg-white">
      <div className="studio-scroll flex overflow-x-auto border-b border-line" role="tablist">
        {TABS.map(({ id, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "flex min-w-[62px] flex-1 flex-col items-center gap-1 border-b-2 px-2 py-2.5 text-[10px] transition-colors",
              tab === id
                ? "border-gold bg-gold/[0.07] font-medium text-[#8a6a33]"
                : "border-transparent text-muted-foreground hover:text-ink",
            )}
          >
            <Icon className="h-4 w-4" />
            {t(lang, id)}
          </button>
        ))}
      </div>

      <div className="studio-scroll max-h-[64vh] overflow-y-auto p-4 lg:max-h-[calc(100vh-232px)]">
        {tab === "templates" && <TemplatesPanel studio={studio} />}
        {tab === "details" && <DetailsPanel studio={studio} />}
        {tab === "photo" && <PhotoPanel studio={studio} />}
        {tab === "decor" && <DecorPanel studio={studio} />}
        {tab === "export" && <ExportPanel studio={studio} />}
      </div>
    </div>
  );
}