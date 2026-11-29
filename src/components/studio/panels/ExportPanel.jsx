import { useEffect, useState } from "react";
import { Download, FileImage, FileText, Film, Loader2, Shapes } from "lucide-react";
import { toast } from "sonner";
import PanelTitle from "@/components/studio/PanelTitle";
import ProjectsPanel from "@/components/studio/panels/ProjectsPanel";
import { exportImage, exportPdf, exportSvg } from "@/lib/export-design";
import { exportReel, reelFormat } from "@/lib/export-reel";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const FORMATS = [
  { id: "png", labelKey: "png", icon: FileImage },
  { id: "jpg", labelKey: "jpg", icon: FileImage },
  { id: "svg", labelKey: "svg", icon: Shapes },
  { id: "pdf", labelKey: "pdf", icon: FileText },
];

export default function ExportPanel({ studio }) {
  const { design } = studio;
  const lang = design.language;
  const [busy, setBusy] = useState("");
  const [progress, setProgress] = useState(0);
  const [videoFormat, setVideoFormat] = useState("");

  useEffect(() => {
    setVideoFormat(reelFormat());
  }, []);

  const run = async (key, task, success) => {
    setBusy(key);
    setProgress(0);
    try {
      await task();
      toast.success(success);
    } catch (error) {
      toast.error(error?.message || t(lang, "errorGeneric"));
    } finally {
      setBusy("");
      setProgress(0);
    }
  };

  const download = (id) => {
    if (id === "svg") {
      run("svg", () => exportSvg(design), "SVG downloaded");
      return;
    }
    if (id === "pdf") {
      run("pdf", () => exportPdf(design), "PDF downloaded");
      return;
    }
    run(id, () => exportImage(design, id), `${id.toUpperCase()} downloaded`);
  };

  return (
    <div className="space-y-5">
      <PanelTitle title={t(lang, "exportTitle")} note="Download a file, or keep your design for later." />

      <div>
        <span className="mb-1.5 block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8c7b6a]">
          {t(lang, "download")}
        </span>
        <div className="grid grid-cols-2 gap-2">
          {FORMATS.map(({ id, labelKey, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => download(id)}
              disabled={!!busy}
              className={cn(
                "flex items-center gap-2 border border-line px-2.5 py-3 text-left text-[11px] text-ink transition-colors hover:border-gold hover:text-gold disabled:opacity-50",
              )}
            >
              {busy === id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Icon className="h-4 w-4 text-gold" />}
              {t(lang, labelKey)}
            </button>
          ))}
        </div>
      </div>

      <div className="border border-line p-3">
        <div className="flex items-center gap-2">
          <Film className="h-4 w-4 text-gold" />
          <span className="text-[11px] font-medium text-ink">
            {t(lang, "reel")}
            {videoFormat ? ` · ${videoFormat}` : ""}
          </span>
        </div>
        <p className="mt-1 text-[10px] leading-snug text-muted-foreground">{t(lang, "reelNote")}</p>

        {!videoFormat ? (
          <p className="mt-2 text-[10px] leading-snug text-muted-foreground">
            This browser can't record video. Try Chrome, Edge or Safari for the reel.
          </p>
        ) : (
          <>
            <button
              type="button"
              onClick={() =>
                run(
                  "reel",
                  () => exportReel(design, setProgress),
                  `${videoFormat} reel downloaded`,
                )
              }
              disabled={!!busy}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 bg-ink px-3 py-2.5 text-[11px] font-medium text-cream transition-colors hover:bg-[#43332a] disabled:opacity-60"
            >
              {busy === "reel" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5 text-gold-soft" />}
              {busy === "reel" ? `${t(lang, "exporting")} ${Math.round(progress * 100)}%` : `${t(lang, "download")} ${videoFormat}`}
            </button>
            {busy === "reel" && (
              <div className="mt-2 h-1 w-full overflow-hidden bg-line">
                <div className="h-full bg-gold transition-[width] duration-150" style={{ width: `${progress * 100}%` }} />
              </div>
            )}
          </>
        )}
      </div>

      <p className="text-[10px] leading-snug text-muted-foreground">
        Files are created on your device. Nothing is uploaded anywhere.
      </p>

      <div className="border-t border-line pt-4 xl:hidden">
        <ProjectsPanel studio={studio} />
      </div>
    </div>
  );
}