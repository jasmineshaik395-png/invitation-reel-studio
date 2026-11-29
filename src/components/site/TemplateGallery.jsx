import TemplateCard from "@/components/site/TemplateCard";
import { OCCASIONS, TEMPLATES } from "@/lib/studio-data";

export default function TemplateGallery({ filter, onFilterChange, onUse }) {
  const visible = filter === "all" ? TEMPLATES : TEMPLATES.filter((t) => t.occasion === filter);

  return (
    <section id="templates" className="scroll-mt-20 bg-cream px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col gap-6 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="eyebrow">The template library</div>
            <h2 className="mt-3 font-heading text-[clamp(2rem,4vw,2.9rem)] font-bold leading-tight tracking-[-0.02em] text-ink">
              Fourteen designs, <em className="font-semibold text-gold">endlessly yours.</em>
            </h2>
          </div>
          <p className="max-w-sm text-[12px] leading-relaxed text-muted-foreground">
            Every template opens in the studio with your own details, colours and photo. Nothing is locked.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <FilterChip active={filter === "all"} onClick={() => onFilterChange("all")}>
            All templates
          </FilterChip>
          {OCCASIONS.map((occasion) => (
            <FilterChip key={occasion.id} active={filter === occasion.id} onClick={() => onFilterChange(occasion.id)}>
              {occasion.label}
            </FilterChip>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((template) => (
            <TemplateCard key={template.id} template={template} onUse={onUse} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FilterChip({ active, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        active
          ? "border border-gold bg-gold/10 px-3.5 py-2 text-[11px] font-medium text-[#8a6a33]"
          : "border border-line bg-white px-3.5 py-2 text-[11px] text-muted-foreground transition-colors hover:border-gold/60 hover:text-ink"
      }
    >
      {children}
    </button>
  );
}