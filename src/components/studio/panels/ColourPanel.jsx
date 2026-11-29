import Field from "@/components/studio/Field";
import { PALETTES, paletteById } from "@/lib/studio-data";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function ColourPanel({ studio }) {
  const { design, update } = studio;
  const lang = design.language;
  const palette = paletteById(design.paletteId);
  const customised = design.background || design.accent || design.textColor;

  return (
    <div className="space-y-3.5">
      <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#8c7b6a]">{t(lang, "colour")}</h3>

      <div>
        <span className="mb-1.5 block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8c7b6a]">
          {t(lang, "palette")}
        </span>
        <div className="grid grid-cols-6 gap-1.5">
          {PALETTES.map((item) => (
            <button
              key={item.id}
              type="button"
              title={item.name}
              aria-label={item.name}
              onClick={() => update({ paletteId: item.id, background: "", accent: "", textColor: "" })}
              className={cn(
                "relative h-8 overflow-hidden border transition-transform hover:scale-105",
                design.paletteId === item.id && !customised ? "border-gold ring-1 ring-gold" : "border-line",
              )}
              style={{ background: item.bg }}
            >
              <span className="absolute inset-x-1 bottom-1 h-1.5" style={{ background: item.accent }} />
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Field label={t(lang, "background")}>
          <input
            type="color"
            value={design.background || palette.bg}
            onChange={(event) => update({ background: event.target.value }, { coalesce: true })}
            className="h-9 w-full cursor-pointer border border-line bg-white p-1"
            aria-label={t(lang, "background")}
          />
        </Field>
        <Field label={t(lang, "accentColour")}>
          <input
            type="color"
            value={design.accent || palette.accent}
            onChange={(event) => update({ accent: event.target.value }, { coalesce: true })}
            className="h-9 w-full cursor-pointer border border-line bg-white p-1"
            aria-label={t(lang, "accentColour")}
          />
        </Field>
      </div>

      {customised && (
        <button
          type="button"
          onClick={() => update({ background: "", accent: "", textColor: "" })}
          className="text-[10px] text-gold underline"
        >
          {t(lang, "resetPalette")}
        </button>
      )}
    </div>
  );
}