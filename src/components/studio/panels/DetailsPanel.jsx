import Field from "@/components/studio/Field";
import PanelTitle from "@/components/studio/PanelTitle";
import AiCard from "@/components/studio/panels/AiCard";
import TypographyPanel from "@/components/studio/panels/TypographyPanel";
import ColourPanel from "@/components/studio/panels/ColourPanel";
import { COUPLE_OCCASIONS, OCCASIONS } from "@/lib/studio-data";
import { copyFor, occasionLabel, t } from "@/lib/i18n";

export default function DetailsPanel({ studio }) {
  const { design, update } = studio;
  const lang = design.language;
  const couple = COUPLE_OCCASIONS.includes(design.occasion);
  const copy = copyFor(lang, design.occasion);

  return (
    <div className="space-y-5">
      <PanelTitle title={t(lang, "detailsTitle")} note={t(lang, "detailsNote")} />

      <Field label={t(lang, "occasion")}>
        <select
          className="studio-field studio-select"
          value={design.occasion}
          onChange={(event) => update({ occasion: event.target.value })}
        >
          {OCCASIONS.map((occasion) => (
            <option key={occasion.id} value={occasion.id}>
              {occasionLabel(lang, occasion.id)}
            </option>
          ))}
        </select>
      </Field>

      {couple ? (
        <div className="grid grid-cols-2 gap-2.5">
          <Field label={t(lang, "partner1")}>
            <input
              className="studio-field"
              value={design.partner1}
              onChange={(event) => update({ partner1: event.target.value }, { coalesce: true })}
            />
          </Field>
          <Field label={t(lang, "partner2")}>
            <input
              className="studio-field"
              value={design.partner2}
              onChange={(event) => update({ partner2: event.target.value }, { coalesce: true })}
            />
          </Field>
        </div>
      ) : (
        <Field label={t(lang, "name")}>
          <input
            className="studio-field"
            value={design.partner1}
            onChange={(event) => update({ partner1: event.target.value }, { coalesce: true })}
          />
        </Field>
      )}

      <div className="grid grid-cols-2 gap-2.5">
        <Field label={t(lang, "date")}>
          <input
            type="date"
            className="studio-field"
            value={design.date}
            onChange={(event) => update({ date: event.target.value })}
          />
        </Field>
        <Field label={t(lang, "time")}>
          <input
            type="time"
            className="studio-field"
            value={design.time}
            onChange={(event) => update({ time: event.target.value })}
          />
        </Field>
      </div>

      <Field label={t(lang, "venue")}>
        <input
          className="studio-field"
          value={design.venue}
          onChange={(event) => update({ venue: event.target.value }, { coalesce: true })}
        />
      </Field>

      <Field label={t(lang, "message")}>
        <textarea
          rows={3}
          className="studio-field resize-none leading-relaxed"
          value={design.message}
          placeholder={copy.message}
          onChange={(event) => update({ message: event.target.value }, { coalesce: true })}
        />
      </Field>

      <details className="border-t border-line pt-3">
        <summary className="cursor-pointer text-[11px] font-medium text-gold">{t(lang, "moreLines")}</summary>
        <div className="mt-3 space-y-2.5">
          <Field label={t(lang, "hostLine")}>
            <input
              className="studio-field"
              value={design.hostLine}
              placeholder={copy.host}
              onChange={(event) => update({ hostLine: event.target.value }, { coalesce: true })}
            />
          </Field>
          <Field label={t(lang, "inviteLine")}>
            <input
              className="studio-field"
              value={design.inviteLine}
              placeholder={copy.invite}
              onChange={(event) => update({ inviteLine: event.target.value }, { coalesce: true })}
            />
          </Field>
          <Field label={t(lang, "eventLabel")}>
            <input
              className="studio-field"
              value={design.eventLabel}
              placeholder={copy.event}
              onChange={(event) => update({ eventLabel: event.target.value }, { coalesce: true })}
            />
          </Field>
          <Field label={t(lang, "closing")}>
            <input
              className="studio-field"
              value={design.closing}
              placeholder={copy.closing}
              onChange={(event) => update({ closing: event.target.value }, { coalesce: true })}
            />
          </Field>
        </div>
      </details>

      <AiCard studio={studio} />

      <div className="space-y-6 border-t border-line pt-5 xl:hidden">
        <TypographyPanel studio={studio} />
        <ColourPanel studio={studio} />
      </div>
    </div>
  );
}