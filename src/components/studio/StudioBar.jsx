import { Download, Redo2, RotateCcw, Undo2 } from "lucide-react";
import { LANGUAGES } from "@/lib/studio-data";
import { t } from "@/lib/i18n";

function IconButton({ label, onClick, disabled, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={label}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded border border-transparent text-[#7a6b63] transition-colors hover:border-line hover:text-ink disabled:cursor-not-allowed disabled:opacity-35"
    >
      {children}
    </button>
  );
}

export default function StudioBar({ studio, onExport }) {
  const { design, update, undo, redo, reset, canUndo, canRedo, savedAt, saveError } = studio;
  const lang = design.language;

  return (
    <div className="sticky top-[76px] z-30 flex flex-wrap items-center gap-2 border border-line bg-white/95 px-3 py-2.5 backdrop-blur sm:px-4">
      <div className="flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#76a17a]" />
        <span className="text-[11px] font-semibold text-ink">{t(lang, "livePreview")}</span>
        <span className="hidden text-[10px] text-muted-foreground sm:inline">
          · {saveError ? saveError : savedAt ? t(lang, "saved") : t(lang, "saving")}
        </span>
      </div>

      <div className="ml-auto flex items-center gap-1">
        <div className="mr-1 flex items-center gap-0.5 border border-line p-0.5" role="group" aria-label={t(lang, "language")}>
          {LANGUAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => update({ language: item.id })}
              title={item.label}
              className={
                design.language === item.id
                  ? "bg-ink px-2 py-1 text-[10px] font-semibold text-cream"
                  : "px-2 py-1 text-[10px] text-muted-foreground transition-colors hover:text-ink"
              }
            >
              {item.short}
            </button>
          ))}
        </div>
        <IconButton label={t(lang, "undo")} onClick={undo} disabled={!canUndo}>
          <Undo2 className="h-4 w-4" />
        </IconButton>
        <IconButton label={t(lang, "redo")} onClick={redo} disabled={!canRedo}>
          <Redo2 className="h-4 w-4" />
        </IconButton>
        <IconButton label={t(lang, "reset")} onClick={reset}>
          <RotateCcw className="h-4 w-4" />
        </IconButton>
        <button
          type="button"
          onClick={onExport}
          className="ml-1 inline-flex items-center gap-2 bg-ink px-3.5 py-2.5 text-[11px] font-medium text-cream transition-colors hover:bg-[#43332a]"
        >
          <Download className="h-3.5 w-3.5 text-gold-soft" />
          {t(lang, "export")}
        </button>
      </div>
    </div>
  );
}