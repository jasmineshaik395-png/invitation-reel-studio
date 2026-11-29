import { useState } from "react";
import InvitationCard from "@/components/invitation/InvitationCard";
import PanelTitle from "@/components/studio/PanelTitle";
import { OCCASIONS, TEMPLATES, templateToDesign } from "@/lib/studio-data";
import { occasionLabel, t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function TemplatesPanel({ studio }) {
  const lang = studio.design.language;
  const [filter, setFilter] = useState("all");
  const visible = filter === "all" ? TEMPLATES : TEMPLATES.filter((item) => item.occasion === filter);

  return (
    <div className="space-y-4">
      <PanelTitle title={t(lang, "templates")} note={t(lang, "templatesNote")} />

      <div className="flex flex-wrap gap-1.5">
        <Chip active={filter === "all"} onClick={() => setFilter("all")}>
          {t(lang, "all")}
        </Chip>
        {OCCASIONS.map((occasion) => (
          <Chip key={occasion.id} active={filter === occasion.id} onClick={() => setFilter(occasion.id)}>
            {occasionLabel(lang, occasion.id)}
          </Chip>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {visible.map((template) => {
          const active = studio.design.templateId === template.id;
          return (
            <button
              key={template.id}
              type="button"
              onClick={() => studio.applyTemplate(template)}
              className={cn(
                "border p-1.5 text-left transition-colors",
                active ? "border-gold bg-gold/[0.06]" : "border-line hover:border-gold/60",
              )}
            >
              <div className="shadow-sm ring-1 ring-black/5">
                <InvitationCard design={templateToDesign(template)} />
              </div>
              <span className="mt-2 block px-0.5 font-heading text-[13px] font-semibold leading-tight text-ink">
                {template.name}
              </span>
              <span className="block px-0.5 text-[9px] uppercase tracking-[0.12em] text-muted-foreground">
                {occasionLabel(lang, template.occasion)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "border px-2.5 py-1.5 text-[10px] transition-colors",
        active
          ? "border-gold bg-gold/10 font-medium text-[#8a6a33]"
          : "border-line text-muted-foreground hover:border-gold/60 hover:text-ink",
      )}
    >
      {children}
    </button>
  );
}