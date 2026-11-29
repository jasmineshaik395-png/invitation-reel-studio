import { LAYOUTS } from "@/lib/studio-data";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const RATIOS = {
  portrait: "h-6 w-[18px]",
  square: "h-5 w-5",
  landscape: "h-[16px] w-6",
};

export default function FormatPanel({ studio }) {
  const { design, update } = studio;
  const lang = design.language;

  return (
    <div className="space-y-2">
      <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#8c7b6a]">{t(lang, "layout")}</h3>
      <div className="grid grid-cols-3 gap-1.5">
        {LAYOUTS.map((layout) => (
          <button
            key={layout.id}
            type="button"
            onClick={() => update({ layout: layout.id })}
            className={cn(
              "flex flex-col items-center gap-1.5 border px-1 py-2.5 text-[10px] transition-colors",
              design.layout === layout.id
                ? "border-gold bg-gold/10 font-medium text-[#8a6a33]"
                : "border-line text-muted-foreground hover:text-ink",
            )}
          >
            <span
              className={cn(
                "border",
                RATIOS[layout.id],
                design.layout === layout.id ? "border-gold" : "border-[#c9bca9]",
              )}
            />
            {layout.name}
          </button>
        ))}
      </div>
    </div>
  );
}