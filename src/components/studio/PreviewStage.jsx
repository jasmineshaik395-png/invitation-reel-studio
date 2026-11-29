import { useRef } from "react";
import { Maximize2 } from "lucide-react";
import InvitationCard from "@/components/invitation/InvitationCard";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { LAYOUTS } from "@/lib/studio-data";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const WIDTHS = {
  portrait: "max-w-[330px] sm:max-w-[392px]",
  square: "max-w-[350px] sm:max-w-[430px]",
  landscape: "max-w-[500px] sm:max-w-[600px]",
};

export default function PreviewStage({ studio }) {
  const { design, update } = studio;
  const lang = design.language;
  const dragRef = useRef(null);
  const layout = LAYOUTS.find((item) => item.id === design.layout) || LAYOUTS[0];

  const onPointerDown = (event) => {
    if (!design.photo?.url) return;
    const target = event.target;
    if (!(target instanceof Element) || !target.closest("[data-photo]")) return;
    event.preventDefault();
    dragRef.current = {
      x: event.clientX,
      y: event.clientY,
      px: Number(design.photo.x) || 50,
      py: Number(design.photo.y) || 50,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const onPointerMove = (event) => {
    const drag = dragRef.current;
    if (!drag) return;
    const nextX = Math.min(100, Math.max(0, drag.px + (event.clientX - drag.x) * 0.4));
    const nextY = Math.min(100, Math.max(0, drag.py + (event.clientY - drag.y) * 0.4));
    update({ photo: { ...design.photo, x: nextX, y: nextY } }, { coalesce: true });
  };

  const stopDrag = () => {
    dragRef.current = null;
  };

  return (
    <div className="flex flex-col border border-line bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#76a17a]" />
          <span className="text-[11px] font-semibold text-ink">{t(lang, "livePreview")}</span>
          <span className="hidden text-[10px] text-muted-foreground sm:inline">· {t(lang, "previewNote")}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:inline">{layout.name}</span>
          <Dialog>
            <DialogTrigger asChild>
              <button
                type="button"
                title={t(lang, "fullscreen")}
                aria-label={t(lang, "fullscreen")}
                className="grid h-8 w-8 place-items-center text-[#7a6b63] transition-colors hover:text-ink"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-[94vw] border-line bg-[#f6f1e8] p-3 sm:max-w-3xl">
              <DialogTitle className="sr-only">{t(lang, "livePreview")}</DialogTitle>
              <div className="mx-auto w-full max-w-[520px] shadow-[0_18px_50px_rgba(60,43,32,0.2)]">
                <InvitationCard design={design} />
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#f6f1e8] px-4 py-7"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={stopDrag}
        onPointerCancel={stopDrag}
      >
        <span className="pointer-events-none absolute left-4 top-4 h-4 w-4 border-l border-t border-gold/40" />
        <span className="pointer-events-none absolute right-4 top-4 h-4 w-4 border-r border-t border-gold/40" />
        <span className="pointer-events-none absolute bottom-4 left-4 h-4 w-4 border-b border-l border-gold/40" />
        <span className="pointer-events-none absolute bottom-4 right-4 h-4 w-4 border-b border-r border-gold/40" />

        <div
          className={cn(
            "w-full shadow-[0_18px_46px_rgba(60,43,32,0.18)] ring-1 ring-black/5 transition-shadow",
            WIDTHS[design.layout],
            design.photo?.url && "cursor-grab touch-none active:cursor-grabbing",
          )}
        >
          <InvitationCard design={design} />
        </div>

        {design.photo?.url && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white/90 px-3 py-1 text-[10px] text-muted-foreground shadow-sm">
            {t(lang, "dragHint")}
          </div>
        )}
      </div>
    </div>
  );
}