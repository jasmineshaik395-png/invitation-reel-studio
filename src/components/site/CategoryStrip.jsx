import { OCCASIONS } from "@/lib/studio-data";

export default function CategoryStrip({ onSelect }) {
  return (
    <section className="border-b border-line">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-x-6 gap-y-3 px-5 py-6 sm:px-8 lg:px-12">
        <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#a08a70]">
          Celebrate your way
        </span>
        {OCCASIONS.map((occasion) => (
          <button
            key={occasion.id}
            type="button"
            onClick={() => onSelect(occasion.id)}
            className="group inline-flex items-center gap-2 text-[14px] text-muted-foreground transition-colors hover:text-ink"
          >
            <span className="font-heading text-[15px] group-hover:text-gold">{occasion.label}</span>
            <span className="text-[10px] text-gold">✳</span>
          </button>
        ))}
      </div>
    </section>
  );
}