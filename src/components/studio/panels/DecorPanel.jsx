import PanelTitle from "@/components/studio/PanelTitle";
import SliderRow from "@/components/studio/SliderRow";
import FormatPanel from "@/components/studio/panels/FormatPanel";
import { ORNAMENTS, PATTERNS } from "@/lib/studio-data";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function DecorPanel({ studio }) {
  const { design, update } = studio;
  const lang = design.language;

  return (
    <div className="space-y-5">
      <PanelTitle title={t(lang, "decor")} note="Patterns, ornaments and the shape of your card." />

      <div>
        <span className="mb-1.5 block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8c7b6a]">
          {t(lang, "pattern")}
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {PATTERNS.map((pattern) => (
            <button
              key={pattern.id}
              type="button"
              onClick={() => update({ pattern: pattern.id })}
              className={cn(
                "border px-1.5 py-2 text-[10px] leading-tight transition-colors",
                design.pattern === pattern.id
                  ? "border-gold bg-gold/10 font-medium text-[#8a6a33]"
                  : "border-line text-muted-foreground hover:text-ink",
              )}
            >
              {pattern.name}
            </button>
          ))}
        </div>
      </div>

      <SliderRow
        label={t(lang, "patternOpacity")}
        value={Number(design.patternOpacity ?? 0.35)}
        min={0}
        max={1}
        step={0.02}
        onChange={(value) => update({ patternOpacity: value }, { coalesce: true })}
        display={`${Math.round((Number(design.patternOpacity ?? 0.35)) * 100)}%`}
      />

      <div>
        <span className="mb-1.5 block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8c7b6a]">
          {t(lang, "ornament")}
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {ORNAMENTS.map((ornament) => (
            <button
              key={ornament.id}
              type="button"
              onClick={() => update({ ornament: ornament.id })}
              className={cn(
                "border px-2 py-2 text-left text-[10px] leading-tight transition-colors",
                design.ornament === ornament.id
                  ? "border-gold bg-gold/10 font-medium text-[#8a6a33]"
                  : "border-line text-muted-foreground hover:text-ink",
              )}
            >
              {ornament.name}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-line pt-4 xl:hidden">
        <FormatPanel studio={studio} />
      </div>
    </div>
  );
}