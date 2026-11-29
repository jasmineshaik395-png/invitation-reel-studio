import { useRef, useState } from "react";
import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import Field from "@/components/studio/Field";
import PanelTitle from "@/components/studio/PanelTitle";
import SliderRow from "@/components/studio/SliderRow";
import { preparePhoto } from "@/lib/photo";
import { PHOTO_SHAPES } from "@/lib/studio-data";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function PhotoPanel({ studio }) {
  const { design, update } = studio;
  const lang = design.language;
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const photo = design.photo || {};

  const onFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const url = await preparePhoto(file);
      update({ photo: { ...photo, url, x: 50, y: 50, zoom: 1 } });
    } catch (err) {
      setError(err.message || t(lang, "errorGeneric"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <PanelTitle title={t(lang, "photo")} note={t(lang, "photoNote")} />

      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onFile} />

      {photo.url ? (
        <div className="flex items-center gap-3 border border-line p-2">
          <img src={photo.url} alt="" className="h-16 w-16 shrink-0 object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] text-ink">Photo added</p>
            <div className="mt-1 flex gap-3 text-[10px]">
              <button type="button" onClick={() => inputRef.current?.click()} className="text-gold underline">
                {t(lang, "replace")}
              </button>
              <button
                type="button"
                onClick={() => update({ photo: { ...photo, url: "" } })}
                className="inline-flex items-center gap-1 text-muted-foreground underline"
              >
                <Trash2 className="h-3 w-3" /> {t(lang, "remove")}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="flex w-full flex-col items-center gap-2 border border-dashed border-gold/50 bg-gold/[0.04] px-3 py-7 text-[11px] text-[#8a6a33] transition-colors hover:bg-gold/[0.09] disabled:opacity-60"
        >
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <ImagePlus className="h-5 w-5" />}
          {busy ? t(lang, "exporting") : t(lang, "upload")}
        </button>
      )}

      {error && <p className="text-[10.5px] leading-snug text-destructive">{error}</p>}

      {photo.url && (
        <>
          <Field label={t(lang, "shape")}>
            <div className="grid grid-cols-3 gap-1.5">
              {PHOTO_SHAPES.map((shape) => (
                <button
                  key={shape.id}
                  type="button"
                  onClick={() => update({ photo: { ...photo, shape: shape.id } })}
                  className={cn(
                    "border px-2 py-2 text-[10px] transition-colors",
                    photo.shape === shape.id
                      ? "border-gold bg-gold/10 font-medium text-[#8a6a33]"
                      : "border-line text-muted-foreground hover:text-ink",
                  )}
                >
                  {shape.name}
                </button>
              ))}
            </div>
          </Field>

          <SliderRow
            label={t(lang, "zoom")}
            value={Number(photo.zoom) || 1}
            min={1}
            max={2.2}
            step={0.02}
            onChange={(value) => update({ photo: { ...photo, zoom: value } }, { coalesce: true })}
            display={`${Math.round((Number(photo.zoom) || 1) * 100)}%`}
          />

          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted-foreground">{t(lang, "dragHint")}</span>
            <button
              type="button"
              onClick={() => update({ photo: { ...photo, x: 50, y: 50, zoom: 1 } })}
              className="text-[10px] text-gold underline"
            >
              {t(lang, "centre")}
            </button>
          </div>
        </>
      )}
    </div>
  );
}