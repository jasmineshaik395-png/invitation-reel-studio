import { HEADING_FONTS, BODY_FONTS, paletteById } from "@/lib/studio-data";
import { t } from "@/lib/i18n";
import Field from "@/components/studio/Field";
import SliderRow from "@/components/studio/SliderRow";
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react";
import { cn } from "@/lib/utils";

const ALIGNMENTS = [
  { id: "left", icon: AlignLeft, key: "alignLeft" },
  { id: "center", icon: AlignCenter, key: "alignCenter" },
  { id: "right", icon: AlignRight, key: "alignRight" },
];

export default function TypographyPanel({ studio }) {
  const { design, update } = studio;
  const lang = design.language;
  const palette = paletteById(design.paletteId);

  return (
    <div className="space-y-3.5">
      <h3 className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#8c7b6a]">{t(lang, "typography")}</h3>

      <Field label={t(lang, "headingFont")}>
        <select
          className="studio-field studio-select"
          style={{ fontFamily: `'${design.fontHeading}', serif` }}
          value={design.fontHeading}
          onChange={(event) => update({ fontHeading: event.target.value })}
        >
          {HEADING_FONTS.map((font) => (
            <option key={font} value={font}>
              {font}
            </option>
          ))}
        </select>
      </Field>

      <Field label={t(lang, "bodyFont")}>
        <select
          className="studio-field studio-select"
          value={design.fontBody}
          onChange={(event) => update({ fontBody: event.target.value })}
        >
          {BODY_FONTS.map((font) => (
            <option key={font} value={font}>
              {font}
            </option>
          ))}
        </select>
      </Field>

      <SliderRow
        label={t(lang, "headingSize")}
        value={Number(design.headingScale) || 1}
        min={0.7}
        max={1.4}
        step={0.02}
        onChange={(value) => update({ headingScale: value }, { coalesce: true })}
        display={`${Math.round((Number(design.headingScale) || 1) * 100)}%`}
      />
      <SliderRow
        label={t(lang, "bodySize")}
        value={Number(design.bodyScale) || 1}
        min={0.85}
        max={1.3}
        step={0.02}
        onChange={(value) => update({ bodyScale: value }, { coalesce: true })}
        display={`${Math.round((Number(design.bodyScale) || 1) * 100)}%`}
      />

      <div>
        <span className="mb-1.5 block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8c7b6a]">
          {t(lang, "align")}
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          {ALIGNMENTS.map(({ id, icon: Icon, key }) => (
            <button
              key={id}
              type="button"
              title={t(lang, key)}
              aria-label={t(lang, key)}
              onClick={() => update({ align: id })}
              className={cn(
                "grid h-9 place-items-center border transition-colors",
                design.align === id
                  ? "border-gold bg-gold/10 text-[#8a6a33]"
                  : "border-line text-muted-foreground hover:text-ink",
              )}
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="mb-1.5 block text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8c7b6a]">
          {t(lang, "textColour")}
        </span>
        <div className="flex items-center gap-2">
          <input
            type="color"
            value={design.textColor || palette.ink}
            onChange={(event) => update({ textColor: event.target.value }, { coalesce: true })}
            className="h-9 w-12 cursor-pointer border border-line bg-white p-1"
            aria-label={t(lang, "textColour")}
          />
          <span className="text-[10px] text-muted-foreground">{design.textColor || palette.ink}</span>
          {design.textColor && (
            <button type="button" onClick={() => update({ textColor: "" })} className="ml-auto text-[10px] text-gold underline">
              {t(lang, "resetPalette")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}