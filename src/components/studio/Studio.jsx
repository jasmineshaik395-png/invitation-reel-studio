import { useState } from "react";
import StudioBar from "@/components/studio/StudioBar";
import StudioDock from "@/components/studio/StudioDock";
import StudioRail from "@/components/studio/StudioRail";
import PreviewStage from "@/components/studio/PreviewStage";
import { t } from "@/lib/i18n";

export default function Studio({ studio }) {
  const [tab, setTab] = useState("templates");
  const lang = studio.design.language;

  return (
    <section id="studio" className="scroll-mt-16 bg-cream px-4 py-14 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="eyebrow">The creative space</div>
            <h2 className="mt-3 font-heading text-[clamp(2rem,4vw,2.9rem)] font-bold leading-tight tracking-[-0.02em] text-ink">
              Your invitation, <em className="font-semibold text-gold">your way.</em>
            </h2>
            <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-muted-foreground">
              {t(lang, "studioIntro")}
            </p>
          </div>
          <p className="hidden max-w-[230px] text-[10px] leading-relaxed text-muted-foreground lg:block">
            Everything is saved in this browser as you go. Free to use — no account needed to design.
          </p>
        </div>

        <StudioBar
          studio={studio}
          onExport={() => {
            setTab("export");
            document.getElementById("studio-panels")?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />

        <div className="mt-4 grid items-start gap-4 lg:grid-cols-[330px_minmax(0,1fr)] xl:grid-cols-[330px_minmax(0,1fr)_292px]">
          <div className="order-2 lg:order-1">
            <StudioDock studio={studio} tab={tab} setTab={setTab} />
          </div>
          <div className="order-1 lg:order-2">
            <PreviewStage studio={studio} />
          </div>
          <div className="order-3 hidden xl:block">
            <StudioRail studio={studio} />
          </div>
        </div>
      </div>
    </section>
  );
}