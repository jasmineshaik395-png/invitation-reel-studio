import InvitationCard from "@/components/invitation/InvitationCard";
import { occasionLabel } from "@/lib/i18n";
import { templateToDesign } from "@/lib/studio-data";

export default function TemplateCard({ template, onUse }) {
  return (
    <article className="group flex flex-col border border-line bg-white transition-shadow hover:shadow-[0_18px_44px_rgba(44,34,30,0.09)]">
      <div className="bg-sand/70 p-4">
        <div className="mx-auto w-full max-w-[210px] shadow-[0_10px_26px_rgba(60,43,32,0.12)] ring-1 ring-black/5">
          <InvitationCard design={templateToDesign(template)} />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-heading text-[17px] font-semibold leading-tight text-ink">{template.name}</h3>
            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              {occasionLabel("en", template.occasion)}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onUse(template)}
          className="mt-auto inline-flex items-center justify-between border border-line px-3 py-2.5 text-[11px] font-medium text-ink transition-colors group-hover:border-gold group-hover:text-gold"
        >
          Use this template <span aria-hidden>↗</span>
        </button>
      </div>
    </article>
  );
}